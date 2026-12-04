from journey import *
import re
AR = lambda s: any("\u0600"<=c<="\u06ff" for c in s)
JUDG_EN = re.compile(r"\b(STRONG|MODERATE|WEAK|NOT RELEVANT|NON-DEFINITIVE)\b", re.I)
JUDG_AR = re.compile(r"(قوي|متوسط|ضعيف|غير مرتبط|غير حاسم)")
ENVS=[("desktop-EN","en",1280,900,False),("desktop-AR","ar",1280,900,False),("mobile-EN","en",390,844,True),("mobile-AR","ar",390,844,True)]
def tap(pg,loc,mob): (loc.tap() if mob else loc.click())
with sync_playwright() as p:
  # ================= P0-1 =================
  for env,lang in [("desktop-EN","en"),("desktop-AR","ar")]:
    JR = JUDG_AR if lang=="ar" else JUDG_EN
    b,pg=start(p,lang=lang); collect_all(pg); place_all(pg); connect_ui(pg,"ev-summary","ev-analytics","Late cost; exits follow")
    leaks=[]
    def scan(h):
        go(pg,h,350); t=pg.locator("main").inner_text()
        if JR.search(t): leaks.append((h,JR.search(t).group(0)))
        if pg.locator("main .badge--amber, main .badge--teal, main .badge--crimson").filter(has=pg.locator("xpath=.")).count() and False: pass
    for h in ["#/case-001/investigation","#/case-001/location/store","#/case-001/location/cart","#/case-001/location/checkout","#/case-001/location/summary","#/case-001/location/analytics","#/case-001/location/feedback","#/case-001/board","#/case-001/hypothesis"]: scan(h)
    chk("P1","No STRONG/MODERATE/WEAK/NOT-RELEVANT wording on pre-Evaluation screens (page body, drawer closed)", not leaks, leaks, env)
    go(pg,"#/case-001/board"); badges=pg.evaluate("[...document.querySelectorAll('.trayitem .badge, .bnode .badge')].length")
    chk("P1b","No weight badges on tray items or board nodes before Evaluation", badges==0, badges, env)
    # drawer content for each of the 8 artifacts
    dleak=[]; status=[]; lim=[]
    for loc in LOCS:
        go(pg,"#/case-001/location/"+loc)
        for i in range(pg.locator("[data-artifact]").count()):
            pg.locator("[data-artifact]").nth(i).click(); pg.wait_for_timeout(180); dt=pg.locator("#inspect").inner_text()
            aid=pg.locator("[data-artifact]").nth(i).get_attribute("data-artifact")
            if JR.search(dt): dleak.append(aid)
            if re.search(r"\bLIMIT\b|^\s*الحد\s*$", dt, re.M): lim.append(aid)
            if re.search(r"^\s*(OPEN|CLOSED|مفتوحة|مغلقة)\s*$", dt, re.M): status.append(aid)
            pg.keyboard.press("Escape"); pg.wait_for_timeout(100)
    chk("P2a","Drawer contains no weight words (STRONG/MODERATE/WEAK/NOT RELEVANT) before Evaluation", not dleak, f"{dleak}", env)
    chk("P2","Drawer shows no relevance-judging LIMIT / investigator-note section before Evaluation", not lim, f"drawers still showing a LIMIT section: {lim}", env)
    chk("P3","OPEN/CLOSED ticket status badges absent", not status, f"drawers still showing status: {status}", env)
    # reveal gate
    to_evaluation(pg); t=pg.locator("main").inner_text()
    chk("P4","Evidence Review appears only at Evaluation and lists 8 reviewed items with text+symbol tags", pg.locator(".evcard2").count()==8 and pg.locator(".evtag__sym").count()>=8, f"cards={pg.locator('.evcard2').count()}", env)
    # P5 downstream invalidation on hypothesis change
    go(pg,"#/case-001/hypothesis"); pg.click("[data-hypo=B]"); pg.wait_for_timeout(200); s=st(pg)
    go(pg,"#/case-001/evaluation"); ev_after=pg.locator("main").inner_text().lower()
    chk("P5","Changing the hypothesis invalidates dependent downstream submission/evaluation state", s["interventionSubmitted"]==False, f"after hypothesis A→B: interventionSubmitted={s['interventionSubmitted']}; evaluation still shown={'evidence review' in ev_after}", env)
    b.close()
json.dump(RESULTS, open("results_suite3_p01.json","w"), indent=1)
print("\nsuite3-p01:", sum(r["result"]=="PASS" for r in RESULTS), "pass /", len(RESULTS))
for r in RESULTS:
    if r["result"]=="FAIL": print("FAIL",r["id"],r["env"],str(r["detail"])[:160])
