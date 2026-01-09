import type { Metadata } from "next";
import localFont from "next/font/local";
import { Quicksand } from "next/font/google";
import { Header } from "./components/site/Header";
import { Footer } from "./components/site/Footer";
import "./globals.css";

const quicksand = Quicksand({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const neoTech = localFont({
  src: [
    {
      path: "../assets/fonts/neotech/Neo Tech Std Regular.otf",
      weight: "400",
      style: "normal",
    },
  ],
  variable: "--font-heading",
  display: "swap",
});

export const metadata: Metadata = {
  title: "strataLOGIK",
  description: "Your business. Your logic.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      {/* Apply font variables to body so your CSS can use them */}
      <body className={`${quicksand.variable} ${neoTech.variable}`}>
        {/* ✅ Header unchanged */}
        <Header />
        {children}
        <Footer />
      </body>
      
    </html>
  );
}
