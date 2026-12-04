import { CategoryPage } from "@/components/CategoryPage";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Network Firewalls - Fortinet, Hillstone, Sangfor, Cisco",
  description: "Buy next-generation firewalls, UTM & IPS at distributor price from Fortinet, Cisco, Hillstone, Sangfor, Huawei. FortiGate 60F-600F, Firepower 1120/1150, USG6530E price & availability with SD-WAN and zero-trust security.",
  alternates: { canonical: "/products/networking/firewalls" },
};

export default function FirewallsPage() {
  return (
    <CategoryPage
      title="Network Firewalls"
      subtitle="Firewalls"
      description="Next-generation firewalls with AI-powered threat detection, SD-WAN integration, and zero-trust network access. Protect your network perimeter with industry-leading security appliances."
      icon="🔒"
      color="from-rose-500 to-red-600"
      bannerImage="https://images.unsplash.com/photo-1563986768499-57a975944831?w=1920&q=80"
      brands={["Fortinet", "Hillstone", "Sangfor", "Cisco", "Huawei", "Juniper", "Palo Alto"]}
      products={[
        {
          name: "Fortinet FortiGate 600F Series",
          series: "Fortinet",
          desc: "Mid-range NGFW with FortiASIC NP7, 10G interfaces, and integrated SD-WAN for branch and mid-enterprise.",
          features: ["FortiASIC NP7", "10G ready", "SD-WAN built-in", "FortiGuard AI"],
        },
        {
          name: "Hillstone A-Series NGFW",
          series: "Hillstone",
          desc: "High-performance next-gen firewalls with AI-driven threat intelligence and cloud sandbox analysis.",
          features: ["AI threat intel", "Cloud sandbox", "SSL inspection", "High availability"],
        },
        {
          name: "Sangfor NGAF",
          series: "Sangfor",
          desc: "Integrated NGFW + WAF + IPS in one appliance, popular in Asia-Pacific markets with local support.",
          features: ["NGFW + WAF + IPS", "Local support", "Affordable pricing", "Chinese interface"],
        },
        {
          name: "Huawei USG Series",
          series: "Huawei",
          desc: "Enterprise firewalls with TURBO engine acceleration, IPS/AV/URL filtering, and VPN in a single device.",
          features: ["TURBO engine", "IPS/AV/URL", "VPN", "Central management"],
        },
        {
          name: "Cisco Firepower 2100 Series",
          series: "Cisco",
          desc: "Cisco NGFW with Firepower Threat Defense (FTD), Snort 3 IPS, and integration with Cisco Catalyst.",
          features: ["FTD + Snort 3", "Cisco integration", "AMP for endpoints", "URL filtering"],
        },
        {
          name: "Juniper SRX Series",
          series: "Juniper",
          desc: "Carrier-grade firewalls with Junos OS, content security, and AppSecure for application-aware policies.",
          features: ["Junos OS", "AppSecure", "Content security", "High throughput"],
        },
      ]}
      hotModels={[
        { model: "FortiGate 60F", brand: "Fortinet", note: "Entry-level NGFW, 10x GE, ideal for SMB branches" },
        { model: "FortiGate 100F", brand: "Fortinet", note: "18x GE NGFW, 20Gbps threat protection for mid-size offices" },
        { model: "FortiGate 200F", brand: "Fortinet", note: "SD-WAN ready NGFW with 28x GE ports" },
        { model: "FortiGate 400F", brand: "Fortinet", note: "Campus/branch NGFW, 16x GE + 8x 10GE SFP+" },
        { model: "FortiGate 600F", brand: "Fortinet", note: "Mid-range NGFW, 26Gbps threat protection" },
        { model: "Cisco FPR1120-ASA-K9", brand: "Cisco", note: "Firepower 1120 NGFW, 4.5Gbps threat throughput" },
        { model: "Cisco FPR1150-ASA-K9", brand: "Cisco", note: "Firepower 1150, 7.5Gbps threat protection, 8x GE" },
        { model: "Cisco FPR2110-ASA-K9", brand: "Cisco", note: "Firepower 2100 series, 1RU rack NGFW appliance" },
        { model: "Huawei USG6530E", brand: "Huawei", note: "Next-gen firewall with 8x GE + 4x 10GE SFP+" },
        { model: "Hillstone A-3200", brand: "Hillstone", note: "AI-driven NGFW for campus and data center edges" },
        { model: "Sangfor AF-1000-B1700", brand: "Sangfor", note: "Next-generation application firewall with WAF built-in" },
        { model: "Juniper SRX345", brand: "Juniper", note: "Services gateway for branch, chassis cluster support" },
      ]}

      faqs={[
        { q: "What is the difference between NGFW and traditional firewall?", a: "Traditional firewalls filter by IP/port only. NGFW adds application awareness, intrusion prevention (IPS), user identity integration, and often includes WAF, VPN, and SD-WAN in one device." },
        { q: "Do your firewalls support SD-WAN?", a: "Yes, Fortinet FortiGate, Cisco Catalyst 8300, and Huawei NetEngine AR all have built-in SD-WAN capabilities, eliminating the need for separate SD-WAN appliances." },
        { q: "Can you provide firewall rule optimization services?", a: "Yes, our security engineers can review your existing firewall rules, optimize policies, and help migrate configurations between vendor platforms." },
      ]}
      schemaDescription="Network firewalls including Fortinet FortiGate, Hillstone A-Series, Sangfor NGAF, Huawei USG, Cisco Firepower, Juniper SRX. NGFW, UTM, IPS."
    />
  );
}
