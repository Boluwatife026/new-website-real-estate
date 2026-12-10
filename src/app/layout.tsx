import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Kora Lagos — Rent Verified Homes & Apartments in Lagos, Nigeria",
  description:
    "Modern, mobile-first house and apartment renting marketplace in Lagos, Nigeria. Explore verified listings in VI, Ikoyi, Lekki, Yaba, and Ikeja GRA.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  viewportFit: "cover",
  themeColor: "#FFFFFF",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans bg-[#F6F7F9] text-[#111315] antialiased selection:bg-[#0D7A5F]/15 selection:text-[#111315]">
        {children}
      </body>
    </html>
  );
}
