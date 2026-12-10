import Link from "next/link";
import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { RegistrarServiceWorker } from "@/components/RegistrarServiceWorker";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Notas App",
  description: "App de notas creada con Next.js",
  // Etapa 6b: para que iPhone (Safari) también la trate como app
  appleWebApp: { capable: true, title: "Notas", statusBarStyle: "default" },
  icons: { apple: "/icon-192.png" },
};

// Etapa 6b: color de la barra del sistema en el celular
export const viewport: Viewport = {
  themeColor: "#2563eb",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <div className="mx-auto w-full max-w-3xl">
          <nav className="flex gap-4 px-4 py-4 md:px-8">
            <Link href="/">Inicio</Link>
            <Link href="/about">Acerca de</Link>
            <Link href="/notas">Notas</Link>
          </nav>
          {children}
        </div>
        <RegistrarServiceWorker />
      </body>
    </html>
  );
}
