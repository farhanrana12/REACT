import React, { useState } from "react";
import { Check, Gem, Box, Flame, Gift } from "lucide-react";

const TIERS = [
  {
    id: "tier0",
    icon: Box,
    iconColor: "text-gray-300",
    label: "TIER 0",
    name: "Public",
    monthly: 0,
    annually: 0,
    cta: "Current plan",
    ctaStyle: "current",
    features: [
      "Access to 100+ public servers",
      "Monthly public car updates",
      "Help & FAQ support",
    ],
  },
  {
    id: "tier1",
    icon: Gem,
    iconColor: "text-gray-300",
    label: "TIER 1",
    name: "Public+",
    monthly: 3.99,
    annually: 38.3, // ~20% off annualized
    cta: "Subscribe",
    ctaStyle: "solid",
    features: [
      'Access to "Public Pack" Servers',
      "In-Game Badges",
      "VIP Alternative and Drift Servers",
      "Priority Queue for Server Hosting",
    ],
  },
  {
    id: "tier2",
    icon: Flame,
    iconColor: "text-orange-400",
    label: "TIER 2",
    name: "Midnight",
    monthly: 7.99,
    annually: 76.7,
    cta: "Free 7-days trial",
    ctaStyle: "solid",
    features: [
      "Spec Cars in Spec Servers",
      "JDM, VTEC, & Manual Servers",
      "10 Server Hosting Presets",
      "No Server Hosting Queue",
      "6-Hour Server Hosting Limit",
    ],
  },
  {
    id: "tier3",
    icon: Gift,
    iconColor: "text-pink-400",
    label: "TIER 3",
    name: "Underground",
    monthly: 12.99,
    annually: 124.7,
    cta: "Subscribe",
    ctaStyle: "solid",
    popular: true,
    features: [
      "Early Access to Content & Features",
      "Exclusive Access to 110 Map",
      "Three New Spec Cars Every Month",
      "Exclusive Access to Spec Cars on Public Servers",
      "Unlimited Server Hosting Presets",
      "No Time Limits on Server Hosting",
      "Host Up to 32 Players on Server Hosting",
    ],
  },
];

export default function PricingTiers() {
  const [billing, setBilling] = useState("monthly");
  const [currentPlan, setCurrentPlan] = useState("tier0");

  const handleSubscribe = (tier) => {
    setCurrentPlan(tier.id);
    alert(`Subscribed to ${tier.name} (${billing})`);
  };

  const formatPrice = (tier) => {
    if (tier.monthly === 0) return "Free";
    const price = billing === "monthly" ? tier.monthly : tier.annually;
    return `$${price.toFixed(2)}`;
  };

  return (
    <section className="bg-black min-h-screen px-4 py-16">
      {/* Billing toggle */}
      <div className="flex flex-col items-center mb-16">
        <div className="inline-flex bg-neutral-800 rounded-full p-1 relative">
          <button
            onClick={() => setBilling("monthly")}
            className={`px-5 py-2 rounded-full text-sm font-medium transition-colors ${
              billing === "monthly"
                ? "bg-white text-black"
                : "text-gray-300 hover:text-white"
            }`}
          >
            Monthly
          </button>
          <div className="relative">
            <button
              onClick={() => setBilling("annually")}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-colors ${
                billing === "annually"
                  ? "bg-white text-black"
                  : "text-gray-300 hover:text-white"
              }`}
            >
              Annually
            </button>
            <span className="absolute -top-2 -right-2 bg-green-500 text-black text-[10px] font-bold px-2 py-0.5 rounded-full">
              Save 20%
            </span>
          </div>
        </div>
        <p className="mt-4 text-sm text-gray-400">
          Can't choose?{" "}
          <a href="#" className="text-white underline hover:text-gray-200">
            Compare plans &gt;
          </a>
        </p>
      </div>

      {/* Tier cards */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {TIERS.map((tier) => {
          const Icon = tier.icon;
          const isCurrent = currentPlan === tier.id;

          return (
            <div
              key={tier.id}
              className={`relative rounded-xl overflow-hidden flex flex-col ${
                tier.popular
                  ? "bg-gradient-to-b from-yellow-[#f1a10d] to-neutral-900 border border-[#f1a10d]"
                  : "bg-neutral-900 border border-neutral-800"
              }`}
            >
              {tier.popular && (
                <div className="bg-[#f1a10d] text-white text-xs font-bold tracking-wide px-4 py-2">
                  MOST POPULAR
                </div>
              )}

              <div className="p-6 flex flex-col flex-1">
                <div className={`flex items-center gap-2 text-xs font-semibold tracking-wide ${tier.iconColor}`}>
                  <Icon size={16} />
                  {tier.label}
                </div>

                <p className="mt-4 text-gray-300">{tier.name}</p>
                <p className="mt-1 text-3xl font-extrabold text-white flex items-baseline gap-1">
                  {formatPrice(tier)}
                  {tier.monthly > 0 && (
                    <span className="text-sm font-normal text-[#f1a10d]">
                      /{billing === "monthly" ? "month" : "year"}
                    </span>
                  )}
                </p>

                <button
                  onClick={() => !isCurrent && handleSubscribe(tier)}
                  disabled={isCurrent}
                  className={`mt-5 w-full py-2.5 rounded-md text-sm font-bold italic transition-colors ${
                    isCurrent
                      ? "bg-neutral-700 text-gray-300 cursor-default"
                      : "bg-white text-black hover:bg-gray-200"
                  }`}
                >
                  {isCurrent ? "Current plan" : tier.cta}
                </button>

                <button className="mt-3 flex items-center justify-center gap-1 text-xs text-gray-400 hover:text-white underline">
                  <Gift size={12} />
                  Send as a gift
                </button>

                <ul className="mt-6 space-y-3 flex-1">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2 text-sm text-gray-300">
                      <Check size={16} className="text-green-400 shrink-0 mt-0.5" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}