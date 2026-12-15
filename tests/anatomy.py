"""Check the published entrance, eye signals, body tours, quiz and language state."""
import os
from playwright.sync_api import sync_playwright, expect

BASE = os.getenv('BASE', 'http://127.0.0.1:4277/')
with sync_playwright() as pw:
    for fixed in (True, False):
        browser = pw.chromium.launch(executable_path=os.getenv('CHROMIUM', '/usr/bin/chromium'),
            args=['--no-sandbox', '--enable-unsafe-swiftshader'] + (['--disable-webgl'] if fixed else []))
        page = browser.new_page(viewport={'width': 320 if fixed else 1170, 'height': 805},
                                has_touch=fixed, is_mobile=fixed,
                                reduced_motion='reduce' if fixed else 'no-preference')
        errors = []
        page.on('pageerror', lambda e: errors.append(e.stack))
        page.on('response', lambda r: errors.append(r.url) if r.status >= 400 else None)
        page.set_default_timeout(18000)
        def tap(selector):
            el = page.locator(selector).first
            el.tap() if fixed else el.click()
        def check_width():
            assert page.evaluate('document.documentElement.scrollWidth <= innerWidth'), page.url
        page.goto(BASE)
        page.wait_for_selector('.tag')
        expect(page.locator('.logo')).to_have_text('Anatomi')
        tap('[data-action=next]')
        page.wait_for_selector('#light-rays:not([hidden]) circle')
        assert page.locator('#light-rays circle').count() == 3
        if not fixed:
            start = page.locator('#light-rays circle').first.get_attribute('cx')
            page.wait_for_function("x=>document.querySelector('#light-rays circle').getAttribute('cx')!==x", arg=start)
            tap('[data-action=light]')
        expect(page.locator('[data-action=light]')).to_contain_text('Işığı izle')
        tap('#hint [data-action^="anatomy"]')
        page.wait_for_selector('.spec-labels [data-part=cornea]')
        assert page.locator('.spec-still').count() == int(fixed)
        check_width()
        if fixed:
            assert page.locator('.spec-rays circle').count() == 3
        page.locator('#spec-time').evaluate("el=>{el.value=510;el.dispatchEvent(new Event('input'))}")
        expect(page.locator('.spec-motion span')).to_have_text('Corpus vitreum')
        expect(page.locator('[data-spec=play]')).to_have_attribute('aria-pressed','false')
        page.select_option('#atlas-system', 'cells')
        tap('.spec-labels [data-part=cones]')
        expect(page.locator('.spec-caption em')).to_have_text('Neuron coniferum')
        if not fixed:
            tap('[data-spec=focus]')
            tap('[data-spec=flip]')
            tap('[data-spec=reset]')
        tap('[data-spec=next]')
        tap('#language')
        expect(page.locator('.logo')).to_have_text('Anatomy')
        expect(page.locator('html')).to_have_attribute('lang','en')
        expect(page.locator('.spec-lessons .row-title')).to_contain_text('Structure')
        expect(page.locator('.spec-lessons h1')).to_contain_text('Cone')
        expect(page.locator('.spec-caption em')).to_have_text('Neuron coniferum')
        for _ in range(3):
            tap('[data-spec=next]')
        tap('[data-check="1"]')
        expect(page.locator('.spec-text [role=status]')).to_contain_text('Try again')
        tap('[data-check="0"]')
        expect(page.locator('.spec-text [role=status]')).to_contain_text('Correct')
        assert page.evaluate("JSON.parse(localStorage['na-anatomy-done']).includes('cones')")
        page.select_option('#atlas-system', 'muscles')
        page.select_option('#atlas-structure', 'superiorOblique')
        page.wait_for_selector('.spec-labels [data-part=superiorOblique]')
        assert page.url.endswith('#goz/superiorOblique')
        check_width()
        page.reload()
        expect(page.locator('html')).to_have_attribute('lang','en')
        expect(page.locator('#atlas-structure')).to_have_value('superiorOblique')
        tap('nav [data-action="anatomy:body/all"]')
        page.wait_for_selector('.spec-labels [data-part=heart]')
        tap('.spec-labels [data-part=heart]')
        expect(page.locator('.spec-caption em')).to_have_text('Cor')
        tap('#language')
        expect(page.locator('.spec-lessons h1')).to_have_text('Kalp')
        tap('nav [data-action="anatomy:body/all"]')
        tap('.spec-lessons .primary')
        assert page.url.endswith('#anatomi/tour-position/0')
        tap('[data-spec=advance]')
        assert page.url.endswith('#anatomi/tour-position/1')
        tap('.spec-lessons .back')
        tap('.spec-guide:nth-of-type(2) summary')
        tap('[data-tour=blood-loop]')
        expect(page.locator('#atlas-structure')).to_have_value('heart')
        tap('[data-spec=advance]')
        expect(page.locator('#atlas-structure')).to_have_value('aorta')
        check_width()
        tap('[data-action=search]')
        page.fill('#query','neuron coniferum')
        tap('#results [data-action="anatomy:eye/cones"]')
        expect(page.locator('.spec-lessons h1')).to_contain_text('Koni')
        tap('.logo')
        tap('#language')
        expect(page.locator('#panel h1')).to_have_text('From eye to brain')
        tap('[data-action=next]')
        expect(page.locator('#panel h1')).to_contain_text('Light')
        check_width()
        assert not errors, errors
        print('PASS', 'fixed + touch' if fixed else 'WebGL', page.title(), flush=True)
        browser.close()
