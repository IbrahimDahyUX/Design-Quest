from journey import *
import re
AR = lambda s: any("\u0600"<=c<="\u06ff" for c in s)
JUDG_EN = re.compile(r"\b(STRONG|MODERATE|WEAK|NOT RELEVANT|NON-DEFINITIVE)\b", re.I)
JUDG_AR = re.compile(r"(قوي|متوسط|ضعيف|غير مرتبط|غير حاسم)")
ENVS=[("desktop-EN","en",1280,900,False),("desktop-AR","ar",1280,900,False),("mobile-EN","en",390,844,True),("mobile-AR","ar",390,844,True)]
def tap(pg,loc,mob): (loc.tap() if mob else loc.click())
with sync_playwright() as p:
  # ================= INTERVENTION LAB =================
  for env,lang,w,h,mob in ENVS:
    b,pg=start(p,lang=lang,w=w,h=h,mobile=mob); to_intervention(pg)
    sub=lambda: prim(pg)
    sub(); pg.wait_for_timeout(250); chk("L1","Submit with no selection is blocked", not st(pg)["interventionSubmitted"], "", env)
    readouts={}
    for k in ["earlier-total","typography","trust","simplify","other"]:
        pg.click(f"[data-int={k}]"); pg.wait_for_timeout(200)
        n=pg.locator("[data-lab-step]").count(); pg.locator("[data-lab-step]").nth(n-1).click(); pg.wait_for_timeout(200)
        readouts[k]=pg.evaluate("()=>[...document.querySelectorAll('.lab')].map(e=>e.innerText).join(' ').replace(/\\s+/g,' ').slice(0,600)")
    sig=lambda t: re.sub(r"\s+"," ",t)
    distinct=len({sig(v) for k,v in readouts.items() if k in ("earlier-total","typography","trust","simplify")})
    chk("L8","Simulation output differs per selected intervention (4 variants → 4 distinct views)", distinct==4, f"distinct={distinct}", env)
    pg.click("[data-int=earlier-total]"); pg.wait_for_timeout(200); n=pg.locator("[data-lab-step]").count(); pg.locator("[data-lab-step]").nth(n-1).click(); pg.wait_for_timeout(250)
    chk("L2","Jumping straight to the last step does not count as tested", st(pg)["interventionTested"]==False, str(st(pg).get("interventionVisited")), env)
    sub(); pg.wait_for_timeout(250); chk("L3","Submit is blocked until every step of the variant is inspected", not st(pg)["interventionSubmitted"], "", env)
    walk_lab(pg); chk("L4","Tested only after every step viewed", st(pg)["interventionTested"]==True, "", env)
    sub(); pg.wait_for_timeout(400); chk("L5","Submit accepted after full inspection → Evaluation", st(pg)["interventionSubmitted"] and pg.evaluate("location.hash")=="#/case-001/evaluation", pg.evaluate("location.hash"), env)
    go(pg,"#/case-001/intervention"); pg.click("[data-int=trust]"); pg.wait_for_timeout(250); s=st(pg)
    chk("L6","Changing the intervention invalidates tested, visited steps and submission", s["interventionSubmitted"]==False and s["interventionTested"]==False and len(s.get("interventionVisited") or [])<=1, f"(only the newly rendered first step may be marked visited) submitted={s['interventionSubmitted']} tested={s['interventionTested']} visited={s.get('interventionVisited')}", env)
    go(pg,"#/case-001/evaluation"); t=pg.locator("main").inner_text().lower()
    chk("L7","Stale result cannot reach Evaluation after the change (gate shown, no Evidence Review/dimensions)", "evidence review" not in t and pg.locator(".dim").count()==0, "", env)
    for r,nm in (("#/case-001/feedback","Feedback"),("#/case-001/summary","Summary"),("#/case-001/complete","Complete")):
        go(pg,r); tt=pg.locator("main").inner_text().lower()
        chk("L7-"+nm,f"{nm} does not present a stale evaluation after the change", "overall alignment" not in tt and pg.locator(".dim").count()==0, tt[:80].replace("\n"," "), env)
    # L9 'other' preserved behaviour: baseline sim + otherNote, no new mechanic
    go(pg,"#/case-001/intervention"); pg.click("[data-int=other]"); pg.wait_for_timeout(200)
    other_applied=pg.evaluate("()=>document.body.innerText")
    chk("L9","'Other' option behaviour unchanged: selectable, shows the existing note, adds no new simulation mechanic (same step count as baseline)", pg.locator("[data-lab-step]").count()==4 and "undefined" not in other_applied, "", env)
    chk("L10","No console errors in Lab flow", not pg.errs, pg.errs, env); b.close()

json.dump(RESULTS, open("results_suite3_lab.json","w"), indent=1)
print("\nsuite3-lab:", sum(r["result"]=="PASS" for r in RESULTS), "pass /", len(RESULTS))
for r in RESULTS:
    if r["result"]=="FAIL": print("FAIL",r["id"],r["env"],str(r["detail"])[:160])
