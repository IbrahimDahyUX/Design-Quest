from dq import *
J="""()=>[...document.querySelectorAll('main button,main input,main select,main textarea,main a')].filter(e=>e.offsetParent).map(e=>e.tagName[0]+':'+(Object.keys(e.dataset).map(k=>k+'='+e.dataset[k]).join(',')||e.id||e.name||e.getAttribute('href')||'')+'|'+(e.disabled?'DIS':'')+'|'+(e.innerText||e.placeholder||'').trim().slice(0,34).replace(/\\n/g,' '))"""
LOCS = ["cart","checkout","summary","analytics","feedback"]
def collect_all(pg, which=None):
    for loc in LOCS:
        go(pg, "#/case-001/location/"+loc)
        for i in range(pg.locator("[data-artifact]").count()):
            a = pg.locator("[data-artifact]").nth(i)
            if which and a.get_attribute("data-artifact") not in which: continue
            a.click(); pg.wait_for_timeout(200)
            if pg.locator('[data-act="collect"]').count(): pg.locator('[data-act="collect"]').first.click(); pg.wait_for_timeout(200)
            pg.keyboard.press("Escape"); pg.wait_for_timeout(120)
def place_all(pg, n=None):
    go(pg, "#/case-001/board")
    k = 0
    while pg.locator("[data-place]").count() and (n is None or k < n):
        pg.locator("[data-place]").first.click(); pg.wait_for_timeout(90); k += 1
def connect_ui(pg, a, b_, note=None, idx=0):
    pg.click('[data-mode="connect"]')
    pg.locator(f'[data-node-body="{a}"]').click(); pg.locator(f'[data-node-body="{b_}"]').click(); pg.wait_for_timeout(200)
    if note is not None:
        n = pg.locator(f'[data-conn-note="{idx}"]'); n.fill(note); n.blur(); pg.wait_for_timeout(150)
if __name__ == "__main__":
    with sync_playwright() as p:
        b, pg = start(p)
        go(pg, "#/case-001"); pg.click('a:has-text("BEGIN INVESTIGATION")'); pg.wait_for_timeout(300)
        pg.fill("#baseline-note", "Probably the price"); pg.click("[data-ihypo=A]"); pg.click('a:has-text("ENTER INVESTIGATION")'); pg.wait_for_timeout(400)
        print(pg.evaluate("location.hash"))
        collect_all(pg); place_all(pg)
        print("BOARD", pg.evaluate(J))
        # try continue with no connection
        pg.click("[data-board-next]"); pg.wait_for_timeout(300); print("after click no-conn:", pg.evaluate("location.hash"), pg.locator("#board-req").inner_text(), "|", pg.locator("#board-msg").inner_text())
        connect_ui(pg, "ev-summary", "ev-analytics", "Late cost; exits follow")
        print("REQ", pg.locator("#board-req").inner_text())
        pg.click("[data-board-next]"); pg.wait_for_timeout(400); print(pg.evaluate("location.hash"))
        print("HYP", pg.evaluate(J))
        pg.click("[data-hypo=A]")
        for i in ["ev-summary","ev-analytics","ev-feedback"]: pg.click(f"[data-support={i}]")
        pg.locator("#hyp-cta .btn").first.click(); pg.wait_for_timeout(400); print(pg.evaluate("location.hash"))
        print("CHECK", pg.evaluate(J))
        print(pg.errs)
        b.close()

def prim(pg):
    pg.evaluate("()=>{const b=[...document.querySelectorAll('.screen-case button, .screen-case a.btn')].filter(e=>e.offsetParent&&!e.closest('header')&&!e.classList.contains('btn--ghost')&&!e.classList.contains('btn--sm'));b[b.length-1].click()}")
def walk_lab(pg):
    n = pg.locator("[data-lab-step]").count()
    for i in range(n): pg.locator("[data-lab-step]").nth(i).click(); pg.wait_for_timeout(110)
    return n
def to_check(pg):
    collect_all(pg); place_all(pg); connect_ui(pg, "ev-summary", "ev-analytics", "Late cost; exits follow")
    pg.click("[data-board-next]"); pg.wait_for_timeout(300)
    pg.click("[data-hypo=A]")
    for i in ["ev-summary", "ev-analytics", "ev-feedback"]: pg.click(f"[data-support={i}]")
    pg.locator("#hyp-cta .btn").first.click(); pg.wait_for_timeout(300)
def to_intervention(pg):
    to_check(pg)
    pg.click("[data-check=chain]"); pg.fill("#check-note", "Late cost links to exits")
    pg.locator("main button:not([data-check]):not(.btn--ghost)").last.click(); pg.wait_for_timeout(450)
    pg.locator('a[href="#/case-001/intervention"]').first.click(); pg.wait_for_timeout(400)
def to_evaluation(pg, opt="earlier-total"):
    to_intervention(pg)
    pg.click(f"[data-int={opt}]"); pg.wait_for_timeout(150); walk_lab(pg)
    prim(pg); pg.wait_for_timeout(450)

def do_transfer(pg, ev=("abandon","complaints"), approach="investigate"):
    go(pg, "#/case-001/transfer")
    for e in ev: pg.click(f"[data-tev={e}]")
    pg.fill("#transfer-note", "I checked the evidence first."); pg.click(f"[data-approach={approach}]")
    walk_lab(pg); prim(pg); pg.wait_for_timeout(450)

def finish(pg):
    """Reflection -> Summary -> Complete using real clicks. Returns list of hashes visited."""
    seen = []
    pg.locator('a[href="#/case-001/reflection"]').first.click(); pg.wait_for_timeout(400); seen.append(pg.evaluate("location.hash"))
    for k in range(1, 5): pg.fill(f"#refl-q{k}", f"answer {k}")
    pg.wait_for_timeout(150)
    pg.locator('a[href="#/case-001/summary"]').first.click(); pg.wait_for_timeout(450); seen.append(pg.evaluate("location.hash"))
    return seen
