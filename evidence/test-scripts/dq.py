"""Design Quest merge-verification harness (Playwright / headless Chromium)."""
from playwright.sync_api import sync_playwright
import json, time, subprocess, atexit, os
APP_DIR = os.environ.get("DQ_APP", os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "app")))
_srv = subprocess.Popen(["python3", "-m", "http.server", "4173", "--directory", APP_DIR], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
atexit.register(_srv.kill); time.sleep(1)
BASE = "http://localhost:4173/index.html"
SESSION = {"mode": "local", "name": "Tester", "email": "t@example.com"}

def start(p, lang="en", w=1280, h=900, mobile=False, fresh=True):
    b = p.chromium.launch()
    ctx = b.new_context(viewport={"width": w, "height": h}, has_touch=mobile, is_mobile=mobile)
    init = ("if(!sessionStorage.getItem('_i')){sessionStorage.setItem('_i','1');"
            "localStorage.clear();localStorage.setItem('dq.lang','%s');"
            "localStorage.setItem('dq.session',JSON.stringify(%s));}") % (lang, json.dumps(SESSION))
    if fresh: ctx.add_init_script(init)
    pg = ctx.new_page()
    pg.errs = []; pg.failed = []
    pg.known404 = []
    def _con(m):
        if m.type != "error": return
        u = (m.location or {}).get("url", "")
        if "fonts.g" in u or "fonts.g" in m.text or "ERR_NAME_NOT_RESOLVED" in m.text or "ERR_INTERNET" in m.text: return
        if "/assets/case001/" in u:   # known, pre-existing: assets/ folder absent in Account 1 baseline ("ASSET MISSING" markers by design)
            pg.known404.append(u.split("/")[-1]); return
        pg.errs.append(m.text + " @ " + u)
    pg.on("console", _con)
    pg.on("pageerror", lambda e: pg.errs.append("PAGEERR " + str(e)))
    pg.on("response", lambda r: pg.failed.append((r.status, r.url)) if r.status >= 400 and "fonts.g" not in r.url else None)
    pg.goto(BASE); pg.wait_for_timeout(400)
    return b, pg

def go(pg, h, wait=450):
    pg.evaluate("h=>location.hash=h", h); pg.wait_for_timeout(wait)

def st(pg):
    return pg.evaluate("()=>JSON.parse(localStorage.getItem('dq.case001')||'null')")

RESULTS = []
def chk(tid, name, ok, extra="", env=""):
    RESULTS.append({"id": tid, "name": name, "result": "PASS" if ok else "FAIL", "detail": str(extra), "env": env})
    print(("PASS " if ok else "FAIL ") + tid + " " + name + ((" | " + str(extra)) if extra else ""))
    return ok
