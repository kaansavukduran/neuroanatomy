"""Run npm run preview -- --port 4202 before this browser test.
Requires Playwright and Chromium. Set CHROMIUM to the local browser executable.
"""
import os
from playwright.sync_api import expect, sync_playwright
url=os.getenv('BASE','http://127.0.0.1:4202/')
with sync_playwright() as p:
 for flat in ([True] if os.getenv('ONLY_FALLBACK') else [False,True]):
  b=p.chromium.launch(executable_path=os.getenv('CHROMIUM','/usr/bin/chromium'),args=['--no-sandbox','--enable-unsafe-swiftshader']+(['--disable-webgl'] if flat else []))
  page=b.new_page(viewport=dict(width=390 if flat else 1440,height=844 if flat else 900),has_touch=flat,is_mobile=flat,reduced_motion='reduce' if flat else 'no-preference')
  page.set_default_timeout(12000)
  err=[]
  page.on('pageerror',lambda e:err.append(e.stack))
  page.on('console',lambda m:err.append(m.text) if m.type=='error' else None)
  page.goto(url);page.wait_for_selector('.tag')
  def tap(el):
   if flat:el.tap()
   else:el.click()
  def hit(c):
   print(flat,c,flush=True)
   tap(page.locator('[data-action="'+c+'"]:visible').first)
  def area(c):
   tap(page.locator('.tag[data-region="'+c+'"]'))
  def snap(c):
   page.wait_for_timeout(250)
   if os.getenv('SHOTS'):page.screenshot(path=os.path.join(os.environ['SHOTS'],str(flat)+c+'.png'))
  try:
   assert (page.locator('canvas.still').count()>0)==flat
   snap('home')
   hit('speak');page.wait_for_timeout(400);assert 'Durdur' in page.locator('.listen').inner_text()
   hit('speak')
   for i in range(9):
    hit('next')
    if i<8:
     k=['cornea','lens','retina','optic','chiasm','lgn','radiation','pericalcarine'][i]
     print(k,page.locator('#labels').inner_text(),flush=True)
     assert page.locator('.tag[data-region="'+k+'"]').count(),k
   area('frontal');assert page.locator('.feedback').count()==1
   area('occipital');assert 'Bu bir top' in page.locator('h1').inner_text()
   hit('challenge')
   for i,k in enumerate(['occipital','temporal','parietal','frontal']):
    if not i:hit('clue')
    area(k);assert page.locator('.feedback.ok').count()
    hit('next' if i<3 else 'home')
   area('eye');snap('cut');area('retina')
   assert page.url.endswith('#atlas/retina')
   page.go_back();page.wait_for_selector('[data-region="lens"]')
   page.go_forward();page.wait_for_selector('[aria-current="page"][href="#atlas/retina"]')
   hit('area:optic');hit('field:-1');snap('signal')
   page.wait_for_timeout(800);hit('field:1');assert 'sol yarımküre' in page.inner_text('#fieldResult')
   if not flat:page.wait_for_timeout(4000)
   hit('whole');area('frontal');hit('split');page.wait_for_timeout(800)
   page.wait_for_selector('[data-region="precentral"]')
   snap('split')
   area('precentral')
   assert 'precentral' in page.url
   if not flat:hit('solo');hit('solo')
   hit('lesson:c-precentral');hit('next');page.reload();page.wait_for_selector('.tag')
   hit('mode:1');hit('resume:c-precentral');assert '2 / 4' in page.inner_text('#panel')
   hit('next');hit('next');hit('answer:0');hit('home')
   hit('mode:2');hit('route:0');hit('next');hit('next');hit('next')
   hit('mode:3');page.locator('.lab-next').click()
   if flat:page.locator('.lab-mobile select').select_option(index=1)
   else:page.locator('.lab-list button').nth(1).click()
   page.locator('.lab-choice button').nth(1).click();page.locator('.lab-next').click();page.locator('.lab-lesson').click()
   hit('home')
   for k in ('cw','cm','tm','tw'):
    hit('profiles');hit('profile:'+k)
    expect(page.locator('#group-'+k)).to_be_checked()
    expect(page.locator('.tag[data-region="eye"]')).to_be_visible()
    expect(page.locator('.tag[data-region="frontal"]')).to_be_visible()
    expect(page.locator('.measurements')).to_have_count(0)
   snap('whole-tw')
   hit('diff')
   expect(page.locator('#ref-group')).to_be_visible()
   snap('differences')
   hit('diff')
   hit('volumes')
   expect(page.locator('.measurements')).to_be_visible()
   snap('volumes')
   hit('whole');area('frontal');assert page.locator('.study').count()
   hit('home');hit('search');page.fill('#query','retina');tap(page.locator('#results .row').first);assert page.url.endswith('#atlas/retina')
   hit('home');hit('tags');assert page.locator('.tag').count()==0
   hit('tags')
   hit('body')
   nerves=page.locator('#nerve-select')
   expect(nerves).to_be_visible()
   nerves.select_option(value='median')
   page.wait_for_function("location.hash === '#vucut/median'")
   expect(nerves).to_have_value('median')
   expect(page.locator('#body3d')).to_be_visible()
   assert page.evaluate('document.documentElement.scrollWidth <= window.innerWidth')
   snap('median')
   page.reload()
   expect(nerves).to_have_value('median')
   expect(page.locator('#body3d')).to_be_visible()
   hit('home')
   expect(page.locator('#body3d')).to_be_hidden()
   expect(page.locator('.tag[data-region="eye"]')).to_be_visible()
   if not flat:
    hit('camera');hit('view:front');hit('reset')
    for w,h in [(320,640),(390,844),(768,1024),(970,800),(1100,710),(1280,720),(1440,900)]:
     page.set_viewport_size(dict(width=w,height=h));page.wait_for_timeout(200)
     for cmd in ['mode:0','mode:1','mode:2','mode:3','mode:4']:
      hit(cmd)
      assert page.evaluate('document.documentElement.scrollWidth <= window.innerWidth'),(w,cmd)
     print('Widths passed',w,flush=True)
   assert not err,err
   print('PASS',flat)
  except:
   snap('error')
   print(err)
   raise
  finally:b.close()
