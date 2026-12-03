"use client";

import React, { useState } from "react";
import { ArrowRight, Bot, CheckCircle2, ShieldCheck, Sparkles, Wrench } from "lucide-react";

export interface PackagesSectionProps {
  onSelectPackage: (serviceValue: string) => void;
}

interface PackageTier {
  id: string;
  name: string;
  badge: string;
  subtitle: string;
  usdPrice: string;
  usdNowPrice: string;
  lkrPrice: string;
  lkrNowPrice: string;
  timeline: string;
  serviceValue: string;
  featured?: boolean;
  ctaLabel: string;
  features: string[];
}

const packageTiers: PackageTier[] = [
  {
    id: "launchpad",
    name: "Launchpad",
    badge: "Starter Website",
    subtitle: "For startups, portfolios, and local businesses needing fast online credibility.",
    usdPrice: "$299",
    usdNowPrice: "$254",
    lkrPrice: "LKR 65,000",
    lkrNowPrice: "LKR 55,250",
    timeline: "5–7 days delivery",
    serviceValue: "Launchpad — Starter Website ($299+)",
    ctaLabel: "Start with Launchpad",
    features: [
      "3–5 page responsive Next.js website",
      "Mobile-first UI & foundational SEO setup",
      "Contact form + direct WhatsApp button",
      "Custom domain & Vercel cloud deployment",
    ],
  },
  {
    id: "growth",
    name: "Growth Storefront",
    badge: "Most Popular",
    subtitle: "For retail brands and service businesses ready to capture orders and leads online.",
    usdPrice: "$799",
    usdNowPrice: "$679",
    lkrPrice: "LKR 180,000",
    lkrNowPrice: "LKR 153,000",
    timeline: "2–3 weeks delivery",
    serviceValue: "Growth Storefront — E-Commerce ($799+)",
    featured: true,
    ctaLabel: "Choose Growth Storefront",
    features: [
      "Custom storefront or Zeoraz Marketplace subdomain",
      "Product catalog, cart & Stripe / WhatsApp checkout",
      "Instant email & WhatsApp order notifications",
      "Speed, Core Web Vitals & SEO optimization",
    ],
  },
  {
    id: "scale",
    name: "Scale Suite",
    badge: "Full Stack + AI",
    subtitle: "For funded startups and growing teams needing web, mobile, and 24/7 AI automation.",
    usdPrice: "$2,500+",
    usdNowPrice: "$2,125+",
    lkrPrice: "LKR 600,000+",
    lkrNowPrice: "LKR 510,000+",
    timeline: "4–8 weeks delivery",
    serviceValue: "Scale Suite — Full Stack + AI ($2,500+)",
    ctaLabel: "Request Scale Suite",
    features: [
      "Custom web app, database & user authentication",
      "24/7 AI Chat Assistant trained on your business",
      "iOS & Android mobile app + API integrations",
      "Analytics dashboard & priority support",
    ],
  },
];

const addOns = [
  {
    title: "AI Lead & Support Bot",
    usd: "$199 setup",
    lkr: "LKR 45,000 setup",
    desc: "Add an AI assistant with WhatsApp & email lead capture to any existing website.",
    serviceValue: "AI Chat & Lead Alerts",
    icon: Bot,
  },
  {
    title: "Monthly Care & Hosting",
    usd: "$49 / mo",
    lkr: "LKR 12,000 / mo",
    desc: "Uptime monitoring, backups, security updates, and monthly UI/content edits.",
    serviceValue: "Monthly Care & Hosting Plan",
    icon: Wrench,
  },
  {
    title: "Free 15-Min Site Audit",
    usd: "Free",
    lkr: "Free",
    desc: "Get a quick speed, UX, and conversion review before committing to a build.",
    serviceValue: "Website Building",
    icon: ShieldCheck,
  },
];

const DiscountTagBadge: React.FC = () => (
  <div
    aria-label="15% Off"
    className="inline-flex items-center drop-shadow-[0_6px_12px_rgba(185,28,28,0.28)] select-none"
  >
    <svg
      width="94"
      height="48"
      viewBox="0 0 110 56"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-[88px] sm:w-[96px] h-auto"
    >
      {/* Hang-tag body */}
      <path
        d="M24 4 H100 C104.418 4 108 7.582 108 12 V44 C108 48.418 104.418 52 100 52 H24 C20.5 52 17.2 50.3 15.1 47.5 L4.8 33.4 C2.4 30.2 2.4 25.8 4.8 22.6 L15.1 8.5 C17.2 5.7 20.5 4 24 4 Z"
        fill="#B91C1C"
      />
      {/* Tag hole & string */}
      <circle cx="23" cy="28" r="6.5" fill="#FFFFFF" />
      <path
        d="M17.5 23 C12 19 8 15 6 10"
        stroke="#FFFFFF"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      {/* 15% */}
      <text
        x="67"
        y="26"
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize="21"
        fontWeight="900"
        fontFamily="system-ui, -apple-system, sans-serif"
      >
        15%
      </text>
      {/* OFF pill */}
      <rect x="42" y="31" width="50" height="15" rx="2.5" fill="#FFFFFF" />
      <text
        x="67"
        y="42"
        textAnchor="middle"
        fill="#B91C1C"
        fontSize="11"
        fontWeight="900"
        letterSpacing="2.5"
        fontFamily="system-ui, -apple-system, sans-serif"
      >
        OFF
      </text>
    </svg>
  </div>
);

export const PackagesSection: React.FC<PackagesSectionProps> = ({ onSelectPackage }) => {
  const [currency, setCurrency] = useState<"USD" | "LKR">("USD");

  return (
    <section
      id="packages"
      className="scroll-mt-24 py-16 sm:py-24 px-4 sm:px-6 lg:px-12 bg-white border-t border-slate-200/70"
    >
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-xl">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EFF6FF] text-xs font-medium text-[#1D4ED8] border border-[#DBEAFE] mb-3">
              <Sparkles className="w-3.5 h-3.5 text-[#2563EB]" /> Transparent Packages
            </span>
            <h2 className="font-serif font-normal text-3xl sm:text-5xl tracking-[-0.02em] text-[#0F172A] leading-[1.08] mb-3">
              Clear Packages Built <br />
              for Every Stage
            </h2>
            <p className="text-xs sm:text-sm text-[#64748B]">
              Pick a starting package below—every build includes clean source code, mobile responsiveness, and direct support.
            </p>
          </div>

          {/* Currency Toggle */}
          <div
            role="group"
            aria-label="Select pricing currency"
            className="inline-flex items-center p-1 rounded-full bg-[#F1F5F9] border border-slate-200 self-start md:self-auto"
          >
            {(["USD", "LKR"] as const).map((curr) => (
              <button
                key={curr}
                type="button"
                onClick={() => setCurrency(curr)}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                  currency === curr
                    ? "bg-[#0F172A] text-white shadow-xs"
                    : "text-[#475569] hover:text-[#0F172A]"
                }`}
              >
                {curr === "USD" ? "USD ($)" : "LKR (Rs)"}
              </button>
            ))}
          </div>
        </div>

        {/* 3 Core Package Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 pt-2">
          {packageTiers.map((tier) => (
            <div
              key={tier.id}
              className={`relative rounded-3xl p-6 sm:p-7 pt-8 sm:pt-9 flex flex-col justify-between transition-all ${
                tier.featured
                  ? "bg-[#0F172A] text-white border border-[#0F172A] shadow-xl shadow-slate-900/10"
                  : "bg-[#F8FAFC] text-[#0F172A] border border-slate-200/80 hover:border-[#2563EB]/40 hover:bg-white hover:shadow-lg"
              }`}
            >
              <div className="absolute -top-4 right-5 -rotate-3 z-10 pointer-events-none">
                <DiscountTagBadge />
              </div>
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span
                    className={`inline-flex items-center px-3 py-1 rounded-full text-[11px] font-semibold uppercase tracking-wider ${
                      tier.featured
                        ? "bg-[#2563EB] text-white"
                        : "bg-[#EFF6FF] text-[#1D4ED8] border border-[#DBEAFE]"
                    }`}
                  >
                    {tier.badge}
                  </span>
                  <span
                    className={`text-[11px] font-medium ${
                      tier.featured ? "text-slate-300" : "text-[#64748B]"
                    }`}
                  >
                    {tier.timeline}
                  </span>
                </div>

                <h3 className="font-serif text-2xl sm:text-3xl tracking-tight mb-2">
                  {tier.name}
                </h3>
                <p
                  className={`text-xs leading-relaxed mb-5 ${
                    tier.featured ? "text-slate-300" : "text-[#475569]"
                  }`}
                >
                  {tier.subtitle}
                </p>

                <div className="mb-6 pb-5 border-b border-current/10 space-y-1">
                  <div className="flex items-center gap-2">
                    <span
                      className={`text-sm sm:text-base font-semibold line-through decoration-red-500 decoration-2 ${
                        tier.featured ? "text-slate-400" : "text-[#64748B]"
                      }`}
                    >
                      {currency === "USD" ? tier.usdPrice : tier.lkrPrice}
                    </span>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-red-500">
                      Now
                    </span>
                  </div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl sm:text-4xl font-bold tracking-tight">
                      {currency === "USD" ? tier.usdNowPrice : tier.lkrNowPrice}
                    </span>
                    <span
                      className={`text-xs ${
                        tier.featured ? "text-slate-400" : "text-[#64748B]"
                      }`}
                    >
                      starting
                    </span>
                  </div>
                </div>

                <ul className="space-y-3 mb-7">
                  {tier.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5 text-xs leading-relaxed">
                      <CheckCircle2
                        className={`w-4 h-4 shrink-0 mt-0.5 ${
                          tier.featured ? "text-[#60A5FA]" : "text-[#2563EB]"
                        }`}
                      />
                      <span className={tier.featured ? "text-slate-200" : "text-[#334155]"}>
                        {feat}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => onSelectPackage(tier.serviceValue)}
                className={`w-full py-3 px-5 rounded-full text-xs font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer ${
                  tier.featured
                    ? "bg-[#2563EB] hover:bg-[#1D4ED8] text-white shadow-sm shadow-[#2563EB]/30"
                    : "bg-[#0F172A] hover:bg-[#1E293B] text-white"
                }`}
              >
                {tier.ctaLabel} <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>

        {/* Add-ons & Retainers Strip */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
          {addOns.map((addon) => {
            const Icon = addon.icon;
            return (
              <button
                key={addon.title}
                type="button"
                onClick={() => onSelectPackage(addon.serviceValue)}
                className="group text-left p-5 rounded-2xl bg-[#F8FAFC] border border-slate-200/80 hover:bg-white hover:border-[#2563EB]/40 transition-all cursor-pointer flex items-start gap-3.5"
              >
                <div className="w-9 h-9 rounded-xl bg-[#EFF6FF] border border-[#DBEAFE] text-[#2563EB] flex items-center justify-center shrink-0">
                  <Icon className="w-4 h-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <h4 className="text-xs font-semibold text-[#0F172A] group-hover:text-[#2563EB] transition-colors">
                      {addon.title}
                    </h4>
                    <span className="text-xs font-bold text-[#2563EB] whitespace-nowrap">
                      {currency === "USD" ? addon.usd : addon.lkr}
                    </span>
                  </div>
                  <p className="text-[11px] text-[#64748B] leading-relaxed">
                    {addon.desc}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
