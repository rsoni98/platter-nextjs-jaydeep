"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import secondSliderImage from "@/public/images/Home/second_slider.jpg";
import { homeHighlightFeatures as features, homeHighlightsIntro } from "./homeData";
import { AppIcon, type AppIconName } from "../lib/icons";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 28, filter: "blur(6px)" },
  whileInView: { opacity: 1, y: 0, filter: "blur(0px)" },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] as const },
});

const staggerContainer = {
  initial: {},
  whileInView: { transition: { staggerChildren: 0.09 } },
};

const staggerItem = {
  initial: { opacity: 0, y: 28, filter: "blur(6px)" },
  whileInView: { opacity: 1, y: 0, filter: "blur(0px)" },
};

export default function HomeHighlights() {
  return (
    <section className="px-6 pb-24 pt-8 sm:px-8 lg:pb-28">
      <div className="mx-auto max-w-7xl">
        <div className="relative overflow-hidden rounded-[2.75rem] border border-white/80 bg-[radial-gradient(circle_at_top_left,rgba(79,70,229,0.10),transparent_28%),radial-gradient(circle_at_bottom_right,rgba(14,165,233,0.10),transparent_28%),linear-gradient(180deg,#f5f8ff_0%,#fbfdff_50%,#eef4ff_100%)] p-6 shadow-[0_30px_90px_rgba(99,102,241,0.12)] sm:p-8 lg:p-12">

          {/* Blobs */}
          <div className="pointer-events-none absolute -left-10 top-10 h-48 w-48 rounded-full bg-indigo-300/10 blur-3xl" />
          <div className="pointer-events-none absolute right-0 top-0 h-56 w-56 rounded-full bg-sky-300/10 blur-3xl" />

          {/* Header */}
          <motion.div {...fadeUp(0.04)} className="relative mx-auto max-w-3xl text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-indigo-600">
              {homeHighlightsIntro.eyebrow}
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl lg:text-5xl lg:leading-[1.06]">
              {homeHighlightsIntro.title}
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
              {homeHighlightsIntro.description}
            </p>
          </motion.div>

          {/* Body: image left + cards right */}
          <div className="relative mt-10 grid items-stretch gap-6 lg:grid-cols-[1fr_1.3fr]">

            {/* Left: big image */}
            <motion.div {...fadeUp(0.08)} className="relative">
              <div className="group relative h-full min-h-[320px] overflow-hidden rounded-[2rem] border border-indigo-100/60 shadow-[0_24px_80px_rgba(15,23,42,0.16)] lg:min-h-[560px]">
                <Image
                  src={secondSliderImage}
                  alt={homeHighlightsIntro.imageAlt}
                  fill
                  className="object-cover transition duration-700 group-hover:scale-105"
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  placeholder="blur"
                />
              </div>
            </motion.div>

            {/* Right: 2x2 feature cards */}
            <motion.div
              variants={staggerContainer}
              initial="initial"
              whileInView="whileInView"
              viewport={{ once: true, amount: 0.1 }}
              className="grid grid-cols-1 gap-5 sm:grid-cols-2"
            >
              {features.map((feature, i) => (
                <motion.article
                  key={feature.title}
                  variants={staggerItem}
                  transition={{ duration: 0.65, delay: i * 0.07, ease: [0.22, 1, 0.36, 1] as const }}
                  whileHover={{ y: -6, transition: { duration: 0.18, ease: "easeOut" } }}
                  className="group relative flex flex-col overflow-hidden rounded-[2rem] border border-indigo-100/60 bg-white p-6 shadow-[0_18px_45px_rgba(99,102,241,0.07)] transition duration-300 hover:border-sky-200 hover:shadow-[0_24px_60px_rgba(99,102,241,0.14)]"
                >
                  {/* Glow blob */}
                  <div className="pointer-events-none absolute right-0 top-0 h-24 w-24 rounded-full bg-indigo-100/20 blur-2xl transition duration-300 group-hover:bg-sky-100/30" />

                  {/* Icon + dot */}
                  <div className="relative flex items-start justify-between">
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-slate-100 bg-white text-indigo-600 shadow-sm">
                      <AppIcon name={feature.icon as AppIconName} className="h-5 w-5" />
                    </span>
                    <span className="mt-1.5 h-2 w-2 rounded-full bg-gradient-to-br from-sky-400 to-indigo-500 shadow-[0_0_0_5px_rgba(99,102,241,0.08)]" />
                  </div>

                  {/* Text */}
                  <h3 className="relative mt-5 text-lg font-semibold tracking-tight text-slate-950">
                    {feature.title}
                  </h3>
                  <p className="relative mt-2 text-sm leading-7 text-slate-500">
                    {feature.description}
                  </p>
                </motion.article>
              ))}
            </motion.div>

          </div>
        </div>
      </div>
    </section>
  );
}
