import React from "react";

const About = ({ isDarkMode }) => {
  return (
    <section id="about" className="scroll-mt-20 border-y border-black/6 px-5 py-24 dark:border-white/8 sm:px-8 lg:px-[8%]">
      <div className="mx-auto max-w-[1280px]">
        <div className="grid gap-12 lg:grid-cols-[.72fr_1.28fr] lg:gap-20">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.18em] text-[#ff775f]">About / 01</p>
            <h2 className="mt-5 max-w-md text-4xl font-semibold leading-[1.05] tracking-[-0.04em] sm:text-5xl">Engineering with a product mindset.</h2>
          </div>
          <div>
            <p className="max-w-3xl text-xl leading-9 text-gray-700 dark:text-white/75 sm:text-2xl sm:leading-10">
            Full Stack Engineer with 4+ years of experience building scalable,
              production-ready web applications. I work across responsive frontends,
              robust APIs, database design, and cloud deployment to create useful,
              maintainable products.
          </p>
            <div className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-black/8 bg-black/8 dark:border-white/10 dark:bg-white/10 sm:grid-cols-4">
              {[
                ["04+", "Years experience"],
                ["05+", "Projects shipped"],
                ["2", "Core stacks"],
                ["100%", "Remote ready"],
              ].map(([value, label]) => (
                <div key={label} className="bg-[#f8f7f4] px-5 py-6 dark:bg-[#101014]">
                  <p className="text-2xl font-semibold">{value}</p>
                  <p className="mt-2 text-xs text-gray-500 dark:text-white/50">{label}</p>
                </div>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap gap-2">
              {["JavaScript", "TypeScript", "React", "Next.js", "Node.js", "PostgreSQL", "MongoDB", "AWS"].map((tool) => (
                <span key={tool} className="rounded-full border border-black/10 px-4 py-2 text-sm text-gray-600 dark:border-white/10 dark:text-white/70">{tool}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
