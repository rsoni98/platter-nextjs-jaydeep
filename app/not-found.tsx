"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-slate-950 px-6 py-12 text-center text-white">
      <motion.div
        initial={{ opacity: 0, y: 40, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="max-w-2xl rounded-3xl border border-white/10 bg-slate-900/80 p-10 shadow-2xl shadow-black/30"
      >
        <p className="text-sm uppercase tracking-[0.35em] text-indigo-400">404 — Page not found</p>
        <h1 className="mt-6 text-6xl font-semibold tracking-tight text-white sm:text-7xl">Oops!</h1>
        <p className="mt-6 text-lg leading-8 text-slate-300">
          We can&apos;t find the page you&apos;re looking for. It may have been moved or deleted.
        </p>

        <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:justify-center">
          <Link
            href="/"
            className="inline-flex items-center justify-center rounded-2xl bg-indigo-600 px-6 py-3 text-base font-semibold text-white transition hover:bg-indigo-500"
          >
            Go back home
          </Link>
          <Link
            href="/contactus"
            className="inline-flex items-center justify-center rounded-2xl border border-white/20 bg-white/5 px-6 py-3 text-base font-semibold text-white transition hover:bg-white/10"
          >
            Contact support
          </Link>
        </div>
      </motion.div>
    </div>
  );
}

