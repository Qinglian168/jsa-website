import type { Metadata } from "next";
import { RedirectStub } from "@/components/RedirectStub";

export const metadata: Metadata = {
  title: "Network Switches - Cisco, Huawei, H3C Managed Switch Distributor",
  description:
    "Shop enterprise network switches from Cisco, Huawei, H3C, Ruijie, Juniper. Layer 2/3 managed switches, PoE switches, 10G switches, and data center switches. Authorized distributor in Shenzhen.",
  alternates: { canonical: "/products/networking/switches" },
};

export default function SwitchPage() {
  return <RedirectStub to="/products/networking/switches" />;
}
