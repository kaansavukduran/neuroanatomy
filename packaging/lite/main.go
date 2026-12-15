// The lightweight executable includes only immutable, public lesson assets.
// A private browser window reads them over an ephemeral loopback session.
package main

import (
	"crypto/rand"
	"embed"
	"io/fs"
	"log"
	"mime"
	"net"
	"net/http"
	"os"
	"os/exec"
	"path/filepath"
	"runtime"
	"strings"
	"sync/atomic"
	"time"
)

//go:embed web web/_app.js
var content embed.FS

func launch(url string) error {
	var browsers []string
	fallback := []string{"xdg-open", url}
	profile, _ := os.UserConfigDir()
	if runtime.GOOS == "windows" {
		exe, err := os.Executable()
		if err == nil {
			profile = filepath.Dir(exe)
		}
		for _, location := range []string{"ProgramFiles(x86)", "ProgramFiles", "LOCALAPPDATA"} {
			dir := os.Getenv(location)
			if dir != "" {
				browsers = append(browsers, filepath.Join(dir, "Microsoft", "Edge", "Application", "msedge.exe"), filepath.Join(dir, "Google", "Chrome", "Application", "chrome.exe"))
			}
		}
		fallback = []string{filepath.Join(os.Getenv("SystemRoot"), "System32", "rundll32.exe"), "url.dll,FileProtocolHandler", url}
	} else {
		browsers = []string{"chromium", "chromium-browser", "google-chrome", "google-chrome-stable", "microsoft-edge"}
	}
	if profile != "" {
		data := filepath.Join(profile, "NeuroanatomyLite")
		for _, browser := range browsers {
			cmd := exec.Command(browser, "--user-data-dir="+data, "--no-first-run", "--no-default-browser-check", "--app="+url)
			if err := cmd.Start(); err == nil {
				go cmd.Wait()
				return nil
			}
		}
	}
	return exec.Command(fallback[0], fallback[1:]...).Start()
}

func main() {
	// Prefer the same local origin across restarts to preserve lesson progress.
	listener, err := net.Listen("tcp4", "127.0.0.1:51684")
	if err != nil {
		listener, err = net.Listen("tcp4", "127.0.0.1:0")
	}
	if err != nil {
		log.Fatal(err)
	}
	defer listener.Close()
	host := listener.Addr().String()
	prefix := "/" + rand.Text() + "/"
	web, err := fs.Sub(content, "web")
	if err != nil {
		log.Fatal(err)
	}
	mime.AddExtensionType(".js", "text/javascript; charset=utf-8")
	mime.AddExtensionType(".glb", "model/gltf-binary")
	mime.AddExtensionType(".woff2", "font/woff2")
	files := http.FileServerFS(web)
	var readers, last atomic.Int64
	last.Store(time.Now().Unix())
	route := http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		if r.Host != host || !strings.HasPrefix(r.URL.Path, prefix) || (r.Method != "GET" && r.Method != "HEAD") {
			http.NotFound(w, r)
			return
		}
		w.Header().Set("Referrer-Policy", "no-referrer")
		w.Header().Set("Cache-Control", "no-store")
		w.Header().Set("X-Content-Type-Options", "nosniff")
		w.Header().Set("X-Frame-Options", "DENY")
		path := strings.TrimPrefix(r.URL.Path, prefix)
		if path == "_active" {
			// Keep the server alive only while the page is open. No data is submitted.
			readers.Add(1)
			defer func() { last.Store(time.Now().Unix()); readers.Add(-1) }()
			w.Header().Set("Content-Type", "text/event-stream")
			w.Write([]byte(": open\n\n"))
			w.(http.Flusher).Flush()
			<-r.Context().Done()
			return
		}
		if path == "" {
			path = "index.html"
		}
		stat, err := fs.Stat(web, path)
		if err != nil || stat.IsDir() {
			http.NotFound(w, r)
			return
		}
		if path == "index.html" {
			path = ""
		}
		r.URL.Path = "/" + path
		files.ServeHTTP(w, r)
	})
	server := &http.Server{Handler: route, ReadHeaderTimeout: 5 * time.Second, IdleTimeout: 15 * time.Second}
	go server.Serve(listener)
	if err := launch("http://" + host + prefix); err != nil {
		log.Fatal(err)
	}
	for {
		time.Sleep(2 * time.Second)
		if readers.Load() == 0 && time.Now().Unix()-last.Load() > 45 {
			break
		}
	}
	server.Close()
}
