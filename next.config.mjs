/** @type {import('next').NextConfig} */

// GitHub Pages par site "https://USERNAME.github.io/REPO/" ke andar chalti hai.
// Workflow BASE_PATH="/REPO" set karta hai. User site (USERNAME.github.io) ke liye khali rehta hai.
const basePath = process.env.BASE_PATH || "";

const nextConfig = {
  output: "export", // Static HTML export -> folder "out"
  basePath,
  trailingSlash: true, // GitHub Pages par refresh/links ke liye zaroori
  images: { unoptimized: true }, // Static export mein next/image optimization kaam nahi karta
  reactStrictMode: true,
};

export default nextConfig;
