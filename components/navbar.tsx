"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ShieldCheck, Menu, X, Phone } from "lucide-react";
import { SITE } from "@/lib/site";

const LINKS = [
  { href: "#home", label: "Home" },
  { href: "#courses", label: "Courses" },
  { href: "#facilities", label: "Facilities" },
  { href: "#leadership", label: "Leadership" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  // Scroll karne par navbar par background aata hai
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-[#D4AF37]/20 bg-black/90 py-3 backdrop-blur-md"
          : "bg-transparent py-5"
      }`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5">
        <Link href="#home" className="flex items-center gap-2">
          <ShieldCheck className="h-7 w-7 shrink-0 text-[#D4AF37]" />
          <span className="text-sm font-bold leading-tight tracking-wide text-[#F5D76E] sm:text-base">
            OFFICERS DEFENCE ACADEMY
          </span>
        </Link>

        {/* Desktop links */}
        <ul className="hidden items-center gap-8 md:flex">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="text-sm text-zinc-300 transition hover:text-[#F5D76E]">
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <a
            href={`tel:+91${SITE.phones[0].number}`}
            className="hidden items-center gap-2 rounded-full bg-gradient-to-r from-[#F5D76E] to-[#B8860B] px-5 py-2 text-sm font-semibold text-black transition hover:scale-105 md:flex"
          >
            <Phone className="h-4 w-4" /> Call Now
          </a>
          <button
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
            className="rounded-md p-2 text-[#F5D76E] md:hidden"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="border-t border-[#D4AF37]/20 bg-black/95 backdrop-blur-md md:hidden">
          <ul className="flex flex-col px-5 py-4">
            {LINKS.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block border-b border-white/5 py-3 text-zinc-200"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
