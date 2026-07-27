import React, { useState } from "react";
import { Check, Gem, Box, Flame, Gift, Infinity as InfinityIcon } from "lucide-react";

const TIERS = [
  {
    id: "tier0",
    icon: Box,
    iconColor: "text-gray-300",
    label: "TIER 0",
    tagline: "Everything you need to start playing.",
    price: "Free",
    priceSuffix: "",
    cta: "Current plan",
    current: true,
  },
  {
    id: "tier1",
    icon: Gem,
    iconColor: "text-gray-300",
    label: "TIER 1",
    tagline: "Get a taste",
    price: "$3.99",
    priceSuffix: "/month",
    cta: "Subscribe",
  },
  {
    id: "tier2",
    icon: Flame,
    iconColor: "text-pink-400",
    label: "TIER 2",
    tagline: "Amplify your experience",
    price: "$7.99",
    priceSuffix: "/month",
    cta: "Free 7-days trial",
  },
  {
    id: "tier3",
    icon: Gift,
    iconColor: "text-[#f1a10d]",
    label: "TIER 3",
    tagline: "Reach new limits",
    price: "$12.99",
    priceSuffix: "/month",
    cta: "Subscribe",
  },
];

const SECTIONS = [
  {
    title: "Features",
    rows: [
      { label: "Access to Help and Help FAQ", values: [true, true, true, true] },
      { label: "Monthly Public Car Updates", values: [true, true, true, true] },
      { label: "Access to 100+ Public Servers", values: [true, true, true, true] },
      { label: "VIP slots for Tuned Cars on Public Servers", values: [false, true, true, true] },
      { label: 'VIP-Only "Public Pack" Servers', values: [false, true, true, true] },
      { label: "VIP Alternative and Drift Servers", values: [false, true, true, true] },
      { label: "In-game Badges", values: [false, true, true, true] },
      { label: "Spec Cars in Spec Servers", values: [false, false, true, true] },
      { label: "JDM, VTEC, and Manual servers", values: [false, false, true, true] },
      { label: "Complete Server Access", values: [false, false, false, true] },
      { label: "Community Voting Access", values: [false, false, false, true] },
      { label: "Early Access to Exclusive Content", values: [false, false, false, true] },
      { label: "Exclusive access to new Maps", values: [false, false, false, true] },
      { label: "Exclusive access to Spec cars on Public Servers", values: [false, false, false, true] },
      { label: "Three new Spec cars a month", values: [false, false, false, true] },
    ],
  },
  {
    title: "Server Hosting",
    rows: [
      { label: "Server Creation", values: [true, true, true, true] },
      { label: "Servers per day", values: ["1", "∞", "∞", "∞"] },
      { label: "Server Queue", values: [true, true, false, false] },
      { label: "Templates Limit", values: [true, true, false, false] },
      { label: "Server Config", values: [false, "LIMITED", "FULL", "full"] },
      { label: "Max Players", values: ["4", "5", "10", "∞"] },
      { label: "Session Time", values: ["1hr", "1hr", "6hr", "∞"] },
    ],
  },
];

function Cell({ value }) {
  if (value === true) {
    return <Check size={16} className="text-white mx-auto" />;
  }
  if (value === false) {
    return <span className="text-gray-700">—</span>;
  }
  if (value === "∞") {
    return <InfinityIcon size={16} className="text-white mx-auto" />;
  }
  return <span className="text-sm font-semibold text-white italic">{value}</span>;
}

export default function PlanComparisonTable() {
  const [currentPlan, setCurrentPlan] = useState("tier0");

  const handleSubscribe = (tier) => {
    if (tier.id === currentPlan) return;
    setCurrentPlan(tier.id);
    alert(`Subscribed to ${tier.label}`);
  };

  return (
    <section className="bg-black px-4 py-12">
      <div className="max-w-6xl mx-auto overflow-x-auto">
        <table className="w-full min-w-[700px] border-collapse text-left">
          <thead>
            <tr>
              <th className="sticky left-0 bg-black w-56"></th>
              {TIERS.map((tier) => {
                const Icon = tier.icon;
                const isCurrent = currentPlan === tier.id;
                return (
                  <th key={tier.id} className="px-3 pb-4 text-center align-bottom">
                    <div className={`flex items-center justify-center gap-1 text-xs font-semibold tracking-wide ${tier.iconColor}`}>
                      <Icon size={14} />
                      {tier.label}
                    </div>
                    <button
                      onClick={() => handleSubscribe(tier)}
                      disabled={isCurrent}
                      className={`mt-2 w-full py-2 rounded-md text-xs font-bold italic transition-colors ${
                        isCurrent
                          ? "bg-neutral-700 text-gray-300 cursor-default"
                          : "bg-white text-black hover:bg-gray-200"
                      }`}
                    >
                      {isCurrent ? "Current plan" : tier.cta}
                    </button>
                  </th>
                );
              })}
            </tr>
            <tr>
              <th className="sticky left-0 bg-black"></th>
              {TIERS.map((tier) => (
                <th key={tier.id} className="px-3 pb-4 text-center text-xs font-normal text-gray-400">
                  {tier.tagline}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {SECTIONS.map((section) => (
              <React.Fragment key={section.title}>
                <tr>
                  <td colSpan={TIERS.length + 1} className="pt-6 pb-2">
                    <span className="text-sm font-bold text-white">{section.title}</span>
                  </td>
                </tr>
                {section.rows.map((row, i) => (
                  <tr key={row.label} className={i % 2 === 0 ? "bg-neutral-900/40" : ""}>
                    <td className="sticky left-0 bg-inherit px-2 py-2.5 text-xs text-gray-300 w-56">
                      {row.label}
                    </td>
                    {row.values.map((value, idx) => (
                      <td key={idx} className="px-3 py-2.5 text-center">
                        <Cell value={value} />
                      </td>
                    ))}
                  </tr>
                ))}
              </React.Fragment>
            ))}

            {/* Price row */}
            <tr>
              <td className="sticky left-0 bg-black pt-6"></td>
              {TIERS.map((tier) => (
                <td key={tier.id} className="px-3 pt-6 text-center">
                  <span className="text-xl font-light text-gray-200">{tier.price}</span>
                  <span className="text-xs text-gray-500">{tier.priceSuffix}</span>
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  );
}