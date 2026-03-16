"use client";

import { Twitter, Linkedin, Instagram } from "lucide-react";

const siteLinks = [
  { label: "Work", href: "#portfolio" },
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
  { label: "Blog", href: "#blog" },
  { label: "Careers", href: "#careers" },
];

const socialLinks = [
  { icon: Instagram, label: "Instagram", href: "#" },
  { icon: Linkedin, label: "LinkedIn", href: "#" },
  { icon: Twitter, label: "X", href: "#" },
];

export default function Footer() {
  return (
    <footer className="border-t border-[#E7E5E4] bg-cream">
      <div className="mx-auto max-w-7xl px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16">
          {/* Left — Brand */}
          <div>
            <a
              href="#"
              className="font-[family-name:var(--font-serif)] text-xl text-foreground"
            >
              LocalSiteStudio
            </a>
            <p className="mt-4 text-sm text-muted leading-relaxed max-w-xs">
              Web design that turns searches into customers. We work with local
              businesses across restaurants, healthcare, trades, retail, and
              professional services.
            </p>
            <div className="mt-5 space-y-1.5 text-sm text-muted">
              <a
                href="mailto:hello@localsitestudio.com"
                className="block hover:text-foreground transition-colors"
              >
                hello@localsitestudio.com
              </a>
              <a
                href="tel:+15552345678"
                className="block hover:text-foreground transition-colors"
              >
                (555) 234-5678
              </a>
              <p>412 Main Street, Suite 200</p>
            </div>
          </div>

          {/* Center — Links */}
          <div>
            <h4 className="text-xs uppercase tracking-widest text-muted-light mb-6">
              Navigation
            </h4>
            <ul className="grid grid-cols-2 gap-x-8 gap-y-3">
              {siteLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-muted hover:text-foreground transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Right — Social */}
          <div>
            <h4 className="text-xs uppercase tracking-widest text-muted-light mb-6">
              Connect
            </h4>
            <div className="flex gap-4">
              {socialLinks.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E7E5E4] text-muted transition-all hover:border-foreground hover:text-foreground"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-[#E7E5E4]">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-light">
            &copy; {new Date().getFullYear()} LocalSiteStudio, LLC. All rights
            reserved.
          </p>
          <div className="flex gap-6">
            <a
              href="#"
              className="text-xs text-muted-light transition-colors hover:text-muted"
            >
              Privacy Policy
            </a>
            <a
              href="#"
              className="text-xs text-muted-light transition-colors hover:text-muted"
            >
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
