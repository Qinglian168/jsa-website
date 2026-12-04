import { CategoryPage } from "@/components/CategoryPage";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Network Switches - Cisco, Huawei, H3C, Ruijie",
  description: "Buy enterprise network switches at distributor price: Layer 2/3 managed, PoE, 10G/25G/100G data center switches from Cisco, Huawei, H3C, Ruijie, Aruba. Check Catalyst 9300, CloudEngine S5731 price & availability — in stock, global shipping.",
  alternates: { canonical: "/products/networking/switches" },
};

export default function SwitchesPage() {
  return (
    <CategoryPage
      title="Network Switches"
      subtitle="Switches"
      description="Enterprise-grade switches for access, aggregation, and core layers. Layer 2/3 managed switches, PoE switches, and high-density 10G/25G/100G data center switches from world-leading brands."
      icon="🔀"
      color="from-blue-500 to-indigo-600"
      bannerImage="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=1920&q=80"
      brands={["Cisco", "Huawei", "H3C", "Ruijie", "Juniper", "Aruba", "Ubiquiti", "Dell"]}
      products={[
        {
          name: "Cisco Catalyst 9300 Series",
          series: "Cisco",
          desc: "Modular access switches with StackWise-480, UADP 3.0 ASIC, and full PoE+ support for IoT convergence.",
          features: ["StackWise-480", "UADP 3.0 ASIC", "PoE+ / UPOE", "Cisco DNA Center ready"],
        },
        {
          name: "Huawei CloudEngine S5731-H Series",
          series: "Huawei",
          desc: "Next-gen campus access switches with built-in AIOps, 802.3bt PoE++, and multi-gigabit ports.",
          features: ["AIOps built-in", "802.3bt PoE++", "Multi-gigabit", "VXLAN/EVPN"],
        },
        {
          name: "H3C S6850 Data Center Switch",
          series: "H3C",
          desc: "High-density 10G/25G/100G data center ToR switch with Comware V9 and DRNI for zero-downtime.",
          features: ["25G/100G ports", "Comware V9", "DRNI", "Telemetry streaming"],
        },
        {
          name: "Ruijie RG-S2910 Series",
          series: "Ruijie",
          desc: "Cost-effective access switches with 10G uplinks, perfect for SMB and campus edge deployment.",
          features: ["10G uplinks", "PoE+ models", "IPv6 ready", "Energy efficient"],
        },
        {
          name: "Juniper EX4650",
          series: "Juniper",
          desc: "Compact 25G/100G data center switch with EVPN-VXLAN and Junos OS for cloud-era networks.",
          features: ["25G/100G", "EVPN-VXLAN", "Junos OS", "EVO ready"],
        },
        {
          name: "Aruba CX 6300 Series",
          series: "Aruba",
          desc: "AOS-CX based fixed switches with cloud-native management, dynamic segmentation, and VSX redundancy.",
          features: ["AOS-CX", "Aruba Central", "VSX redundancy", "Dynamic segmentation"],
        },
      ]}
      hotModels={[
        { model: "Cisco Catalyst 9300-48P-E", brand: "Cisco", note: "48x PoE+ access switch, StackWise-480, best-selling campus switch" },
        { model: "Cisco Catalyst 9200L-48P-4G-E", brand: "Cisco", note: "48-port PoE+ Layer 2 switch with 4x 1G uplinks" },
        { model: "Cisco Catalyst 9500-40X", brand: "Cisco", note: "40x 10G core/distribution switch, StackWise Virtual ready" },
        { model: "WS-C2960X-24TS-LL", brand: "Cisco", note: "Compact 24-port Layer 2 switch for edge deployments" },
        { model: "Huawei S5731-H24T4XC-A", brand: "Huawei", note: "24-port Gigabit access switch with 10G uplinks, AIOps" },
        { model: "Huawei S6730-H24X6C", brand: "Huawei", note: "24x 10G SFP+ aggregation switch, 6x 25G uplinks" },
        { model: "H3C S5130S-28P-EI", brand: "H3C", note: "24-port Gigabit Layer 2+ access switch, cost-effective" },
        { model: "H3C S6520X-30C-EI", brand: "H3C", note: "24x 10G SFP+ switch with 2x 40G QSFP+ uplinks" },
        { model: "Aruba 6300M 24-port", brand: "HPE Aruba", note: "24-port 1GbE with 4x SFP+ smart-rate uplinks, AOS-CX" },
        { model: "Aruba 2930F 24G 4SFP+", brand: "HPE Aruba", note: "24-port Layer 3 static/LANlite switch for SMB campus" },
        { model: "Ruijie RG-S5310-24GT4XS-P", brand: "Ruijie", note: "24-port PoE+ access switch with 4x 10G uplinks" },
        { model: "Cisco Nexus 9300-EX C9300L-48P-4X-E", brand: "Cisco", note: "Data center leaf switch, 48x 1/10G, cloud-scale NX-OS" },
      ]}

      faqs={[
        { q: "What is the difference between Layer 2 and Layer 3 switches?", a: "Layer 2 switches forward traffic based on MAC addresses within the same VLAN. Layer 3 switches can route traffic between VLANs using IP addresses, making them suitable for inter-VLAN routing at wire speed." },
        { q: "Do you provide PoE switches for IP cameras and APs?", a: "Yes, we supply PoE, PoE+, and PoE++ (802.3bt) switches that can power IP cameras, wireless APs, and IP phones directly over Ethernet cables." },
        { q: "Can you help with switch stacking and chassis solutions?", a: "Absolutely. We provide StackWise (Cisco), IRF (H3C), iStack (Huawei), and VSX (Aruba) stacking solutions for high availability and simplified management." },
      ]}
      schemaDescription="Enterprise network switches including Cisco Catalyst, Huawei CloudEngine, H3C S series, Juniper EX, Aruba CX. Layer 2/3 managed, PoE, data center switches."
    />
  );
}
