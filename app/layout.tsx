import type { Metadata } from "next";
import { Geist } from "next/font/google";
import Header from "@/components/Header";
import Providers from "./providers";
import "./globals.css";

const geist = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "News",
  description: "Latest news and updates",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geist.variable} h-full antialiased`}>
      <body className="min-h-full bg-zinc-50 font-sans text-zinc-900">
        <Providers>
          <Header />
          {children}
        </Providers>
      </body>
    </html>
  );
}
