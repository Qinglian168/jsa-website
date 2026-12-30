#!/usr/bin/env python3
"""
Live audit of every published JSA Solution article (https://jsasolution.com/events-news/<slug>).

Checks what actually went out to visitors and search engines, not just local source:
  - HTTP 200
  - >= 50 distinct product-relevant keywords in the <article> body (same vocabulary
    and counting rules as scripts/audit-article-seo.py)
  - <= 6% 12-word shingle overlap with any other live article (originality)
  - quotation / contact CTA present
  - TechArticle/NewsArticle + FAQPage + BreadcrumbList JSON-LD
  - 7 FAQ questions, visible inline <figure>, canonical, meta description <= 165 chars
  - zero CJK characters

Requires network access through the local Clash proxy (127.0.0.1:7897) on this machine.
    python3 scripts/audit-live-articles.py [--min-keywords 50] [--json report.json]
"""

import argparse
import html
import importlib.util
import json
import os
import re
import sys
import urllib.request
from concurrent.futures import ThreadPoolExecutor

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA_TS = os.path.join(ROOT, "src", "lib", "admin", "data.ts")
BASE = "https://jsasolution.com/events-news/"
PROXY = "http://127.0.0.1:7897"

# Reuse the exact vocabulary and shingle logic from the source-level gate.
spec = importlib.util.spec_from_file_location(
    "audit_article_seo", os.path.join(ROOT, "scripts", "audit-article-seo.py"))
seo = importlib.util.module_from_spec(spec)
spec.loader.exec_module(seo)
VOCAB = seo.extract_vocabulary()


def get_slugs():
    text = open(DATA_TS, encoding="utf-8").read()
    start = text.index("INITIAL_NEWS")
    end = text.find("export const", start + 1)
    block = text[start:end if end > 0 else len(text)]
    return re.findall(r'slug:\s*"([a-z0-9-]+)"', block)


def fetch(slug):
    opener = urllib.request.build_opener(
        urllib.request.ProxyHandler({"http": PROXY, "https": PROXY}))
    req = urllib.request.Request(BASE + slug, headers={
        "User-Agent": "Mozilla/5.0 (compatible; JSA-SiteAudit/1.0)",
        "Cache-Control": "no-cache",
    })
    try:
        with opener.open(req, timeout=35) as r:
            return r.status, r.read().decode("utf-8", errors="ignore")
    except Exception as e:
        return 0, str(e)


def article_body(page):
    m = re.search(r"<article\b[^>]*>(.*?)</article>", page, flags=re.S | re.I)
    s = m.group(1) if m else ""
    s = re.sub(r"<script[\s\S]*?</script>", " ", s, flags=re.I)
    s = re.sub(r"<style[\s\S]*?</style>", " ", s, flags=re.I)
    s = re.sub(r"<[^>]+>", " ", s)
    return html.unescape(re.sub(r"\s+", " ", s))


def count_keywords(body):
    low = body.lower()
    found = []
    for term in VOCAB:
        pat = r"(?<![a-z0-9])" + re.escape(term.lower()).replace(r"\ ", r"\s+") + r"(?![a-z0-9])"
        if re.search(pat, low):
            found.append(term)
    return found


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--min-keywords", type=int, default=50)
    ap.add_argument("--max-overlap", type=float, default=0.06)
    ap.add_argument("--json", help="write full report to this path")
    args = ap.parse_args()

    slugs = get_slugs()
    print(f"Fetching {len(slugs)} live articles via {PROXY} ...\n", flush=True)
    with ThreadPoolExecutor(max_workers=5) as ex:
        results = dict(zip(slugs, ex.map(fetch, slugs)))

    data = {}
    for slug, (status, page) in results.items():
        if status != 200:
            data[slug] = {"status": status, "error": page[:200]}
            continue
        body = article_body(page)
        art_html = re.search(r"<article\b[^>]*>(.*?)</article>", page, flags=re.S | re.I)
        art_html = art_html.group(1) if art_html else ""
        kws = count_keywords(body)
        types = set(re.findall(r'"@type"\s*:\s*"([A-Za-z]+)"', page))
        desc = re.search(r'<meta name="description" content="([^"]*)"', page)
        canonical = re.search(r'<link rel="canonical" href="([^"]*)"', page)
        data[slug] = {
            "status": status,
            "keywords": len(kws),
            "keyword_list": kws,
            "shingles": seo.shingles(body),
            "cta": bool(re.search(r'href="/contact"|Request a Quotation|Request a Quote|Contact JSA|Get a Quote', art_html, re.I)),
            "jsonld": {
                "article": bool(types & {"TechArticle", "NewsArticle", "Article"}),
                "faq": "FAQPage" in types,
                "breadcrumb": "BreadcrumbList" in types,
            },
            "faq_questions": len(re.findall(r'"@type"\s*:\s*"Question"', page)),
            "figures": len(re.findall(r"<figure\b", page, flags=re.I)),
            "cjk": len(re.findall(r"[一-鿿]", body)),
            "desc_len": len(html.unescape(desc.group(1))) if desc else 0,
            "canonical": bool(canonical and BASE + slug in canonical.group(1)),
            "bytes": len(page.encode("utf-8")),
        }

    ok_slugs = [s for s, d in data.items() if d.get("status") == 200]
    for s in ok_slugs:
        best, with_s = 0.0, ""
        mine = data[s]["shingles"]
        for q in ok_slugs:
            if q == s or not mine:
                continue
            ov = len(mine & data[q]["shingles"]) / len(mine)
            if ov > best:
                best, with_s = ov, q
        data[s]["overlap"] = best
        data[s]["overlap_with"] = with_s

    print(f"{'ARTICLE':<62} {'HTTP':>4} {'KW':>4} {'OVLP':>6} {'CTA':>4} {'LD':>4} {'FAQ':>4} {'FIG':>4} {'CJK':>4} {'DESC':>5}")
    print("-" * 108)
    passed = []
    failed = []
    for s in slugs:
        d = data[s]
        if d.get("status") != 200:
            print(f"{s[:62]:<62} {d['status']:>4}  ERROR {d.get('error','')[:60]}")
            failed.append(s)
            continue
        ld = sum(d["jsonld"].values())
        issues = []
        if d["keywords"] < args.min_keywords:
            issues.append(f"keywords {d['keywords']}<{args.min_keywords}")
        if d["overlap"] > args.max_overlap:
            issues.append(f"overlap {d['overlap']:.1%}")
        if not d["cta"]:
            issues.append("no CTA")
        if ld < 3:
            issues.append(f"JSON-LD {ld}/3")
        if d["faq_questions"] < 7:
            issues.append(f"FAQ {d['faq_questions']}")
        if d["figures"] < 1:
            issues.append("no figure")
        if d["cjk"]:
            issues.append(f"CJK {d['cjk']}")
        if d["desc_len"] > 165:
            issues.append(f"desc {d['desc_len']}")
        if not d["canonical"]:
            issues.append("canonical")
        flag = "OK" if not issues else "!!"
        print(f"{s[:62]:<62} {d['status']:>4} {d['keywords']:>4} {d['overlap']:>5.1%} "
              f"{'OK' if d['cta'] else 'NO':>4} {ld:>2}/3 {d['faq_questions']:>4} "
              f"{d['figures']:>4} {d['cjk']:>4} {d['desc_len']:>5}  {flag}")
        for i in issues:
            print(f"    ! {i}")
        (passed if not issues else failed).append(s)

    print("-" * 108)
    print(f"TOTAL {len(slugs)} | PASS {len(passed)} | FAIL {len(failed)}")
    if args.json:
        clean = {s: {k: v for k, v in d.items() if k not in ("shingles", "keyword_list")}
                 for s, d in data.items()}
        with open(args.json, "w", encoding="utf-8") as f:
            json.dump(clean, f, ensure_ascii=False, indent=2)
        print("Report written:", args.json)
    return 1 if failed else 0


if __name__ == "__main__":
    sys.exit(main())
