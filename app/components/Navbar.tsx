"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { navItems, siteBrand } from "../lib/siteContent";
import { AppIcon, type AppIconName } from "../lib/icons";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // close mobile menu on route change
  useEffect(() => {
    const timer = setTimeout(() => setMenuOpen(false), 0);
    return () => clearTimeout(timer);
  }, [pathname]);

  return (
    <>
      <header
        className={`sticky top-0 z-50 transition-all duration-500 ${
          scrolled
            ? "border-b border-indigo-100/60 bg-white/90 shadow-[0_8px_32px_rgba(99,102,241,0.10)] backdrop-blur-xl"
            : "border-b border-transparent bg-[#f5f8ff]/70 backdrop-blur-sm"
        }`}
      >
        <div className={`mx-auto flex max-w-7xl items-center justify-between px-6 sm:px-8 transition-all duration-300 ${scrolled ? "py-3" : "py-4"}`}>

          {/* Logo */}
          <Link href="/" className="group flex items-center gap-3">
            <motion.div
              whileHover={{ scale: 1.08, rotate: -4 }}
              transition={{ type: "spring", stiffness: 400, damping: 15 }}
              className="relative flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-600 via-indigo-500 to-sky-500 text-white shadow-lg shadow-indigo-300/40"
            >
              {/* glow ring */}
              <span className="absolute inset-0 rounded-2xl bg-gradient-to-br from-indigo-400 to-sky-400 opacity-0 blur-md transition-opacity duration-300 group-hover:opacity-60" />
              <span className="relative text-base font-bold tracking-tight">P</span>
            </motion.div>
            <div className="leading-none">
              <p className="text-sm font-bold tracking-[0.3em] text-slate-900">{siteBrand.name}</p>
              <p className="mt-0.5 text-[10px] uppercase tracking-[0.3em] text-slate-400">{siteBrand.tagline}</p>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden items-center gap-1 md:flex">
            {navItems.map((item, i) => {
              const isActive = pathname === item.href;
              return (
                <div key={item.href}>
                  <Link
                    href={item.href}
                    className={`relative px-4 py-2 text-sm font-medium transition-colors duration-200 rounded-full ${
                      isActive
                        ? "text-indigo-600"
                        : "text-slate-600 hover:text-indigo-600"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-pill"
                        className="absolute inset-0 rounded-full bg-indigo-50 border border-indigo-100"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    )}
                    <span className="relative">{item.label}</span>
                  </Link>
                </div>
              );
            })}
          </nav>

          {/* Mobile hamburger */}
          <button
            type="button"
            onClick={() => setMenuOpen((p) => !p)}
            className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white/80 text-slate-700 shadow-sm transition hover:border-indigo-200 hover:bg-indigo-50 md:hidden"
            aria-label="Toggle menu"
          >
            <span className="sr-only">Menu</span>
            <span className="flex h-5 w-5 flex-col items-center justify-center gap-[5px]">
              <span className={`h-0.5 w-5 rounded-full bg-slate-800 origin-center transition-all duration-300 ${menuOpen ? "translate-y-[7px] rotate-45" : ""}`} />
              <span className={`h-0.5 rounded-full bg-slate-800 transition-all duration-300 ${menuOpen ? "w-0 opacity-0" : "w-5 opacity-100"}`} />
              <span className={`h-0.5 w-5 rounded-full bg-slate-800 origin-center transition-all duration-300 ${menuOpen ? "-translate-y-[7px] -rotate-45" : ""}`} />
            </span>
          </button>
        </div>
      </header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {menuOpen && (
          <>
            {/* backdrop */}
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-40 bg-slate-900/20 backdrop-blur-sm md:hidden"
              onClick={() => setMenuOpen(false)}
            />

            {/* drawer */}
            <motion.div
              key="drawer"
              initial={{ opacity: 0, y: -16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -16, scale: 0.98 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] as const }}
              className="fixed inset-x-4 top-[72px] z-50 overflow-hidden rounded-3xl border border-indigo-100/80 bg-white/95 shadow-[0_24px_60px_rgba(99,102,241,0.18)] backdrop-blur-xl md:hidden"
            >
              <div className="flex flex-col p-4 gap-1.5">
                {navItems.map((item, i) => {
                  const isActive = pathname === item.href;
                  return (
                    <motion.div
                      key={item.href}
                      initial={{ opacity: 0, x: -16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.05 + i * 0.06, duration: 0.3 }}
                    >
                      <Link
                        href={item.href}
                        onClick={() => setMenuOpen(false)}
                        className={`flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium transition-colors duration-200 ${
                          isActive
                            ? "bg-indigo-50 text-indigo-700 border border-indigo-100"
                            : "text-slate-700 hover:bg-slate-50 hover:text-indigo-600"
                        }`}
                      >
                        <span className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl ${
                          isActive ? "bg-indigo-100 text-indigo-600" : "bg-slate-100 text-slate-500"
                        }`}>
                          <AppIcon name={item.icon as AppIconName} className="h-4 w-4" />
                        </span>
                        {item.label}
                        {isActive && (
                          <span className="ml-auto h-1.5 w-1.5 rounded-full bg-indigo-500" />
                        )}
                      </Link>
                    </motion.div>
                  );
                })}

              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
