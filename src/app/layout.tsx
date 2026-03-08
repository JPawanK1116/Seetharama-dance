import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Seetharama Choreographer | Premium Online Dance Academy",
  description: "Join the International Classical Dance Academy of Guinness World Record Holder, Seetharama.",
};

import { Navbar } from "@/components/Navbar";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${playfair.variable} bg-mesh font-sans text-white antialiased min-h-screen selection:bg-[#D4AF37] selection:text-black pt-20`}
      >
        <Navbar />
        {children}
      </body>
    </html>
  );
}
