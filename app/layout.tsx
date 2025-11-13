import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter"
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit"
});

export const metadata: Metadata = {
  title: "Avery Cole | Web Developer",
  description:
    "Full-stack web developer portfolio showcasing projects, experience, and services."
};

type LayoutProps = {
  children: React.ReactNode;
};

const RootLayout = ({ children }: LayoutProps) => (
  <html lang="en" className={`${inter.variable} ${outfit.variable}`}>
    <body className="bg-slate-950 text-slate-100 antialiased">{children}</body>
  </html>
);

export default RootLayout;
