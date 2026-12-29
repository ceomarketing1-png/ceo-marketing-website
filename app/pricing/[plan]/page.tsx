import {seo} from "../../seo";
import {notFound,redirect} from "next/navigation";
import type {Metadata} from "next";
import {PricingPage} from "@/components/company-pages";
export function generateStaticParams(){return [{plan:"a-la-carte"},{plan:"reveal-pixel"},{plan:"reveal-geo"}]}
export async function generateMetadata({params}:{params:Promise<{plan:string}>}):Promise<Metadata>{
 const {plan}=await params;
 const info=details(plan);
 return info.title&&info.description?seo("/pricing/"+plan+"/",info.title,info.description):{};
}
function details(plan:string){
 if(plan==="reveal-pixel")return {title:"REVEAL Pixel Packages & Pricing | CEO Marketing",description:"Compare REVEAL Pixel, Pixel+ and Pixel+ Cleansed website audience identification and re-engagement packages."};
 if(plan==="reveal-geo")return {title:"REVEAL GEO Packages & Pricing | CEO Marketing",description:"Compare REVEAL GEO and GEO+ location audience intelligence packages for dealerships."};
 return {};
}
export default async function Page({params}:{params:Promise<{plan:string}>}){
 const {plan}=await params;
 if(plan==="a-la-carte")redirect("/pricing/");
 if(plan!=="reveal-pixel"&&plan!=="reveal-geo")notFound();
 return <PricingPage plan={plan}/>;
}
