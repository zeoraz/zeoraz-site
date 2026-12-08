import type { Metadata } from "next";
import { StartupStackView } from "@/components/organisms/StartupStackView";

export const metadata: Metadata = {
  title: "Recommended Startup Stack & Resources | Zeoraz",
  description:
    "Curated B2B SaaS tools recommended by Zeoraz for startups: Webflow, Framer, Notion, Monday.com, PandaDoc, DocSend, and Intercom.",
};

export default function ResourcesPage() {
  return <StartupStackView />;
}
