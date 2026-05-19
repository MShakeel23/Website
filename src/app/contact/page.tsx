import type { Metadata } from "next";
import { buildMetadata } from "@/utils/seo";
import { ContactPageClient } from "./ContactPageClient";

export const metadata: Metadata = buildMetadata({
  title: "Contact Tamdrill",
  description:
    "Contact Tamdrill's technical sales team in Dubai (UAE), Jeddah (Saudi Arabia), or Hong Kong for pricing, product specifications, and lead times on industrial drilling tools.",
  keywords: [
    "contact Tamdrill",
    "drilling tools supplier Dubai",
    "drilling equipment inquiry UAE",
    "industrial tools supplier Saudi Arabia",
    "B2B drilling inquiry",
    "drilling tools Hong Kong",
  ],
  canonicalPath: "/contact",
});

export default function ContactPage() {
  return <ContactPageClient />;
}
