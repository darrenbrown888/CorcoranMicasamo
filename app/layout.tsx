import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Corcoran Micasamo — Costa Blanca Real Estate",
  description:
    "Local knowledge. Global reach. Property for sale on Spain's Costa Blanca, Costa Cálida and Costa Almería — Altea, Calpe, Jávea, Moraira, Dénia, Benidorm, Alicante.",
  icons: {
    icon: "/brand/favicon.svg",
    apple: "/brand/apple-touch-icon.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
