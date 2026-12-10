import type { MetadataRoute } from "next";

// Etapa 6b. Next.js lo sirve en /manifest.webmanifest y agrega el <link> solo.
// El manifiesto le dice al teléfono el nombre, los iconos y cómo abrir la app.
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Notas App",
    short_name: "Notas",
    description: "App de notas creada con Next.js",
    start_url: "/notas",
    scope: "/",
    display: "standalone", // sin barra del navegador, como app nativa
    background_color: "#ffffff",
    theme_color: "#2563eb",
    lang: "es",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
