"use client";

import { motion } from "framer-motion";

const customEase = [0.22, 1, 0.36, 1] as const;

const features = [
  "Founded in 2019, 127+ businesses launched",
  "Small team, no handoffs — you work directly with who builds your site",
  "Average site launch in 3 weeks",
  "94% of clients stay with us after year one",
];

export default function About() {
  return (
    <section id="about" className="py-32 md:py-40 px-6 lg:px-8 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16">
          {/* Left Content — 60% (3 of 5 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: customEase }}
            className="lg:col-span-3"
          >
            <p className="text-sm font-medium uppercase tracking-widest text-[#0D9488] mb-3">
              About us
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-[family-name:var(--font-serif)] text-[#1A1A1A] leading-[1.1] mb-8">
              We started LocalSiteStudio because local businesses deserve better
            </h2>

            <div className="space-y-4 mb-10 max-w-lg">
              <p className="text-[#78716C] leading-relaxed">
                Big agencies build for big budgets. Freelancers disappear after
                launch. We&apos;re the middle ground — a small, focused team
                that builds websites specifically for local businesses.
                Restaurants, clinics, contractors, studios, and shops.
              </p>
              <p className="text-[#78716C] leading-relaxed">
                We know your customers are searching on their phones. We know
                your site needs to load in under two seconds. We know you
                don&apos;t have time to learn a CMS. So we handle all of it.
              </p>
            </div>

            {/* Pull Quote — magazine style */}
            <motion.blockquote
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2, ease: customEase }}
              className="border-l-2 border-[#0D9488] pl-6 my-10"
            >
              <p className="text-xl sm:text-2xl font-[family-name:var(--font-serif)] italic text-[#1A1A1A] leading-snug">
                &ldquo;Every site we build is designed to do one thing: turn a
                search into a customer.&rdquo;
              </p>
            </motion.blockquote>

            {/* Feature list with dashes */}
            <ul className="space-y-3 mb-10">
              {features.map((feature, index) => (
                <motion.li
                  key={feature}
                  initial={{ opacity: 0, x: 15 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.4,
                    delay: 0.1 + index * 0.08,
                    ease: customEase,
                  }}
                  className="flex items-start gap-3 text-[#1A1A1A]"
                >
                  <span className="text-[#78716C] shrink-0">—</span>
                  <span>{feature}</span>
                </motion.li>
              ))}
            </ul>

            {/* Large stat */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3, ease: customEase }}
            >
              <p className="text-8xl font-[family-name:var(--font-serif)] text-[#1A1A1A] leading-none">
                127+
              </p>
              <p className="text-[#78716C] mt-2">
                local businesses trust us with their online presence
              </p>
            </motion.div>
          </motion.div>

          {/* Right Image Placeholder — 40% (2 of 5 cols), taller than content */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, delay: 0.15, ease: customEase }}
            className="lg:col-span-2 relative"
          >
            <div className="rounded-3xl bg-gradient-to-b from-[#E7E5E4] to-[#D6D3D1] w-full h-full min-h-[500px] lg:min-h-[700px] lg:-mt-12 lg:mb-[-4rem]" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
