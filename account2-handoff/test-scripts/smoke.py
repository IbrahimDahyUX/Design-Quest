from pw12 import *
out=[]
for lang in ['en','ar']:
  with sync_playwright() as p:
    b,pg=start(p,lang=lang); to_transfer(pg)
    for r in ['evaluation','feedback','transfer','reflection','summary','complete','board','intervention','hypothesis','location/cart','location/feedback']:
        go(pg,'#/case-001/'+r)
        h=pg.evaluate("location.hash"); n=len(pg.evaluate("document.body.innerText"))
        out.append(f"{lang} {r:18s} -> {h:32s} textlen={n}")
    out.append(f"{lang} console/page errors: {pg.errs}")
    b.close()
print("\n".join(out))
