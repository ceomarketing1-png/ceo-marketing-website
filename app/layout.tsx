import {origin} from "./seo";
import type { Metadata } from "next";
import "./globals.css";
import "../components/public-reveal-report.css";
import { Poppins } from "next/font/google";

const poppins = Poppins({ subsets: ["latin"], weight: ["300", "400", "500", "600", "700"], display: "swap" });
export const metadata: Metadata = {
  metadataBase:new URL(origin),
  icons:{icon:[{url:"/favicon.png?v=06",sizes:"512x512",type:"image/png"},{url:"/favicon.ico?v=06",sizes:"any"}],apple:"/favicon.png?v=06"}
};
const company={"@context":"https://schema.org","@type":"Organization","@id":origin+"/#organization",name:"CEO Marketing",url:origin+"/",logo:origin+"/ceo-logo.jpg",telephone:"+16056509920",email:"info@captureeveryopportunity.com",address:{"@type":"PostalAddress",streetAddress:"5031 E. Rosa Parks Place, Suite 101",addressLocality:"Sioux Falls",addressRegion:"SD",postalCode:"57110",addressCountry:"US"}};
export default function RootLayout({children}: Readonly<{children: React.ReactNode}>) {
  return <html lang="en" className={poppins.className}><body style={{ fontFamily: poppins.style.fontFamily }}><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(company)}}/>{children}</body></html>;
}

