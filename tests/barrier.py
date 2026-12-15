import os
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
 for mode in ['desktop','mobile']:
  b=p.chromium.launch(executable_path=os.getenv('CHROMIUM','/usr/bin/chromium'),args=['--no-sandbox','--enable-unsafe-swiftshader'])
  mobile=mode=='mobile'
  page=b.new_page(viewport=dict(width=390 if mobile else 1366,height=844 if mobile else 768),is_mobile=mobile,has_touch=mobile,reduced_motion='reduce')
  errors=[]
  page.on('pageerror',lambda e:(print(e.stack),errors.append(e.stack)))
  page.on('console',lambda m:errors.append(m.text) if m.type=='error' else None)
  page.set_default_timeout(16000)
  page.goto(os.getenv('BASE','http://127.0.0.1:4202/'))
  page.wait_for_selector('.tag')
  page.locator('[data-action="mode:3"]:visible').first.click()
  if mobile: page.locator('.lab-mobile select').select_option(index=1)
  else:page.locator('.lab-list button').nth(1).click()
  assert page.url.endswith('#lab/bariyer')
  page.locator('.lab-next').click()
  assert page.locator('.lab-volume').is_visible()
  if os.getenv('SHOTS'):page.screenshot(path=os.path.join(os.getenv('SHOTS'),'app-'+mode+'.png'))
  bounds=page.locator('.lab-volume').bounding_box()
  x=bounds['x']+.51*bounds['width']
  y=bounds['y']+.5*bounds['height']
  s=page.locator('.lab-leads path').first
  before=s.get_attribute('d')
  page.mouse.move(x,y)
  page.mouse.down()
  page.mouse.move(x+100,y-45,steps=4)
  page.mouse.up()
  after=s.get_attribute('d')
  assert before!=after
  page.locator('.lab-orbit button').nth(2).click()
  page.locator('.lab-choice button').nth(1).click()
  page.locator('.lab-play').click()
  page.wait_for_timeout(1400)
  page.locator('.lab-play').click()
  assert float(page.locator('.lab-time').input_value())>1
  page.locator('.lab-choice button').nth(2).click()
  old=page.locator('.lab-time').input_value()
  page.locator('.lab-3d').click()
  assert old==page.locator('.lab-time').input_value()
  page.locator('.lab-lesson').click()
  assert page.locator('.lab-stage').count()==0
  assert not errors,errors
  print(mode,'PASS')
  b.close()
