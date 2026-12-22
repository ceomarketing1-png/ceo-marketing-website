import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import PrecisionPage from "@/components/precision";
import ServicePage from "@/components/service-page";
import { isServiceKey, serviceData } from "@/components/services-data";
import {RevealPage,CopilotPage} from "@/components/advanced-services";
import { Header, Footer } from "@/components/home";
const pages:Record<string,string> = {"reveal":"REVEAL","precision-url-targeting":"Precision URL Targeting","ott-streaming":"OTT / CTV Streaming","geofencing-2":"Geofencing","geocoding-2":"Geocoding","the-autonetwork":"AutoNetwork","services":"Services","what-we-do":"Our Approach","about-us":"About Us","faq":"FAQ","product-page":"Products","co-pilot":"Co-Pilot Program","technology":"Reporting & Technology","case-studies":"Case Studies","contact":"Contact","privacy-policy":"Privacy Policy","pricing":"Pricing"};
const legacy=new Set(["reveal","precision-url-targeting","ott-streaming","geofencing-2","geocoding-2","the-autonetwork","services","what-we-do","about-us","faq","product-page"]);
export function generateStaticParams(){return Object.keys(pages).map(slug=>({slug}))}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{
 const {slug}=await params;
 if(slug==="reveal")return {title:"REVEAL Identity Pixel & Customer Data | CEO Marketing",description:"Identify matched dealership website visitors, coordinate cross-channel re-engagement, connect customer journeys and showroom visit signals with REVEAL."};
 if(slug==="co-pilot")return {title:"Co-Pilot Program | CEO Marketing",description:"Hands-on automotive dealership guidance for inventory, pricing, competitive offers, vendor coordination and attribution, with monthly support."};
 if(slug==="precision-url-targeting")return {title:"Precision URL Targeting | CEO Marketing",description:"Reach in-market automotive shoppers researching competing dealerships and inventory with Precision URL Targeting, display and video advertising, and live campaign reporting."};
 if(isServiceKey(slug))return {title:serviceData[slug].label+" | CEO Marketing",description:serviceData[slug].seo};
 return {};
}
export default async function Page({params}:{params:Promise<{slug:string}>}){
 const {slug}=await params;if(!pages[slug])notFound();
 if(slug==="reveal")return <RevealPage/>;
 if(slug==="co-pilot")return <CopilotPage/>;
 if(slug==="precision-url-targeting")return <PrecisionPage/>;
 if(isServiceKey(slug))return <ServicePage slug={slug}/>;
 return <><Header/><main className="wrap section placeholder"><h1>{pages[slug]}</h1><p>This page will be developed after the homepage design is approved.</p>{legacy.has(slug)&&<a className="primary-btn" href={"https://captureeveryopportunity.com/"+slug+"/"}>View the current website page</a>}<Link href="/" className="outline-btn">Back to homepage</Link></main><Footer/></>
}

