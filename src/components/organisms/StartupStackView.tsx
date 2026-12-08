"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  FileSignature,
  KanbanSquare,
  Layers,
  Layout,
  MessageSquareText,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { STARTUP_STACK_TOOLS, type StackCategory } from "@/lib/startupStack";

const CATEGORIES: Array<"All" | StackCategory> = [
  "All",
  "Web & Design",
  "Workspace & PM",
  "E-Sign & Docs",
  "AI & Support",
];

function CategoryIcon({ category }: { category: StackCategory }) {
  switch (category) {
    case "Web & Design":
      return <Layout className="w-4 h-4 text-[#2563EB]" />;
    case "Workspace & PM":
      return <KanbanSquare className="w-4 h-4 text-[#2563EB]" />;
    case "E-Sign & Docs":
      return <FileSignature className="w-4 h-4 text-[#2563EB]" />;
    case "AI & Support":
      return <MessageSquareText className="w-4 h-4 text-[#2563EB]" />;
  }
}

export function StartupStackView() {
  const [activeCategory, setActiveCategory] = useState<"All" | StackCategory>("All");

  const visibleTools =
    activeCategory === "All"
      ? STARTUP_STACK_TOOLS
      : STARTUP_STACK_TOOLS.filter((tool) => tool.category === activeCategory);

  return (
    <div className="min-h-screen bg-white text-[#0F172A] font-sans flex flex-col">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 bg-white/90 backdrop-blur-md border-b border-slate-200/80 px-4 sm:px-6 lg:px-12 py-4">
        <div className="max-w-5xl mx-auto flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-2.5 group">
            <Image
              src="/images/logo.png"
              alt="Zeoraz logo"
              width={28}
              height={28}
              className="w-7 h-7 object-contain"
            />
            <span className="font-serif text-xl tracking-tight text-[#0F172A]">
              Zeoraz
            </span>
          </Link>

          <div className="flex items-center gap-3">
            <Link
              href="/policies"
              className="hidden sm:inline-flex text-xs font-medium text-[#475569] hover:text-[#0F172A] transition-colors"
            >
              Company Policy
            </Link>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#475569] hover:text-[#0F172A] px-3.5 py-2 rounded-full border border-slate-200 hover:border-slate-300 transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Home</span>
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1 px-4 sm:px-6 lg:px-12 py-12 sm:py-16">
        <div className="max-w-5xl mx-auto space-y-12">
          {/* Editorial Intro */}
          <div className="space-y-4 border-b border-slate-200/80 pb-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200/70 text-[11px] font-semibold text-[#2563EB] uppercase tracking-wider">
              <Layers className="w-3.5 h-3.5" />
              <span>Recommended Startup Stack</span>
            </div>
            <h1 className="font-serif text-3xl sm:text-5xl text-[#0F172A] tracking-tight leading-[1.1]">
              Tools We Recommend for Modern Startups
            </h1>
            <p className="text-sm sm:text-base text-[#475569] max-w-2xl leading-relaxed">
              Every website, SaaS MVP, or AI workflow needs reliable supporting tools around it. Here is the exact, battle-tested software stack Zeoraz recommends to founders for launches, documentation, client contracts, and AI support.
            </p>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center gap-2">
            {CATEGORIES.map((category) => {
              const isSelected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`px-4 py-2 rounded-full text-xs font-medium border transition-all cursor-pointer ${
                    isSelected
                      ? "bg-[#0F172A] text-white border-[#0F172A] shadow-xs"
                      : "bg-white text-[#475569] border-slate-200 hover:border-slate-300 hover:text-[#0F172A]"
                  }`}
                >
                  {category === "All" ? "All Recommended Tools" : category}
                </button>
              );
            })}
          </div>

          {/* Tool Cards Grid */}
          <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {visibleTools.map((tool) => (
              <article
                key={tool.id}
                className="rounded-2xl border border-slate-200/80 bg-[#F8FAFC]/70 hover:bg-white p-6 sm:p-7 flex flex-col justify-between transition-all hover:border-blue-200 hover:shadow-md"
              >
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-white border border-slate-200/90 flex items-center justify-center shrink-0 shadow-xs">
                        <CategoryIcon category={tool.category} />
                      </div>
                      <div>
                        <h2 className="text-lg font-semibold text-[#0F172A] leading-tight">
                          {tool.name}
                        </h2>
                        <span className="text-[11px] font-medium text-[#64748B]">
                          {tool.category}
                        </span>
                      </div>
                    </div>

                    <span className="px-2.5 py-1 rounded-full bg-white border border-slate-200 text-[10px] font-semibold text-[#334155] whitespace-nowrap">
                      {tool.badge}
                    </span>
                  </div>

                  <p className="text-sm font-medium text-[#0F172A] leading-snug">
                    {tool.tagline}
                  </p>

                  <div className="space-y-2 text-xs text-[#475569] leading-relaxed">
                    <p>
                      <strong className="text-[#0F172A]">Why we recommend it:</strong>{" "}
                      {tool.whyWeRecommend}
                    </p>
                    <p className="flex items-start gap-2 pt-1">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#15803D] shrink-0 mt-0.5" />
                      <span>
                        <strong className="text-[#0F172A]">Best for:</strong> {tool.bestFor}
                      </span>
                    </p>
                  </div>
                </div>

                <div className="pt-5 mt-6 border-t border-slate-200/80 flex items-center justify-between gap-3">
                  <span className="text-[11px] font-medium text-[#64748B]">
                    {tool.pricingHint}
                  </span>

                  <a
                    href={tool.partnerUrl}
                    target="_blank"
                    rel="noopener noreferrer sponsored"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-medium transition-colors shrink-0"
                  >
                    <span>Explore {tool.name}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </article>
            ))}
          </section>

          {/* Custom Build CTA Banner (Native to Zeoraz) */}
          <section className="rounded-2xl border border-slate-200 bg-[#0F172A] text-white p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div className="space-y-1.5 max-w-xl">
              <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-blue-300">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Need Custom Engineering?</span>
              </div>
              <h2 className="font-serif text-2xl sm:text-3xl tracking-tight">
                Want Zeoraz to wire your full startup stack together?
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Whether you need a custom Next.js web app, CRM integration, or an AI workflow connecting Notion, Slack, and your database, our engineering team can build and deploy it end-to-end.
              </p>
            </div>

            <Link
              href="/#contact"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-medium transition-colors whitespace-nowrap shrink-0"
            >
              <span>Talk With Zeoraz</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </section>

          {/* Clean FTC / Partner Disclosure */}
          <aside className="rounded-xl border border-slate-200/80 bg-[#F8FAFC] p-4 sm:p-5 flex items-start gap-3 text-xs text-[#475569] leading-relaxed">
            <ShieldCheck className="w-4 h-4 text-[#15803D] shrink-0 mt-0.5" />
            <p>
              <strong className="text-[#0F172A]">Transparency &amp; Partner Disclosure:</strong>{" "}
              Zeoraz only recommends software tools we have evaluated for startup reliability and engineering workflows. Some outbound links on this page are partner referral links (via PartnerStack and official vendor programs)—if your team subscribes through our link, Zeoraz may earn a partner commission at zero extra cost to you.
            </p>
          </aside>
        </div>
      </main>

      {/* Simple Footer */}
      <footer className="border-t border-slate-200/80 px-4 sm:px-6 lg:px-12 py-6">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#64748B]">
          <p>© {new Date().getFullYear()} Zeoraz. Built for fast, practical product engineering.</p>
          <div className="flex items-center gap-4">
            <Link href="/policies" className="hover:text-[#0F172A] transition-colors">
              Company Policy
            </Link>
            <Link href="/" className="text-[#2563EB] hover:underline font-medium">
              Return to Zeoraz Home &rarr;
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
