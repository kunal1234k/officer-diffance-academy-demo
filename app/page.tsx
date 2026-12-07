import Navbar from "@/components/navbar";
import Hero from "@/components/hero";
import { Courses, Facilities, Leadership, Contact } from "@/components/sections";
import Footer from "@/components/footer";
import { MessageCircle } from "lucide-react";
import { SITE } from "@/lib/site";

// Floating WhatsApp button (mobile + desktop)
function WhatsAppFloat() {
  return (
    <a
      href={`https://wa.me/${SITE.whatsapp}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-green-500 shadow-lg shadow-green-500/30 transition hover:scale-110"
    >
      <MessageCircle className="h-7 w-7 text-white" />
    </a>
  );
}

export default function Page() {
  return (
    <main className="min-h-screen bg-black font-sans text-white antialiased">
      <Navbar />
      <Hero />
      <Courses />
      <Facilities />
      <Leadership />
      <Contact />
      <Footer />
      <WhatsAppFloat />
    </main>
  );
}
