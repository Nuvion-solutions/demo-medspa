import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";
import Nav from "@/components/layout/nav";
import Footer from "@/components/layout/footer";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Lumina Aesthetics — The Future of You | Miami Med Spa",
  description:
    "Ultra-luxury aesthetic medicine powered by AI. Miami's most advanced skin clinic offering injectables, laser treatments, and personalized skincare in Brickell.",
  openGraph: {
    title: "Lumina Aesthetics — The Future of You",
    description:
      "Ultra-luxury aesthetic medicine powered by AI. Miami's most advanced skin clinic.",
    siteName: "Lumina Aesthetics",
    locale: "en_US",
    type: "website",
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
      className={`${cormorant.variable} ${inter.variable} antialiased`}
      style={{ backgroundColor: "#0A0A0A" }}
    >
      <body className="min-h-screen flex flex-col" style={{ backgroundColor: "#0A0A0A", color: "#F8F8F8" }}>
        <Nav />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
