export type StackCategory =
  | "Web & Design"
  | "Workspace & PM"
  | "E-Sign & Docs"
  | "AI & Support";

export interface StartupTool {
  id: string;
  name: string;
  category: StackCategory;
  badge: string;
  tagline: string;
  whyWeRecommend: string;
  bestFor: string;
  /** Replace with your unique PartnerStack referral URL once approved in your dashboard */
  partnerUrl: string;
  pricingHint: string;
}

/**
 * Curated B2B SaaS tools recommended by Zeoraz for startup founders and SMBs.
 * Update each `partnerUrl` with your PartnerStack tracking link (e.g. `https://try.webflow.com/...`).
 */
export const STARTUP_STACK_TOOLS: StartupTool[] = [
  {
    id: "webflow",
    name: "Webflow",
    category: "Web & Design",
    badge: "Marketing Sites",
    tagline: "Visual web development & enterprise CMS without fragile plugins.",
    whyWeRecommend:
      "Gives marketing teams full control over landing pages, SEO metadata, and CMS collections while keeping clean semantic HTML and fast hosting.",
    bestFor: "Startups needing high-converting marketing sites and editorial blogs.",
    partnerUrl: process.env.NEXT_PUBLIC_PARTNER_WEBFLOW_URL || "https://webflow.com/",
    pricingHint: "Free starter · Paid plans from $14/mo",
  },
  {
    id: "framer",
    name: "Framer",
    category: "Web & Design",
    badge: "Fast Launches",
    tagline: "Design and ship interactive product launch websites in hours.",
    whyWeRecommend:
      "Ideal when founders want Figma-speed design iteration with smooth motion, built-in localization, and instant CDN publishing.",
    bestFor: "Early-stage SaaS launches, waitlists, and design-forward brands.",
    partnerUrl: process.env.NEXT_PUBLIC_PARTNER_FRAMER_URL || "https://www.framer.com/",
    pricingHint: "Free tier · Custom domains from $5/mo",
  },
  {
    id: "notion",
    name: "Notion",
    category: "Workspace & PM",
    badge: "Team OS",
    tagline: "Connected docs, product roadmaps, wikis, and sprint boards.",
    whyWeRecommend:
      "Keeps PRDs, technical documentation, SOPs, and client portals in one clean workspace—eligible for Notion's generous startup credits.",
    bestFor: "Founders, product teams, and engineering documentation.",
    partnerUrl: process.env.NEXT_PUBLIC_PARTNER_NOTION_URL || "https://www.notion.com/",
    pricingHint: "Free for individuals · Plus from $10/seat",
  },
  {
    id: "monday",
    name: "Monday.com",
    category: "Workspace & PM",
    badge: "Client Delivery",
    tagline: "Visual project management, CRM pipelines, and automated workflows.",
    whyWeRecommend:
      "Great for non-technical teams managing multi-client delivery timelines, onboarding checklists, and automated status notifications.",
    bestFor: "Agencies, operations teams, and growing SMB sales pipelines.",
    partnerUrl: process.env.NEXT_PUBLIC_PARTNER_MONDAY_URL || "https://monday.com/",
    pricingHint: "Free up to 2 seats · Basic from $9/seat",
  },
  {
    id: "pandadoc",
    name: "PandaDoc",
    category: "E-Sign & Docs",
    badge: "Contracts & Proposals",
    tagline: "Create, track, and e-sign client proposals and MSAs effortlessly.",
    whyWeRecommend:
      "Replaces scattered PDFs with reusable proposal templates, instant e-signatures, and real-time alerts when a client opens your quote.",
    bestFor: "Service businesses, consultants, and B2B SaaS sales teams.",
    partnerUrl: process.env.NEXT_PUBLIC_PARTNER_PANDADOC_URL || "https://www.pandadoc.com/",
    pricingHint: "14-day free trial · Paid from $19/mo",
  },
  {
    id: "docsend",
    name: "Dropbox DocSend",
    category: "E-Sign & Docs",
    badge: "Fundraising",
    tagline: "Secure pitch deck sharing with slide-by-slide viewer analytics.",
    whyWeRecommend:
      "Lets founders control document access, update pitch decks without breaking links, and see exactly which slides investors spend time on.",
    bestFor: "Startup founders raising seed rounds and sharing confidential data rooms.",
    partnerUrl: process.env.NEXT_PUBLIC_PARTNER_DOCSEND_URL || "https://www.docsend.com/",
    pricingHint: "Free trial · Personal from $10/mo",
  },
  {
    id: "intercom",
    name: "Intercom",
    category: "AI & Support",
    badge: "AI Customer Service",
    tagline: "AI-first customer support agent, live chat, and onboarding messaging.",
    whyWeRecommend:
      "Pairs an accurate knowledge-base AI agent (Fin) with instant human handoff inside your web app—reducing support ticket backlog dramatically.",
    bestFor: "SaaS products scaling user onboarding and 24/7 customer support.",
    partnerUrl: process.env.NEXT_PUBLIC_PARTNER_INTERCOM_URL || "https://www.intercom.com/",
    pricingHint: "Early-stage startup discounts available",
  },
];
