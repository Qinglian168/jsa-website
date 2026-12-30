#!/usr/bin/env python3
"""
SEO hygiene scan over the static export in out/ (run after `npm run build`).

Reports duplicate titles, missing title/description/canonical, h1 count
anomalies, images without alt text, titles/descriptions beyond search
snippet length, and the diff between built pages and public/sitemap.xml.

    npm run build && python3 scripts/seo-hygiene.py

Note: length checks are measured on rendered HTML, so entity escaping
(&amp;, &#x27;) adds a few characters; treat +5 chars as noise.
"""
import os
import re
from collections import defaultdict

ROOT = "/Users/macbook/WorkBuddy/2026-06-16-12-35-06/jsa-website"
OUT = os.path.join(ROOT, "out")
SITEMAP = os.path.join(ROOT, "public", "sitemap.xml")

title_re = re.compile(r"<title[^>]*>(.*?)</title>", re.S)
desc_re = re.compile(r'<meta name="description" content="(.*?)"', re.S)
canon_re = re.compile(r'<link rel="canonical" href="(.*?)"')
robots_re = re.compile(r'<meta name="robots" content="(.*?)"')
h1_re = re.compile(r"<h1[^>]*>(.*?)</h1>", re.S)
img_re = re.compile(r"<img\b[^>]*>", re.S)
alt_re = re.compile(r'\balt="([^"]*)"')

pages = {}
for dirpath, dirnames, filenames in os.walk(OUT):
    if os.path.basename(dirpath) == "admin" or "/admin/" in dirpath:
        continue
    for fn in filenames:
        if not fn.endswith(".html"):
            continue
        if fn == "admin.html":
            continue
        p = os.path.join(dirpath, fn)
        rel = "/" + os.path.relpath(p, OUT).replace("\\", "/")
        url = rel[: -len(".html")]
        if url.endswith("/index"):
            url = url[: -len("index")]
        html = open(p, encoding="utf-8", errors="ignore").read()
        t = title_re.search(html)
        d = desc_re.search(html)
        c = canon_re.search(html)
        r = robots_re.search(html)
        h1s = [re.sub("<[^>]+>", "", x).strip() for x in h1_re.findall(html)]
        imgs = img_re.findall(html)
        noalt = [i for i in imgs if not alt_re.search(i) or alt_re.search(i).group(1) == ""]
        pages[url] = {
            "title": t.group(1).strip() if t else "",
            "desc": d.group(1).strip() if d else "",
            "canon": c.group(1) if c else "",
            "robots": r.group(1) if r else "",
            "h1s": h1s,
            "imgs": len(imgs),
            "noalt": len(noalt),
        }

print(f"扫描页面数: {len(pages)}")

titles = defaultdict(list)
descs = defaultdict(list)
for u, v in pages.items():
    if v["title"]:
        titles[v["title"]].append(u)
    if v["desc"]:
        descs[v["desc"]].append(u)

print("\n--- 重复 title ---")
dup_t = {k: v for k, v in titles.items() if len(v) > 1}
for k, v in dup_t.items():
    print(f"  {k[:80]}")
    for u in v:
        print(f"      {u}")
print(f"  共 {len(dup_t)} 组")

print("\n--- 缺失 title / desc / canonical ---")
for u, v in sorted(pages.items()):
    miss = [k for k in ("title", "desc", "canon") if not v[k]]
    if miss:
        print(f"  {u}: 缺 {','.join(miss)}")

print("\n--- h1 数量异常 ---")
for u, v in sorted(pages.items()):
    if len(v["h1s"]) != 1:
        print(f"  {u}: h1={len(v['h1s'])}  {'|'.join(x[:40] for x in v['h1s'][:3])}")

print("\n--- 图片缺 alt ---")
tot = 0
for u, v in sorted(pages.items()):
    if v["noalt"]:
        tot += v["noalt"]
        print(f"  {u}: {v['noalt']}/{v['imgs']} 张无 alt")
print(f"  合计 {tot} 张")

print("\n--- 过长的 title (>65) ---")
for u, v in sorted(pages.items()):
    if len(v["title"]) > 65:
        print(f"  {u}: {len(v['title'])} chars - {v['title'][:80]}")

print("\n--- 过短/过长的 description ---")
for u, v in sorted(pages.items()):
    n = len(v["desc"])
    if n == 0:
        continue
    if n < 70 or n > 165:
        print(f"  {u}: {n} chars")

# sitemap vs built
sm = open(SITEMAP, encoding="utf-8").read()
sm_urls = set(re.findall(r"<loc>https://jsasolution\.com(.*?)</loc>", sm))
sm_urls = {u.rstrip("/") or "/" for u in sm_urls}
built = {u for u in pages if not u.startswith("/admin")}
orphans = sorted(built - sm_urls)
missing = sorted(sm_urls - built)
print(f"\n--- sitemap: {len(sm_urls)} 条 ---")
print(f"在产物中但未进 sitemap ({len(orphans)}):")
for u in orphans:
    print(f"  {u}")
print(f"在 sitemap 但产物中不存在 ({len(missing)}):")
for u in missing:
    print(f"  {u}")
