import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import Script from "next/script";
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
        <Script
          src="http://localhost:3000/beacon.js"
          data-pid="cmv57ygfj000174wco3d9mk3k"
          data-domain="test-route-psi.vercel.app"
          data-beacon="http://localhost:3000/api/collect"
          strategy="afterInteractive"
        />
      </head>
      <body>
        <Navbar />
        {children}
<<<<<<< HEAD

        <Script
          src="https://tracker.samrathore07062007.workers.dev/trail.js"
          data-site="site_6fff488efc8b42bf9fdf0bfb398f9bc9"
          strategy="afterInteractive"
        />
=======
       
>>>>>>> 249cf11ae0c15e9be020dad03f6615cb235e3f68
      </body>
    </html>
  );
}
