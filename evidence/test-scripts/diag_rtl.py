from journey import *
for lang in ("en","ar"):
  with sync_playwright() as p:
    b,pg=start(p,lang=lang); collect_all(pg); go(pg,"#/case-001/board")
    for i in range(8): pg.locator("[data-place]").first.click(); pg.wait_for_timeout(60)
    pg.evaluate("""()=>{window.__ev=[];['pointerdown','pointermove','pointerup'].forEach(t=>document.addEventListener(t,e=>window.__ev.push([t,Math.round(e.clientX),Math.round(e.clientY),e.target.className&&e.target.className.toString().slice(0,30)]),true))}""")
    nb=pg.locator('[data-node-body="ev-cart"]'); nb.scroll_into_view_if_needed(); pg.evaluate("window.scrollBy(0,-200)"); pg.wait_for_timeout(100); bb=nb.bounding_box()
    info=pg.evaluate("""()=>{const n=document.querySelector('[data-node="ev-cart"]');const cs=getComputedStyle(n);const c=document.querySelector('#board-canvas').getBoundingClientRect();const r=n.getBoundingClientRect();return {left:n.style.left,top:n.style.top,pos:cs.position,dir:getComputedStyle(document.documentElement).direction,rect:[r.left,r.top,r.width,r.height],canvas:[c.left,c.top,c.width,c.height]}}""")
    print(lang, info, "bb", bb)
    pg.mouse.move(bb["x"]+30,bb["y"]+20); pg.mouse.down(); pg.mouse.move(bb["x"]+130,bb["y"]+160,steps=6); pg.mouse.up(); pg.wait_for_timeout(200)
    print(" events:", pg.evaluate("window.__ev")[:12])
    print(" after:", pg.evaluate("()=>{const n=document.querySelector('[data-node=\"ev-cart\"]');return [n.style.left,n.style.top]}"), st(pg)["boardPositions"]["ev-cart"])
    b.close()
