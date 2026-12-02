from pw10 import *
def to_transfer(pg):
    to_intervention(pg); go(pg,'#/case-001/intervention'); pg.click('[data-int=earlier-total]')
    n=pg.locator('[data-lab-step]').count()
    for i in range(n): pg.locator('[data-lab-step]').nth(i).click(); pg.wait_for_timeout(100)
    prim(pg); pg.wait_for_timeout(300)
    go(pg,'#/case-001/transfer')
if __name__=='__main__':
  with sync_playwright() as p:
    b,pg=start(p); to_transfer(pg)
    print(pg.evaluate("location.hash")); print(pg.evaluate(J))
    pg.screenshot(path='shots/tr0.png',full_page=True)
    print(pg.evaluate("document.querySelector('main, #app, body').innerText").replace('\n',' | ')[:1800]); print(pg.errs); b.close()
