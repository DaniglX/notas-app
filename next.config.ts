import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: true,
    // Etapa 6b: acepta Server Actions (crear/editar/borrar) enviadas desde el túnel
    serverActions: { allowedOrigins: ["*.trycloudflare.com"] },
  },
  cacheComponents: true,
  partialPrefetching: true,
  // Etapa 6b: permite abrir la app (modo dev) desde el túnel HTTPS de cloudflared
  allowedDevOrigins: ["*.trycloudflare.com"],
  // Etapa 6b: el service worker nunca se guarda en caché, para que los cambios se apliquen
  async headers() {
    return [
      {
        source: "/sw.js",
        headers: [
          { key: "Content-Type", value: "application/javascript; charset=utf-8" },
          { key: "Cache-Control", value: "no-cache, no-store, must-revalidate" },
        ],
      },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
