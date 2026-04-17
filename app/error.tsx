"use client";

import { useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";

export default function Error({ error, reset }: { error: Error; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-slate-950 px-6 py-12 text-center text-white">
      <motion.div
        initial={{ opacity: 0, y: 40, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="max-w-2xl rounded-3xl border border-white/10 bg-slate-900/80 p-10 shadow-2xl shadow-black/30"
      >
        <p className="text-sm uppercase tracking-[0.35em] text-red-400">Error</p>
        <h1 className="mt-6 text-6xl font-semibold tracking-tight text-white sm:text-7xl">Something went wrong.</h1>
        <p className="mt-6 text-lg leading-8 text-slate-300">
          An unexpected error occurred while loading this page. Please try again or return to a safe place.
        </p>

        <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:justify-center">
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center justify-center rounded-2xl bg-indigo-600 px-6 py-3 text-base font-semibold text-white transition hover:bg-indigo-500"
          >
            Retry
          </button>
          <Link
            href="/"
            className="inline-flex items-center justify-center rounded-2xl border border-white/20 bg-white/5 px-6 py-3 text-base font-semibold text-white transition hover:bg-white/10"
          >
            Go to homepage
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
