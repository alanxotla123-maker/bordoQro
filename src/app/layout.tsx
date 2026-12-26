import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { assetPath } from "@/lib/asset-path";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#081cb1",
};

export const metadata: Metadata = {
  title: "Bordo. | Bordados y estampados en Queretaro",
  description:
    "Cotiza playeras, hoodies, polos, gorras y tote bags personalizados. Sube tu logo y previsualiza tu bordado o estampado al instante.",
  icons: {
    icon: assetPath("/brand/bordo-icon.png"),
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={inter.variable}>
      <body className="flex min-h-screen flex-col">
        <SiteHeader />
        <main className="w-full min-w-0 flex-1 overflow-x-clip">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
