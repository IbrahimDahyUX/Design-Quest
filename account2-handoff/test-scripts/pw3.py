from h import *
import json
with sync_playwright() as p:
    b,pg=start(p)
    log=[]
    for loc in ['cart','checkout','summary','analytics','feedback']:
        go(pg,'#/case-001/location/'+loc)
        n=pg.locator('[data-artifact]').count()
        print(loc,'artifacts',n)
        for i in range(n):
            pg.locator('[data-artifact]').nth(i).click(); pg.wait_for_timeout(250)
            vis=pg.locator('[data-act]:visible').all_inner_texts()
            pg.locator('[data-act="collect"]').first.click() if pg.locator('[data-act="collect"]').count() else None
            pg.wait_for_timeout(250)
            s=st(pg)
            print('  art',i,vis,'crd',s['crd'],'collected',len(s['collected']))
            pg.keyboard.press('Escape'); pg.wait_for_timeout(200)
            if pg.locator('[data-close-inspect]').count() and pg.locator('[data-close-inspect]').first.is_visible():
                pg.locator('[data-close-inspect]').first.click(); pg.wait_for_timeout(150)
    s=st(pg); print('FINAL',s['crd'],s['collected'],s['inspectedSources'])
    print(pg.errs); b.close()
