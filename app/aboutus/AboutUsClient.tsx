"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import firstSliderImage from "../../public/images/Home/first_slider.jpg";
import secondSliderImage from "../../public/images/Home/second_slider.jpg";
import thirdSliderImage from "../../public/images/Home/third_slider.jpg";
import fourthSliderImage from "../../public/images/Home/fourth_slider.jpg";
import fifthSliderImage from "../../public/images/Home/fifth_slider.jpg";
import PageHeader from "../components/PageHeader";
import { aboutHighlights, aboutValues } from "./aboutData";
import { AppIcon } from "../lib/icons";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 36, filter: "blur(8px)" },
  whileInView: { opacity: 1, y: 0, filter: "blur(0px)" },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.72, delay, ease: [0.22, 1, 0.36, 1] as const },
});

const staggerContainer = {
  initial: {},
  whileInView: { transition: { staggerChildren: 0.1 } },
};

const staggerItem = {
  initial: { opacity: 0, y: 34, filter: "blur(8px)" },
  whileInView: { opacity: 1, y: 0, filter: "blur(0px)" },
};

const highlightIcons = ["menu", "table", "order"] as const;
const valueIcons = ["workflow", "users", "dashboard"] as const;
const highlightImages = [firstSliderImage, secondSliderImage, thirdSliderImage];

export default function AboutUsClient() {
  return (
    <main className="overflow-hidden bg-[radial-gradient(circle_at_top_left,rgba(79,70,229,0.08),transparent_30%),radial-gradient(circle_at_bottom_right,rgba(14,165,233,0.08),transparent_30%),linear-gradient(180deg,#f5f8ff_0%,#fbfdff_60%,#eef4ff_100%)]">
      <PageHeader
        title="About Platter"
        description="A restaurant management platform built for the pace of real teams."
        image={secondSliderImage}
      />

      {/* ── Hero Story: text left + big image right ── */}
      <section className="mx-auto max-w-7xl px-6 py-16 sm:px-8 lg:py-20">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <motion.div {...fadeUp(0.04)}>
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-indigo-600">
              Who we are
            </p>
            <h2 className="mt-4 text-4xl font-semibold leading-[1.1] tracking-tight text-slate-950 sm:text-5xl">
              Built for the people running restaurants.
            </h2>
            <p className="mt-5 text-base leading-8 text-slate-600">
              Platter keeps menus, tables, and orders in one place — simple enough for staff to use during the busiest hours.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/contactus"
                className="inline-flex items-center gap-2 rounded-full bg-slate-950 px-6 py-3 text-sm font-semibold text-white shadow-md transition duration-300 hover:-translate-y-0.5 hover:bg-indigo-700 hover:shadow-lg hover:shadow-indigo-200/40"
              >
                Get in touch
                <AppIcon name="arrowRight" className="h-4 w-4" />
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-700 shadow-sm transition duration-300 hover:-translate-y-0.5 hover:border-indigo-200 hover:shadow-md"
              >
                Our services
              </Link>
            </div>
          </motion.div>

          {/* Featured image with floating stat badges */}
          <motion.div {...fadeUp(0.12)} className="relative">
            <div className="group overflow-hidden rounded-[2rem] shadow-[0_22px_70px_rgba(148,163,184,0.18)]">
              <Image
                src={fourthSliderImage}
                alt="Restaurant operations"
                width={800}
                height={560}
                className="h-[360px] w-full object-cover transition duration-700 group-hover:scale-105"
                placeholder="blur"
              />
            </div>
            {/* Floating badge */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="absolute -bottom-5 -left-4 rounded-2xl border border-indigo-100 bg-white px-5 py-3 shadow-xl shadow-indigo-100/40"
            >
              <p className="text-xs font-semibold uppercase tracking-widest text-indigo-500">Platform</p>
              <p className="mt-0.5 text-sm font-bold text-slate-900">Menu · Tables · Orders</p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ── What we focus on — service-style cards ── */}
      <section className="mx-auto max-w-7xl px-6 pb-16 sm:px-8 lg:pb-20">
        <motion.div {...fadeUp(0.04)} className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-indigo-600">
            What we focus on
          </p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
            The core of what Platter does.
          </h2>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="whileInView"
          viewport={{ once: true, amount: 0.12 }}
          className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3"
        >
          {aboutHighlights.map((item, i) => (
            <motion.article
              key={item.title}
              variants={staggerItem}
              transition={{ duration: 0.72, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] as const }}
              className="group overflow-hidden rounded-[2rem] border border-white/80 bg-white shadow-[0_22px_70px_rgba(148,163,184,0.14)] transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_28px_80px_rgba(99,102,241,0.16)]"
            >
              <div className="overflow-hidden">
                <Image
                  src={highlightImages[i]}
                  alt={item.title}
                  width={800}
                  height={400}
                  className="h-52 w-full object-cover transition duration-700 group-hover:scale-105"
                  placeholder="blur"
                />
              </div>
              <div className="p-6">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-slate-100 bg-white text-indigo-600 shadow-sm">
                    <AppIcon name={highlightIcons[i]} className="h-5 w-5" />
                  </span>
                  <h3 className="text-xl font-semibold tracking-tight text-slate-950">{item.title}</h3>
                </div>
                <p className="mt-3 text-sm leading-7 text-slate-600">{item.description}</p>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </section>

      {/* ── Our Approach — horizontal alternating rows ── */}
      <section className="mx-auto max-w-7xl px-6 pb-16 sm:px-8 lg:pb-20">
        <motion.div {...fadeUp(0.04)} className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-indigo-600">
            Our approach
          </p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
            Simple. Reliable. Built to last.
          </h2>
        </motion.div>

        <div className="mt-10 space-y-6">
          {aboutValues.map((item, i) => (
            <motion.div
              key={item.title}
              {...fadeUp(0.06 + i * 0.08)}
              className={`group flex flex-col overflow-hidden rounded-[2rem] border border-white/80 bg-white shadow-[0_22px_70px_rgba(148,163,184,0.12)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_28px_80px_rgba(99,102,241,0.14)] sm:flex-row ${i % 2 !== 0 ? "sm:flex-row-reverse" : ""}`}
            >
              <div className="overflow-hidden sm:w-2/5">
                <Image
                  src={[fifthSliderImage, firstSliderImage, thirdSliderImage][i]}
                  alt={item.title}
                  width={800}
                  height={500}
                  className="h-56 w-full object-cover transition duration-700 group-hover:scale-105 sm:h-full"
                  placeholder="blur"
                />
              </div>
              <div className="flex flex-1 flex-col justify-center p-8">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-100 bg-white text-indigo-600 shadow-sm">
                  <AppIcon name={valueIcons[i]} className="h-5 w-5" />
                </span>
                <h3 className="mt-4 text-2xl font-semibold tracking-tight text-slate-950">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">{item.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          {...fadeUp(0.2)}
          className="relative mt-12 flex flex-col items-center justify-between gap-5 overflow-hidden rounded-[2rem] bg-slate-950 px-8 py-8 sm:flex-row"
        >
          <div className="pointer-events-none absolute -left-10 top-0 h-40 w-40 rounded-full bg-indigo-500/20 blur-3xl" />
          <div className="pointer-events-none absolute right-0 bottom-0 h-40 w-40 rounded-full bg-sky-500/15 blur-3xl" />
          <p className="relative text-lg font-semibold text-white">
            Ready to simplify your restaurant operations?
          </p>
          <Link
            href="/contactus"
            className="relative inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-900 shadow-md transition duration-300 hover:-translate-y-0.5 hover:bg-indigo-50 hover:shadow-lg"
          >
            Contact us
            <AppIcon name="arrowRight" className="h-4 w-4" />
          </Link>
        </motion.div>
      </section>
    </main>
  );
}
