import { CategoryPage } from "@/components/CategoryPage";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Enterprise Routers - Cisco, Huawei, H3C, Juniper",
  description: "Buy enterprise & ISP routers at distributor price: branch, edge, SD-WAN and core routers from Cisco, Huawei, H3C, Juniper. ISR 4000, Catalyst 8300, NetEngine 8000, MX204 price & availability — in stock, worldwide delivery.",
  alternates: { canonical: "/products/networking/routers" },
};

export default function RoutersPage() {
  return (
    <CategoryPage
      title="Enterprise Routers"
      subtitle="Routers"
      description="Branch, edge, and core routers for enterprise WAN, SD-WAN, and service provider networks. High-performance routing with advanced security and automation from Cisco, Huawei, H3C, and Juniper."
      icon="🌐"
      color="from-sky-500 to-blue-600"
      bannerImage="https://images.unsplash.com/photo-1563986768609-322da13575f2?w=1920&q=80"
      brands={["Cisco", "Huawei", "H3C", "Juniper", "Ruijie", "MikroTik", "Dell"]}
      products={[
        {
          name: "Cisco Catalyst 8300 Series",
          series: "Cisco",
          desc: "SD-WAN ready edge routers with integrated security, 5G, and Wi-Fi 6 for branch transformation.",
          features: ["SD-WAN built-in", "5G / Wi-Fi 6", "Integrated security", "Cisco IOS XE"],
        },
        {
          name: "Huawei NetEngine AR Series",
          series: "Huawei",
          desc: "All-in-one branch routers with routing, switching, security, and Wi-Fi in a single device.",
          features: ["All-in-one", "SD-WAN ready", "OVPN support", "High reliability"],
        },
        {
          name: "H3C MSR Series",
          series: "H3C",
          desc: "Comware-based multi-service routers for enterprise branches with rich interface options and VPN.",
          features: ["Comware OS", "Rich interfaces", "VPN ready", "Energy efficient"],
        },
        {
          name: "Juniper MX Series",
          series: "Juniper",
          desc: "Service provider and enterprise edge routers with Junos OS, MPLS, and VPLS for large-scale networks.",
          features: ["Junos OS", "MPLS/VPLS", "High scale", "Automation ready"],
        },
        {
          name: "Cisco ASR 1000 Series",
          series: "Cisco",
          desc: "Enterprise edge routers with hardware-accelerated encryption, QoS, and high availability for critical WAN links.",
          features: ["Hardware encryption", "QoS", "HA pairs", "IOS XE"],
        },
        {
          name: "Ruijie RG-RSR Series",
          series: "Ruijie",
          desc: "Cost-effective enterprise routers with built-in firewall, VPN, and 4G/5G backup for SMB branches.",
          features: ["Built-in firewall", "VPN", "4G/5G backup", "Easy management"],
        },
      ]}
      hotModels={[
        { model: "Cisco ISR4451-X/K9", brand: "Cisco", note: "4-port WAN aggregation router, 2Gbps, modular NIM slots" },
        { model: "Cisco ISR4331/K9", brand: "Cisco", note: "3-port branch router with PoE, SD-WAN ready" },
        { model: "Cisco C8200-1T-4G", brand: "Cisco", note: "Catalyst 8200 edge platform, 5G wireless WAN option" },
        { model: "Cisco C8300-2N2S-4T2D", brand: "Cisco", note: "Catalyst 8300 SD-WAN edge with 4G/5G and dual service slots" },
        { model: "Cisco ASR1001-X", brand: "Cisco", note: "Aggregation services router, 5-20Gbps WAN edge" },
        { model: "Huawei AR6300-L-4S4E4XG", brand: "Huawei", note: "Enterprise edge router, 4x GE WAN + 4x 10GE uplinks" },
        { model: "Huawei NetEngine 8000 M8", brand: "Huawei", note: "Metro/aggregation router for ISP and MAN scenarios" },
        { model: "Juniper MX204", brand: "Juniper", note: "Compact high-density MX edge router, up to 800Gbps" },
        { model: "Juniper MX304", brand: "Juniper", note: "Next-gen MX universal routing platform, 3U" },
        { model: "H3C MSR36-40", brand: "H3C", note: "Multi-service branch router with modular WAN interfaces" },
        { model: "Cisco IR1101", brand: "Cisco", note: "Industrial IoT router for harsh environments, DIN rail" },
        { model: "Huawei NetEngine AR6140-16G4XG", brand: "Huawei", note: "16G enterprise router with 4x 10GE, SD-WAN" },
      ]}

      faqs={[
        { q: "What is SD-WAN and do your routers support it?", a: "SD-WAN (Software-Defined WAN) optimizes WAN traffic using application-aware routing. Cisco, Huawei, and H3C routers we supply all support SD-WAN deployment." },
        { q: "Do you supply both enterprise branch routers and carrier-grade core routers?", a: "Yes, we supply the full range — from SMB branch routers (Cisco RV, H3C MSR) to carrier-grade core routers (Cisco ASR 9000, Huawei NE40E)." },
        { q: "Can you help with router configuration and deployment?", a: "Yes, our engineers provide pre-sales configuration guidance, and we can arrange professional services for on-site deployment if needed." },
      ]}
      schemaDescription="Enterprise routers including Cisco Catalyst 8300, Huawei NetEngine AR, H3C MSR, Juniper MX. SD-WAN, branch routers, edge routers, core routers."
    />
  );
}
