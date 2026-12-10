"use client";

import { useEffect } from "react";

// Etapa 6b. Registra public/sw.js cuando la app carga en el navegador.
export function RegistrarServiceWorker() {
  useEffect(() => {
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker
        .register("/sw.js", { scope: "/", updateViaCache: "none" })
        .catch((err) => console.error("No se registró el service worker:", err));
    }
  }, []);
  return null;
}
