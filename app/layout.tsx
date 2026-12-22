import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "CEO Marketing | Connected Automotive Marketing & Customer Intelligence",
  description: "Identify your dealership's highest-intent shoppers, engage them across connected advertising channels and understand their journey with REVEAL.",
  robots: { index: false, follow: false },
};
export default function RootLayout({children}: Readonly<{children: React.ReactNode}>) {
  return <html lang="en"><body>{children}</body></html>;
}
