import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  Code2,
  Cpu,
  FileCheck2,
  GitBranch,
  Lock,
  Mail,
  RefreshCw,
  Server,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Company Policy & Engineering Standards | Zeoraz",
  description:
    "Zeoraz official company policies, client engagement terms, data privacy commitments, and engineering environment acknowledgment.",
};

const companyPolicies = [
  {
    icon: FileCheck2,
    title: "1. Clear Scope, Milestones & Delivery",
    points: [
      "Every project begins with a written scope, feature checklist, and realistic delivery schedule before any work starts.",
      "Clients receive live preview links throughout development so progress is transparent at every stage.",
      "Standard delivery windows: 5–7 days for Launchpad websites, 2–3 weeks for Growth Storefronts, and 4–8 weeks for Scale Suite builds.",
    ],
  },
  {
    icon: RefreshCw,
    title: "2. Revisions & Scope Changes",
    points: [
      "Each package includes structured UI/content revision rounds during the preview phase to ensure full satisfaction.",
      "New features or major architectural changes requested outside the agreed scope are estimated clearly and approved in writing before implementation.",
    ],
  },
  {
    icon: ShieldCheck,
    title: "3. Payments, Ownership & IP Rights",
    points: [
      "Projects follow a milestone payment structure (typically 50% kickoff deposit and 50% upon final approval before production handover).",
      "Upon full payment, the client receives 100% ownership of custom project source code, UI assets, and deployed domains.",
      "If a project is cancelled mid-way, only completed and delivered milestone work is billed.",
    ],
  },
  {
    icon: Lock,
    title: "4. Privacy, Confidentiality & Security",
    points: [
      "All client business ideas, customer records, API keys, and credentials are treated as strictly confidential (NDA-ready on request).",
      "We never sell, share, or reuse proprietary client data or private business logic across other projects.",
      "Credentials are stored using encrypted environment variables and never hardcoded in source repositories.",
    ],
  },
  {
    icon: Sparkles,
    title: "5. Post-Launch Warranty & Support",
    points: [
      "Every completed build includes a post-launch bug-fix warranty period (14 days on Starter builds, 30 days on Storefront & Scale builds) for issues within the original scope.",
      "Ongoing updates, uptime monitoring, backups, and feature additions are available via our Monthly Care & Hosting Plan.",
    ],
  },
];

const environmentStandards = [
  {
    icon: Code2,
    title: "Modern Type-Safe Stack",
    desc: "Built on Next.js, React, TypeScript, and Tailwind CSS with structured Prisma/MongoDB or PostgreSQL data models for long-term maintainability.",
  },
  {
    icon: GitBranch,
    title: "Version Control & Quality Gates",
    desc: "All changes are tracked in Git and verified with strict TypeScript compilation (tsc --noEmit) and ESLint static analysis before release.",
  },
  {
    icon: Server,
    title: "Isolated Environments",
    desc: "Clean separation between local development, live staging previews, and production deployments—protecting live customer traffic during updates.",
  },
  {
    icon: Cpu,
    title: "AI & Automation Guardrails",
    desc: "Custom AI agents and WhatsApp/email workflows are scoped strictly to your approved knowledge base with clean human-handoff paths.",
  },
];

export default function PoliciesPage() {
  return (
    <div className="min-h-screen bg-white text-[#0F172A] font-sans flex flex-col">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 bg-white/90 backdrop-blur-md border-b border-slate-200/80 px-4 sm:px-6 lg:px-12 py-4">
        <div className="max-w-5xl mx-auto flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-2.5">
            <Image
              src="/images/logo.png"
              alt="Zeoraz logo"
              width={28}
              height={28}
              className="w-7 h-7 object-contain"
            />
            <span className="font-serif text-xl sm:text-2xl tracking-tight text-[#0F172A]">
              Zeoraz
            </span>
          </Link>

          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#475569] hover:text-[#0F172A] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Back to Home
            </Link>
            <Link
              href="/#contact"
              className="px-4 py-2 rounded-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-medium inline-flex items-center gap-1 transition-colors"
            >
              Contact Us <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Header */}
        <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-12 bg-[#F8FAFC] border-b border-slate-200/80">
          <div className="max-w-4xl mx-auto">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EFF6FF] text-xs font-medium text-[#1D4ED8] border border-[#DBEAFE] mb-4">
              <ShieldCheck className="w-3.5 h-3.5 text-[#2563EB]" /> Client Trust &amp; Transparency
            </span>
            <h1 className="font-serif text-3xl sm:text-5xl tracking-[-0.02em] text-[#0F172A] leading-[1.08] mb-4">
              Company Policy &amp; Engineering Environment Acknowledgment
            </h1>
            <p className="text-sm sm:text-base text-[#475569] leading-relaxed max-w-2xl">
              This document outlines how Zeoraz works with clients, protects your data and intellectual property, and maintains production-grade software engineering standards across every website, mobile app, and AI solution we deliver.
            </p>
            <p className="text-xs text-[#64748B] mt-4">
              Last Updated: December 2026 · Applicable to all Zeoraz web, mobile, e-commerce, and AI projects.
            </p>
          </div>
        </section>

        {/* Part 1: Company Policy */}
        <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-12 bg-white">
          <div className="max-w-4xl mx-auto">
            <div className="mb-10">
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#2563EB]">
                Part 01
              </span>
              <h2 className="font-serif text-2xl sm:text-4xl text-[#0F172A] mt-1">
                Company Policy &amp; Client Terms
              </h2>
            </div>

            <div className="space-y-5">
              {companyPolicies.map((policy) => {
                const Icon = policy.icon;
                return (
                  <div
                    key={policy.title}
                    className="p-6 sm:p-7 rounded-2xl bg-[#F8FAFC] border border-slate-200/80"
                  >
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-9 h-9 rounded-xl bg-[#EFF6FF] border border-[#DBEAFE] text-[#2563EB] flex items-center justify-center shrink-0">
                        <Icon className="w-4 h-4" />
                      </div>
                      <h3 className="text-base sm:text-lg font-semibold text-[#0F172A]">
                        {policy.title}
                      </h3>
                    </div>
                    <ul className="space-y-2.5 pl-1">
                      {policy.points.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2.5 text-xs sm:text-sm text-[#334155] leading-relaxed"
                        >
                          <CheckCircle2 className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Part 2: Development Environment Acknowledgment */}
        <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-12 bg-[#F8FAFC] border-t border-slate-200/80">
          <div className="max-w-4xl mx-auto">
            <div className="mb-10">
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#2563EB]">
                Part 02
              </span>
              <h2 className="font-serif text-2xl sm:text-4xl text-[#0F172A] mt-1 mb-2">
                Our Engineering &amp; Environment Acknowledgment
              </h2>
              <p className="text-xs sm:text-sm text-[#475569] max-w-2xl leading-relaxed">
                We commit to building every client system inside a clean, reproducible, security-conscious development environment:
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {environmentStandards.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="p-6 rounded-2xl bg-white border border-slate-200/80 shadow-xs"
                  >
                    <div className="w-10 h-10 rounded-xl bg-[#EFF6FF] border border-[#DBEAFE] text-[#2563EB] flex items-center justify-center mb-4">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-sm sm:text-base font-semibold text-[#0F172A] mb-2">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Customer Acknowledgment Box */}
            <div className="mt-10 p-6 sm:p-8 rounded-3xl bg-[#0F172A] text-white flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div>
                <h3 className="font-serif text-2xl mb-1.5">
                  Questions or Need a Signed Agreement?
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 max-w-xl leading-relaxed">
                  Reach out anytime for an official project proposal, custom SLA, or signed NDA before sharing sensitive requirements.
                </p>
                <a
                  href="mailto:info.zeoraz@gmail.com"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#93C5FD] hover:text-white mt-3 transition-colors"
                >
                  <Mail className="w-3.5 h-3.5" /> info.zeoraz@gmail.com
                </a>
              </div>
              <Link
                href="/#contact"
                className="px-6 py-3 rounded-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 shrink-0 transition-colors"
              >
                Start a Project <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
