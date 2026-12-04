from journey import *
import re
AR = lambda s: any("\u0600"<=c<="\u06ff" for c in s)
JUDG_EN = re.compile(r"\b(STRONG|MODERATE|WEAK|NOT RELEVANT|NON-DEFINITIVE)\b", re.I)
JUDG_AR = re.compile(r"(قوي|متوسط|ضعيف|غير مرتبط|غير حاسم)")
ENVS=[("desktop-EN","en",1280,900,False),("desktop-AR","ar",1280,900,False),("mobile-EN","en",390,844,True),("mobile-AR","ar",390,844,True)]
def tap(pg,loc,mob): (loc.tap() if mob else loc.click())
with sync_playwright() as p:
  # ================= TRANSFER =================
  for env,lang,w,h,mob in ENVS:
    b,pg=start(p,lang=lang,w=w,h=h,mobile=mob); to_evaluation(pg); go(pg,"#/case-001/transfer")
    tog=pg.locator("#tr-toggle")
    chk("T1","Applying the earlier fix is locked before any evidence is inspected", tog.is_disabled(), "", env)
    chk("T2","Gate hint is shown", pg.locator("#tr-gate:visible").count()==1, "", env)
    pg.click("[data-tev=none]"); pg.wait_for_timeout(120); chk("T3","'Nothing — apply the previous solution' does not unlock", tog.is_disabled(), "", env); pg.click("[data-tev=none]")
    pg.click("[data-tev=abandon]"); pg.click("[data-tev=complaints]"); pg.wait_for_timeout(150)
    chk("T4","Selecting evidence creates inspectable probe cards", pg.locator("[data-probe]").count()==2, pg.locator("#tr-probes").inner_text()[:120].replace("\n"," "), env)
    chk("T5","Fix toggle unlocks after inspecting real evidence", tog.is_enabled(), "", env)
    pg.click("[data-tev=breakdown]"); pg.wait_for_timeout(100); bt=pg.locator("[data-probe=breakdown]").inner_text()
    chk("T6","Breakdown probe uses only fixture figures ($240/$36/$276)", all(x in bt for x in ["240","36","276"]), bt.replace("\n"," "), env)
    tog.click(); pg.wait_for_timeout(150); chk("T7","No green 'success' verdict before submission", pg.locator(".lab__verdict.is-good").count()==0, "", env); tog.click(); pg.wait_for_timeout(100)
    pg.fill("#transfer-note","I checked the evidence first."); pg.click("[data-approach=investigate]"); prim(pg); pg.wait_for_timeout(300)
    chk("T8","Submit blocked until the booking flow is fully inspected", st(pg).get("transferDone")!=True, "", env)
    walk_lab(pg); prim(pg); pg.wait_for_timeout(400)
    chk("T9","Submit accepted after evidence inspection + full booking walk", st(pg).get("transferDone")==True, "", env)
    pg.reload(); pg.wait_for_timeout(500); chk("T10","Probes persist after reload", pg.locator("[data-probe]").count()==3, "", env)
    txt=pg.locator("main").inner_text()
    chk("T11","No invented analytics: transfer text contains no invented percentage or n= figures (disclaimers such as 'no sample size is supplied' are allowed)", not re.search(r"\d+(\.\d+)?\s?%|\bn\s?=\s?\d", txt, re.I), "", env)
    chk("T12","No console errors in Transfer flow", not pg.errs, pg.errs, env); b.close()

json.dump(RESULTS, open("results_suite3_transfer.json","w"), indent=1)
print("\nsuite3-transfer:", sum(r["result"]=="PASS" for r in RESULTS), "pass /", len(RESULTS))
for r in RESULTS:
    if r["result"]=="FAIL": print("FAIL",r["id"],r["env"],str(r["detail"])[:160])
