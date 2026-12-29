import type {Metadata} from "next";

export const origin="https://www.captureeveryopportunity.com";
export const offerings:Record<string,string>={
 "reveal":"REVEAL","precision-url-targeting":"Precision URL Targeting","ott-streaming":"OTT / CTV Streaming","geofencing-2":"Geofencing","geocoding-2":"Geocoding","the-autonetwork":"AutoNetwork","co-pilot":"Co-Pilot Program"
};
export const pages:Record<string,string>={...offerings,services:"Services","what-we-do":"Our Approach","about-us":"About Us",faq:"FAQ",technology:"Reporting & Technology","case-studies":"Case Studies",contact:"Contact","privacy-policy":"Privacy Policy",pricing:"Pricing"};

export function seo(path:string,title:string,description:string):Metadata {
 const url=origin+path;
 const images=[{url:origin+"/share.png",width:1200,height:630,alt:"CEO Marketing"}];
 return {title,description,alternates:{canonical:url},
  openGraph:{type:"website",title,description,url,siteName:"CEO Marketing",images},
  twitter:{card:"summary_large_image",title,description,images}};
}
