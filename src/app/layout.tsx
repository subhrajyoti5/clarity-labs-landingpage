import type { Metadata } from "next";
import { Roboto, IBM_Plex_Mono } from "next/font/google";
import { AgentationDev } from "@/components/AgentationDev";
import "./globals.css";

const roboto = Roboto({
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
  variable: "--font-roboto",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-ibm-plex-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Clarity Labs | Diagnostics, routed closer to you.",
  description:
    "A community pathology platform connecting patients with verified local labs, and giving technicians a calm web console to cluster pickups and cut unnecessary trips.",
  openGraph: {
    title: "Clarity Labs | Diagnostics, routed closer to you.",
    description:
      "Community pathology platform with verified local labs, cluster-routed home collection, and private PDF reports.",
    type: "website",
    siteName: "Clarity Labs",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Clarity Labs | Diagnostics, routed closer to you.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Clarity Labs | Diagnostics, routed closer to you.",
    description:
      "Verified local labs, transparent pricing, cluster-routed home collection, and private reports.",
    images: ["/og-image.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${roboto.variable} ${ibmPlexMono.variable}`}
    >
      <body className="min-h-screen bg-canvas text-ink antialiased overflow-x-hidden">
        {children}
        <AgentationDev />
      </body>
    </html>
  );
}
