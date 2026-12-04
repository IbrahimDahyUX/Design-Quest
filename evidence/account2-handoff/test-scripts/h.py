from playwright.sync_api import sync_playwright
import subprocess,time,atexit,os
_srv=subprocess.Popen(['python3','-m','http.server','8765','--directory','/home/claude/app'],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
atexit.register(_srv.kill); time.sleep(1)
BASE='http://localhost:8765/index.html'
def start(p,lang='en',w=1280,h=900,mobile=False):
    b=p.chromium.launch()
    ctx=b.new_context(viewport={'width':w,'height':h},has_touch=mobile,is_mobile=mobile)
    ctx.add_init_script("if(!sessionStorage.getItem('_i')){sessionStorage.setItem('_i','1');localStorage.clear();localStorage.setItem('dq.lang','%s');localStorage.setItem('dq.session',JSON.stringify({mode:'guest'}));}"%lang)
    pg=ctx.new_page(); pg.errs=[]
    pg.on('console',lambda m: pg.errs.append(m.text) if m.type=='error' and 'ERR_NAME' not in m.text else None)
    pg.on('pageerror',lambda e: pg.errs.append('PAGEERR '+str(e)))
    pg.goto(BASE); pg.wait_for_timeout(300)
    return b,pg
def go(pg,h):
    pg.evaluate("h=>location.hash=h",h); pg.wait_for_timeout(500)
def st(pg): return pg.evaluate("()=>JSON.parse(localStorage.getItem('dq.case001')||'null')")
