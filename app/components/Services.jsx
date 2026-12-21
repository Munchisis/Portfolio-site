import { serviceData } from "@/assets/assets";
import Image from "next/image";
import React from "react";
import { motion } from "motion/react";

const Services = () => {
  return (
    <section id="services" className="scroll-mt-20 px-5 py-24 sm:px-8 lg:px-[8%]">
      <div className="mx-auto max-w-[1280px]">
        <div className="flex items-end justify-between gap-6">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.18em] text-[#ff775f]">Services / 02</p>
            <h2 className="mt-5 text-4xl font-semibold tracking-[-0.04em] sm:text-5xl">How I can help.</h2>
          </div>
        </div>
        <div className="mt-12 grid gap-px overflow-hidden rounded-3xl border border-black/8 bg-black/8 dark:border-white/10 dark:bg-white/10 md:grid-cols-2 lg:grid-cols-4">
        {serviceData.map(({ icon, title, description, link }, index) => (
          <motion.div
              whileHover={{ y: -4 }}
            key={index}
              className="group min-h-72 bg-[#f8f7f4] p-7 transition-colors duration-300 hover:bg-white dark:bg-[#101014] dark:hover:bg-white/[0.045]"
          >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-black/[0.055] dark:bg-white/[0.07]">
                <Image src={icon} alt="" className="w-6" />
              </div>
              <p className="mt-12 text-xs text-gray-400">0{index + 1}</p>
            <h3 className="text-xl font-semibold my-3">
              {title}
            </h3>
              <p className="text-sm leading-6 text-gray-600 dark:text-white/55">
              {description}
            </p>
          </motion.div>
        ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
