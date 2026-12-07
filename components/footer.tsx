import { ShieldCheck } from "lucide-react";
import { SITE } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="border-t border-[#D4AF37]/20 bg-zinc-950 px-5 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 text-center">
        <div className="flex items-center gap-2">
          <ShieldCheck className="h-6 w-6 text-[#D4AF37]" />
          <span className="font-bold tracking-wide text-[#F5D76E]">{SITE.name}</span>
        </div>
        <p className="text-sm text-zinc-500">{SITE.tagline.join(" • ")}</p>
        <p className="text-xs text-zinc-600">
          © {new Date().getFullYear()} {SITE.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
