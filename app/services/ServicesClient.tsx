"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import firstSliderImage from "../../public/images/Home/first_slider.jpg";
import secondSliderImage from "../../public/images/Home/second_slider.jpg";
import thirdSliderImage from "../../public/images/Home/third_slider.jpg";
import PageHeader from "../components/PageHeader";
import { AppIcon, type AppIconName } from "../lib/icons";
import {
  serviceCards,
  servicesHero,
  servicesStory,
} from "./servicesData";

const reveal = {
  viewport: { once: true, amount: 0.18 },
};

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 36, filter: "blur(8px)" },
  whileInView: { opacity: 1, y: 0, filter: "blur(0px)" },
  transition: { duration: 0.72, delay, ease: [0.22, 1, 0.36, 1] as const },
  ...reveal,
});

const staggerContainer = {
  initial: {},
  whileInView: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const staggerItem = {
  initial: { opacity: 0, y: 34, filter: "blur(8px)" },
  whileInView: { opacity: 1, y: 0, filter: "blur(0px)" },
};

const serviceImages = [
  firstSliderImage,
  secondSliderImage,
  thirdSliderImage,
];

export default function ServicesClient() {
  return (
    <main className="overflow-hidden bg-[radial-gradient(circle_at_top_left,rgba(249,115,22,0.10),transparent_20%),radial-gradient(circle_at_top_right,rgba(14,165,233,0.12),transparent_24%),linear-gradient(180deg,#fffaf5_0%,#fbfdff_44%,#eef5ff_100%)]">
      <PageHeader
        title={servicesHero.title}
        description={servicesHero.description}
        image={secondSliderImage}
      />

      <div className="mx-auto max-w-7xl px-6 py-14 sm:px-8 lg:py-20">


        <section className="mt-14">
          <motion.div {...fadeUp(0.04)} className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-slate-700">
              {servicesStory.eyebrow}
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl lg:text-[3rem]">
              {servicesStory.title}
            </h2>
            <p className="mt-5 text-base leading-8 text-slate-600 sm:text-lg">
              {servicesStory.description}
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true, amount: 0.12 }}
            className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3"
          >
            {serviceCards.map((service, index) => (
              <motion.article
                key={service.title}
                variants={staggerItem}
                transition={{ duration: 0.72, delay: index * 0.03, ease: [0.22, 1, 0.36, 1] as const }}
                className="group overflow-hidden rounded-[2rem] border border-white/80 bg-white/86 shadow-[0_22px_70px_rgba(148,163,184,0.14)] backdrop-blur transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_28px_80px_rgba(59,130,246,0.16)]"
              >
                <div className="overflow-hidden">
                  <Image
                    src={serviceImages[index]}
                    alt={service.title}
                    width={800}
                    height={400}
                    className="h-52 w-full object-cover transition duration-700 group-hover:scale-105"
                    placeholder="blur"
                  />
                </div>

                <div className="p-6">
                  <div className="flex gap-3">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-white/80 bg-white/88 text-slate-900 shadow-sm">
                      <AppIcon name={service.icon as AppIconName} className="h-5 w-5" />
                    </span>
                   <h3 className="mt-3 text-2xl font-semibold tracking-tight text-slate-950">
                      {service.title}
                    </h3>
                  </div> 
                  <p className="text-sm leading-7 text-slate-600">{service.description}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {service.points.map((point) => (
                      <span
                        key={point}
                        className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700"
                      >
                        {point}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </section>

      
      </div>
    </main>
  );
}
