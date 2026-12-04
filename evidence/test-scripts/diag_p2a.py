from journey import *
import re
for lang,rx in (("en",r"\b(STRONG|MODERATE|WEAK|NOT RELEVANT|NON-DEFINITIVE)\b"),("ar",r"(قوي|متوسط|ضعيف|غير مرتبط|غير حاسم)")):
  with sync_playwright() as p:
    b,pg=start(p,lang=lang); go(pg,"#/case-001/location/cart"); pg.locator("[data-artifact]").first.click(); pg.wait_for_timeout(250)
    t=pg.locator("#inspect").inner_text()
    for m in re.finditer(rx,t,re.I): print(lang, repr(t[max(0,m.start()-70):m.end()+50]))
    b.close()
