// Export statico: il sito diventa una cartella di file (out/) pubblicabile
// su GitHub Pages, Vercel, Netlify o qualsiasi hosting statico.
//
// Su GitHub Pages il sito vive in /<nome-repository>/, quindi il workflow
// imposta GITHUB_PAGES=true e il percorso base viene calcolato da solo.
const repo = process.env.GITHUB_REPOSITORY?.split("/")[1];
const basePath =
  process.env.GITHUB_PAGES === "true" && repo ? `/${repo}` : "";

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
  // la cartella del progetto è la radice (evita avvisi per file lock in cartelle superiori)
  turbopack: { root: import.meta.dirname },
};

export default nextConfig;
