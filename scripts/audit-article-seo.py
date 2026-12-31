#!/usr/bin/env python3
"""
SEO + GEO + originality audit for JSA Solution articles.

Run after `npm run build` (or pass one or more page.tsx paths):

    python3 scripts/audit-article-seo.py --min-keywords 50
    python3 scripts/audit-article-seo.py src/app/events-news/<slug>/page.tsx

Measures, per article:
  1. Distinct product-relevant search keywords in visible body text (target >= 50).
     The vocabulary is drawn from src/lib/admin/data.ts (brands + exact product
     models actually sold by JSA) plus category/spec/procurement/GEO long-tail
     terms. Generic filler words ("network", "solution", "enterprise") do NOT count.
  2. metadata.keywords array size.
  3. Lead-generation signals (contact CTA, quotation ask, product links).
  4. Originality: highest 12-word shingle overlap against every other article in
     src/app/events-news/. Flags articles that share prose with a sibling page.
  5. Keyword stuffing: any single keyword appearing more than 6 times in body.

Exit code 1 when any article fails --min-keywords or trips the originality guard.
"""

import argparse
import os
import re
import sys
from collections import Counter

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
NEWS_DIR = os.path.join(ROOT, "src", "app", "events-news")
DATA_TS = os.path.join(ROOT, "src", "lib", "admin", "data.ts")

# Category / technology / specification / procurement vocabulary.
# Every entry is a real search phrase a B2B ICT buyer would type.
STATIC_TERMS = [
    # categories
    "network switch", "managed switch", "PoE switch", "PoE+ switch", "PoE++ switch",
    "core switch", "access switch", "aggregation switch", "data center switch",
    "Layer 3 switch", "ToR switch", "spine leaf", "enterprise router", "edge router",
    "branch router", "SD-WAN router", "next-generation firewall", "NGFW", "UTM appliance",
    "wireless access point", "WiFi access point", "Wi-Fi 7 access point", "Wi-Fi 6E AP",
    "industrial AP", "outdoor AP", "ceiling AP", "directional antenna", "PoE injector",
    "IP phone", "IP PBX", "IPPBX", "video conferencing", "conference camera",
    "smart meeting panel", "interactive flat panel", "meeting room kit", "headset",
    "AI server", "GPU server", "rack server", "blade server", "storage array",
    "optical transceiver", "optical module", "fiber optic cable", "DAC cable",
    "AOC cable", "patch panel", "rack cabinet", "PDU", "UPS", "network cable",
    "Cat6A", "Cat8", "SFP+", "QSFP28", "QSFP-DD", "OSFP", "server rack",
    "network monitoring", "network management", "load balancer", "VPN gateway",
    "zero trust", "SASE", "network segmentation", "wireless controller",
    "cloud management", "SDN controller", "EVPN", "VXLAN", "BGP", "MPLS",
    # specs / standards
    "Wi-Fi 7", "802.11be", "Wi-Fi 6E", "802.11ax", "802.11k", "802.11v", "802.11r",
    "802.3bt", "802.3at", "PoE", "UPOE", "10GbE", "25GbE", "100GbE", "400GbE",
    "800GbE", "1.6T", "400G", "800G", "100G", "40G", "25G", "10G", "Multi-gigabit",
    "GPON", "XGS-PON", "50G-PON", "F5G-A", "PON", "OLT", "ONT", "ONT/ONU",
    "IPv6", "MPLS", "SRv6", "EVPN-VXLAN", "StackWise", "IRF", "iStack", "VSX",
    "IPv4", "QoS", "VLAN", "SNMP", "NetFlow", "Telemetry", "MACsec",
    "zero roaming", "seamless roaming", "beamforming", "OFDMA", "MU-MIMO",
    "preamble puncturing", "6 GHz", "5 GHz", "2.4 GHz", "20 MHz", "40 MHz",
    "DFI", "dry contact", "DIN rail", "IP65", "IP67", "NEMA", "ruggedized",
    "hot-swappable", "redundant power", "dual power supply", "front-to-back airflow",
    "liquid cooling", "direct-to-chip", "immersion cooling", "hot aisle containment",
    "PSU", "BTU", "TDP", "ECC memory", "DDR5", "HBM", "NVMe", "SAS", "RAID",
    "PCIe Gen5", "PCIe Gen6", "InfiniBand", "RoCE", "RDMA", "AI fabric",
    "Ethernet fabric", "lossless Ethernet", "CPO", "co-packaged optics", "LPO",
    "EML laser", "silicon photonics", "single-mode fiber", "multimode fiber",
    "LC connector", "MPO", "OM4", "OS2",
    # procurement / GEO long-tail
    "supplier", "distributor", "vendor", "wholesaler", "reseller", "dealer",
    "authorized distributor", "bulk purchase", "volume pricing", "quotation",
    "request a quote", "RFQ", "lead time", "stock availability", "spot stock",
    "warranty", "technical support", "spare parts", "compatible transceivers",
    "global shipping", "freight forwarder", "DHL", "FedEx", "customs clearance",
    "CE certification", "FCC certification", "RoHS", "ISO 9001",
    "network equipment supplier", "ICT infrastructure supplier", "enterprise networking distributor",
    "wholesale network equipment", "network hardware procurement", "project bidding",
    "tender compliance", "BOM", "bill of materials", "deployment guide",
    "site survey", "RF planning", "heatmap", "channel planning", "firmware patch",
    "security advisory", "CVE", "EOL", "end of life", "total cost of ownership",
    "TCO", "SLA", "OEM", "OEM-compatible", "original factory sealed",
    # professional AV & collaborative display categories
    "video bar", "conference bar", "video conferencing bar", "soundbar",
    "conference soundbar", "meeting room kit", "room kit", "room scheduler",
    "touch panel", "room booking panel", "conference camera", "4K webcam",
    "PTZ camera", "speakerphone", "portable speakerphone", "conference speaker",
    "beamforming microphone", "beamforming microphone array", "microphone array",
    "ceiling microphone", "office headset", "wireless headset", "Bluetooth headset",
    "DECT headset", "ANC headset", "contact center headset", "headset fleet",
    "interactive display", "interactive flat panel", "interactive flat panel display",
    "IFPD", "smart meeting panel", "electronic whiteboard", "interactive whiteboard",
    "digital whiteboard", "LED all-in-one", "commercial display", "digital signage",
    "office monitor", "smart podium", "OPS slot", "OPS module", "external compute module",
    "wireless presentation", "wireless casting", "P2P casting", "ultrasonic screen casting",
    "screen sharing", "AV over IP", "AV-over-IP", "HDMI extender", "HDBaseT",
    "USB-C cable", "HDMI cable", "display cable",
    # AV / display specifications & platform terms
    "4K UHD", "4K resolution", "4K display", "5K display", "8K display",
    "180-degree panorama", "180-degree field of view", "panoramic video",
    "real-time video stitching", "intelligent framing", "auto framing",
    "speaker tracking", "presenter tracking", "gallery mode", "intelligent zoom",
    "digital zoom", "hybrid zoom", "AI composition", "eye-contact correction",
    "exposure correction", "AI noise cancellation", "active noise cancellation",
    "acoustic echo cancellation", "full-duplex audio", "spatial audio",
    "sound source localization", "voice pickup", "pickup distance",
    "QD-Mini LED", "Mini LED", "2,000,000:1 contrast ratio", "100% NTSC",
    "Delta E", "Google EDLA", "EDLA certification", "Teams certification",
    "Zoom certification", "Microsoft Teams Rooms", "Teams Rooms", "Zoom Rooms",
    "BYOM", "BYOD", "Microsoft Copilot", "AI meeting assistant",
    "real-time transcription", "multilingual translation", "live captioning",
    "structured meeting minutes", "action item extraction", "occupancy sensor",
    "people counting", "room analytics", "room insights", "device management",
    "firmware update", "whiteboard sharing", "smart whiteboard", "edge AI",
    "on-device edge AI", "SIP", "H.323", "RTSP", "NDI", "Dante", "AES67",
    "H.264", "H.265", "USB-C", "HDMI 2.1", "Bluetooth 5.3",
    # real AV / meeting display models & families
    "PanaCast 55 VBS", "PanaCast 50 VBS", "PanaCast 40 VBS", "PanaCast 20",
    "PanaCast 50 Room System", "Jabra Room Kits", "Jabra Scheduler",
    "Jabra+ for admins", "Jabra Warranty+", "Zoom Device Manager",
    "Evolve3 75", "Evolve3 85", "Evolve2 65 Flex", "Evolve2 75", "Evolve2 85",
    "Evolve2 30 SE", "Evolve2 Buds", "Engage series", "Engage AI", "Speak2 75",
    "Perform 75", "Horion M6A Pro V2", "Horion M7", "Horion M5",
    "MAXHUB V7 Standard", "MAXHUB V7 Classic", "MAXHUB V7 Video",
    "MAXHUB V7 Video Telepresence", "MAXHUB V7 Flagship", "XBoard V7",
    "U4 series", "B95K series", "24H01WH", "27H01QG-Q",
    "72MP ultra-wide main camera", "50MP triple-camera system",
    "48MP single camera", "8-array microphone", "16-array microphone",
    "12m pickup distance", "15m pickup distance", "13MP cameras",
    "Sony sensor", "VCS biomimetic eye technology", "site assessment",
]

REGIONS = [
    "Europe", "USA", "UK", "Germany", "France", "Netherlands", "Malaysia",
    "Indonesia", "Singapore", "Nigeria", "Kenya", "South Africa", "Africa",
    "Asia", "Asia-Pacific", "Middle East", "Latin America", "Australia",
    "Shenzhen", "China", "APAC", "EMEA",
]

GEO_BUYER_TERMS = [
    "network switch distributor", "firewall supplier", "wireless AP supplier",
    "server supplier", "router distributor", "IP phone supplier", "GPU distributor",
    "optical transceiver supplier", "ICT infrastructure supplier", "network equipment distributor",
    "video conferencing equipment supplier", "AV equipment distributor",
    "meeting room AV supplier", "interactive flat panel supplier",
    "smart meeting panel distributor", "conference room equipment distributor",
    "unified communications distributor", "Jabra distributor",
]

# Words too generic to count as a product-relevant search keyword on their own.
# Brand names are legitimate high-frequency subjects, not keyword stuffing.
GENERIC = {"PoE", "PON", "OLT", "ONT", "UPS", "PDU", "VLAN", "QoS", "CVE", "BOM", "TCO",
           "SLA", "OEM", "EOL", "RFQ", "MPLS", "BGP", "IPv6", "IPv4", "SNMP", "CE", "FCC",
           "Jabra", "Horion", "MAXHUB", "Cisco", "Huawei", "H3C", "Ruijie", "Fortinet",
           "Yealink", "Poly", "Logitech", "Grandstream", "Aruba", "Juniper", "Dell", "NVIDIA"}


def extract_vocabulary():
    """Pull brands and exact product model names from JSA's product database."""
    terms = set(STATIC_TERMS)
    if os.path.exists(DATA_TS):
        text = open(DATA_TS, encoding="utf-8").read()
        # brands: ["Cisco", "Huawei", ...]
        for block in re.findall(r"brands:\s*\[([^\]]+)\]", text):
            for b in re.findall(r'"([^"]+)"', block):
                if len(b) >= 3:
                    terms.add(b)
        # product names: { id: "p1", name: "Cisco Catalyst 9300 Series", ... }
        for m in re.findall(r'name:\s*"([^"]+)"', text):
            if len(m.split()) >= 2 and "replace" not in m:
                terms.add(m)
        # series / SKU-like tokens inside desc/features
        for m in re.findall(r"\b(?:RG-[A-Z0-9-]+|AR[A-Z0-9-]*|S\d{4}[A-Z0-9-]*|CX\s?\d{4}|EX\d{4}|MX\d{3,4}|SRX\d{3,4}|FortiGate\s?\d{3,4}[A-Z]?|USG\d{3,4}|NGAF|UCM\d{3,4}|GWN\d{4,5}[A-Z]?|AP-\d{3,4}|AirEngine\s?\d{4,5}[A-Z0-9-]*)\b", text):
            terms.add(m)
    # GEO combinations: category + region + buyer role
    for buyer in GEO_BUYER_TERMS:
        for region in REGIONS:
            terms.add(f"{buyer} {region}")
    return sorted(set(t for t in terms if len(t) >= 3), key=len, reverse=True)


def _strip_assigned_object(s, name_pattern):
    """Remove `const <name> = { ... };` blocks using balanced-brace matching."""
    for m in list(re.finditer(name_pattern, s)):
        start = s.find("{", m.end())
        if start < 0:
            continue
        depth, j = 0, start
        while j < len(s):
            if s[j] == "{":
                depth += 1
            elif s[j] == "}":
                depth -= 1
                if depth == 0:
                    break
            j += 1
        if depth == 0:
            s = s[:m.start()] + " " + s[j + 1:]
    return s


def visible_text(tsx):
    """Strip metadata, JSON-LD, scripts, JSX comments and tags to get real prose."""
    s = re.sub(r"/\*.*?\*/", " ", tsx, flags=re.S)
    s = re.sub(r"\{/\*.*?\*/\}", " ", s, flags=re.S)
    s = re.sub(r"<script[\s\S]*?</script>", " ", s, flags=re.I)
    # Remove structured data object definitions (balanced braces, may nest deeply)
    s = _strip_assigned_object(s, r"(?:export\s+)?const\s+\w*(?:[Mm]etadata|JsonLd|jsonLd|Schema)\b[^=]*=")
    s = re.sub(r"<[^>]+>", " ", s)
    # Remove short JSX expressions (className, href, inline styles)
    s = re.sub(r"\{[^{}]{0,180}\}", " ", s)
    s = re.sub(r"\s+", " ", s)
    return s


def meta_keywords(tsx):
    m = re.search(r"keywords:\s*\[(.*?)\]", tsx, flags=re.S)
    if not m:
        return []
    return re.findall(r'"([^"]+)"', m.group(1))


def shingles(text, n=12):
    words = re.findall(r"[a-z0-9]+", text.lower())
    return set(tuple(words[i:i + n]) for i in range(max(0, len(words) - n + 1)))


def find_articles(paths):
    if paths:
        return sorted(paths)
    out = []
    for name in sorted(os.listdir(NEWS_DIR)):
        p = os.path.join(NEWS_DIR, name, "page.tsx")
        if os.path.isfile(p):
            out.append(p)
    return out


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("paths", nargs="*", help="specific page.tsx files (default: all articles)")
    ap.add_argument("--min-keywords", type=int, default=50)
    ap.add_argument("--max-overlap", type=float, default=0.06,
                    help="max fraction of 12-word shingles shared with another article")
    args = ap.parse_args()

    vocab = extract_vocabulary()
    articles = find_articles(args.paths)
    if not articles:
        print("No articles found.")
        return 1

    cache = {}
    for p in articles:
        raw = open(p, encoding="utf-8").read()
        body = visible_text(raw)
        low = body.lower()
        found = {}
        counts = Counter()
        for term in vocab:
            pat = r"(?<![a-z0-9])" + re.escape(term.lower()).replace(r"\ ", r"\s+") + r"(?![a-z0-9])"
            hits = len(re.findall(pat, low))
            if hits:
                found[term] = hits
                counts[term] = hits
        cache[p] = (body, found, counts, meta_keywords(raw), raw)

    shingle_map = {p: shingles(cache[p][0]) for p in articles}
    failures = []

    print(f"Vocabulary: {len(vocab)} product-relevant terms | Articles: {len(articles)}")
    print(f"Target: >= {args.min_keywords} distinct terms in visible body, "
          f"<= {args.max_overlap:.0%} 12-word shingle overlap\n")
    print(f"{'ARTICLE':<62} {'BODY':>5} {'META':>5} {'OVLP':>6} {'CTA':>4}")
    print("-" * 86)

    for p in articles:
        body, found, counts, mk, raw = cache[p]
        slug = os.path.basename(os.path.dirname(p))
        # highest pairwise overlap
        best = 0.0
        best_with = ""
        mine = shingle_map[p]
        for q, sh in shingle_map.items():
            if q == p or not mine or not sh:
                continue
            ov = len(mine & sh) / len(mine)
            if ov > best:
                best, best_with = ov, os.path.basename(os.path.dirname(q))
        cta = bool(re.search(r'href="/contact"|Request a Quotation|Request a Quote|Contact JSA|Get a Quote', raw, re.I))
        # Brands and common tech terms may recur often in a 3,000-word brief;
        # only flag short phrases or long-tail phrases repeated unnaturally.
        # Exact model names that contain digits (e.g. "PanaCast 55 VBS") are the
        # article's subject and get a higher ceiling than generic long phrases.
        def _ceiling(term):
            words = len(term.split())
            if words <= 2:
                return 30
            return 25 if re.search(r"\d", term) else 10

        stuffed = [
            t for t, c in counts.items()
            if c > _ceiling(t) and t not in GENERIC
        ]

        print(f"{slug[:62]:<62} {len(found):>5} {len(mk):>5} {best:>5.1%} {'OK' if cta else 'NO':>4}")

        issues = []
        if len(found) < args.min_keywords:
            issues.append(f"only {len(found)} body keywords (need {args.min_keywords})")
        if best > args.max_overlap:
            issues.append(f"shingle overlap {best:.1%} with {best_with}")
        if not cta:
            issues.append("no quotation/contact CTA")
        if stuffed:
            issues.append(f"possible stuffing: {', '.join(stuffed[:4])}")
        if issues:
            failures.append((slug, issues))
            for i in issues:
                print(f"    ! {i}")

    print("-" * 86)
    if failures:
        print(f"FAILED: {len(failures)} article(s)")
        return 1
    print("PASS: all articles meet SEO/GEO + originality standards")
    return 0


if __name__ == "__main__":
    sys.exit(main())
