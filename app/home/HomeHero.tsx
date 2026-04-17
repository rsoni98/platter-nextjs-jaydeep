"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { homeSlides as slides } from "./homeData";
import { AppIcon } from "../lib/icons";

export default function HomeHero() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % slides.length);
  };

  useEffect(() => {
    const interval = window.setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % slides.length);
    }, 6500);
    return () => window.clearInterval(interval);
  }, []);

  return (
    <section className="relative w-full overflow-hidden bg-slate-950">
      <div className="relative h-[70vh] min-h-[420px] sm:min-h-[520px] md:min-h-[560px] overflow-hidden bg-slate-950">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, scale: 0.99, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.99, y: -20 }}
            transition={{ duration: 0.75 }}
            className="absolute inset-0"
          >
            <Image
              src={slides[currentIndex].image}
              alt={slides[currentIndex].title}
              fill
              className="object-cover"
              sizes="100vw"
              priority={currentIndex === 0}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/30 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 px-6 pb-10 sm:px-10 lg:px-14">
              <div className="inline-flex rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.35em] text-white backdrop-blur-sm">
                {slides[currentIndex].badge}
              </div>
              <motion.h2
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="mt-6 max-w-3xl text-2xl font-semibold tracking-tight text-white sm:text-3xl md:text-4xl"
              >
                {slides[currentIndex].title}
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="mt-4 max-w-2xl text-base leading-7 text-slate-200 sm:text-lg"
              >
                {slides[currentIndex].subtitle}
              </motion.p>
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="absolute inset-y-0 left-0 right-0 hidden items-center justify-between px-4 sm:flex sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={goToPrevious}
            className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur-sm transition duration-300 hover:scale-105 hover:bg-white/20 hover:shadow-lg hover:shadow-black/20"
            aria-label="Previous slide"
          >
            <AppIcon name="arrowLeft" className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={goToNext}
            className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur-sm transition duration-300 hover:scale-105 hover:bg-white/20 hover:shadow-lg hover:shadow-black/20"
            aria-label="Next slide"
          >
            <AppIcon name="arrowRight" className="h-5 w-5" />
          </button>
        </div>

        <div className="absolute right-6 top-6 flex items-center gap-3 sm:hidden">
          <button
            type="button"
            onClick={goToPrevious}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur-sm transition duration-300 hover:scale-105 hover:bg-white/20"
            aria-label="Previous slide"
          >
            <AppIcon name="arrowLeft" className="h-[18px] w-[18px]" />
          </button>
          <button
            type="button"
            onClick={goToNext}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur-sm transition duration-300 hover:scale-105 hover:bg-white/20"
            aria-label="Next slide"
          >
            <AppIcon name="arrowRight" className="h-[18px] w-[18px]" />
          </button>
        </div>

        <div className="absolute bottom-8 right-8 flex items-center gap-3">
          {slides.map((_, index) => (
            <button
              key={index}
              type="button"
              onClick={() => setCurrentIndex(index)}
              className={`h-2.5 w-2.5 rounded-full border border-white/20 transition duration-300 hover:scale-125 hover:bg-white ${
                index === currentIndex ? "bg-white" : "bg-slate-300"
              }`}
              aria-label={`Select slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
