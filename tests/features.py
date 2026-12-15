"""Exercise the new modules on a WebGL desktop and a small touch display.
Run npm run preview -- --port 4202 first. Requires Playwright and Chromium.
"""
from playwright.sync_api import sync_playwright
import os

base = os.getenv("BASE", "http://127.0.0.1:4202/")
with sync_playwright() as playwright:
    for mobile in (True, False):
        w, h = (320, 660) if mobile else (1440, 900)
        browser = playwright.chromium.launch(
            executable_path=os.getenv("CHROMIUM", "/usr/bin/chromium"),
            args=["--enable-unsafe-swiftshader"] + (["--disable-webgl"] if mobile else []),
        )
        page = browser.new_page(viewport=dict(width=w, height=h), has_touch=mobile,
                                is_mobile=mobile, reduced_motion="reduce" if mobile else "no-preference")
        page.set_default_timeout(15000)
        errors = []
        page.on("pageerror", lambda err: errors.append(err.stack))

        def hit(selector):
            el = page.locator(selector).first
            el.tap() if mobile else el.click()

        def act(action):
            hit(f'[data-action="{action}"]:visible')

        def sb(key, value=None):
            hit(f'[data-sb="{key}"]' + (f'[data-value="{value}"]' if value else ''))

        def num(k, value):
            page.fill(f'[data-n="{k}"]', value)
            page.keyboard.press("Tab")

        def no_overflow():
            assert page.evaluate("document.documentElement.scrollWidth<=innerWidth"), page.url

        page.goto(base + "#sandbox", wait_until="networkidle")
        assert "31 bulmaca" in page.inner_text(".sb-lede")
        sb("time", "120")
        assert "3.652 bulmaca" in page.inner_text(".sb-lede")
        for k, v in zip("ymd", ("6", "3", "14")):
            num(k, v)
        assert "2.296 bulmaca" in page.inner_text(".sb-lede")
        sb("recall")
        cells = page.locator("[data-square]").all_text_contents()
        hit("[data-memory]")
        for i in range(1, 4):
            hit(f'[data-square="{cells.index(str(i))}"]')
        assert "3 / 3 doğru" in page.inner_text(".sb-memory")
        page.keyboard.press("Escape")
        sb("add")
        assert page.locator(".sb-choose input").count() == 17
        for value in ["reading", "aerobic", "omega"]:
            hit(f'.sb-choose input[value="{value}"]')
        hit(".sb-choose button")
        sb("select", "omega")
        # Immediately tap the next tab without a separate blur.
        page.fill('[data-n="amount"]', "840")
        if mobile:
            sb("show")
        sb("tab", "science")
        assert "460 mg EPA" in page.inner_text(".sb-explanation")
        assert "aşıyor" in page.inner_text(".study-time + p")
        sb("tab", "time")
        assert page.locator(".sb-chart button").count() == 5
        sb("tab", "together")
        assert page.locator('[data-sb="result"]').count() == 4
        sb("result", "aerobic")
        assert "Hipokampus" in page.inner_text(".sb-region")
        no_overflow()
        hit('.sb-options > summary:has-text("Besin matriksi")')
        old = page.inner_text(".food-matrix table")
        hit('.fm-choice [data-step="1"]')
        assert old != page.inner_text(".food-matrix table")
        no_overflow()
        act("mode:1")
        assert page.locator(".unit").count() == 12
        act("catalog:mr")
        page.wait_for_selector(".mr-slices select:enabled")
        for axis, total in (("x", 44), ("y", 35), ("z", 35)):
            hit(f'[data-axis="{axis}"]')
            assert f"/ {total}" in page.inner_text(".mr-heading")
            no_overflow()
        hit(".mr-reset")
        page.select_option(".mr-label select", "49")
        assert page.inner_text(".mr-name") == "Sağ talamus"
        page.select_option(".mr-label select", "10")
        assert page.inner_text(".mr-name") == "Sol talamus"
        hit(".mr-options input")
        hit('[data-move="1"]')
        act("mode:1")
        act("catalog:tip")
        assert "0 / 43" in page.inner_text("#panel")
        hit('[data-action^="resume:"]')
        for _ in range(3):
            act("next")
        for i in range(3):
            act("answer:" + str(i))
            if page.locator(".feedback.ok").count():
                break
        assert page.locator(".feedback.ok").count()
        page.reload()
        act("mode:1")
        assert "0 / 112" in page.inner_text("#panel")
        act("catalog:tip")
        assert "1 / 43" in page.inner_text("#panel")
        act("mode:2")
        act("route:0")
        hit('g[data-action="go:2"]')
        assert "Talamus" in page.inner_text("#panel h1")
        assert bool(page.locator("animateMotion").count()) != mobile
        act("mode:0")
        hit('.tag[data-region="frontal"]')
        for n in range(4):
            act("case:" + str(n))
        act("caseAnswer:1")
        no_overflow()
        assert not errors, errors
        print("PASS", w, h)
        browser.close()
