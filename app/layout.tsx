import type { Metadata } from "next";
import { Fredoka } from "next/font/google";
import "./globals.css";

const fredokaSans = Fredoka({
  variable: "--font-fredoka-sans",
  subsets: ["latin"],
})



export const metadata: Metadata = {
  title: "MPG Recipe Calculator",
  description: "Making homecooking easy.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${fredokaSans.variable}`}>
        {children}
      </body>
    </html>
  );
}
