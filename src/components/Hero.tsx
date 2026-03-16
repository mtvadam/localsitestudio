"use client";

import { motion } from "framer-motion";

const marqueeText =
  "Maple & Main Bakery • Ridgeline Roofing • Greenfield Dental • Westside Auto Detail • Eastlake Yoga • Iron & Oak Fitness • Bloom & Branch Florist • Cornerstone Realty • ";

const wordVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: 0.3 + i * 0.12, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
  }),
};

export default function Hero() {
  const repeatedMarquee = marqueeText.repeat(4);

  return (
    <section className="relative min-h-screen flex flex-col justify-between bg-[#FAF8F5] overflow-hidden">
      <div className="mx-auto max-w-7xl w-full px-6 lg:px-8 pt-32 pb-16 md:pt-40 md:pb-20 lg:pt-44">
        {/* Eyebrow */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-sm uppercase tracking-widest text-[#78716C] mb-8"
        >
          Web Design for Local Businesses
        </motion.p>

        {/* Headline — full width, massive */}
        <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] xl:text-[6.5rem] font-[family-name:var(--font-serif)] leading-[0.95] tracking-tight text-[#1A1A1A]">
          {["Your neighborhood", "deserves to find you"].map((line, lineIdx) => (
            <motion.span
              key={lineIdx}
              custom={lineIdx}
              initial="hidden"
              animate="visible"
              variants={wordVariants}
              className="block"
            >
              {line}
            </motion.span>
          ))}
          <motion.span custom={2} initial="hidden" animate="visible" variants={wordVariants} className="block">
            <span className="font-[family-name:var(--font-serif)] italic text-[#0D9488]">online</span>
          </motion.span>
        </h1>

        {/* Subtext + CTA row */}
        <div className="mt-10 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.8 }}
            className="text-lg text-[#78716C] leading-relaxed max-w-md"
          >
            We design fast, beautiful websites that help local businesses
            attract more customers, build credibility, and grow.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 1.0 }}
            className="flex items-center gap-6 flex-shrink-0"
          >
            <a
              href="#contact"
              className="inline-flex items-center gap-2 bg-[#0A0A0A] text-white px-8 py-4 rounded-xl text-sm font-medium tracking-wide transition-all hover:bg-[#171717] active:scale-[0.97]"
            >
              Start a project &rarr;
            </a>
            <a
              href="#portfolio"
              className="text-sm text-[#78716C] hover:text-[#1A1A1A] transition-colors underline underline-offset-4 decoration-[#D6D3D1] hover:decoration-[#1A1A1A]"
            >
              See our work
            </a>
          </motion.div>
        </div>

        {/* Browser mockup — fills the visual space */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.1, ease: [0.22, 1, 0.36, 1] }}
          className="mt-16 lg:mt-20"
        >
          <div className="rounded-2xl border border-[#E7E5E4] bg-white shadow-2xl shadow-black/5 overflow-hidden">
            {/* Browser chrome */}
            <div className="flex items-center gap-2 px-5 py-3.5 border-b border-[#E7E5E4] bg-[#FAFAF9]">
              <div className="flex gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-[#E7E5E4]" />
                <div className="w-2.5 h-2.5 rounded-full bg-[#E7E5E4]" />
                <div className="w-2.5 h-2.5 rounded-full bg-[#E7E5E4]" />
              </div>
              <div className="flex-1 ml-4">
                <div className="max-w-sm mx-auto bg-[#F5F5F4] rounded-md px-3 py-1 text-xs text-[#A8A29E] text-center">
                  mapleandmain.com
                </div>
              </div>
            </div>

            {/* Fake website content — a bakery site */}
            <div className="p-6 sm:p-8 lg:p-10">
              {/* Nav */}
              <div className="flex items-center justify-between mb-10">
                <span className="text-lg font-semibold text-[#1A1A1A]">Maple & Main</span>
                <div className="hidden sm:flex items-center gap-6 text-xs text-[#78716C]">
                  <span>Menu</span>
                  <span>Catering</span>
                  <span>About</span>
                  <span className="bg-[#B45309] text-white px-4 py-1.5 rounded-lg">Order Now</span>
                </div>
              </div>

              {/* Hero area */}
              <div className="grid lg:grid-cols-2 gap-8 items-center">
                <div>
                  <p className="text-xs uppercase tracking-widest text-[#B45309] mb-3">Fresh daily</p>
                  <h2 className="text-3xl sm:text-4xl font-[family-name:var(--font-serif)] text-[#1A1A1A] leading-[1.1] mb-4">
                    Sourdough, pastries &amp; coffee on Main Street
                  </h2>
                  <p className="text-sm text-[#78716C] leading-relaxed mb-6 max-w-sm">
                    Family-owned since 2018. Everything baked from scratch, every morning. Order online for pickup or visit us at 412 Main St.
                  </p>
                  <div className="flex gap-3">
                    <span className="bg-[#B45309] text-white px-5 py-2 rounded-lg text-xs font-medium">Order Pickup</span>
                    <span className="border border-[#D6D3D1] text-[#1A1A1A] px-5 py-2 rounded-lg text-xs font-medium">View Menu</span>
                  </div>
                </div>

                {/* Image placeholder — warm bakery gradient */}
                <div className="aspect-[4/3] rounded-2xl bg-gradient-to-br from-[#FED7AA] via-[#FDBA74] to-[#F97316] flex items-end p-6">
                  <div className="flex gap-2">
                    <span className="bg-white/80 backdrop-blur-sm text-[#B45309] text-xs px-3 py-1 rounded-full font-medium">Sourdough</span>
                    <span className="bg-white/80 backdrop-blur-sm text-[#B45309] text-xs px-3 py-1 rounded-full font-medium">Croissants</span>
                    <span className="bg-white/80 backdrop-blur-sm text-[#B45309] text-xs px-3 py-1 rounded-full font-medium">Espresso</span>
                  </div>
                </div>
              </div>

              {/* Stats row */}
              <div className="mt-10 pt-6 border-t border-[#E7E5E4] grid grid-cols-3 gap-4">
                <div>
                  <p className="text-2xl font-[family-name:var(--font-serif)] text-[#1A1A1A]">4.9★</p>
                  <p className="text-xs text-[#A8A29E] mt-0.5">Google Reviews</p>
                </div>
                <div>
                  <p className="text-2xl font-[family-name:var(--font-serif)] text-[#1A1A1A]">200+</p>
                  <p className="text-xs text-[#A8A29E] mt-0.5">Orders / Week</p>
                </div>
                <div>
                  <p className="text-2xl font-[family-name:var(--font-serif)] text-[#1A1A1A]">2018</p>
                  <p className="text-xs text-[#A8A29E] mt-0.5">Est.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Caption under mockup */}
          <div className="flex items-center justify-between mt-4 px-1">
            <p className="text-xs text-[#A8A29E]">
              Built for Maple & Main Bakery — online orders up 40% since launch
            </p>
            <div className="hidden sm:flex items-center gap-4 text-xs text-[#A8A29E]">
              <span>127+ sites launched</span>
              <span className="text-[#D6D3D1]">•</span>
              <span>4.9★ avg. rating</span>
              <span className="text-[#D6D3D1]">•</span>
              <span>3 week delivery</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Marquee */}
      <div className="border-t border-[#E7E5E4] overflow-hidden py-5 mt-auto">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 1.5 }}
          className="relative"
        >
          <div className="animate-marquee whitespace-nowrap">
            <span className="text-sm uppercase tracking-widest text-[#A8A29E]">
              {repeatedMarquee}
            </span>
          </div>
        </motion.div>
      </div>

      <style jsx>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 30s linear infinite;
        }
      `}</style>
    </section>
  );
}
