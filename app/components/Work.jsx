import { workData } from "@/assets/assets";
import { motion } from "framer-motion"; // or "motion/react"
import Link from "next/link";
import React from "react";

const Work = ({ isDarkMode }) => {
  return (
    <section id="work" className="scroll-mt-20 px-5 py-24 sm:px-8 lg:px-[8%]">
      <div className="mx-auto max-w-[1280px]">
        <div>
          <p className="text-sm font-medium uppercase tracking-[0.18em] text-[#ff775f]">Selected work / 03</p>
          <h2 className="mt-5 text-4xl font-semibold tracking-[-0.04em] sm:text-5xl">Built for real people.</h2>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2">
        {workData.map((project, index) => (
            <Link href={project.link || "#"} target={project.link ? "_blank" : undefined} key={index} className="group">
            <motion.div
                whileHover={{ y: -5 }}
                transition={{ duration: 0.25 }}
                className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-black/8 bg-[#dedbd3] dark:border-white/10"
            >
                <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-[1.03]" style={{ backgroundImage: `url(${project.bgImage})` }} />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6 text-white sm:p-8">
                  <div>
                    <p className="mb-2 text-xs uppercase tracking-[0.16em] text-white/60">{project.title}</p>
                    <h3 className="max-w-md text-xl font-semibold leading-snug sm:text-2xl">{project.description}</h3>
                </div>
                  <div className="ml-4 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/30 bg-white/10 text-xl backdrop-blur-md transition group-hover:bg-[#ff775f] group-hover:text-[#101014]">
                    ↗
                </div>
              </div>
            </motion.div>
          </Link>
        ))}
        </div>
      </div>
    </section>
  );
};

export default Work;
