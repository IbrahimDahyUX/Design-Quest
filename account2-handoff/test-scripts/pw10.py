from seed import *
J="""()=>[...document.querySelectorAll('button,input,select,textarea,a.btn')].filter(e=>e.offsetParent&&!e.closest('header,nav')).map(e=>e.tagName[0]+':'+(Object.keys(e.dataset).map(k=>k+'='+e.dataset[k]).join(',')||e.id||e.name)+'|'+(e.type||'')+'|'+(e.innerText||e.placeholder||'').trim().slice(0,26).replace(/\\n/g,' '))"""
def prim(pg):
    pg.evaluate("()=>{const b=[...document.querySelectorAll('.screen-case button')].filter(e=>e.offsetParent&&!Object.keys(e.dataset).length&&!e.id&&!e.closest('header'));b[b.length-1].click()}")
def to_intervention(pg):
    collect_all(pg); go(pg,'#/case-001/hypothesis'); pg.click('[data-hypo=A]')
    for i in ['ev-summary','ev-analytics','ev-feedback']: pg.click(f'[data-support={i}]')
    prim(pg); pg.wait_for_timeout(300)
    pg.click('[data-check=chain]'); pg.fill('[data-check-note]' if pg.locator('[data-check-note]').count() else 'textarea','Late cost links to exits')
    prim(pg); pg.wait_for_timeout(400)
if __name__=='__main__':
  with sync_playwright() as p:
    b,pg=start(p); to_intervention(pg)
    print(pg.evaluate("location.hash")); print(pg.evaluate(J))
    go(pg,'#/case-001/intervention'); print(pg.evaluate("location.hash")); print('INT',pg.evaluate(J))
    pg.screenshot(path='shots/int0.png',full_page=True); print(pg.errs); b.close()
