from journey import *
import re
AR = lambda s: any("\u0600"<=c<="\u06ff" for c in s)
JUDG_EN = re.compile(r"\b(STRONG|MODERATE|WEAK|NOT RELEVANT|NON-DEFINITIVE)\b", re.I)
JUDG_AR = re.compile(r"(قوي|متوسط|ضعيف|غير مرتبط|غير حاسم)")
ENVS=[("desktop-EN","en",1280,900,False),("desktop-AR","ar",1280,900,False),("mobile-EN","en",390,844,True),("mobile-AR","ar",390,844,True)]
def tap(pg,loc,mob): (loc.tap() if mob else loc.click())
with sync_playwright() as p:
  # ================= RESOURCES =================
  for env,lang,w,h,mob in ENVS:
    b,pg=start(p,lang=lang,w=w,h=h,mobile=mob)
    # R1/R2 collect all, CRD accounting
    crds=[]
    for loc in LOCS:
        go(pg,"#/case-001/location/"+loc); crds.append((loc,st(pg)["crd"]))
        for i in range(pg.locator("[data-artifact]").count()):
            pg.locator("[data-artifact]").nth(i).click(); pg.wait_for_timeout(180)
            pg.locator('[data-act="collect"]').first.click(); pg.wait_for_timeout(180); pg.keyboard.press("Escape"); pg.wait_for_timeout(100)
    s=st(pg)
    chk("R1","Inspect + collect all 8 artifacts across 5 locations", len(s["collected"])==8, s["collected"], env)
    chk("R2","CRD 3→0: 3 sources (purchase path, analytics, feedback) each charged exactly once; revisiting cart/checkout/summary is free", [c for _,c in crds]==[2,2,2,1,0] and s["crd"]==0, f"CRD read after opening each location={crds}; the purchase path (cart/checkout/summary) is ONE source charged once; final={s['crd']}", env)
    go(pg,"#/case-001/location/summary"); chk("R2b","Re-inspecting an already-opened source is free", st(pg)["crd"]==0 and pg.locator("[data-artifact]").count()==1, "", env)
    pg.reload(); pg.wait_for_timeout(500); s2=st(pg)
    chk("R6","Collected items, CRD and inspected sources persist after reload", s2["collected"]==s["collected"] and s2["crd"]==0, "", env)
    # R7 localisation
    go(pg,"#/case-001/location/feedback"); pg.locator("[data-artifact]").first.click(); pg.wait_for_timeout(250); dt=pg.locator("#inspect").inner_text()
    chk("R7","Drawer content localised (AR contains Arabic; EN has no Arabic) and no 'undefined'", (AR(dt) if lang=="ar" else not AR(dt)) and "undefined" not in dt, dt[:60].replace("\n"," "), env)
    pg.keyboard.press("Escape")
    chk("R9","No console errors in resources flow", not pg.errs, pg.errs, env); b.close()
  # Leave / Remove / zero-CRD / keyboard (desktop EN and AR)
  for env,lang in [("desktop-EN","en"),("desktop-AR","ar")]:
    b,pg=start(p,lang=lang)
    go(pg,"#/case-001/location/feedback"); pg.locator("[data-artifact]").nth(1).click(); pg.wait_for_timeout(200); pg.locator('[data-act="leave"]').click(); pg.wait_for_timeout(200)
    s=st(pg); chk("R4","Leave: item recorded as dismissed and not collected", "rh-typography" in s["dismissed"] and "rh-typography" not in s["collected"], f"dismissed={s['dismissed']}", env)
    pg.keyboard.press("Escape")
    pg.locator("[data-artifact]").nth(0).click(); pg.wait_for_timeout(200); pg.locator('[data-act="collect"]').click(); pg.wait_for_timeout(200); pg.keyboard.press("Escape")
    place_all(pg); pg.wait_for_timeout(100)
    placed=st(pg)["placed"]; 
    if len(placed)>=2: connect_ui(pg,placed[0],placed[1],"some note")
    first=placed[0]
    # find where first lives and remove from inventory via the drawer
    go(pg,"#/case-001/location/feedback"); pg.locator("[data-artifact]").nth(0).click(); pg.wait_for_timeout(200); pg.locator('[data-act="remove"]').click(); pg.wait_for_timeout(250)
    s=st(pg); chk("R5","Remove from inventory deletes item, its board placement and its connections", "ev-feedback" not in s["collected"] and "ev-feedback" not in s["placed"] and all("ev-feedback" not in (c["a"],c["b"]) for c in s["connections"]), f"collected={s['collected']} placed={s['placed']}", env)
    b.close()
    b,pg=start(p,lang=lang)
    go(pg,"#/case-001/location/analytics"); pg.locator("[data-artifact]").first.focus(); pg.keyboard.press("Enter"); pg.wait_for_timeout(250)
    opened=pg.locator("#inspect:visible").count()==1
    pg.locator('[data-act="collect"]').focus(); pg.keyboard.press("Enter"); pg.wait_for_timeout(250); pg.keyboard.press("Escape"); pg.wait_for_timeout(200)
    chk("R8","Keyboard-only: open artifact (Enter), collect (Enter), close (Esc)", opened and "ev-analytics" in st(pg)["collected"] and pg.locator("#inspect:visible").count()==0, "", env)
    b.close()
    # R3 zero-CRD edge (state SEEDED: crd=0 with nothing inspected; cannot arise in normal play with 3 sources/3 CRD)
    b,pg=start(p,lang=lang)
    go(pg,"#/case-001/baseline"); pg.fill("#baseline-note","x"); pg.wait_for_timeout(300)
    s=st(pg); s["crd"]=0; pg.evaluate("v=>localStorage.setItem('dq.case001',JSON.stringify(v))", s); pg.reload(); pg.wait_for_timeout(500)
    go(pg,"#/case-001/location/summary"); after=st(pg)
    blocked = after["crd"]==0 and not after["inspectedSources"].get("summary")
    go(pg,"#/case-001/board"); board_ok = pg.locator("#board-canvas").count()==1
    go(pg,"#/case-001/hypothesis"); hyp_reach = pg.evaluate("location.hash")=="#/case-001/hypothesis"
    chk("R3","0 CRD (SEEDED state): uninspected paid source is not opened/charged; Board and Hypothesis routes remain reachable ('credits constrain discovery, not reasoning')", blocked and board_ok and hyp_reach, f"inspectedSources={after['inspectedSources']} crd={after['crd']}", env)
    b.close()

json.dump(RESULTS, open("results_suite3_resources.json","w"), indent=1)
print("\nsuite3-resources:", sum(r["result"]=="PASS" for r in RESULTS), "pass /", len(RESULTS))
for r in RESULTS:
    if r["result"]=="FAIL": print("FAIL",r["id"],r["env"],str(r["detail"])[:160])
