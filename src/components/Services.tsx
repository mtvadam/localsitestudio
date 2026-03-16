"use client";

import { motion } from "framer-motion";
import {
  Palette,
  Smartphone,
  Search,
  Sparkles,
  LayoutDashboard,
  ShieldCheck,
  Users,
  Plug,
} from "lucide-react";

const customEase = [0.22, 1, 0.36, 1] as const;

const services = [
  {
    num: "01",
    icon: Palette,
    title: "Design & Branding",
    description:
      "From logo to full brand identity — colors, typography, photography direction. We build a visual system that makes your business recognizable across every touchpoint.",
    featured: true,
  },
  {
    num: "02",
    icon: Smartphone,
    title: "Responsive Websites",
    description:
      "Your customers are on their phones. Every site we build is mobile-first, fast-loading, and works flawlessly from a 4-inch screen to a 32-inch display.",
  },
  {
    num: "03",
    icon: LayoutDashboard,
    title: "Dashboards & Admin Panels",
    description:
      "See your leads, manage bookings, update your menu or inventory — all from a custom dashboard built specifically for how your business operates.",
  },
  {
    num: "04",
    icon: Users,
    title: "User Accounts & Portals",
    description:
      "Online booking, patient portals, customer login areas, order tracking. Give your customers the self-service experience they expect in 2025.",
  },
  {
    num: "05",
    icon: Sparkles,
    title: "AI Integration",
    description:
      "Automated appointment reminders, AI chat assistants that answer FAQs at 2am, smart lead scoring that tells you who's ready to buy.",
  },
  {
    num: "06",
    icon: Search,
    title: "SEO & Local Search",
    description:
      "When someone searches 'best [your service] near me,' we make sure you show up. Google Business Profile optimization, local citations, on-page SEO, the works.",
  },
  {
    num: "07",
    icon: Plug,
    title: "Custom Integrations",
    description:
      "Square, Stripe, Calendly, Mailchimp, QuickBooks — we connect your site to the tools you already use so nothing falls through the cracks.",
  },
  {
    num: "08",
    icon: ShieldCheck,
    title: "Ongoing Partnership",
    description:
      "We don't vanish after launch. Monthly check-ins, performance reports, content updates, security patches. Think of us as your website department.",
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="bg-[#F5F5F4] py-32 md:py-40 px-6 lg:px-8"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Heading — left-aligned, editorial */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: customEase }}
          className="mb-16 lg:mb-20 max-w-xl"
        >
          <p className="text-sm font-medium uppercase tracking-widest text-[#0D9488] mb-3">
            What we build
          </p>
          <h2 className="text-4xl sm:text-5xl font-[family-name:var(--font-serif)] text-[#1A1A1A] leading-[1.1]">
            Everything your business
            <br />
            needs to{" "}
            <em className="italic">win</em> online
          </h2>
        </motion.div>

        {/* Bento Grid — asymmetric layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {services.map((service, index) => {
            const Icon = service.icon;
            const spanClass =
              index === 0
                ? "lg:col-span-2"
                : index === 2
                  ? "lg:col-span-2"
                  : "";
            const bgClass = service.featured
              ? "bg-[#0A0A0A] text-white"
              : "bg-white border border-[#E7E5E4]";
            const numColor = service.featured
              ? "text-white/[0.06]"
              : "text-[#E7E5E4]";
            const titleColor = service.featured
              ? "text-white"
              : "text-[#1A1A1A]";
            const descColor = service.featured
              ? "text-white/60"
              : "text-[#78716C]";
            const iconColor = service.featured
              ? "text-[#0D9488]"
              : "text-[#78716C]";

            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.08,
                  ease: customEase,
                }}
                className={`relative overflow-hidden rounded-2xl p-8 lg:p-10 ${spanClass} ${bgClass} group transition-all duration-300 hover:-translate-y-1`}
              >
                {/* Decorative number */}
                <span
                  className={`absolute top-4 right-6 text-6xl lg:text-7xl font-[family-name:var(--font-serif)] select-none ${numColor}`}
                >
                  {service.num}
                </span>

                <Icon
                  className={`w-6 h-6 mb-6 ${iconColor} transition-colors group-hover:text-[#0D9488]`}
                  strokeWidth={1.5}
                />
                <h3
                  className={`text-xl font-semibold mb-3 ${titleColor} leading-tight`}
                >
                  {service.title}
                </h3>
                <p
                  className={`leading-relaxed text-[15px] ${descColor} max-w-sm`}
                >
                  {service.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Credibility strip */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3, ease: customEase }}
          className="mt-12 text-center text-sm text-[#A8A29E] max-w-2xl mx-auto leading-relaxed"
        >
          We&apos;ve built sites for bakeries, roofing companies, dental
          practices, yoga studios, auto shops, florists, real estate agents, and
          more.
        </motion.p>
      </div>
    </section>
  );
}
