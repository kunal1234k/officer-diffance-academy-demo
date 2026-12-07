"use client";

import { motion } from "framer-motion";
import { Phone, MessageCircle, ShieldCheck } from "lucide-react";
import { SITE } from "@/lib/site";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15 } },
};

const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" as const } },
};

export default function Hero() {
  const waText = encodeURIComponent(
    "Namaste, mujhe Officers Defence Academy ke baare mein jaankari chahiye."
  );

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden bg-black"
    >
      {/* Gold radial glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(212,175,55,0.25),transparent_60%)]" />

      {/* Subtle grid */}
      <div
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(#D4AF37 1px, transparent 1px), linear-gradient(90deg, #D4AF37 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      {/* Pulsing orb */}
      <motion.div
        animate={{ opacity: [0.35, 0.7, 0.35], scale: [1, 1.08, 1] }}
        transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
        className="absolute left-1/2 top-16 h-[380px] w-[380px] -translate-x-1/2 rounded-full bg-[#D4AF37]/20 blur-3xl"
      />

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-10 mx-auto w-full max-w-5xl px-5 pb-20 pt-32 text-center"
      >
        <motion.div
          variants={item}
          className="mx-auto inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/40 bg-[#D4AF37]/10 px-4 py-1.5 text-xs tracking-wide text-[#F5D76E] sm:text-sm"
        >
          <ShieldCheck className="h-4 w-4" />
          Defence & Police Coaching in {SITE.city}
        </motion.div>

        <motion.h1
          variants={item}
          className="mt-6 text-4xl font-extrabold leading-tight sm:text-6xl lg:text-7xl"
        >
          <span className="bg-gradient-to-r from-[#B8860B] via-[#F5D76E] to-[#B8860B] bg-clip-text text-transparent">
            OFFICERS
          </span>
          <br />
          <span className="text-white">DEFENCE ACADEMY</span>
        </motion.h1>

        {/* Tagline */}
        <motion.div
          variants={item}
          className="mx-auto mt-6 flex w-fit flex-wrap items-center justify-center gap-2 rounded-full border border-[#D4AF37]/30 px-5 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#F5D76E] sm:gap-4 sm:text-sm"
        >
          {SITE.tagline.map((word, i) => (
            <span key={word} className="flex items-center gap-2 sm:gap-4">
              {word}
              {i < SITE.tagline.length - 1 && <span className="text-[#D4AF37]">•</span>}
            </span>
          ))}
        </motion.div>

        <motion.p
          variants={item}
          className="mx-auto mt-6 max-w-2xl text-sm leading-relaxed text-zinc-300 sm:text-lg"
        >
          HSSC, CET, RPF, Railway, Army, Navy, Air Force, SSC aur All Types of Police ki taiyari —
          expert coaching, mock tests aur personal mentorship ke saath.
        </motion.p>

        {/* CTAs */}
        <motion.div
          variants={item}
          className="mt-10 flex flex-col items-stretch justify-center gap-4 sm:flex-row sm:items-center"
        >
          <a
            href={`tel:+91${SITE.phones[0].number}`}
            className="flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#F5D76E] to-[#B8860B] px-8 py-3.5 font-semibold text-black shadow-[0_0_30px_rgba(212,175,55,0.35)] transition hover:scale-105"
          >
            <Phone className="h-5 w-5" /> Call Now
          </a>
          <a
            href={`https://wa.me/${SITE.whatsapp}?text=${waText}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 rounded-full border border-[#D4AF37] px-8 py-3.5 font-semibold text-[#F5D76E] transition hover:bg-[#D4AF37]/10"
          >
            <MessageCircle className="h-5 w-5" /> WhatsApp Enquiry
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}
