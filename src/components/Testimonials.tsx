"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";

const customEase = [0.22, 1, 0.36, 1] as const;

const featured = {
  name: "Maria Torres",
  title: "Owner",
  business: "Maple & Main Bakery",
  quote:
    "We went from being invisible on Google to getting 3-4 calls a day from new customers. I didn't even know that was possible for a business our size. The whole process took three weeks and I barely had to do anything.",
};

const rest = [
  {
    name: "James Whitfield",
    title: "Owner",
    business: "Ridgeline Roofing",
    quote:
      "They didn't just build us a website — they taught us how to use it. Six months later, I'm updating our portfolio myself and our leads have never been better.",
  },
  {
    name: "Dr. Sarah Chen",
    title: "",
    business: "Greenfield Family Dental",
    quote:
      "I was paying $300/month for a site that looked like it was built in 2010. LocalSiteStudio rebuilt the whole thing for less than I was spending annually. Now patients actually book online.",
  },
];

const tickerQuotes = [
  { text: "Best business decision I made last year, hands down.", author: "Marcus Williams", business: "Westside Auto Detail" },
  { text: "No jargon, no upselling — just clear recommendations that worked.", author: "Lisa Nakamura", business: "Eastlake Community Yoga" },
];

function StarRating() {
  return (
    <div className="flex gap-1 mb-4">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className="w-4 h-4 fill-[#0D9488] text-[#0D9488]"
        />
      ))}
    </div>
  );
}

export default function Testimonials() {
  const tickerText = tickerQuotes
    .map((q) => `"${q.text}" — ${q.author}, ${q.business}`)
    .join("     •     ");
  const repeatedTicker = (tickerText + "     •     ").repeat(4);

  return (
    <section
      id="testimonials"
      className="py-32 md:py-40 px-6 lg:px-8"
      style={{ backgroundColor: "#FFFBF5" }}
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Heading — left-aligned, serif */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: customEase }}
          className="mb-16 lg:mb-20 max-w-xl"
        >
          <p className="text-sm font-medium uppercase tracking-widest text-[#0D9488] mb-3">
            Testimonials
          </p>
          <h2 className="text-4xl sm:text-5xl font-[family-name:var(--font-serif)] text-[#1A1A1A] leading-[1.1]">
            Trusted by businesses{" "}
            <em className="italic">like yours</em>
          </h2>
        </motion.div>

        {/* Asymmetric Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          {/* Featured Testimonial — 60% */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, ease: customEase }}
            className="lg:col-span-3 relative bg-white border border-[#E7E5E4] rounded-2xl p-10 lg:p-12"
          >
            {/* Decorative quote mark */}
            <span className="absolute top-6 right-8 text-8xl font-[family-name:var(--font-serif)] leading-none text-[#E7E5E4] select-none">
              &ldquo;
            </span>

            <StarRating />
            <p className="text-2xl lg:text-3xl font-[family-name:var(--font-serif)] italic text-[#1A1A1A] leading-relaxed mb-8 relative z-10 max-w-lg">
              &ldquo;{featured.quote}&rdquo;
            </p>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#E7E5E4]" />
              <div>
                <p className="font-semibold text-[#1A1A1A]">
                  {featured.name}, {featured.title}
                </p>
                <p className="text-sm text-[#78716C]">{featured.business}</p>
              </div>
            </div>
          </motion.div>

          {/* Stacked smaller testimonials — 40% */}
          <div className="lg:col-span-2 flex flex-col gap-6">
            {rest.map((testimonial, index) => (
              <motion.div
                key={testimonial.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{
                  duration: 0.5,
                  delay: 0.1 + index * 0.1,
                  ease: customEase,
                }}
                className="bg-white border border-[#E7E5E4] rounded-2xl p-8 flex-1"
              >
                <StarRating />
                <p className="text-[#1A1A1A] leading-relaxed mb-6">
                  &ldquo;{testimonial.quote}&rdquo;
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#E7E5E4]" />
                  <div>
                    <p className="font-semibold text-[#1A1A1A]">
                      {testimonial.name}
                    </p>
                    <p className="text-sm text-[#78716C]">
                      {testimonial.business}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Scrolling ticker with short one-liners */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-16 overflow-hidden border-t border-[#E7E5E4] pt-8"
        >
          <div className="animate-ticker whitespace-nowrap">
            <span className="text-sm text-[#A8A29E] italic">
              {repeatedTicker}
            </span>
          </div>
        </motion.div>
      </div>

      <style jsx>{`
        @keyframes ticker {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .animate-ticker {
          animation: ticker 40s linear infinite;
        }
      `}</style>
    </section>
  );
}
