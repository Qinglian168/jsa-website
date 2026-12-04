import type { Metadata } from "next";
import { RedirectStub } from "@/components/RedirectStub";

export const metadata: Metadata = {
  title: "Wireless AP - Aruba, Ruckus, Huawei WiFi 6/7 Access Point Distributor",
  description:
    "Shop enterprise wireless access points from Aruba, Ruckus, Huawei, H3C, Ubiquiti. WiFi 6, WiFi 7, indoor/outdoor AP, and wireless controllers. Authorized distributor in Shenzhen.",
  alternates: { canonical: "/products/networking/wireless" },
};

export default function WirelessAPPage() {
  return <RedirectStub to="/products/networking/wireless" />;
}
