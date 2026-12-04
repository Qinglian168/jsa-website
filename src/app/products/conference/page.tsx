import type { Metadata } from "next";
import { RedirectStub } from "@/components/RedirectStub";

export const metadata: Metadata = {
  title: "Video Conference Systems - Yealink, Poly, MAXHUB Authorized Distributor",
  description:
    "Shop video conferencing systems from Yealink, Poly, MAXHUB, Logitech, BARCO, Jabra. Meeting room endpoints, soundbars, whiteboards, and unified communications. Authorized distributor.",
  alternates: { canonical: "/products/smart-conference" },
};

export default function ConferencePage() {
  return <RedirectStub to="/products/smart-conference" />;
}
