from journey import *
def touch_drag(pg,x0,y0,x1,y1):
    c=pg.context.new_cdp_session(pg)
    c.send('Input.dispatchTouchEvent',{'type':'touchStart','touchPoints':[{'x':x0,'y':y0}]})
    for i in range(1,7): c.send('Input.dispatchTouchEvent',{'type':'touchMove','touchPoints':[{'x':x0+(x1-x0)*i/6,'y':y0+(y1-y0)*i/6}]})
    c.send('Input.dispatchTouchEvent',{'type':'touchEnd','touchPoints':[]})
out=[]
for lang in ("en","ar"):
  with sync_playwright() as p:
    b,pg=start(p,lang=lang,w=390,h=844,mobile=True); collect_all(pg); go(pg,"#/case-001/board")
    for i in range(8): pg.locator("[data-place]").first.tap(); pg.wait_for_timeout(60)
    pg.evaluate("window.__d=[];document.addEventListener('pointerdown',e=>window.__d.push(e.target.className.toString().slice(0,24)),true)")
    nb=pg.locator('[data-node-body="ev-cart"]'); nb.evaluate('e=>e.scrollIntoView({block:"center"})'); pg.wait_for_timeout(700); bx=nb.bounding_box(); b0=dict(st(pg)["boardPositions"]["ev-cart"])
    touch_drag(pg,bx["x"]+40,bx["y"]+20,bx["x"]+40,bx["y"]+60); pg.wait_for_timeout(250)   # Account 2's exact grab point
    print(lang, "A2 grab point -> pointerdown target:", pg.evaluate("window.__d"), "| pos", b0, "->", st(pg)["boardPositions"]["ev-cart"])
    b.close()
