import type { Metadata } from "next";
import { RedirectStub } from "@/components/RedirectStub";

export const metadata: Metadata = {
  title: "Enterprise Routers - Cisco, Huawei, H3C, Juniper Authorized Distributor",
  description:
    "Shop enterprise routers from Cisco, Huawei, H3C, Juniper, and more. VPN routers, SD-WAN, edge routers — authorized distributor with 17 years of experience in Shenzhen, China.",
  alternates: { canonical: "/products/networking/routers" },
};

export default function RouterPage() {
  return <RedirectStub to="/products/networking/routers" />;
}
