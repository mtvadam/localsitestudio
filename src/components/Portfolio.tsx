"use client";

import { motion } from "framer-motion";

const customEase = [0.22, 1, 0.36, 1] as const;

const projects = [
  {
    name: "Maple & Main Bakery",
    category: "Restaurant & Cafe",
    description: "Online ordering \u2022 Menu management \u2022 Loyalty program",
    gradient: "from-[#FDE68A] to-[#F59E0B]",
    large: true,
  },
  {
    name: "Greenfield Family Dental",
    category: "Healthcare",
    description: "Patient portal \u2022 Online booking \u2022 SEO",
    gradient: "from-[#99F6E4] to-[#5EEAD4]",
    large: false,
  },
  {
    name: "Bloom & Branch Florist",
    category: "Retail",
    description: "E-commerce \u2022 Custom arrangements \u2022 Delivery tracking",
    gradient: "from-[#FECDD3] to-[#FDA4AF]",
    large: false,
  },
  {
    name: "Ridgeline Roofing",
    category: "Home Services",
    description: "Lead generation \u2022 Quote calculator \u2022 Project gallery",
    gradient: "from-[#D6CFC7] to-[#B8AFA5]",
    large: true,
  },
  {
    name: "Westside Yoga Studio",
    category: "Fitness & Wellness",
    description: "Class booking \u2022 Membership portal \u2022 Instructor profiles",
    gradient: "from-[#C4B5FD] to-[#A78BFA]",
    large: false,
  },
  {
    name: "Cornerstone Realty Group",
    category: "Real Estate",
    description: "Property listings \u2022 Virtual tours \u2022 Agent dashboard",
    gradient: "from-[#C5BFB7] to-[#9C9690]",
    large: true,
  },
];

const resultStats = [
  "40% increase in online orders for Maple & Main",
  "60% more qualified leads for Ridgeline",
  "45% more new patients for Greenfield",
  "85%+ booking rate for Westside",
];

export default function Portfolio() {
  return (
    <section id="portfolio" className="bg-[#FAF8F5] py-32 overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header — left aligned, asymmetric with oversized number */}
        <div className="flex items-end justify-between mb-16">
          <div>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ ease: customEase }}
              className="text-sm text-[#78716C] tracking-wide"
            >
              Selected work
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1, ease: customEase }}
              className="mt-3 text-5xl sm:text-6xl lg:text-7xl font-[family-name:var(--font-serif)] text-[#1A1A1A] leading-[1]"
            >
              Portfolio
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, ease: customEase }}
              className="mt-4 text-[#78716C] max-w-md"
            >
              Real results for real businesses. Here&rsquo;s what we&rsquo;ve
              built recently.
            </motion.p>
          </div>
          {/* Rule-breaking element — oversized number */}
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 0.06 }}
            viewport={{ once: true }}
            transition={{ ease: customEase }}
            className="hidden sm:block text-[12rem] lg:text-[16rem] font-[family-name:var(--font-serif)] text-[#1A1A1A] leading-none -mb-12 -mr-4 select-none"
          >
            06
          </motion.span>
        </div>

        {/* Asymmetric masonry grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 auto-rows-auto">
          {projects.map((project, i) => (
            <motion.div
              key={project.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: i * 0.08, duration: 0.6, ease: customEase }}
              className={`relative group cursor-pointer ${
                project.large ? "sm:col-span-2 lg:col-span-2" : "col-span-1"
              }`}
            >
              <motion.div
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.4, ease: customEase }}
                className={`relative overflow-hidden rounded-sm ${
                  project.large ? "aspect-[4/3]" : "aspect-[3/4]"
                }`}
              >
                {/* Gradient placeholder */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${project.gradient}`}
                />

                {/* Hover overlay */}
                <div className="absolute inset-0 bg-[#0A0A0A]/0 group-hover:bg-[#0A0A0A]/50 transition-all duration-500 flex items-end p-8">
                  <div className="translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-400">
                    <p className="text-white text-2xl font-[family-name:var(--font-serif)]">
                      {project.name}
                    </p>
                    <p className="text-white/60 text-sm mt-1">
                      {project.category}
                    </p>
                    <p className="text-white/40 text-xs mt-2">
                      {project.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Results strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, ease: customEase }}
          className="mt-12 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-sm text-[#A8A29E]"
        >
          {resultStats.map((stat, i) => (
            <span key={stat} className="flex items-center gap-4">
              {i > 0 && <span className="text-[#D6D3D1]">&bull;</span>}
              {stat}
            </span>
          ))}
        </motion.div>

        {/* View all link — right aligned */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, ease: customEase }}
          className="mt-16 text-right"
        >
          <a
            href="#"
            className="text-[#1A1A1A] text-sm tracking-wide hover:text-[#78716C] transition-colors inline-flex items-center gap-2 group"
          >
            See more of our work
            <span className="transition-transform group-hover:translate-x-1">
              &rarr;
            </span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
