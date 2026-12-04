import type { Metadata } from "next";
import { RedirectStub } from "@/components/RedirectStub";

export const metadata: Metadata = {
  title: "AI Computing Servers - NVIDIA GPU Server, AI Inference/Training Distributor",
  description:
    "Shop AI computing servers from NVIDIA, Dell, HPE, Intel. GPU servers for AI training and inference, high-performance computing infrastructure. Authorized distributor in Shenzhen, China.",
  alternates: { canonical: "/products/networking/servers-storages" },
};

export default function AIServerPage() {
  return <RedirectStub to="/products/networking/servers-storages" />;
}
