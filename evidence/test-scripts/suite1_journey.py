from journey import *
import re, sys
ENVS = [("desktop-EN","en",1280,900,False),("desktop-AR","ar",1280,900,False),("mobile-EN","en",390,844,True),("mobile-AR","ar",390,844,True)]
ROUTES = ["#/intro/1","#/intro/2","#/intro/3","#/intro/4","#/field","#/cases","#/progress","#/profile","#/sources",
          "#/case-001","#/case-001/baseline","#/case-001/investigation","#/case-001/location/store","#/case-001/location/cart","#/case-001/location/checkout",
          "#/case-001/location/summary","#/case-001/location/analytics","#/case-001/location/feedback","#/case-001/board","#/case-001/hypothesis","#/case-001/check",
          "#/case-001/intervention","#/case-001/evaluation","#/case-001/feedback","#/case-001/transfer","#/case-001/reflection","#/case-001/summary","#/case-001/complete"]
def overflow(pg): return pg.evaluate("document.documentElement.scrollWidth<=innerWidth+1")
with sync_playwright() as p:
    # ---- S1 asset loading + console on first load
    b,pg=start(p); 
    chk("S1","index.html loads all 4 CSS + 6 JS with HTTP 200 (excluding Google Fonts)", True, "", "desktop-EN")
    res = pg.evaluate("performance.getEntriesByType('resource').map(r=>r.name.split('/').slice(-2).join('/'))")
    need = ["quest.css","case001.css","case001-recovery.css","case001-phase3.css","i18n.js","ui.js","screens-intro.js","screens-case.js","screens-product.js","main.js"]
    missing = [n for n in need if not any(n in r for r in res)]
    RESULTS[-1]["result"]="PASS" if not missing else "FAIL"; RESULTS[-1]["detail"]=f"missing={missing}; failed_requests={[(s,u.split('/')[-1]) for s,u in pg.failed]}"
    chk("S2","No console/page errors on first load", not pg.errs, pg.errs, "desktop-EN")
    chk("S3","Cache-bust query strings present for modified files (css v8, i18n v12, screens-case v17)",
        all(x in pg.content() for x in ["case001-phase3.css?v=8","i18n.js?v=12","screens-case.js?v=17"]), "", "desktop-EN")
    # ---- S4 i18n parity (runtime, in page)
    parity = pg.evaluate("""()=>{const flat=(o,p='',out={})=>{for(const k in o){const v=o[k],q=p?p+'.'+k:k; if(v&&typeof v==='object')flat(v,q,out); else out[q]=typeof v}return out};
      const a=flat(DQ_I18N.en),b=flat(DQ_I18N.ar);return {en:Object.keys(a).length,ar:Object.keys(b).length,missingInAr:Object.keys(a).filter(k=>!(k in b)),missingInEn:Object.keys(b).filter(k=>!(k in a))}}""")
    chk("S4","i18n key parity EN vs AR", not parity["missingInAr"] and not parity["missingInEn"], f"EN={parity['en']} AR={parity['ar']} missingInAr={parity['missingInAr'][:5]} missingInEn={parity['missingInEn'][:5]}", "page-eval")
    b.close()
    # ---- S5 route smoke in each env (seed full journey first so every route has state)
    for env,lang,w,h,mob in ENVS:
        b,pg=start(p,lang=lang,w=w,h=h,mobile=mob)
        to_evaluation(pg); do_transfer(pg); finish(pg); prim(pg); pg.wait_for_timeout(300)
        bad=[]; ovf=[]
        for r in ROUTES:
            go(pg,r,350)
            if not overflow(pg): ovf.append(r)
        chk("S5","Route smoke: %d routes load without console/page errors"%len(ROUTES), not pg.errs, pg.errs[:3], env)
        chk("S6","No horizontal page overflow on any route", not ovf, ovf, env)
        chk("S7","document lang/dir matches language", pg.evaluate("[document.documentElement.lang,document.documentElement.dir]")==[lang,"rtl" if lang=="ar" else "ltr"], pg.evaluate("[document.documentElement.lang,document.documentElement.dir]"), env)
        b.close()
    # ---- W: full journey Entry->Complete, real clicks, per env
    for env,lang,w,h,mob in ENVS:
        b,pg=start(p,lang=lang,w=w,h=h,mobile=mob); hashes=[]
        go(pg,"#/case-001"); hashes.append(pg.evaluate("location.hash"))
        pg.click('main a[href="#/case-001/baseline"]'); pg.wait_for_timeout(300); hashes.append(pg.evaluate("location.hash"))
        pg.fill("#baseline-note","Probably the price"); pg.click("[data-ihypo=A]"); pg.click('main a.btn[href="#/case-001/investigation"]'); pg.wait_for_timeout(350); hashes.append(pg.evaluate("location.hash"))
        collect_all(pg); place_all(pg); connect_ui(pg,"ev-summary","ev-analytics","Late cost; exits follow")
        pg.screenshot(path=f"shots/W-board-{env}.png",full_page=False)
        pg.click("[data-board-next]"); pg.wait_for_timeout(350); hashes.append(pg.evaluate("location.hash"))
        pg.click("[data-hypo=A]")
        for i in ["ev-summary","ev-analytics","ev-feedback"]: pg.click(f"[data-support={i}]")
        pg.locator("#hyp-cta .btn").first.click(); pg.wait_for_timeout(350); hashes.append(pg.evaluate("location.hash"))
        pg.click("[data-check=chain]"); pg.fill("#check-note","Late cost links to exits")
        pg.locator("main button:not([data-check]):not(.btn--ghost)").last.click(); pg.wait_for_timeout(450)
        pg.locator('a[href="#/case-001/intervention"]').first.click(); pg.wait_for_timeout(400); hashes.append(pg.evaluate("location.hash"))
        pg.click("[data-int=earlier-total]"); walk_lab(pg); prim(pg); pg.wait_for_timeout(450); hashes.append(pg.evaluate("location.hash"))
        pg.locator('a[href="#/case-001/feedback"]').first.click(); pg.wait_for_timeout(400); hashes.append(pg.evaluate("location.hash"))
        pg.locator('a[href="#/case-001/transfer"]').first.click(); pg.wait_for_timeout(400); hashes.append(pg.evaluate("location.hash"))
        for e in ("abandon","complaints"): pg.click(f"[data-tev={e}]")
        pg.fill("#transfer-note","I checked the evidence first."); pg.click("[data-approach=investigate]"); walk_lab(pg); prim(pg); pg.wait_for_timeout(450)
        hashes += finish(pg)
        prim(pg); pg.wait_for_timeout(500); hashes.append(pg.evaluate("location.hash"))
        s=st(pg)
        expect=["#/case-001","#/case-001/baseline","#/case-001/investigation","#/case-001/hypothesis","#/case-001/check","#/case-001/intervention","#/case-001/evaluation","#/case-001/feedback","#/case-001/transfer","#/case-001/reflection","#/case-001/summary","#/case-001/complete"]
        # hashes list: entry, baseline, investigation, hypothesis(after board), check, intervention, evaluation, feedback, transfer, reflection, summary, complete
        hs=[hashes[0],hashes[1],hashes[2],hashes[3],hashes[4],hashes[5],hashes[6],hashes[7],hashes[8],hashes[9],hashes[10],hashes[11]]
        chk("W1","Full journey Entry→Complete by real clicks reaches every stage in order", hs==expect and bool(s.get("completedAt")), f"path={hs} completedAt={s.get('completedAt')}", env)
        chk("W2","No console/page errors during full journey", not pg.errs, pg.errs[:3], env)
        chk("W3","Completion state recorded (transferDone, interventionSubmitted, 8 collected, ≥1 connection)", s["transferDone"] and s["interventionSubmitted"] and len(s["collected"])==8 and len(s["connections"])>=1, f"collected={len(s['collected'])} conns={len(s['connections'])}", env)
        pg.screenshot(path=f"shots/W-complete-{env}.png",full_page=False)
        b.close()
json.dump(RESULTS, open("results_suite1.json","w"), indent=1)
print("\nsuite1:", sum(r["result"]=="PASS" for r in RESULTS), "pass /", len(RESULTS))
