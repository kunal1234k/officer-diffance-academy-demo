import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Officers Defence Academy | Rohtak",
  description:
    "Officers Defence Academy, Rohtak - HSSC, CET, RPF, Railway, Army, Navy, Air Force, SSC aur All Types of Police ki taiyari.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#000000",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-black font-sans antialiased">{children}</body>
    </html>
  );
}
