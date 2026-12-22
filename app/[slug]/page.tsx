import Link from "next/link";
import { SiteArrow } from "@/components/site-arrow";
import { notFound } from "next/navigation";
import { Header, Footer } from "@/components/home";
const pages:Record<string,string> = {"reveal":"REVEAL","precision-url-targeting":"Precision URL Targeting","ott-streaming":"OTT / CTV Streaming","geofencing-2":"Geofencing","geocoding-2":"Geocoding","the-autonetwork":"AutoNetwork","services":"Services","what-we-do":"Our Approach","about-us":"About Us","faq":"FAQ","product-page":"Products","co-pilot":"Co-Pilot Program","technology":"Reporting & Technology","case-studies":"Case Studies","contact":"Contact","privacy-policy":"Privacy Policy","pricing":"Pricing"};
const legacy=new Set(["reveal","precision-url-targeting","ott-streaming","geofencing-2","geocoding-2","the-autonetwork","services","what-we-do","about-us","faq","product-page"]);
export function generateStaticParams(){return Object.keys(pages).map(slug=>({slug}))}
export default async function Page({params}:{params:Promise<{slug:string}>}){
 const {slug}=await params;if(!pages[slug])notFound();
 return <><Header/><main className="wrap section placeholder"><h1>{pages[slug]}</h1><p>This page will be developed after the homepage design is approved.</p>{legacy.has(slug)&&<a className="primary-btn" href={"https://captureeveryopportunity.com/"+slug+"/"}>View the current website page <SiteArrow size={16}/></a>}<Link href="/" className="outline-btn">Back to homepage</Link></main><Footer/></>
}
