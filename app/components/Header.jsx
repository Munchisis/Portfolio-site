import React from "react";
import Image from "next/image";
import { assets } from "@/assets/assets";
import { motion } from "motion/react";

const Header = () => {
  return (
    <header id="top" className="mx-auto min-h-[92vh] max-w-[1280px] px-5 pb-10 pt-28 sm:px-8 lg:flex lg:items-center lg:px-[8%] lg:pt-24">
      <div className="grid w-full items-center gap-12 lg:grid-cols-[1.12fr_.88fr]">
        <div>
          <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="mb-7 flex items-center gap-3 text-sm">
            <span className="h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_0_5px_rgba(16,185,129,.12)]" />
            <span className="text-gray-500 dark:text-white/55">Available for select projects</span>
          </motion.div>

      <motion.h1
            initial={{ y: 24, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.08 }}
        className="text-[clamp(3.25rem,7vw,7.25rem)] font-semibold leading-[0.88] tracking-[-0.065em]"
      >
            I turn complex ideas into{" "}
            <span className="text-[#ff775f]">products that work.</span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="mt-7 max-w-xl text-base leading-7 text-gray-600 dark:text-white/60 sm:text-lg"
      >
            Full-stack engineer focused on fast, accessible interfaces and reliable systems that scale.
      </motion.p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
        <motion.a
              initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.5, delay: 0.35 }}
              href="#work"
              className="rounded-full bg-[#101014] px-6 py-3.5 text-sm font-medium text-white transition hover:-translate-y-0.5 dark:bg-white dark:text-[#101014]"
        >
              Explore my work
        </motion.a>

            <motion.a initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.5, delay: 0.42 }} href="#contact" className="rounded-full border border-black/15 px-6 py-3.5 text-sm font-medium transition hover:border-black/40 dark:border-white/15">
              Let&apos;s talk
            </motion.a>
      </div>
    </div>

        <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.2 }} className="relative mx-auto w-full max-w-[500px] lg:ml-auto">
          <div className="absolute -inset-5 rounded-[2.5rem] bg-[#ff775f]/10 blur-2xl" />
          <div className="relative overflow-hidden rounded-[2rem] border border-black/8 bg-[#e9e5dc] p-3 dark:border-white/10 dark:bg-white/5">
            <Image src={assets.profile_img} alt="Chigozie Emuchay" priority className="aspect-[4/5] w-full rounded-[1.5rem] object-cover" />
            <div className="absolute bottom-7 left-7 right-7 flex items-end justify-between rounded-2xl border border-white/20 bg-black/65 p-4 text-white backdrop-blur-md">
              <div>
                <p className="text-xs text-white/60">Currently building</p>
                <p className="mt-1 font-medium">Digital products with impact</p>
              </div>
              <span className="text-2xl">↗</span>
            </div>
          </div>
        </motion.div>
      </div>
    </header>
  );
};

export default Header;
