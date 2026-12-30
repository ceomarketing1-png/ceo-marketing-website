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
// All public routes use full document navigation. Load each tag once per document.
const production = process.env.VERCEL_ENV === "production";

export default function RootLayout({children}: Readonly<{children: React.ReactNode}>) {
  return <html lang="en" className={poppins.className}>
    <head>
      {production && <>
        <script async src="https://www.googletagmanager.com/gtm.js?id=G-Y3JZ3STCPS" />
        <script dangerouslySetInnerHTML={{__html:`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
        `}} />
        <script dangerouslySetInnerHTML={{__html:`
          !function(f,b,e,v,n,t,s)
          {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
          n.callMethod.apply(n,arguments):n.queue.push(arguments)};
          if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
          n.queue=[];t=b.createElement(e);t.async=!0;
          t.src=v;s=b.getElementsByTagName(e)[0];
          s.parentNode.insertBefore(t,s)}(window, document,'script',
          'https://connect.facebook.net/en_US/fbevents.js');
          fbq('init', '2350368872410087');
          fbq('track', 'PageView');
        `}} />
      </>}
    </head>
    <body style={{ fontFamily: poppins.style.fontFamily }}>
      {production && <noscript><img alt="" height="1" width="1" style={{display:"none"}}
        src="https://www.facebook.com/tr?id=2350368872410087&ev=PageView&noscript=1" /></noscript>}
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(company)}}/>
      {children}
    </body>
  </html>;
}
