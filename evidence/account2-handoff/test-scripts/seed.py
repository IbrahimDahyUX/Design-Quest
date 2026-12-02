from h import *
def collect_all(pg):
    for loc in ['cart','checkout','summary','analytics','feedback']:
        go(pg,'#/case-001/location/'+loc)
        for i in range(pg.locator('[data-artifact]').count()):
            pg.locator('[data-artifact]').nth(i).click(); pg.wait_for_timeout(200)
            pg.locator('[data-act="collect"]').first.click(); pg.wait_for_timeout(200)
            pg.keyboard.press('Escape'); pg.wait_for_timeout(100)
            c=pg.locator('[data-close-inspect]:visible')
            if c.count(): c.first.click()
