"use client";

import Image, { type StaticImageData } from "next/image";
import { motion } from "framer-motion";

type PageHeaderProps = {
  title: string;
  description: string;
  image: StaticImageData;
};

export default function PageHeader({
  title,
  description,
  image,
}: PageHeaderProps) {
  return (
    <section className="relative isolate overflow-hidden">
      <div className="relative h-[320px] sm:h-[380px] lg:h-[430px]">
        <Image
          src={image}
          alt={title}
          fill
          priority
          placeholder="blur"
          sizes="100vw"
          className="scale-105 object-cover blur-[2px]"
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(15,23,42,0.18)_0%,rgba(15,23,42,0.4)_46%,rgba(15,23,42,0.82)_100%)]" />
      </div>

      <div className="absolute inset-0 flex items-center justify-center">
        <div className="mx-auto flex w-full max-w-7xl justify-center px-6 sm:px-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="max-w-3xl rounded-[2rem] border border-white/20 bg-white/10 p-6 text-center text-white shadow-[0_24px_80px_rgba(15,23,42,0.24)] backdrop-blur-md sm:p-8"
          >
           
            <h1 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
              {title}
            </h1>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-100 sm:text-base sm:leading-8">
              {description}
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
