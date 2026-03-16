"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const customEase = [0.22, 1, 0.36, 1] as const;

const budgetSteps = [500, 1000, 1500, 2000, 3000, 5000, 7500, 10000, 15000, 20000];

function formatBudget(value: number) {
  return value >= 20000
    ? "$20,000+"
    : `$${value.toLocaleString()}`;
}

function getProjectScope(value: number) {
  if (value <= 1000)
    return {
      label: "Starter",
      description:
        "A clean, fast 3\u20135 page website to get your business online and looking professional. Perfect if you need a solid foundation.",
    };
  if (value <= 3000)
    return {
      label: "Growth",
      description:
        "A feature-rich site with CMS, blog, booking forms, and local SEO. For businesses ready to start generating leads online.",
    };
  if (value <= 7500)
    return {
      label: "Professional",
      description:
        "A full digital platform \u2014 dashboards, user accounts, e-commerce, custom integrations. For businesses scaling up operations.",
    };
  return {
    label: "Enterprise",
    description:
      "The whole package. AI-powered features, custom admin panels, advanced analytics, multi-location support. For businesses that want to dominate their market.",
  };
}

const allFeatures = [
  { name: "Custom responsive website", minBudget: 500 },
  { name: "Mobile-first design", minBudget: 500 },
  { name: "SEO foundation", minBudget: 500 },
  { name: "Contact forms & lead capture", minBudget: 500 },
  { name: "Brand identity & styling", minBudget: 500 },
  { name: "Content management system", minBudget: 1000 },
  { name: "Google Analytics & tracking", minBudget: 1000 },
  { name: "Blog / news section", minBudget: 1500 },
  { name: "Social media integration", minBudget: 1500 },
  { name: "Advanced SEO & local search", minBudget: 2000 },
  { name: "User accounts & authentication", minBudget: 2000 },
  { name: "Booking & scheduling system", minBudget: 3000 },
  { name: "Client dashboard", minBudget: 3000 },
  { name: "E-commerce functionality", minBudget: 3000 },
  { name: "Admin panel & management tools", minBudget: 5000 },
  { name: "Custom integrations & APIs", minBudget: 5000 },
  { name: "AI-powered features", minBudget: 7500 },
  { name: "Advanced analytics dashboard", minBudget: 7500 },
  { name: "Multi-location support", minBudget: 10000 },
  { name: "Dedicated account manager", minBudget: 10000 },
  { name: "Priority support & SLA", minBudget: 15000 },
  { name: "Custom AI integrations", minBudget: 15000 },
];

const recentProjects = [
  { name: "Maple & Main Bakery", scope: "Website + Online Ordering", tier: "Growth" },
  { name: "Ridgeline Roofing", scope: "Website + Lead Gen + SEO", tier: "Professional" },
  { name: "Greenfield Dental", scope: "Website + Patient Portal + Booking", tier: "Professional" },
];

export default function Pricing() {
  const [stepIndex, setStepIndex] = useState(2);
  const budget = budgetSteps[stepIndex];
  const scope = getProjectScope(budget);
  const includedFeatures = allFeatures.filter((f) => f.minBudget <= budget);
  const upcomingFeatures = allFeatures
    .filter((f) => f.minBudget > budget)
    .slice(0, 3);

  return (
    <section id="pricing" className="bg-[#FAF8F5] py-32 md:py-40">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid lg:grid-cols-[1fr_1.2fr] gap-16 lg:gap-24">
          {/* Left — heading + slider, sticky on desktop */}
          <div className="lg:sticky lg:top-32 lg:self-start">
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ ease: customEase }}
              className="text-sm text-[#78716C] tracking-wide"
            >
              Your investment
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1, ease: customEase }}
              className="mt-3 text-5xl sm:text-6xl font-[family-name:var(--font-serif)] text-[#1A1A1A] leading-[1]"
            >
              Choose your
              <br />
              <span className="italic">budget</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, ease: customEase }}
              className="mt-6 text-[#78716C] leading-relaxed max-w-md"
            >
              Every business is different. Select your budget and see exactly
              what we can build for you — no hidden fees, no surprises.
            </motion.p>

            {/* Budget selector */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, ease: customEase }}
              className="mt-10"
            >
              <div className="flex items-baseline justify-between mb-4">
                <span className="font-[family-name:var(--font-serif)] text-5xl sm:text-6xl text-[#1A1A1A]">
                  {formatBudget(budget)}
                </span>
                <span className="text-sm text-[#0D9488] font-medium tracking-wide uppercase">
                  {scope.label}
                </span>
              </div>

              {/* Slider */}
              <div className="relative mt-2">
                <input
                  type="range"
                  min={0}
                  max={budgetSteps.length - 1}
                  value={stepIndex}
                  onChange={(e) => setStepIndex(Number(e.target.value))}
                  className="w-full h-1.5 appearance-none bg-[#E7E5E4] rounded-full outline-none cursor-pointer
                    [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:h-5
                    [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-[#0A0A0A] [&::-webkit-slider-thumb]:cursor-pointer
                    [&::-webkit-slider-thumb]:transition-transform [&::-webkit-slider-thumb]:hover:scale-125
                    [&::-moz-range-thumb]:w-5 [&::-moz-range-thumb]:h-5 [&::-moz-range-thumb]:rounded-full
                    [&::-moz-range-thumb]:bg-[#0A0A0A] [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:cursor-pointer"
                />
                <div className="flex justify-between mt-2 text-xs text-[#A8A29E]">
                  <span>$500</span>
                  <span>$20k+</span>
                </div>
              </div>

              <p className="mt-6 text-sm text-[#78716C] leading-relaxed">
                {scope.description}
              </p>
            </motion.div>

            {/* CTA */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, ease: customEase }}
              className="mt-10"
            >
              <a
                href="#contact"
                className="group inline-flex items-center gap-2 rounded-xl bg-[#0A0A0A] px-8 py-4 text-sm font-medium text-white tracking-wide transition-all hover:bg-[#171717] hover:gap-3"
              >
                Start your project
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
              </a>
              <p className="mt-4 text-sm text-[#78716C] italic font-[family-name:var(--font-serif)]">
                Every project begins with a free consultation.
              </p>
            </motion.div>

            {/* Recent projects */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, ease: customEase }}
              className="mt-12 pt-8 border-t border-[#E7E5E4]"
            >
              <p className="text-xs uppercase tracking-widest text-[#A8A29E] mb-4">
                Recent projects
              </p>
              <div className="space-y-3">
                {recentProjects.map((project) => (
                  <div key={project.name} className="flex items-center justify-between text-sm">
                    <span className="text-[#1A1A1A] font-medium">
                      {project.name}
                    </span>
                    <span className="text-[#A8A29E] text-xs hidden sm:block">
                      {project.scope}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right — features list */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, ease: customEase }}
          >
            <p className="text-sm font-medium uppercase tracking-widest text-[#78716C] mb-6">
              What&apos;s included
            </p>

            <div className="space-y-0 border-t border-[#D6D3D1]">
              {includedFeatures.map((feature, i) => (
                <motion.div
                  key={feature.name}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    delay: i * 0.03,
                    duration: 0.3,
                    ease: customEase,
                  }}
                  className="flex items-center justify-between py-4 border-b border-[#E7E5E4]"
                >
                  <span className="text-[#1A1A1A]">{feature.name}</span>
                  <span className="w-5 h-5 rounded-full bg-[#0D9488]/10 flex items-center justify-center flex-shrink-0">
                    <svg
                      width="12"
                      height="12"
                      viewBox="0 0 12 12"
                      fill="none"
                      className="text-[#0D9488]"
                    >
                      <path
                        d="M2.5 6L5 8.5L9.5 3.5"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                </motion.div>
              ))}
            </div>

            {/* Upcoming features teaser */}
            {upcomingFeatures.length > 0 && (
              <div className="mt-6">
                <p className="text-xs uppercase tracking-widest text-[#A8A29E] mb-3">
                  Unlock with a higher budget
                </p>
                {upcomingFeatures.map((feature) => (
                  <div
                    key={feature.name}
                    className="flex items-center justify-between py-3 border-b border-[#E7E5E4]/50 opacity-40"
                  >
                    <span className="text-sm text-[#78716C]">
                      {feature.name}
                    </span>
                    <span className="text-xs text-[#A8A29E]">
                      from {formatBudget(feature.minBudget)}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
