import Privacy from "@/components/privacy";
import {pages,offerings,origin,seo} from "../seo";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import PrecisionPage from "@/components/precision";
import ServicePage from "@/components/service-page";
import { isServiceKey, serviceData } from "@/components/services-data";
import {PricingPage,ApproachPage,ReportingPage,AboutPage,FAQPage} from "@/components/company-pages";
import {RevealPage,CopilotPage} from "@/components/advanced-services";
import { Header, Footer, ServicesIndex, ContactPage } from "@/components/home";
export function generateStaticParams(){return Object.keys(pages).map(slug=>({slug}))}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{
 const {slug}=await params;
 if(!Object.hasOwn(pages,slug))notFound();
 const meta=details(slug);
 return {...seo("/"+slug+"/",String(meta.title),meta.description||"CEO Marketing dealership case studies are under construction."),...meta};
}
function details(slug:string):Metadata{
 if(slug==="services")return {title:"Automotive Advertising Services | CEO Marketing",description:"Compare seven dealership marketing services, from shopper identification and audience targeting to streaming commercials and inventory advertising."};
 if(slug==="contact")return {title:"Contact CEO Marketing | Sioux Falls, SD",description:"Contact CEO Marketing by email or phone, or schedule a conversation about your dealership’s advertising, audience and reporting goals."};
 if(slug==="case-studies")return {title:"Case Studies | CEO Marketing",robots:{index:false}};
 if(slug==="privacy-policy")return {title:"Privacy Policy | CEO Marketing",description:"How CEO Marketing handles website visits, inquiries, advertising and privacy requests."};
 const companyMeta:Record<string,[string,string]>={"pricing":["À la Carte Pricing","Compare individual CEO Marketing service rates and REVEAL packages."],"what-we-do":["Our Approach","Identify relevant audiences, engage across channels and reveal your marketing results with CEO Marketing."],"technology":["Reporting & Technology","Explore CEO Marketing's client reporting portal and interactive REVEAL shopper journey report."],"about-us":["About CEO Marketing","Meet founder Robert Westall and learn about CEO Marketing's history, technology and customer-focused mission."],"faq":["Frequently Asked Questions","Find answers to questions about CEO Marketing services, REVEAL, Precision URL Targeting, streaming, geofencing, geocoding and AutoNetwork."]};
 if(companyMeta[slug])return {title:companyMeta[slug][0]+" | CEO Marketing",description:companyMeta[slug][1]};
 if(slug==="reveal")return {title:"REVEAL Identity Pixel & Customer Data | CEO Marketing",description:"Identify matched dealership website visitors, coordinate cross-channel re-engagement, connect customer journeys and showroom visit signals with REVEAL."};
 if(slug==="co-pilot")return {title:"Co-Pilot Program | CEO Marketing",description:"Hands-on automotive dealership guidance for inventory, pricing, competitive offers, vendor coordination and attribution, with monthly support."};
 if(slug==="precision-url-targeting")return {title:"Precision URL Targeting | CEO Marketing",description:"Reach in-market automotive shoppers researching competing dealerships and inventory with Precision URL Targeting, display and video advertising, and live campaign reporting."};
 if(isServiceKey(slug))return {title:serviceData[slug].label+" | CEO Marketing",description:serviceData[slug].seo};
 return {};
}
export default async function Page({params}:{params:Promise<{slug:string}>}){
 const {slug}=await params;if(!Object.hasOwn(pages,slug))notFound();
 const schema={"@context":"https://schema.org","@type":"Service",name:offerings[slug],url:origin+"/"+slug+"/",description:details(slug).description,provider:{"@id":origin+"/#organization"}};
 return <>{offerings[slug]&&<script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema)}}/>}{renderPage(slug)}</>;
}
function renderPage(slug:string){
 if(slug==="services")return <ServicesIndex/>;
 if(slug==="contact")return <ContactPage/>;
 if(slug==="case-studies")return <><Header/><main id="main-content" className="wrap section placeholder"><h1>Case Studies</h1><p>This page is under construction</p></main><Footer/></>;
 if(slug==="privacy-policy")return <Privacy/>;
 if(slug==="pricing")return <PricingPage/>;
 if(slug==="what-we-do")return <ApproachPage/>;
 if(slug==="technology")return <ReportingPage/>;
 if(slug==="about-us")return <AboutPage/>;
 if(slug==="faq")return <FAQPage/>;
 if(slug==="reveal")return <RevealPage/>;
 if(slug==="co-pilot")return <CopilotPage/>;
 if(slug==="precision-url-targeting")return <PrecisionPage/>;
 if(isServiceKey(slug))return <ServicePage slug={slug}/>;
 notFound();
}
