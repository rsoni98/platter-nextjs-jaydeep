"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Mail, MapPin, Phone } from "lucide-react";
import { navItems, siteBrand } from "../lib/siteContent";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.55, delay },
});

const contactInfo = [
  { icon: Mail, text: "hello@platter.com" },
  { icon: Phone, text: "+1 (555) 000-1234" },
  { icon: MapPin, text: "San Francisco, CA 94103" },
];

const linkGroups = [
  {
    heading: "Navigation",
    links: navItems,
  },
  
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[linear-gradient(160deg,#0f172a_0%,#1e1b4b_45%,#0c1a2e_100%)]">
      {/* Decorative blobs */}
      <div className="pointer-events-none absolute -left-20 top-0 h-72 w-72 rounded-full bg-indigo-600/15 blur-3xl" />
      <div className="pointer-events-none absolute right-0 top-1/3 h-64 w-64 rounded-full bg-sky-500/10 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 left-1/2 h-48 w-96 -translate-x-1/2 rounded-full bg-indigo-500/8 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-6 pt-16 pb-8 sm:px-8 sm:pt-20">

        {/* Top grid */}
        <div className="grid gap-12 lg:grid-cols-[1.6fr_1fr_1fr]">

          {/* Brand block */}
          <motion.div {...fadeUp(0.05)}>
            <Link href="/" className="group inline-flex items-center gap-3">
              <motion.div
                whileHover={{ scale: 1.08, rotate: -4 }}
                transition={{ type: "spring", stiffness: 400, damping: 15 }}
                className="relative flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 via-indigo-400 to-sky-400 text-white shadow-lg shadow-indigo-500/30"
              >
                <span className="absolute inset-0 rounded-2xl bg-gradient-to-br from-indigo-400 to-sky-300 opacity-0 blur-md transition-opacity duration-300 group-hover:opacity-60" />
                <span className="relative text-lg font-bold">P</span>
              </motion.div>
              <div>
                <p className="text-sm font-bold tracking-[0.3em] text-white">{siteBrand.name}</p>
                <p className="mt-0.5 text-[10px] uppercase tracking-[0.3em] text-indigo-300">{siteBrand.tagline}</p>
              </div>
            </Link>

            <p className="mt-6 max-w-sm text-sm leading-7 text-slate-200">
              {siteBrand.footerDescription}
            </p>

            {/* Contact info */}
          
          </motion.div>

          {/* Link groups */}
          {linkGroups.map((group, gi) => (
            <motion.div key={group.heading} {...fadeUp(0.15 + gi * 0.08)}>
              <p className="text-xs font-semibold uppercase tracking-[0.35em] text-indigo-400">
                {group.heading}
              </p>
              <ul className="mt-5 space-y-3">
                {group.links.map((item, li) => (
                  <motion.li
                    key={item.href}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.35, delay: 0.2 + gi * 0.08 + li * 0.05 }}
                  >
                    <Link
                      href={item.href}
                      className="group inline-flex items-center gap-1.5 text-sm text-slate-200 transition-colors duration-200 hover:text-white"
                    >
                      <span className="h-px w-0 bg-indigo-400 transition-all duration-300 group-hover:w-3" />
                      {item.label}
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
            <motion.div {...fadeUp(0.22)}>
              <p className="text-xs font-semibold uppercase tracking-[0.35em] text-indigo-400">Contact Us</p>
              <div className="mt-5 space-y-3">
                {contactInfo.map(({ icon: Icon, text }, i) => (
                  <motion.div
                    key={text}
                    {...fadeUp(0.25 + i * 0.06)}
                    className="flex items-center gap-3 text-sm text-slate-200"
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/5 ring-1 ring-white/10">
                      <Icon className="h-3.5 w-3.5 text-indigo-300" strokeWidth={1.8} />
                    </span>
                    {text}
                  </motion.div>
                ))}
              </div>
            </motion.div>
        </div>

        
        {/* Bottom bar */}
        <motion.div
          {...fadeUp(0.25)}
          className="mt-10  border-t border-white/8 pt-8 sm:flex-row"
        >
          <p className="text-xs text-slate-200 text-center">
            © {new Date().getFullYear()} {siteBrand.name}. {siteBrand.copyrightSuffix}
          </p>
         
        </motion.div>
      </div>
    </footer>
  );
}
