#!/usr/bin/env python3
"""Bundle a built static atlas for offline desktop and mobile use, on Linux x86-64."""
import argparse
from hashlib import sha256
import json
import os
from pathlib import Path
import re
from shutil import copy2, copytree, which
from subprocess import run
from tempfile import TemporaryDirectory
from zipfile import ZipFile, ZIP_DEFLATED, ZIP_STORED

from PIL import Image

HERE = Path(__file__).resolve().parent
CACHE = Path(os.environ.get("NEURO_CACHE", Path.home() / ".cache" / "neuroanatomy")).resolve()
ELECTRON = "45.7.0"
DIGESTS = {
    "win32": "911cf1d9f6f0af55971f53a3e316b5c22706eaba6c54095f976446932c3cfd82",
    "linux": "12d485d751fd7b301898d7186704f8826e639d9d246be12edc7f3bb0090e768d",
    "runtime": "617aa77314d57c8b8e4fae9c3f0b35af7b30d5529cb69e98f64f92510ed98a46",
}


def command(*args):
    run(args, check=True)


def download(url, checksum):
    CACHE.mkdir(parents=True, exist_ok=True)
    target = CACHE / url.rsplit("/", 1)[-1]
    if not target.exists():
        temporary = target.with_suffix(".part")
        command("curl", "-fsSL", "--retry", "3", url, "-o", temporary)
        temporary.rename(target)
    with target.open("rb") as stream:
        sha = sha256()
        while data := stream.read(2**20):
            sha.update(data)
    if sha.hexdigest() != checksum:
        raise ValueError(f"SHA-256 mismatch for {target.name}, verify upstream release before updating")
    return target


def desktop(args, work, os_name):
    desk = HERE / "desktop"
    root = work / "Neuroanatomy"
    if args.lite:
        build_launcher(args, work, root, os_name)
    else:
        build_electron(args, root, os_name)
    title = "Neuroanatomy-Lite" if args.lite else "Neuroanatomy"
    if os_name == "win32":
        exe = root / "Neuroanatomy.exe"
        (root / "electron.exe").rename(exe)
        icon = work / "icon.ico"
        Image.open(args.icon).convert("RGBA").save(icon, sizes=[(n,n) for n in (16,24,32,48,64,128,256)])
        command("node", desk / "brand.mjs", exe, icon, args.version)
        target = args.out / f"{title}-{args.version}-Windows-x64-portable.zip"
        with ZipFile(target, "w", ZIP_DEFLATED, compresslevel=5) as z:
            for file in sorted(root.rglob("*")):
                if file.is_file():
                    z.write(file, file.relative_to(work))
    else:
        (root / "electron").rename(root / "neuroanatomy")
        copy2(args.icon, root / "neuroanatomy.png")
        (root / ".DirIcon").symlink_to("neuroanatomy.png")
        for name in ["AppRun", "neuroanatomy.desktop", "AppImage-LICENSE"]:
            copy2(desk / name, root)
        (root / "AppRun").chmod(0o755)
        runtime = download("https://github.com/AppImage/type2-runtime/releases/download/continuous/runtime-x86_64",
                           DIGESTS["runtime"])
        target = args.out / f"{title}-{args.version}-Linux-x86_64.AppImage"
        command("mksquashfs", root, target, "-offset", str(runtime.stat().st_size),
                "-comp", "zstd", "-Xcompression-level", "10", "-b", "1M", "-all-root",
                "-noappend", "-no-progress", "-processors", "2")
        with target.open("r+b") as stream:
            stream.write(runtime.read_bytes())
        target.chmod(0o755)
        command(target, "--appimage-version")


def build_electron(args, root, os_name):
    desk = HERE / "desktop"
    archive = f"electron-v{ELECTRON}-{os_name}-x64.zip"
    src = download(f"https://github.com/electron/electron/releases/download/v{ELECTRON}/{archive}",
                   DIGESTS[os_name])
    command("unzip", "-q", src, "-d", root)
    (root / "resources/default_app.asar").unlink()
    app = root / "resources/app"
    app.mkdir()
    (app / "package.json").write_text(json.dumps({
        "name": "neuroanatomy", "productName": "Neuroanatomy", "main": "main.cjs",
        "version": args.version, "private": True,
    }))
    copy2(desk / "main.cjs", app)
    copy2(args.icon, app / "icon.png")
    copytree(args.dist, app / "web")


def build_launcher(args, work, root, os_name):
    src = HERE / "lite"
    root.mkdir()
    copy2(src / "Go-LICENSE", root)
    web = work / "web"
    copytree(args.dist, web)
    # Preserve relative paths and attach a connection with the lifetime of this window.
    entry = web / "index.html"
    entry.write_text(entry.read_text().replace("</body>", '<script defer src="./_app.js"></script></body>'))
    (web / "_app.js").write_text('window.localConnection = new EventSource("./_active");')
    flags = "-s -w"
    target = root / "electron"
    if os_name == "win32":
        target = target.with_suffix(".exe")
        flags += " -H=windowsgui"
    env = dict(os.environ, GOOS="windows" if os_name == "win32" else "linux", GOARCH="amd64", CGO_ENABLED="0")
    copy2(src / "main.go", work)
    run(["go", "build", "-trimpath", "-ldflags", flags, "-o", target, "main.go"], cwd=work, env=env, check=True)


def android(args, work):
    android_jar = Path(os.environ["ANDROID_JAR"]).resolve()
    key = Path(os.environ["NEURO_KEYSTORE"]).resolve(strict=True)
    password = Path(os.environ["NEURO_PASS_FILE"]).resolve(strict=True)
    if args.dist in key.parents or args.dist in password.parents:
        raise ValueError("Never store signing material in the web bundle")
    src = HERE / "android"
    classes = work / "classes"
    classes.mkdir()
    drawable = work / "res/drawable-nodpi"
    drawable.mkdir(parents=True)
    Image.open(args.icon).convert("RGBA").resize((192, 192), Image.Resampling.LANCZOS).save(drawable / "icon.png")
    command("aapt2", "compile", "--dir", drawable.parent, "-o", work / "resources.zip")
    base = work / "base.apk"
    command("aapt2", "link", "-I", android_jar, "--manifest", src / "AndroidManifest.xml",
            "--min-sdk-version", "26", "--target-sdk-version", "35", "--version-name", args.version,
            "--version-code", str(args.code), "-o", base, work / "resources.zip")
    compiler = ["java", "-jar", os.environ["ECJ"]] if "ECJ" in os.environ else ["javac"]
    stubs = Path(which("d8")).resolve().with_name("core-lambda-stubs.jar")
    command(*compiler, "-source", "8", "-target", "8", "-encoding", "UTF-8",
            "-bootclasspath", f"{android_jar}:{stubs}", "-d", classes, src / "MainActivity.java")
    command("d8", "--min-api", "26", "--lib", android_jar, "--output", work, *classes.rglob("*.class"))
    with ZipFile(base, "a") as z:
        z.write(work / "classes.dex", "classes.dex")
        for file in sorted(args.dist.rglob("*")):
            if file.is_file():
                method = ZIP_STORED if file.suffix in {".mp3", ".ogg", ".wav"} else ZIP_DEFLATED
                z.write(file, Path("assets") / file.relative_to(args.dist), method)
    aligned = work / "aligned.apk"
    command("zipalign", "-f", "4", base, aligned)
    target = args.out / f"Neuroanatomy-{args.version}-Android.apk"
    command("apksigner", "sign", "--ks", key, "--ks-pass", f"file:{password}", "--v4-signing-enabled", "false",
            "--out", target, aligned)
    command("apksigner", "verify", "--verbose", "--print-certs", target)
    command("zipalign", "-c", "4", target)


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("platform", choices=["all", "win32", "linux", "android"])
    parser.add_argument("--lite", action="store_true")
    parser.add_argument("--dist", type=Path, default=Path("dist"))
    parser.add_argument("--icon", type=Path, required=True)
    parser.add_argument("--out", type=Path, default=Path("release"))
    parser.add_argument("--version", default="0.3.0")
    parser.add_argument("--code", type=int, default=4)
    args = parser.parse_args()
    args.dist = args.dist.resolve(strict=True)
    args.out = args.out.resolve()
    if not (args.dist / "index.html").is_file() or args.out.is_relative_to(args.dist):
        parser.error("--dist must contain index.html and must not contain --out")
    if not re.fullmatch(r"\d+\.\d+\.\d+", args.version) or args.code < 1:
        parser.error("Use x.y.z and a positive --code")
    for item in args.dist.rglob("*"):
        if item.is_symlink() or item.suffix in {".p12", ".jks", ".keystore", ".pass", ".key", ".pem", ".env"}:
            parser.error(f"Unexpected web asset: {item.name}")
    args.out.mkdir(parents=True, exist_ok=True)
    for platform in ["linux", "android", "win32"]:
        if args.platform in {"all", platform}:
            with TemporaryDirectory() as work:
                if platform == "android":
                    android(args, Path(work))
                else:
                    desktop(args, Path(work), platform)


if __name__ == "__main__":
    main()
