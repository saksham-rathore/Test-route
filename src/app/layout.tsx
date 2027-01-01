import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import Navbar from "@/components/Navbar";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
});

export const metadata: Metadata = {
  title: "Lumina | Premium Clothing",
  description: "State of the art fashion and clothing e-commerce app.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${outfit.variable}`}>
      <head>
        <script
          defer
          src="http://localhost:8787/trail.js"
          data-site="site_5af9d10c22b9472ca1af8927b6df1375"
        />
      </head>
      <body>
        <Navbar />
        {children}
      </body>
    </html>
  );
}
