from pw10 import *
R=[]
def chk(n,ok,extra=''): print(('PASS ' if ok else 'FAIL ')+n,extra)
with sync_playwright() as p:
    b,pg=start(p); to_intervention(pg); go(pg,'#/case-001/intervention')
    sub=lambda: pg.locator('button:has-text("SUBMIT DECISION")').click()
    # L1 submit with nothing selected
    sub(); pg.wait_for_timeout(250); s=st(pg); chk('L1 submit blocked with no selection',not s.get('interventionSubmitted'))
    # simulation differs per option: capture last-step text
    texts={}
    for k in ['earlier-total','typography','trust','simplify']:
        pg.click(f'[data-int={k}]'); pg.wait_for_timeout(200)
        n=pg.locator('[data-lab-step]').count()
        pg.locator('[data-lab-step]').nth(n-1).click(); pg.wait_for_timeout(200)
        texts[k]=(n,pg.evaluate("()=>(document.querySelector('.labscreen,.labstage,.labsim,[class*=lab]')||document.body).innerText").replace('\n',' ')[:0], pg.locator('[class*=readout]').first.inner_text().replace('\n',' | ')[:160] if pg.locator('[class*=readout]').count() else 'no readout')
        print(k,texts[k], 'tested=',st(pg).get('interventionTested'))
    # L2 jump straight to last step must NOT count as tested
    pg.click('[data-int=earlier-total]'); pg.wait_for_timeout(200)
    n=pg.locator('[data-lab-step]').count(); pg.locator('[data-lab-step]').nth(n-1).click(); pg.wait_for_timeout(250)
    chk('L2 jump to last step does not count as tested',st(pg).get('interventionTested')==False,str(st(pg).get('interventionVisited')))
    sub(); pg.wait_for_timeout(250); chk('L3 submit blocked until all steps viewed',not st(pg).get('interventionSubmitted'))
    for i in range(n): pg.locator('[data-lab-step]').nth(i).click(); pg.wait_for_timeout(120)
    chk('L4 tested after viewing every step',st(pg).get('interventionTested')==True)
    pg.screenshot(path='shots/int-after-walk.png',full_page=True)
    sub(); pg.wait_for_timeout(300); chk('L5 submit accepted after test',st(pg).get('interventionSubmitted')==True, pg.evaluate("location.hash"))
    # A10: change option after submit
    go(pg,'#/case-001/intervention'); pg.click('[data-int=trust]'); pg.wait_for_timeout(200)
    chk('L6 changing option clears submission (A10)',st(pg).get('interventionSubmitted')==False)
    go(pg,'#/case-001/evaluation'); chk('L7 evaluation blocked after change',pg.locator('text=Evidence Review').count()==0, pg.evaluate("location.hash"))
    print(pg.errs); b.close()
