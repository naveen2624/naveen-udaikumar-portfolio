import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Naveen Udaikumar — Software Developer",
  description:
    "Final year B.Tech CSE student at SRMIST. Software Developer at Capgemini. Passionate about ML, full-stack development, and building real-world solutions.",
  keywords: [
    "Naveen Udaikumar",
    "Software Developer",
    "Machine Learning",
    "Full Stack",
    "SRMIST",
    "Capgemini",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-black text-white dark:bg-black dark:text-white`}
      >
        {children}
      </body>
    </html>
  );
}
