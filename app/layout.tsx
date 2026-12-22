import type { Metadata } from "next";
import "./globals.css";
import "../components/public-reveal-report.css";
import { Geist } from "next/font/google";

const geist = Geist({ subsets: ["latin"], display: "swap" });
export const metadata: Metadata = {
  title: "CEO Marketing | Connected Automotive Marketing & Customer Intelligence",
  description: "Identify your dealership's highest-intent shoppers, engage them across connected advertising channels and understand their journey with REVEAL.",
  robots: { index: false, follow: false },
};
export default function RootLayout({children}: Readonly<{children: React.ReactNode}>) {
  return <html lang="en" className={geist.className}><body style={{ fontFamily: geist.style.fontFamily }}>{children}</body></html>;
}

