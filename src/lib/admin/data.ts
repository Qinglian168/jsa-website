import type { NewsItem, SiteSettings, ProductCategory } from "./types";

export const INITIAL_NEWS: NewsItem[] = [
  {
    id: "20",
    date: "December 30, 2026",
    title: "2026 in Review, 2027 Outlook: Memory Inflation, AI Fabrics and Wi-Fi 7 Reset Network Infrastructure Prices",
    excerpt: "Ethernet switch revenue reached $22.3B in 3Q26, up 51.4% year over year, but campus port shipments fell 5% in 2Q26 while ASP rose 19% - revenue growth came from price and mix as much as units. The 2027 outlook: Gartner sees IT spending at $7.35T with memory inflation running through 2027 and network hardware priced 3-5% higher, TrendForce sizes AI networking at $279.8B with switches at $105B, Wi-Fi 7 revenue up more than 40% past 60% of enterprise WLAN, and 1.6T optics at 56% of pluggable revenue against EML supply tight into mid-2027. Includes a 2027 procurement playbook and vendor watch list for Cisco, Arista, NVIDIA, HPE, Huawei, Ubiquiti and Fortinet.",
    slug: "network-infrastructure-2026-review-2027-outlook",
    published: true,
  },
  {
    id: "19",
    date: "December 25, 2026",
    title: "CVSS 10.0 Firewall VPN RCE, FortiAgent and Year-End ICT Tenders — December 25, 2026 Supply Briefing",
    excerpt: "Cisco discloses CVE-2026-131524, a CVSS 10.0 unauthenticated root RCE in Secure Firewall ASA/FTD VPN web server under active exploitation since November and added to CISA KEV on December 16, alongside a four-CVE SSL VPN batch its September hardening release does not fix and an actively exploited Secure Email Gateway code injection. Fortinet makes FortiAgent generally available across FortiGate, FortiSwitch, FortiExtender, FortiAP and FortiAnalyzer on FortiOS 7.4+ while its management plane carries a CVSS 9.8 FortiManager/FortiAnalyzer clusterd flaw (FG-IR-26-295). Ubiquiti launches license-free UniFi Remote with a PoE BIOS-level KVM, MikroTik updates RouterOS 7.24.8 long-term, and year-end tenders in Kenya, Poland and Portugal keep firewall, switch and wireless WiFi AP demand moving - with procurement guidance for Europe, the USA, Germany, the UK, Malaysia, Indonesia, Nigeria, Kenya and South Africa.",
    slug: "cisco-vpn-rce-fortiagent-ict-tenders-december-2026",
    published: true,
  },
  {
    id: "18",
    date: "December 18, 2026",
    title: "GPU Ownership, a Live FortiWeb Exploit and the 800GE Fabric Rush — December 18, 2026 ICT Supply Briefing",
    excerpt: "NVIDIA tells a closed-door US committee it will supply Vera Rubin to regional cloud providers only as complete systems it keeps owning, with Fleet Intelligence GPU verification, end-user disclosure and Commerce Department licences. Fortinet's CVSS 9.8 FortiWeb flaw CVE-2026-142383 is confirmed exploited within two hours of a honeypot going live and enters CISA's KEV catalog with a December 19 federal deadline, where upgrading alone does not remove rogue admin accounts. Huawei pushes AI fabric to the CloudEngine XH9330-128EO with 128 x 800GE ports and near-package optics at GITEX 2026, while a fresh tender wave across Uganda, Kenya, South Africa, Tunisia, Rwanda and Zimbabwe pairs core switching with wireless APs and firewalls - with procurement guidance for Europe, the USA, Germany, the UK, Malaysia, Indonesia, Nigeria, Kenya and South Africa.",
    slug: "gpu-ownership-fortiweb-kev-800ge-ai-fabric-ict-december-2026",
    published: true,
  },
  {
    id: "17",
    date: "December 17, 2026",
    title: "The $100 Billion Campus Refresh: Post-Quantum Mandates, Wi-Fi 7 and the New ICT Procurement Clock — December 17, 2026 Briefing",
    excerpt: "Cisco sizes the campus refresh above $100 billion with campus switching alone above $40 billion, 25 product families at end of support and fewer than 10% of switch orders yet next-generation, while Wi-Fi 7 is half or more of access point orders. The NSA urges accelerated CNSA 2.0 post-quantum migration with firmware signing and root of trust requiring new silicon, Fortinet publishes a December 9 patch wave led by a CVSS 7.5 FortiOS flaw found with a frontier AI model, Cisco flags a broad December 16 advisory batch, Grandstream ships GRP Pro carrier-grade IP phones with secure boot and Wi-Fi 6, and live tenders in Kenya, Nigeria, Germany and Indonesia meet a tighter FCC supply-chain gate - with procurement guidance for Europe, the USA, Germany, the UK, Malaysia, Indonesia, Nigeria, Kenya and South Africa.",
    slug: "campus-refresh-pqc-patch-wave-ict-procurement-december-2026",
    published: true,
  },
  {
    id: "16",
    date: "December 4, 2026",
    title: "Memory Repricing, Agentic Access Switches and the 1.6T Ramp: December 4, 2026 ICT Infrastructure Briefing",
    excerpt: "Gartner puts enterprise network equipment pricing above 20% for 2026 with a further 3-5% entering 2027 and memory heading to 25% of network hardware cost by end-2027, while TrendForce forecasts conventional DRAM contract prices up 10-15% in Q4 2026 and 3-8% in Q1 2027 before flattening in the second half of 2027 and declining from Q1 2028. HPE launches the Networking CX7300 access switch on the new Vision ASIC VSN400 running purpose-built small language models locally, alongside a 0% five-year HPEFS financing offer on CX and EX switches in 33 countries through October 31, 2027. Dell'Oro records 1.6T Ethernet switch ports passing one million in their first volume quarter with AI back-end Ethernet revenue more than doubling and Celestica and NVIDIA tied first, Marvell raises its next fiscal year target above $22 billion on 1.6T mass production, and Nigerian and Malaysian demand arrives with a January 1, 2027 data localisation deadline and tighter AI chip export controls - with procurement guidance for Europe, the USA, Germany, the UK, Malaysia, Indonesia, Nigeria, Kenya and South Africa.",
    slug: "memory-repricing-agentic-access-1-6t-ramp-december-2026",
    published: true,
  },
  {
    id: "15",
    date: "November 27, 2026",
    title: "Lean Leaves, In-Package Optics and a Live Compliance Deadline: November 27, 2026 Enterprise ICT Briefing",
    excerpt: "Cisco and Meta publish EVPN Subnet Slicing to the IETF, cutting remote IP host state at each access leaf roughly 100-fold by moving host routes to aggregation anchor groups, with Catalyst early field trials in January 2027 and IOS XE 27.1.1 around March-April 2027 on 9300, 9400, 9500-H and 9600 with Supervisor 1. NVIDIA and Lambda run co-packaged optics in production across 10,000+ Blackwell Ultra GPUs at QScale Quebec, with optical engines at 36 degrees Celsius against 51 for pluggables. Arista guides fiscal 2027 to $18.5 billion with AI fabrics at $7 billion against $2 billion for campus, TrendForce sizes 2027 AI networking at $279.8 billion, and EU Cyber Resilience Act Article 14 reporting has been enforceable since September 11, 2026 while EN 40000-1-1 and EN 40000-1-2 were published on November 19 - with procurement guidance for Europe, the USA, Germany, the UK, Malaysia, Indonesia, Nigeria, Kenya and South Africa.",
    slug: "campus-fabric-slicing-cpo-optics-network-switch-2027",
    published: true,
  },
  {
    id: "14",
    date: "November 20, 2026",
    title: "45-Week GPU Lead Times, Quadrupled DRAM, and a $390 Billion Supply Bet: November 20, 2026 Enterprise ICT Briefing",
    excerpt: "NVIDIA raises supply and capacity commitments from $279B to $390B for multi-year memory procurement while guiding gross margin down three points to 71-72%, TrendForce measures 30-45 week GPU, 19-week server DRAM and 50-week HDD lead times as Q3 DRAM revenue climbs 369% year on year on just 4% bit-shipment growth, Cisco posts 43% networking growth and doubles FY2027 AI infrastructure revenue expectations to $9B alongside Multicloud Fabric Controlled Availability, Fortinet puts AI prompt and token-cost inspection on the Equinix Distributed AI Hub while leaving FortiOS 7.0 and 6.4 without a fix for CVE-2026-121528, and Malaysia attaches a 30% local content requirement to a RM385.7 billion data centre pipeline - with procurement guidance for Europe, the USA, Germany, the UK, Malaysia, Indonesia, Nigeria, Kenya and South Africa.",
    slug: "gpu-lead-times-dram-pricing-ai-infrastructure-supply-2026",
    published: true,
  },
  {
    id: "13",
    date: "November 13, 2026",
    title: "Frontier AI Finds the Bugs, Wi-Fi 7 Goes Post-Quantum, and Memory Sets the Price: November 13, 2026 Enterprise ICT Briefing",
    excerpt: "Fortinet publishes a 12-fix November PSIRT wave led by a 9.3-rated FortiOS OSPF bypass (CVE-2026-126253) with most criticals found using frontier AI, Cisco extends over-the-air post-quantum cryptography to Wi-Fi 7 access points and bundles ThousandEyes assurance into every new AP, NVIDIA argues HBM efficiency - not capacity - sets AI server economics with up to 30x per-dollar agentic throughput on Vera Rubin NVL72, and HPE doubles networking supply purchase commitments ahead of a multi-year Wi-Fi 7 campus refresh - with procurement guidance for Europe, the USA, Germany, the UK, Malaysia, Indonesia, Nigeria, Kenya and South Africa.",
    slug: "fortinet-patch-wave-pqc-wifi7-november-2026-ict-briefing",
    published: true,
  },
  {
    id: "12",
    date: "November 6, 2026",
    title: "Vera Rubin Goes GA, a Kernel CVE Triggers a Firewall and Router Patch Wave, and UC Endpoints Refresh: November 6, 2026 Enterprise ICT Briefing",
    excerpt: "NVIDIA Vera Rubin NVL72 reaches general availability on Google Cloud with claims of 10x lower inference cost per token and 30x agentic throughput per dollar, CVE-2026-98432 (CVSS 9.8) drives parallel patch waves at Fortinet (FG-IR-26-188) and MikroTik (RouterOS 7.25.1), Grandstream launches the GRP2600 Lite IP phone series with WireGuard VPN and AI noise reduction, Cisco ends sale of Wireless IP Phone 8821 accessories, and Ubiquiti pushes PoE to 800 metres while launching UniFi Cloud Storage - with procurement guidance for Europe, the USA, Germany, the UK, Malaysia, Indonesia, Nigeria, Kenya and South Africa.",
    slug: "vera-rubin-ga-kernel-cve-patch-wave-november-2026-ict-briefing",
    published: true,
  },
  {
    id: "11",
    date: "October 30, 2026",
    title: "A Critical Week for Unified Communications Security, GPU Supply and SMB Wi-Fi 7: October 30, 2026 Enterprise ICT Briefing",
    excerpt: "Cisco's October advisory wave led by a 9.8-rated Expressway RCE (CVE-2026-76466) and a critical Unified Communications hardening release, NVIDIA's supply chain capacity expansion ahead of Vera Rubin general availability in November, Grandstream's first tri-band Wi-Fi 7 router (GWN7072) and Ruckus One's AI-driven network operations release - with regional procurement guidance for Europe, the USA, Germany, the UK, Malaysia, Indonesia, Nigeria, Kenya and South Africa.",
    slug: "cisco-patch-wave-nvidia-supply-chain-ict-briefing-2026",
    published: true,
  },
  {
    id: "10",
    date: "October 23, 2026",
    title: "AI Factory Networking, a 14-Day AI Factory, and a Compressed Security Patch Cycle: October 2026 Enterprise ICT Briefing",
    excerpt: "Cisco's OCP 2026 Silicon One G302 with 1.6T optics and USFP 400G-per-lane pluggables co-developed with NVIDIA, NVIDIA's DSX POD cutting AI factory deployment from six months to 14 days, Fortinet's coordinated October patch wave and the FortiBleed campaign across 86,644 firewalls in 194 countries, and Ubiquiti's UniFi Industrial switches and IP67 U7 Industrial AP - with procurement guidance for Europe, the USA, Southeast Asia and Africa.",
    slug: "ai-factory-networking-ict-briefing-october-2026",
    published: true,
  },
  {
    id: "9",
    date: "October 9, 2026",
    title: "Warehouse & Factory Wi-Fi Coverage 2026: Anti-Interference RF Design and High-Density AP Planning for AGV, AMR and Scanner Fleets",
    excerpt: "A 2026 engineering guide to warehouse wireless: the industrial WLAN market reaches $6.8B (9.4% CAGR) as AMR logistics hits $11.48B. How to beat co-channel and non-Wi-Fi interference, size cells around steel racking (5-7 dB to 20 dB loss), deploy directional aisle antennas, hold 20 MHz channels, and stop AGV roaming loss. Huawei AirEngine 6776-26HD zero roaming, Ruijie RG-APD4930, H3C WA7220CE, Cisco 9178, Aruba AP-735, Ruckus BeamFlex compared.",
    slug: "warehouse-factory-wifi-coverage-interference-2026",
    published: true,
  },
  {
    id: "8",
    date: "September 11, 2026",
    title: "All-Optical Wi-Fi 7 Campus Network 2026: Ruijie, H3C, Huawei & ZTE 10G F5G-A Deployments Reshape the $12.2B Global Campus Network Market",
    excerpt: "Campus network market hits $12.21B in 2026 (10.5% CAGR). Ruijie all-optical + Wi-Fi 7 at Northeastern University Qinhuangdao (14,000 students, 60,000 devices). Huawei F5G-A at Fuyang Normal (12.5 Gbit/s per room), H3C at Ma'anshan (1,846 Wi-Fi 7 APs), ZTE 50G-PON at Southeast University (10 Gbps, 0.1ms). RG-AP6981 outdoor, RG-AP1920-X iF Design Award, EDN 2.0 explained.",
    slug: "ruijie-all-optical-wifi7-campus-network-2026",
    published: true,
  },
  {
    id: "7",
    date: "August 28, 2026",
    title: "Professional Audio & Video Solutions 2026: Jabra PanaCast 55 VBS, Evolve3, and AI Room Kits as Enterprise Video Conferencing Market Reaches $10.7 Billion",
    excerpt: "Enterprise video conferencing market hits $10.69B in 2026 (12.1% CAGR). Jabra PanaCast 55 VBS with scalable Room Kits launches at ISE 2026; Evolve3 75/85 headsets debut; PanaCast 40/50 VBS deliver 180-degree 4K AI video bars. Meeting equity, beamforming audio, and AI room analytics reshape hybrid work. JSA Solution supplies Jabra professional AV solutions.",
    slug: "professional-audio-video-solutions-2026-jabra-panacast-evolve3",
    published: true,
  },
  {
    id: "6",
    date: "August 12, 2026",
    title: "Smart Meeting Tablets 2026: Horion and MAXHUB Redefine AI-Powered Collaboration as Global IFPD Market Reaches $7.4 Billion",
    excerpt: "Global IFPD market hits $7.44B in 2026 (9.07% CAGR). Horion M6A Pro V2 brings 72MP four-camera AI with Google EDLA; MAXHUB V7 flagship features QD-Mini LED with Lingxiao AI model. Agentic AI, spatial audio, and meeting equity reshape hybrid work. JSA Solution supplies Horion and MAXHUB smart meeting tablets.",
    slug: "smart-meeting-tablets-2026-horion-maxhub-ai-collaboration",
    published: true,
  },
  {
    id: "5",
    date: "July 31, 2026",
    title: "AI Server Market 2026: Dell PowerEdge XE9680 Leads as Global Revenue Hits $122.6B with NVIDIA Blackwell and Liquid Cooling Revolution",
    excerpt: "IDC reports $122.6B global server market in Q1 2026 (+30.4% YoY). Dell claims #1 with 244.1% growth. NVIDIA Blackwell GB200, mandatory liquid cooling, and sovereign AI reshape enterprise infrastructure. JSA Solution supplies Dell PowerEdge AI servers and GPU-accelerated platforms.",
    slug: "ai-server-market-2026-dell-nvidia-liquid-cooling",
    published: true,
  },
  {
    id: "4",
    date: "July 18, 2026",
    title: "Wi-Fi 7 Enterprise Deployment 2026: Grandstream GWN Series Delivers 21Gbps Wireless as Market Hits $2.7 Billion",
    excerpt: "Wi-Fi 7 captures 44.5% of enterprise WLAN revenue in Q1 2026. Grandstream's GWN7674 (21Gbps), GWN7672L (11Gbps), and GWN7670E (3.6Gbps) deliver tri-band Wi-Fi 7 with MLO, 4096-QAM, and 320MHz channels. Free GDMS cloud management. JSA Solution supplies Grandstream WiFi 7 APs for enterprise, education, and hospitality.",
    slug: "wifi-7-enterprise-deployment-grandstream-2026",
    published: true,
  },
  {
    id: "3",
    date: "July 14, 2026",
    title: "China HCI Market Q1 2026: 3.4B RMB as VMware Replacement and Software-Defined Innovation Reshape Enterprise Infrastructure",
    excerpt: "IDC reports China's hyper-converged infrastructure market hit 3.4 billion RMB in Q1 2026, with Sangfor, Huawei, H3C, Inspur, and Lenovo leading. VMware replacement wave and hardware cost pressures drive software-defined adoption. JSA Solution guides enterprises through HCI transition and VMware migration.",
    slug: "china-hci-market-2026-q1-vmware-replacement",
    published: true,
  },
  {
    id: "1",
    date: "June 27, 2026",
    title: "AI-Native Enterprise Infrastructure 2026: Cisco-NVIDIA AI Factory, Huawei Xinghe Campus, and Smart Collaboration Revolution",
    excerpt: "From Cisco's 102.4 Tbps Secure AI Factory with NVIDIA Vera Rubin to Huawei's 4th consecutive Gartner Leader recognition, H3C's Agentic AI-Defined Network, and Yealink's AI-powered MeetingBar A50 — discover the 2026 innovations reshaping enterprise networking, security, and collaboration.",
    slug: "ai-native-enterprise-infrastructure-2026",
    published: true,
  },
  {
    id: "2",
    date: "June 12, 2026",
    title: "AI-Ready Enterprise Networking in 2026: Cisco, Fortinet, and Huawei Lead the Infrastructure Revolution",
    excerpt: "From Cisco's 102.4 Tbps Silicon One G300 and Fortinet's AI-native FortiGate G Series to Huawei's Wi-Fi 7 breakthroughs — discover the technologies reshaping enterprise networking and how to prepare your infrastructure for AI workloads.",
    slug: "ai-ready-enterprise-networking-2026",
    published: true,
  },
];

export const INITIAL_SITE_SETTINGS: SiteSettings = {
  title: "JSA Solution - Network Equipment Distributor & Smart Office Solutions",
  description: "JSA Solution is a leading network communication equipment distributor in China since 2010.",
  phone: "+86-18929367032",
  email: "info@jsasolution.com",
  address: "Floor 6, Bldg. B, Bantian International Center, No. 5, South Huancheng Road, Bantian Street, Longgang District, Shenzhen, China",
  metaKeywords: "network equipment distributor, Cisco distributor, Huawei distributor, H3C distributor",
};

const NEWS_STORAGE_KEY = "jsa_admin_news";
const SETTINGS_STORAGE_KEY = "jsa_admin_settings";
const PRODUCTS_STORAGE_KEY = "jsa_admin_products";

export const INITIAL_PRODUCT_CATEGORIES: ProductCategory[] = [
  {
    id: "1",
    title: "Network Switches",
    slug: "switches",
    description: "Enterprise-grade switches for access, aggregation, and core layers. Layer 2/3 managed switches, PoE switches, and high-density 10G/25G/100G data center switches from world-leading brands.",
    icon: "🔀",
    color: "from-blue-500 to-indigo-600",
    bannerImage: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=1920&q=80",
    brands: ["Cisco", "Huawei", "H3C", "Ruijie", "Juniper", "Aruba", "Ubiquiti", "Dell"],
    products: [
      { id: "p1", name: "Cisco Catalyst 9300 Series", series: "Cisco", desc: "Modular access switches with StackWise-480, UADP 3.0 ASIC, and full PoE+ support for IoT convergence.", features: ["StackWise-480", "UADP 3.0 ASIC", "PoE+ / UPOE", "Cisco DNA Center ready"] },
      { id: "p2", name: "Huawei CloudEngine S5731-H Series", series: "Huawei", desc: "Next-gen campus access switches with built-in AIOps, 802.3bt PoE++, and multi-gigabit ports.", features: ["AIOps built-in", "802.3bt PoE++", "Multi-gigabit", "VXLAN/EVPN"] },
      { id: "p3", name: "H3C S6850 Data Center Switch", series: "H3C", desc: "High-density 10G/25G/100G data center ToR switch with Comware V9 and DRNI for zero-downtime.", features: ["25G/100G ports", "Comware V9", "DRNI", "Telemetry streaming"] },
      { id: "p4", name: "Ruijie RG-S2910 Series", series: "Ruijie", desc: "Cost-effective access switches with 10G uplinks, perfect for SMB and campus edge deployment.", features: ["10G uplinks", "PoE+ models", "IPv6 ready", "Energy efficient"] },
      { id: "p5", name: "Juniper EX4650", series: "Juniper", desc: "Compact 25G/100G data center switch with EVPN-VXLAN and Junos OS for cloud-era networks.", features: ["25G/100G", "EVPN-VXLAN", "Junos OS", "EVO ready"] },
      { id: "p6", name: "Aruba CX 6300 Series", series: "Aruba", desc: "AOS-CX based fixed switches with cloud-native management, dynamic segmentation, and VSX redundancy.", features: ["AOS-CX", "Aruba Central", "VSX redundancy", "Dynamic segmentation"] },
    ],
    faqs: [
      { q: "What is the difference between Layer 2 and Layer 3 switches?", a: "Layer 2 switches forward traffic based on MAC addresses within the same VLAN. Layer 3 switches can route traffic between VLANs using IP addresses, making them suitable for inter-VLAN routing at wire speed." },
      { q: "Do you provide PoE switches for IP cameras and APs?", a: "Yes, we supply PoE, PoE+, and PoE++ (802.3bt) switches that can power IP cameras, wireless APs, and IP phones directly over Ethernet cables." },
      { q: "Can you help with switch stacking and chassis solutions?", a: "Absolutely. We provide StackWise (Cisco), IRF (H3C), iStack (Huawei), and VSX (Aruba) stacking solutions for high availability and simplified management." },
    ],
    schemaDescription: "Enterprise network switches including Cisco Catalyst, Huawei CloudEngine, H3C S series, Juniper EX, Aruba CX. Layer 2/3 managed, PoE, data center switches.",
    published: true,
  },
  {
    id: "2",
    title: "Network Firewalls",
    slug: "firewalls",
    description: "Next-generation firewalls with AI-powered threat detection, SD-WAN integration, and zero-trust network access. Protect your network perimeter with industry-leading security appliances.",
    icon: "🔒",
    color: "from-rose-500 to-red-600",
    bannerImage: "https://images.unsplash.com/photo-1563986768499-57a975944831?w=1920&q=80",
    brands: ["Fortinet", "Hillstone", "Sangfor", "Cisco", "Huawei", "Juniper", "Palo Alto"],
    products: [
      { id: "p7", name: "Fortinet FortiGate 600F Series", series: "Fortinet", desc: "Mid-range NGFW with FortiASIC NP7, 10G interfaces, and integrated SD-WAN for branch and mid-enterprise.", features: ["FortiASIC NP7", "10G ready", "SD-WAN built-in", "FortiGuard AI"] },
      { id: "p8", name: "Hillstone A-Series NGFW", series: "Hillstone", desc: "High-performance next-gen firewalls with AI-driven threat intelligence and cloud sandbox analysis.", features: ["AI threat intel", "Cloud sandbox", "SSL inspection", "High availability"] },
      { id: "p9", name: "Sangfor NGAF", series: "Sangfor", desc: "Integrated NGFW + WAF + IPS in one appliance, popular in Asia-Pacific markets with local support.", features: ["NGFW + WAF + IPS", "Local support", "Affordable pricing", "Chinese interface"] },
      { id: "p10", name: "Huawei USG Series", series: "Huawei", desc: "Enterprise firewalls with TURBO engine acceleration, IPS/AV/URL filtering, and VPN in a single device.", features: ["TURBO engine", "IPS/AV/URL", "VPN", "Central management"] },
      { id: "p11", name: "Cisco Firepower 2100 Series", series: "Cisco", desc: "Cisco NGFW with Firepower Threat Defense (FTD), Snort 3 IPS, and integration with Cisco Catalyst.", features: ["FTD + Snort 3", "Cisco integration", "AMP for endpoints", "URL filtering"] },
      { id: "p12", name: "Juniper SRX Series", series: "Juniper", desc: "Carrier-grade firewalls with Junos OS, content security, and AppSecure for application-aware policies.", features: ["Junos OS", "AppSecure", "Content security", "High throughput"] },
    ],
    faqs: [
      { q: "What is the difference between NGFW and traditional firewall?", a: "Traditional firewalls filter by IP/port only. NGFW adds application awareness, intrusion prevention (IPS), user identity integration, and often includes WAF, VPN, and SD-WAN in one device." },
      { q: "Do your firewalls support SD-WAN?", a: "Yes, Fortinet FortiGate, Cisco Catalyst 8300, and Huawei NetEngine AR all have built-in SD-WAN capabilities, eliminating the need for separate SD-WAN appliances." },
      { q: "Can you provide firewall rule optimization services?", a: "Yes, our security engineers can review your existing firewall rules, optimize policies, and help migrate configurations between vendor platforms." },
    ],
    schemaDescription: "Network firewalls including Fortinet FortiGate, Hillstone A-Series, Sangfor NGAF, Huawei USG, Cisco Firepower, Juniper SRX. NGFW, UTM, IPS.",
    published: true,
  },
  {
    id: "3",
    title: "Enterprise Routers",
    slug: "routers",
    description: "Branch, edge, and core routers for enterprise WAN, SD-WAN, and service provider networks. High-performance routing with advanced security and automation from Cisco, Huawei, H3C, and Juniper.",
    icon: "🌐",
    color: "from-sky-500 to-blue-600",
    bannerImage: "https://images.unsplash.com/photo-1563986768609-322da13575f2?w=1920&q=80",
    brands: ["Cisco", "Huawei", "H3C", "Juniper", "Ruijie", "MikroTik", "Dell"],
    products: [
      { id: "p13", name: "Cisco Catalyst 8300 Series", series: "Cisco", desc: "SD-WAN ready edge routers with integrated security, 5G, and Wi-Fi 6 for branch transformation.", features: ["SD-WAN built-in", "5G / Wi-Fi 6", "Integrated security", "Cisco IOS XE"] },
      { id: "p14", name: "Huawei NetEngine AR Series", series: "Huawei", desc: "All-in-one branch routers with routing, switching, security, and Wi-Fi in a single device.", features: ["All-in-one", "SD-WAN ready", "OVPN support", "High reliability"] },
      { id: "p15", name: "H3C MSR Series", series: "H3C", desc: "Comware-based multi-service routers for enterprise branches with rich interface options and VPN.", features: ["Comware OS", "Rich interfaces", "VPN ready", "Energy efficient"] },
      { id: "p16", name: "Juniper MX Series", series: "Juniper", desc: "Service provider and enterprise edge routers with Junos OS, MPLS, and VPLS for large-scale networks.", features: ["Junos OS", "MPLS/VPLS", "High scale", "Automation ready"] },
      { id: "p17", name: "Cisco ASR 1000 Series", series: "Cisco", desc: "Enterprise edge routers with hardware-accelerated encryption, QoS, and high availability for critical WAN links.", features: ["Hardware encryption", "QoS", "HA pairs", "IOS XE"] },
      { id: "p18", name: "Ruijie RG-RSR Series", series: "Ruijie", desc: "Cost-effective enterprise routers with built-in firewall, VPN, and 4G/5G backup for SMB branches.", features: ["Built-in firewall", "VPN", "4G/5G backup", "Easy management"] },
    ],
    faqs: [
      { q: "What is SD-WAN and do your routers support it?", a: "SD-WAN (Software-Defined WAN) optimizes WAN traffic using application-aware routing. Cisco, Huawei, and H3C routers we supply all support SD-WAN deployment." },
      { q: "Do you supply both enterprise branch routers and carrier-grade core routers?", a: "Yes, we supply the full range — from SMB branch routers (Cisco RV, H3C MSR) to carrier-grade core routers (Cisco ASR 9000, Huawei NE40E)." },
      { q: "Can you help with router configuration and deployment?", a: "Yes, our engineers provide pre-sales configuration guidance, and we can arrange professional services for on-site deployment if needed." },
    ],
    schemaDescription: "Enterprise routers including Cisco Catalyst 8300, Huawei NetEngine AR, H3C MSR, Juniper MX. SD-WAN, branch routers, edge routers, core routers.",
    published: true,
  },
  {
    id: "4",
    title: "Unified Communications",
    slug: "unified-communications",
    description: "Complete UC solutions: IP PBX systems, IP phones, video conferencing endpoints, and collaboration platforms. Seamlessly connect your teams with voice, video, messaging, and screen sharing.",
    icon: "📞",
    color: "from-emerald-500 to-teal-600",
    bannerImage: "https://images.unsplash.com/photo-1556761175-b413da4baf72?w=1920&q=80",
    brands: ["Yealink", "Poly", "MAXHUB", "Horion", "Logitech", "BARCO", "Jabra", "Grandstream", "Yeastar", "Avaya", "Unify"],
    products: [
      { id: "p19", name: "Yealink T5 Series IP Phones", series: "Yealink", desc: "Android-based IP phones with 5-inch color touchscreen, Wi-Fi 6, Bluetooth 5.0, and Yealink Optima HD voice.", features: ["Android OS", "5-inch touchscreen", "Wi-Fi 6 / BT 5.0", "Optima HD voice"] },
      { id: "p20", name: "Poly Studio X Series", series: "Poly", desc: "All-in-one video bars for huddle rooms and mid-size meeting rooms, with built-in camera, mic, and speaker.", features: ["All-in-one design", "AI camera tracking", "NoiseBlock AI", "Zoom/Teams certified"] },
      { id: "p21", name: "Yeastar P-Series PBX", series: "Yeastar", desc: "Modern IP PBX with built-in video conferencing, mobile app, and CRM integration. Easy to deploy and manage.", features: ["Video conferencing", "Mobile app", "CRM integration", "Linkus UC Clients"] },
      { id: "p22", name: "Cisco Webex Room Series", series: "Cisco", desc: "AI-powered meeting room devices with intelligent framing, speaker tracking, and noise removal.", features: ["AI framing", "Speaker tracking", "Noise removal", "Webex built-in"] },
      { id: "p23", name: "Grandstream UCM Series IP PBX", series: "Grandstream", desc: "Cost-effective IP PBX with no per-user licensing, supporting up to 500 users and 150 concurrent calls.", features: ["No user license", "500 users", "GDMS cloud management", "Built-in WiFi"] },
      { id: "p24", name: "Horion Smart Tablets & Podium", series: "Horion", desc: "Interactive flat panels and smart podiums for education and meeting scenarios. 4K touch display, wireless casting, and built-in whiteboard software.", features: ["4K touch display", "Wireless casting", "Smart podium", "Whiteboard built-in"] },
      { id: "p25", name: "Logitech Rally Bar", series: "Logitech", desc: "Premium all-in-one video bar with PTZ camera, beamforming mics, and AI-based RightSight framing.", features: ["PTZ camera", "Beamforming mics", "RightSight AI", "USB / appliance mode"] },
    ],
    faqs: [
      { q: "What is the difference between IP PBX and traditional PBX?", a: "Traditional PBX uses analog lines and proprietary phones. IP PBX uses VoIP (SIP) and IP phones, offering lower cost, easier management, and advanced features like video calling and mobile integration." },
      { q: "Do your UC solutions support Microsoft Teams and Zoom?", a: "Yes, Poly, Cisco Webex, and Logitech devices are certified for Microsoft Teams and Zoom. Yealink also offers Teams-certified IP phones." },
      { q: "Can you help migrate from legacy phone systems to IP PBX?", a: "Absolutely. We provide migration planning, equipment selection, configuration, and cutover support to ensure a smooth transition from legacy systems to modern IP communications." },
    ],
    schemaDescription: "Unified communications equipment including Yealink IP phones, Poly Studio video bars, Yeastar P-Series PBX, Cisco Webex Room, Logitech Rally Bar, MAXHUB and Horion smart tablets.",
    published: true,
  },
];

export function loadNews(): NewsItem[] {
  if (typeof window === "undefined") return INITIAL_NEWS;
  try {
    const stored = localStorage.getItem(NEWS_STORAGE_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch (e) {
    console.error("Failed to load news from localStorage", e);
  }
  return INITIAL_NEWS;
}

export function saveNews(news: NewsItem[]): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(NEWS_STORAGE_KEY, JSON.stringify(news));
  } catch (e) {
    console.error("Failed to save news to localStorage", e);
  }
}

export function loadSettings(): SiteSettings {
  if (typeof window === "undefined") return INITIAL_SITE_SETTINGS;
  try {
    const stored = localStorage.getItem(SETTINGS_STORAGE_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch (e) {
    console.error("Failed to load settings from localStorage", e);
  }
  return INITIAL_SITE_SETTINGS;
}

export function saveSettings(settings: SiteSettings): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(settings));
  } catch (e) {
    console.error("Failed to save settings to localStorage", e);
  }
}

export function generateNewsCode(news: NewsItem[]): string {
  const items = news.map((item) => ({
    date: item.date,
    title: item.title,
    excerpt: item.excerpt,
    slug: item.slug,
  }));

  return `const newsItems = ${JSON.stringify(items, null, 2)};`;
}

export function generateNewsPageCode(news: NewsItem[]): string {
  const published = news.filter((n) => n.published);
  const itemsCode = published
    .map(
      (item) => `  {
    date: "${item.date}",
    title: "${item.title.replace(/"/g, '\\"')}",
    excerpt: "${item.excerpt.replace(/"/g, '\\"')}",
    slug: "${item.slug}",
  }`
    )
    .join(",\n");

  return `const newsItems = [\n${itemsCode}\n];`;
}

// ========== Products ==========

export function loadProducts(): ProductCategory[] {
  if (typeof window === "undefined") return INITIAL_PRODUCT_CATEGORIES;
  try {
    const stored = localStorage.getItem(PRODUCTS_STORAGE_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch (e) {
    console.error("Failed to load products from localStorage", e);
  }
  return INITIAL_PRODUCT_CATEGORIES;
}

export function saveProducts(products: ProductCategory[]): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(PRODUCTS_STORAGE_KEY, JSON.stringify(products));
  } catch (e) {
    console.error("Failed to save products to localStorage", e);
  }
}

export function generateCategoryPageCode(category: ProductCategory): string {
  const productsCode = category.products
    .map(
      (p) => `        {
          name: "${p.name.replace(/"/g, '\\"')}",
          series: "${p.series}",
          desc: "${p.desc.replace(/"/g, '\\"')}",
          features: [${p.features.map((f) => `"${f.replace(/"/g, '\\"')}"`).join(", ")}],
        }`
    )
    .join(",\n");

  const faqsCode = category.faqs
    .map(
      (faq) => `        { q: "${faq.q.replace(/"/g, '\\"')}", a: "${faq.a.replace(/"/g, '\\"')}" }`
    )
    .join(",\n");

  const brandsCode = category.brands.map((b) => `"${b}"`).join(", ");

  const canonicalPath = category.slug.includes("/")
    ? `/products/${category.slug}`
    : `/products/networking/${category.slug}`;

  return `import { CategoryPage } from "@/components/CategoryPage";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "${category.title} | JSA Solution",
  description: "${category.description.replace(/"/g, '\\"')}",
  alternates: { canonical: "${canonicalPath}" },
};

export default function ${category.slug.replace(/[-/]/g, "")}Page() {
  return (
    <CategoryPage
      title="${category.title}"
      subtitle="${category.title}"
      description="${category.description.replace(/"/g, '\\"')}"
      icon="${category.icon}"
      color="${category.color}"
      bannerImage="${category.bannerImage}"
      brands={[${brandsCode}]}
      products={[
${productsCode}
      ]}
      faqs={[
${faqsCode}
      ]}
      schemaDescription="${category.schemaDescription.replace(/"/g, '\\"')}"
      canonicalPath="${canonicalPath}"
    />
  );
}`;
}
