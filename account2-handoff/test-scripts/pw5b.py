from seed import *
with sync_playwright() as p:
    b,pg=start(p)
    collect_all(pg); go(pg,'#/case-001/board')
    for i in range(8):
        if not pg.locator('[data-place]').count(): break
        try: pg.locator('[data-place]').first.click(timeout=3000)
        except Exception as e:
            print('stuck at',i,'placed so far',len(st(pg)['placed'])); break
        pg.wait_for_timeout(120)
    pg.screenshot(path='shots/board-stuck.png',full_page=True)
    print(pg.evaluate("""()=>{const t=document.querySelector('[data-place]');if(!t)return 'none';const r=t.getBoundingClientRect();const e=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2);return [r.x,r.y,r.width,r.height,e&&e.className, e&&e.closest('[class]')&&e.parentElement.className]}"""))
    b.close()
