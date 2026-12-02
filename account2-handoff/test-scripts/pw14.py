from seed import *
def chk(n,ok,extra=''): print(('PASS ' if ok else 'FAIL ')+n,extra)
def touch_drag(pg,x0,y0,x1,y1):
    c=pg.context.new_cdp_session(pg)
    c.send('Input.dispatchTouchEvent',{'type':'touchStart','touchPoints':[{'x':x0,'y':y0}]})
    for i in range(1,7): c.send('Input.dispatchTouchEvent',{'type':'touchMove','touchPoints':[{'x':x0+(x1-x0)*i/6,'y':y0+(y1-y0)*i/6}]})
    c.send('Input.dispatchTouchEvent',{'type':'touchEnd','touchPoints':[]})
for lang in ['en','ar']:
  with sync_playwright() as p:
    b,pg=start(p,lang=lang,w=390,h=844,mobile=True); print('== mobile',lang)
    collect_all(pg); go(pg,'#/case-001/board')
    for i in range(8):
        pg.locator('[data-place]').first.tap(); pg.wait_for_timeout(80)
    chk('M1 place 8 by tap',len(st(pg)['placed'])==8)
    rects=pg.evaluate("()=>[...document.querySelectorAll('.bnode')].map(n=>{const r=n.getBoundingClientRect();return [r.left,r.top,r.right,r.bottom]})")
    ov=sum(1 for i in range(len(rects)) for j in range(i+1,len(rects)) if rects[i][0]<rects[j][2]-2 and rects[j][0]<rects[i][2]-2 and rects[i][1]<rects[j][3]-2 and rects[j][1]<rects[i][3]-2)
    chk('M2 default nodes do not overlap',ov==0,f'overlaps={ov}')
    cv=pg.evaluate("()=>{const c=document.querySelector('.boardcanvas').getBoundingClientRect();return [...document.querySelectorAll('.bnode')].filter(n=>{const r=n.getBoundingClientRect();return r.right>c.right+1||r.left<c.left-1||r.bottom>c.bottom+1}).length}")
    chk('M3 nodes inside canvas',cv==0,f'outside={cv}')
    chk('M4 no horizontal page overflow',pg.evaluate("document.documentElement.scrollWidth<=innerWidth+1"),str(pg.evaluate("[document.documentElement.scrollWidth,innerWidth]")))
    nb=pg.locator('[data-node-body="ev-cart"]'); nb.evaluate('e=>e.scrollIntoView({block:"center"})'); pg.wait_for_timeout(700)
    bb=nb.bounding_box(); b0=st(pg)['boardPositions']['ev-cart']
    touch_drag(pg,bb['x']+40,bb['y']+20,bb['x']+40,bb['y']+60); pg.wait_for_timeout(250)
    b1=st(pg)['boardPositions']['ev-cart']; chk('M5 touch drag moves node',b1!=b0,f'{b0}->{b1}')
    pg.locator('[data-mode="connect"]').evaluate('e=>e.scrollIntoView({block:"center"})'); pg.locator('[data-mode="connect"]').tap()
    for nid in ['ev-summary','ev-analytics']:
        pg.locator(f'[data-node-body="{nid}"]').evaluate('e=>e.scrollIntoView({block:"center"})'); pg.wait_for_timeout(80); pg.locator(f'[data-node-body="{nid}"]').tap(); pg.wait_for_timeout(200)
    chk('M6 connect by tap',len(st(pg)['connections'])==1)
    pg.screenshot(path=f'shots/m-board-{lang}.png',full_page=True); print(pg.errs); b.close()
