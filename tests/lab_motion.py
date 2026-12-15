"""Run after npm run preview -- --port 4202. Set BASE and CHROMIUM as necessary."""
import os
from playwright.sync_api import sync_playwright

with sync_playwright() as p:
    browser = p.chromium.launch(
        executable_path=os.getenv("CHROMIUM", "/usr/bin/chromium"),
        args=["--disable-webgl"],
    )
    for mobile in (False, True):
        width, height = (320, 740) if mobile else (1366, 768)
        page = browser.new_page(
            viewport=dict(width=width, height=height),
            reduced_motion="reduce" if mobile else "no-preference",
            has_touch=mobile,
            is_mobile=mobile,
        )
        page.set_default_timeout(8000)
        errors = []
        page.on("pageerror", lambda error: errors.append(error.stack))
        page.goto(os.getenv("BASE", "http://127.0.0.1:4202/"))
        page.wait_for_selector(".tag")
        page.locator('[data-action="mode:3"]:visible').first.click()
        page.wait_for_selector(".lab-next")

        def time():
            return float(page.locator(".lab-time").input_value())

        def seek(t):
            page.locator(".lab-time").evaluate(
                "(e,t)=>{e.value=t; e.dispatchEvent(new Event('input'))}", t
            )

        def snapshot():
            return page.locator(".lab-art canvas:visible").evaluate("c=>c.toDataURL()")

        page.wait_for_timeout(450)
        assert (time() == 0) == mobile
        for i, steps in enumerate([5, 4, 4, 3]):
            if mobile:
                page.locator(".lab-mobile select").select_option(index=i)
            else:
                page.locator(".lab-list button").nth(i).click()
            for button in page.locator(".lab-choice button").all():
                button.click()
                seek(.17)
                start = snapshot()
                seek(.71)
                assert snapshot() != start
                seek(.17)
                assert snapshot() == start
                for j in range(steps + 1):
                    seek(j)
                    assert page.locator(".lab-count").inner_text() == f"{j+1} / {steps+1}"
                    assert page.locator("figcaption p").inner_text()
                    assert page.locator(".lab-more p").text_content()
                    assert page.evaluate("document.documentElement.scrollWidth<=innerWidth")
            for tag in page.locator(".lab-tags button").all():
                tag.click()
                assert page.locator("figcaption strong").inner_text() == tag.inner_text()
            page.locator(".lab-repeat").click()
            page.wait_for_timeout(320)
            assert steps - 1 < time() < steps
            page.locator(".lab-play").click()
            paused = time()
            page.wait_for_timeout(170)
            assert time() == paused
            seek(0)
            page.locator(".lab-next").click()
            if mobile:
                assert time() == 1
            assert not errors, errors
        page.locator(".lab-lesson").click()
        assert not page.locator(".lab-stage").count()
        print("PASS", width, height)
        page.close()
    browser.close()
