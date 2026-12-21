"use client";
import React, { useState } from "react";
import { motion } from "motion/react";
import { toast } from "react-toastify";

const Contact = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const onSubmit = async (event) => {
    event.preventDefault();
    if (isSubmitting) return;
    setIsSubmitting(true);

    const formData = new FormData(event.target);

    formData.append("access_key", process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY);
   
    try {
  
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (data.success) {
        toast.success("Thank you! message sent successfully.");
        event.target.reset();
      } else {
        toast.error(data.message || "Error submitting form");
      }
    } catch (error) {
      toast.error("Error submitting form");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 1 }}
      id="contact"
      className="mx-5 mb-5 scroll-mt-20 rounded-[2rem] bg-[#ff775f] px-5 py-16 text-[#101014] sm:mx-8 sm:px-8 lg:px-[8%]"
    >
      <div className="mx-auto max-w-[1280px]">
        <p className="text-sm font-medium uppercase tracking-[0.18em]">Contact / 04</p>
        <div className="mt-8 grid gap-12 lg:grid-cols-[1fr_.8fr]">
          <div>
            <h2 className="text-[clamp(3rem,7vw,6.5rem)] font-semibold leading-[0.92] tracking-[-0.06em]">Have a project in mind?</h2>
          </div>
          <motion.form className="rounded-3xl bg-white/75 p-5 backdrop-blur-sm sm:p-7" onSubmit={onSubmit}>
            <div className="grid gap-4 sm:grid-cols-2">
              <input name="name" type="text" placeholder="Your name" required className="w-full rounded-xl border border-black/10 bg-white px-4 py-3.5 outline-none transition focus:border-black/40" />
              <input name="email" type="email" placeholder="Email address" required className="w-full rounded-xl border border-black/10 bg-white px-4 py-3.5 outline-none transition focus:border-black/40" />
            </div>
            <textarea name="message" rows="5" placeholder="Tell me about your project" required className="mt-4 w-full resize-none rounded-xl border border-black/10 bg-white px-4 py-3.5 outline-none transition focus:border-black/40"></textarea>
            <button
              type="submit"
              disabled={isSubmitting}
              className="mt-4 flex w-full items-center justify-between rounded-full bg-[#101014] px-6 py-4 text-sm font-medium text-white transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <span>{isSubmitting ? "Sending..." : "Send message"}</span>
              <span className="text-lg" aria-hidden="true">{isSubmitting ? "" : "↗"}</span>
            </button>
          </motion.form>
        </div>
      </div>
    </motion.div>
  );
};

export default Contact;
