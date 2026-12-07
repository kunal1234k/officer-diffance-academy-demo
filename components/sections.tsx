"use client";

import { motion } from "framer-motion";
import {
  Check,
  Footprints,
  Target,
  BedDouble,
  ClipboardCheck,
  Trophy,
  PenLine,
  Phone,
  Mail,
  MapPin,
} from "lucide-react";
import { SITE } from "@/lib/site";

const ICONS = {
  coaching: Footprints,
  target: Target,
  hostel: BedDouble,
  mock: ClipboardCheck,
  mentorship: Trophy,
  written: PenLine,
} as const;

// Reusable section heading
function Heading({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="mb-12 text-center">
      <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#D4AF37]">{eyebrow}</p>
      <h2 className="mt-3 text-3xl font-extrabold text-white sm:text-4xl">{title}</h2>
      <div className="mx-auto mt-4 h-[2px] w-20 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent" />
    </div>
  );
}

const fadeIn = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.5, delay },
});

// ---------- COURSES ----------
export function Courses() {
  return (
    <section id="courses" className="bg-zinc-950 px-5 py-20">
      <div className="mx-auto max-w-6xl">
        <Heading eyebrow="Our Courses" title="Ek Academy, Kai Manzil" />
        <div className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-5">
          {SITE.courses.map((course, i) => (
            <motion.div
              key={course}
              {...fadeIn(i * 0.04)}
              className="group flex items-center gap-3 rounded-2xl border border-[#D4AF37]/15 bg-black p-4 transition hover:-translate-y-1 hover:border-[#D4AF37]/60 hover:shadow-[0_0_25px_rgba(212,175,55,0.15)] sm:p-5"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#D4AF37]/15">
                <Check className="h-4 w-4 text-[#F5D76E]" />
              </span>
              <span className="text-sm font-semibold text-zinc-100 sm:text-base">{course}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ---------- FACILITIES ----------
export function Facilities() {
  return (
    <section id="facilities" className="bg-black px-5 py-20">
      <div className="mx-auto max-w-6xl">
        <Heading eyebrow="Our Facilities" title="Aapki Taiyari, Hamari Zimmedari" />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SITE.facilities.map((f, i) => {
            const Icon = ICONS[f.key as keyof typeof ICONS];
            return (
              <motion.div
                key={f.key}
                {...fadeIn(i * 0.06)}
                className="rounded-2xl border border-white/5 bg-gradient-to-b from-zinc-900 to-black p-6 transition hover:border-[#D4AF37]/50"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#D4AF37]/10">
                  <Icon className="h-6 w-6 text-[#F5D76E]" />
                </div>
                <h3 className="text-lg font-bold text-white">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">{f.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ---------- LEADERSHIP ----------
export function Leadership() {
  return (
    <section id="leadership" className="bg-zinc-950 px-5 py-20">
      <div className="mx-auto max-w-4xl">
        <Heading eyebrow="Leadership" title="Hamare Mentors" />
        <div className="grid gap-6 sm:grid-cols-2">
          {SITE.leadership.map((p, i) => (
            <motion.div
              key={p.name}
              {...fadeIn(i * 0.1)}
              className="flex items-center gap-5 rounded-2xl border border-[#D4AF37]/20 bg-black p-6"
            >
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#F5D76E] to-[#B8860B] text-xl font-extrabold text-black">
                {p.name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")}
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-[#D4AF37]">{p.role}</p>
                <p className="text-lg font-bold text-white">{p.name}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ---------- CONTACT ----------
export function Contact() {
  return (
    <section id="contact" className="bg-black px-5 py-20">
      <div className="mx-auto max-w-6xl">
        <Heading eyebrow="Contact" title="Aaj hi Sampark Karein" />
        <div className="grid gap-8 lg:grid-cols-2">
          <motion.div {...fadeIn()} className="space-y-4">
            {SITE.phones.map((p) => (
              <a
                key={p.number}
                href={`tel:+91${p.number}`}
                className="flex items-center gap-4 rounded-2xl border border-white/5 bg-zinc-900/60 p-5 transition hover:border-[#D4AF37]/50"
              >
                <Phone className="h-5 w-5 shrink-0 text-[#F5D76E]" />
                <div>
                  <p className="text-xs uppercase tracking-widest text-zinc-500">{p.label}</p>
                  <p className="text-lg font-bold text-white">{p.number}</p>
                </div>
              </a>
            ))}
            <a
              href={`mailto:${SITE.email}`}
              className="flex items-center gap-4 rounded-2xl border border-white/5 bg-zinc-900/60 p-5 transition hover:border-[#D4AF37]/50"
            >
              <Mail className="h-5 w-5 shrink-0 text-[#F5D76E]" />
              <p className="break-all text-sm font-semibold text-white sm:text-base">{SITE.email}</p>
            </a>
            <div className="flex items-start gap-4 rounded-2xl border border-white/5 bg-zinc-900/60 p-5">
              <MapPin className="mt-1 h-5 w-5 shrink-0 text-[#F5D76E]" />
              <p className="text-sm leading-relaxed text-zinc-300">{SITE.address}</p>
            </div>
          </motion.div>

          <motion.div
            {...fadeIn(0.15)}
            className="overflow-hidden rounded-2xl border border-[#D4AF37]/20 min-h-[300px]"
          >
            <iframe
              title="Officers Defence Academy location"
              src={`https://www.google.com/maps?q=${encodeURIComponent(SITE.mapQuery)}&output=embed`}
              className="h-full min-h-[300px] w-full grayscale invert-[0.9] contrast-125"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
