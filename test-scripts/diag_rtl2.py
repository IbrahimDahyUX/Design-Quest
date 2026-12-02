from journey import *
# Confirm the claim directly: pressing the × button (top-left in RTL) does not drag; pressing the title does.
with sync_playwright() as p:
    b,pg=start(p,lang="ar"); collect_all(pg); go(pg,"#/case-001/board")
    for i in range(8): pg.locator("[data-place]").first.click(); pg.wait_for_timeout(60)
    x=pg.locator('[data-node="ev-cart"] [data-node-remove]'); x.scroll_into_view_if_needed(); xb=x.bounding_box(); nbx=pg.locator('[data-node="ev-cart"]').bounding_box()
    print("AR: node box",{k:round(v) for k,v in nbx.items()},"× button box",{k:round(v) for k,v in xb.items()}, "→ × is at the node's", "LEFT" if xb["x"]<nbx["x"]+nbx["width"]/2 else "RIGHT")
    b.close()
with sync_playwright() as p:
    b,pg=start(p,lang="en"); collect_all(pg); go(pg,"#/case-001/board")
    for i in range(8): pg.locator("[data-place]").first.click(); pg.wait_for_timeout(60)
    x=pg.locator('[data-node="ev-cart"] [data-node-remove]'); x.scroll_into_view_if_needed(); xb=x.bounding_box(); nbx=pg.locator('[data-node="ev-cart"]').bounding_box()
    print("EN: × is at the node's", "LEFT" if xb["x"]<nbx["x"]+nbx["width"]/2 else "RIGHT")
    b.close()
