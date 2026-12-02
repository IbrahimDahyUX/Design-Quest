from journey import *
import re
with sync_playwright() as p:
    b,pg=start(p); to_evaluation(pg); go(pg,"#/case-001/transfer"); pg.click("[data-tev=abandon]"); pg.click("[data-tev=breakdown]"); pg.click("[data-tev=timing]")
    t=pg.locator("main").inner_text()
    for m in re.finditer(r"\d+\s?%|conversion rate|sample size|n\s?=\s?\d", t, re.I): print(repr(t[max(0,m.start()-80):m.end()+60]))
    b.close()
