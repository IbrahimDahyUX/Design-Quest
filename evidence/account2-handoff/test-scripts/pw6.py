from seed import *
R=[]
def chk(n,ok,extra=''): R.append((n,'PASS' if ok else 'FAIL',extra)); print(('PASS ' if ok else 'FAIL ')+n,extra)
with sync_playwright() as p:
    b,pg=start(p)
    collect_all(pg); go(pg,'#/case-001/board')
    for i in range(8): pg.locator('[data-place]').first.click(); pg.wait_for_timeout(80)
    s=st(pg); chk('B1 place 8 via button',len(s['placed'])==8)
    # drag node ev-cart
    nb=pg.locator('[data-node-body="ev-cart"]'); nb.scroll_into_view_if_needed(); pg.evaluate('window.scrollBy(0,-200)'); pg.wait_for_timeout(100); bb=nb.bounding_box(); before=st(pg)['boardPositions']['ev-cart']
    pg.mouse.move(bb['x']+30,bb['y']+20); pg.mouse.down(); pg.mouse.move(bb['x']+130,bb['y']+160,steps=6); pg.mouse.up(); pg.wait_for_timeout(200)
    after=st(pg)['boardPositions']['ev-cart']; chk('B2 drag moves node + persists',after!=before,f'{before}->{after}')
    # keyboard move
    n=pg.locator('[data-node="ev-summary"]'); n.focus(); b0=st(pg)['boardPositions']['ev-summary']
    pg.keyboard.press('ArrowRight'); pg.keyboard.press('ArrowDown'); pg.wait_for_timeout(150)
    b1=st(pg)['boardPositions']['ev-summary']; chk('B3 keyboard arrows move node',b1!=b0,f'{b0}->{b1}')
    # connect mode
    pg.click('[data-mode="connect"]'); pg.locator('[data-node-body="ev-summary"]').click(); pg.locator('[data-node-body="ev-analytics"]').click(); pg.wait_for_timeout(200)
    s=st(pg); chk('B4 connect two nodes',len(s['connections'])==1,str(s['connections']))
    note=pg.locator('[data-conn-note="0"]'); note.fill('Cost appears late; exits follow'); note.blur(); pg.wait_for_timeout(150)
    chk('B5 connection note saved',st(pg)['connections'][0].get('note')=='Cost appears late; exits follow')
    # self-connection / duplicate
    pg.locator('[data-node-body="ev-summary"]').click(); pg.locator('[data-node-body="ev-summary"]').click(); pg.wait_for_timeout(100)
    pg.locator('[data-node-body="ev-summary"]').click(); pg.locator('[data-node-body="ev-analytics"]').click(); pg.wait_for_timeout(150)
    chk('B6 no self/duplicate links',len(st(pg)['connections'])==1,str(len(st(pg)['connections'])))
    # group mode
    pg.click('[data-mode="group"]'); pg.locator('[data-node-body="ev-analytics"]').click(); pg.locator('[data-node-body="ev-feedback"]').click()
    pg.fill('#group-name','Late cost'); 
    btn=pg.locator('button:has-text("Create group"), button:has-text("CREATE GROUP")'); 
    print('group btn count',btn.count(), pg.evaluate("()=>[...document.querySelectorAll('button')].filter(b=>b.offsetParent).map(b=>b.innerText.trim()).filter(t=>/group/i.test(t))"))
    if btn.count(): btn.first.click(); pg.wait_for_timeout(200)
    chk('B7 create group',len(st(pg)['groups'])==1,str(st(pg)['groups']))
    # reload persistence
    pg.reload(); pg.wait_for_timeout(600); s2=st(pg)
    chk('B8 persists after reload',len(s2['connections'])==1 and len(s2['groups'])==1 and len(s2['placed'])==8)
    # remove a node, check its connection/group cleanup
    pg.locator('[data-node-remove="ev-analytics"]').click(); pg.wait_for_timeout(200)
    s3=st(pg); chk('B9 remove node cleans connection',len(s3['connections'])==0 and 'ev-analytics' not in s3['placed'],f"conns={len(s3['connections'])} groups={s3['groups']}")
    pg.screenshot(path='shots/board-after.png')
    print(pg.errs); b.close()
