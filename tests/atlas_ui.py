"""Regression tests for eye visibility, group switches and legible lobe labels.
Run npm run preview -- --port 4202 first. Requires Playwright and Chromium.
"""
from playwright.sync_api import expect, sync_playwright
import os
url=os.environ.get('BASE','http://127.0.0.1:4202/')
with sync_playwright() as p:
 for flat in (False, True):
  b=p.chromium.launch(executable_path=os.getenv('CHROMIUM','/usr/bin/chromium'),args=['--no-sandbox','--enable-unsafe-swiftshader']+(['--disable-webgl'] if flat else []))
  page=b.new_page(viewport={'width':384,'height':715},is_mobile=True,has_touch=True,reduced_motion='reduce')
  page.set_default_timeout(6000)
  errors=[]
  page.on('pageerror',lambda err:errors.append(str(err)))
  page.goto(url)
  page.wait_for_selector('.tag[data-region="eye"]')
  assert bool(page.locator('.still').count())==flat
  def hit(action):page.locator('[data-action="'+action+'"]:visible').first.tap()
  def whole_brain(k):
   expect(page.locator('#group-'+k)).to_be_checked()
   expect(page.locator('#summary')).to_be_visible()
   expect(page.locator('.tag[data-region="eye"]')).to_be_visible()
   expect(page.locator('.tag[data-region="frontal"]')).to_be_visible()
   expect(page.locator('.measurements')).to_have_count(0)
  hit('split')
  assert page.locator('.tag[data-region="eye"]').is_visible(),'Göz ayrılınca kayboldu'
  page.locator('.tag[data-region="eye"]').tap()
  assert 'Göz' in page.inner_text('#panel h1')
  hit('whole')
  for k in ('cw','cm','tm','tw'):
   page.locator('label[for="group-'+k+'"]').tap()
   whole_brain(k)
  hit('split')
  whole_brain('tw')
  hit('split')
  hit('diff')
  diff=page.locator('[data-action="diff"]:visible').first
  expect(diff).to_have_attribute('aria-pressed','true')
  ref=page.locator('#ref-group')
  expect(ref).to_be_visible()
  other='cm' if ref.input_value()!='cm' else 'cw'
  ref.select_option(value=other)
  expect(ref).to_have_value(other)
  hit('metric:area')
  expect(page.locator('#group-tw')).to_be_checked()
  hit('metric:deep')
  hit('diff')
  expect(diff).to_have_attribute('aria-pressed','false')
  expect(ref).to_be_hidden()
  whole_brain('tw')
  hit('volumes')
  assert 'Beynin iç yapıları' in page.inner_text('#panel h1')
  assert page.locator('.measure-row[data-action]').count()==5
  hit('sample:caudate')
  assert page.inner_text('#panel h1')=='Kaudat çekirdek'
  assert page.locator('.measure-row[data-action]').count()==9
  for k,v in [('tm','3,8'),('cm','4,2'),('cw','3,9'),('tw','4,0')]:
   page.locator('label[for="group-'+k+'"]').tap()
   assert 'Sol '+v+' mL' in page.inner_text('#part-caption')
  hit('whole')
  whole_brain('tw')
  hit('split')
  page.locator('.tag[data-region="frontal"]').tap()
  hit('split')
  tags=page.locator('.tag')
  assert tags.count()==11 and all(not t.isdigit() for t in tags.all_text_contents())
  # Touch the cortical mesh itself, not its text button.
  page.wait_for_load_state('networkidle')
  dot=page.locator('#leaders circle').first.bounding_box()
  page.touchscreen.tap(dot['x']+dot['width']/2,dot['y']+dot['height']/2)
  assert page.locator('#part-caption').is_visible()
  page.locator('#part-caption a').tap()
  assert page.locator('.tag').count()==11
  page.locator('.tag[data-region="precentral"]').tap()
  assert 'Presantral girus' in page.inner_text('#panel h1')
  assert 'Frontal lob' in page.inner_text('#part-caption')
  assert 'Hareket kıvrımı' in page.inner_text('#part-caption')
  assert page.locator('#part-caption').bounding_box()['y'] < 600
  assert page.locator('#group-tw').is_checked()
  hit('whole')
  assert page.locator('#group-tw').is_checked()
  page.locator('label[for="group-all"]').tap()
  assert not page.locator('#summary').is_visible()
  page.locator('#group-all').focus()
  page.keyboard.press('ArrowRight')
  whole_brain('cw')
  page.keyboard.press('ArrowLeft')
  assert 'Gözden beyne' in page.inner_text('#panel h1')
  # A previous bug applied the subsequent synthetic click to the lobe
  # breadcrumb when the selection scrolled under the tapping finger.
  page.set_viewport_size({'width':320,'height':640})
  page.goto(url+'#atlas/frontal')
  page.wait_for_selector('.tag[data-region="parsorbitalis"]')
  hit('split')
  page.evaluate('scrollTo(0,0)')
  page.wait_for_load_state('networkidle')
  page.wait_for_timeout(250)
  dot=page.evaluate('''() => {
    const color=document.querySelector('[data-region="parsorbitalis"]').style.getPropertyValue('--part')
    const r=[...document.querySelectorAll('#leaders circle')].find(n=>n.getAttribute('fill')===color).getBoundingClientRect()
    return [r.x+r.width/2,r.y+r.height/2]
  }''')
  page.touchscreen.tap(*dot)
  page.wait_for_timeout(250)
  assert page.url.endswith('#atlas/parsorbitalis'),page.url
  assert not errors,errors
  b.close()
  print('PASS', 'fixed' if flat else 'WebGL')
