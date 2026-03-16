"use client";

import { useState } from "react";
import { motion } from "framer-motion";

const customEase = [0.22, 1, 0.36, 1] as const;

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <section id="contact" className="bg-[#FAF8F5] py-32">
      <div className="mx-auto max-w-2xl px-6">
        {/* Header — centered, editorial */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ ease: customEase }}
          className="text-center"
        >
          <h2 className="text-5xl sm:text-6xl font-[family-name:var(--font-serif)] text-[#1A1A1A] leading-[1]">
            Let&rsquo;s build something great
          </h2>
          <p className="mt-6 text-[#78716C] leading-relaxed">
            Tell us about your business and what you&rsquo;re looking for.
            We&rsquo;ll get back to you within 24 hours with a free consultation
            plan — no strings attached.
          </p>
        </motion.div>

        {/* Minimal form — borderless inputs with bottom border only */}
        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15, ease: customEase }}
          className="mt-16 space-y-0"
        >
          <div className="border-b border-[#D6D3D1] focus-within:border-[#0A0A0A] transition-colors">
            <input
              type="text"
              placeholder="Your name"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full bg-transparent py-5 text-[#1A1A1A] placeholder:text-[#A8A29E] outline-none text-lg"
            />
          </div>
          <div className="border-b border-[#D6D3D1] focus-within:border-[#0A0A0A] transition-colors">
            <input
              type="email"
              placeholder="you@yourbusiness.com"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full bg-transparent py-5 text-[#1A1A1A] placeholder:text-[#A8A29E] outline-none text-lg"
            />
          </div>
          <div className="border-b border-[#D6D3D1] focus-within:border-[#0A0A0A] transition-colors">
            <textarea
              placeholder="Tell us about your business and what you're looking for..."
              required
              rows={4}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              className="w-full bg-transparent py-5 text-[#1A1A1A] placeholder:text-[#A8A29E] outline-none text-lg resize-none"
            />
          </div>

          <button
            type="submit"
            className="mt-10 w-full rounded-sm bg-[#0A0A0A] py-4 text-sm font-medium text-white tracking-wide transition-colors hover:bg-[#1A1A1A] flex items-center justify-center gap-2 group"
          >
            Send message
            <span className="transition-transform group-hover:translate-x-1">
              &rarr;
            </span>
          </button>
        </motion.form>

        {/* Direct email line */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, ease: customEase }}
          className="mt-8 text-center text-sm text-[#78716C]"
        >
          Or email us directly at{" "}
          <a
            href="mailto:hello@localsitestudio.com"
            className="text-[#1A1A1A] underline underline-offset-4 decoration-[#D6D3D1] hover:decoration-[#1A1A1A] transition-colors"
          >
            hello@localsitestudio.com
          </a>
        </motion.p>

        {/* Not ready to reach out? */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.35, ease: customEase }}
          className="mt-10 text-center"
        >
          <p className="text-sm text-[#A8A29E] mb-3">
            Not ready to reach out?
          </p>
          <div className="flex items-center justify-center gap-6 text-sm">
            <a
              href="#portfolio"
              className="text-[#1A1A1A] hover:text-[#78716C] transition-colors inline-flex items-center gap-1 group"
            >
              See our work
              <span className="transition-transform group-hover:translate-x-0.5">
                &rarr;
              </span>
            </a>
            <a
              href="#pricing"
              className="text-[#1A1A1A] hover:text-[#78716C] transition-colors inline-flex items-center gap-1 group"
            >
              Check pricing
              <span className="transition-transform group-hover:translate-x-0.5">
                &rarr;
              </span>
            </a>
          </div>
        </motion.div>

        {/* Divider + minimal contact row */}
        <div className="mt-12 pt-8 border-t border-[#E7E5E4]">
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-[#78716C]">
            <a
              href="mailto:hello@localsitestudio.com"
              className="hover:text-[#1A1A1A] transition-colors"
            >
              hello@localsitestudio.com
            </a>
            <span className="text-[#D6D3D1]">&bull;</span>
            <a
              href="tel:+15552345678"
              className="hover:text-[#1A1A1A] transition-colors"
            >
              (555) 234-5678
            </a>
            <span className="text-[#D6D3D1]">&bull;</span>
            <span>Based in Austin, TX — working with local businesses everywhere.</span>
          </div>
        </div>
      </div>
    </section>
  );
}
