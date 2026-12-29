"use client";
import {useEffect,useRef} from "react";
import {Globe, Building2, ListChecks, CarFront, ClipboardList, BrainCircuit} from "lucide-react";

const sources=[
 {label:"Website visits",icon:Globe,detail:"Identified users browsing your website. Picked up via pixel and verified by our data partners."},
 {label:"Showroom visits",icon:Building2,detail:"Identified on-site visitors, picked up via geolocation and verified by our data partners."},
 {label:"3rd party addressable lists",icon:ListChecks,detail:"A pool of potential buyers from third-party databases, filtered to fit your criteria."},
 {label:"Past sales data",icon:CarFront},
 {label:"Past service data",icon:ClipboardList}
];
const routes=["M50 0 C50 86 200 92 250 154","M150 0 C150 75 220 103 250 154","M250 0 L250 154","M350 0 C350 80 290 110 250 154","M450 0 C450 86 300 92 250 154"];

const compactLabels=["Web","Lot","Lists","Sales","Service"];
const compactDetails=["Pixel-identified website visitors","Verified visits to your showroom","Third-party lists filtered to your criteria"];
const deviceRoutes=[
 "M500 0 C428 55 145 14 145 119",
 "M500 0 C430 57 331 77 331 220",
 "M500 0 V129",
 "M500 0 C570 55 668 95 668 245",
 "M500 0 C590 48 827 10 827 104"
];

function Orbs({outgoing=false}:{outgoing?:boolean}){
 return <>{sources.map(({label},i)=><circle key={label} className="signal-orb" color={outgoing||i<3?"#228cdc":"#229c86"} opacity="0" r={outgoing?7:4} fill={outgoing||i<3?"#228cdc":"#229c86"}/>)}</>
}

export function AudienceVisualizer(){
 const panel=useRef<HTMLDivElement>(null);
 useEffect(()=>{
   const root=panel.current!;
   const reduced=window.matchMedia("(prefers-reduced-motion: reduce)");
   const cards=root.querySelectorAll<HTMLElement>(".audience-source");
   const target=root.querySelector<HTMLElement>(".audience-reveal-target")!;
   const devices=root.querySelectorAll<SVGGElement>(".device-art");
   const paths=root.querySelectorAll<SVGPathElement>(".audience-routes path, .device-lines path");
   const orbs=root.querySelectorAll<SVGCircleElement>(".signal-orb");
   const lengths=Array.from(paths,p=>p.getTotalLength());
   const interval=()=>2500+Math.random()*700;
   const router=root.querySelector<HTMLElement>(".audience-router")!;
   const descriptions=root.querySelectorAll<HTMLElement>(".acquire small");
   const travel=Array.from(paths,()=>1150);
   // Start just below each caption, accounting for the shorter captions on narrow screens.
   const resize=new ResizeObserver(()=>{
     const box=router.getBoundingClientRect();
     if(!box.height)return;
     descriptions.forEach((caption,i)=>{
       const gap=caption.offsetHeight?Math.max(0,box.top-caption.getBoundingClientRect().bottom-3):0;
       const extension=gap*154/box.height;
       const original=routes[i];
       paths[i].setAttribute("d",extension?original.replace(" 0 ", " "+(-extension)+" V0 "):original);
       lengths[i]=paths[i].getTotalLength();
       travel[i]=1150+Math.min(450,extension*5);
     });
   });
   resize.observe(router);
   descriptions.forEach(el=>resize.observe(el));
   let frame=0,visible=false;
   const next:number[]=[];
   const start:number[]=[];
   function tick(now:number){
     paths.forEach((path,i)=>{
       const incoming=i<cards.length;
       if(now>=next[i]){
         next[i]=now+interval();
         start[i]=now+(incoming?210:0);
         if(incoming)cards[i].animate([
           {transform:"scale(1)",boxShadow:"none"},
           {transform:"scale(1.055)",boxShadow:"0 0 0 4px var(--tint), 0 0 15px var(--edge)",offset:.4},
           {transform:"scale(1)",boxShadow:"none"}
         ],{duration:580,easing:"ease-in-out"});
       }
       if(now<start[i])return;
       const progress=(now-start[i])/travel[i];
       if(progress>=1){
         start[i]=Infinity;
         orbs[i].setAttribute("opacity","0");
         if(incoming){
           target.animate([{boxShadow:"0 0 0 0 #429fe500"},{boxShadow:"0 0 0 5px #429fe536,0 0 16px #429fe54d",offset:.3},{boxShadow:"0 0 0 9px #429fe500"}],380);
         }else{
           devices[i-cards.length].animate([{filter:"none"},{filter:"brightness(1.22) drop-shadow(0 0 5px #55baff)",offset:.35},{filter:"none"}],520);
         }
         return;
       }
       const point=path.getPointAtLength(lengths[i]*progress);
       orbs[i].setAttribute("cx",String(point.x));
       orbs[i].setAttribute("cy",String(point.y));
       orbs[i].setAttribute("opacity","1");
     });
     frame=requestAnimationFrame(tick);
   }
   function sync(){
     cancelAnimationFrame(frame);
     orbs.forEach(orb=>orb.setAttribute("opacity","0"));
     if(!visible||reduced.matches)return;
     const now=performance.now();
     paths.forEach((_,i)=>{
       start[i]=Infinity;
       next[i]=now+Math.random()*1400+(i<cards.length?0:1200);
     });
     frame=requestAnimationFrame(tick);
   }
   const observer=new IntersectionObserver(entries=>{
     visible=entries[entries.length-1].isIntersecting;
     sync();
   });
   observer.observe(root);
   reduced.addEventListener("change",sync);
   return ()=>{observer.disconnect();resize.disconnect();reduced.removeEventListener("change",sync);cancelAnimationFrame(frame)};
 },[]);
 return <div ref={panel} className="audience-visualizer" data-reveal role="group" aria-label="Example of acquisition and retention sources feeding a REVEAL audience">
   <div className="audience-source-grid">
     <div className="source-band">New acquisition</div>
     <div className="source-band retention">Customer retention</div>
     {sources.map(({label,icon:Icon,detail},i)=><div key={label} className={"source-column "+(i<3?"acquire":"retain")}>
       <div className="audience-source">
         <div className="audience-source-icon"><Icon size={23} strokeWidth={1.8}/></div>
         <strong><span className="source-name">{label}</span><span className="source-short">{compactLabels[i]}</span></strong>
       </div>
       {detail&&<small><span className="source-detail">{detail}</span><span className="source-brief">{compactDetails[i]}</span></small>}
     </div>)}
     <div className="audience-predictor">
       <strong><BrainCircuit size={18}/>Purchase predictor</strong>
       <small className="source-brief">Find past customers most likely to buy or return for service.</small>
       <small className="source-detail">Our algorithm identifies past sales and service customers most likely to convert.</small>
       <small className="source-detail">Stay top-of-mind with past customers right when they need you, whether it’s for a new vehicle or an oil change.</small>
     </div>
   </div>
   <div className="audience-router" aria-hidden="true">
     <svg className="audience-routes" viewBox="0 0 500 154" preserveAspectRatio="none">
       {routes.map((d,i)=><path key={i} d={d} fill="none" stroke={i<3?"#a5c9e8":"#9acfc4"} strokeWidth="1.7" strokeDasharray="4 4" vectorEffect="non-scaling-stroke"/>)}
       <Orbs/>
     </svg>
   </div>
   <div className="audience-reveal-target">
     <img src="/reveal/reveal-logo.png" alt="REVEAL"/>
     <div><strong>REVEAL audience</strong><small>Real-time retargeting</small></div>
   </div>
   <AudienceDevices/>
 </div>
}

function AudienceDevices(){
 return <svg className="audience-devices" viewBox="0 0 1000 380" role="img" aria-label="REVEAL reaches shoppers through smart TV, mobile phone, tablet, desktop PC and direct mail" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinejoin="round" strokeLinecap="round">
   <g className="device-lines" stroke="#a5c9e8" strokeWidth="1.7" strokeDasharray="4 4" strokeLinecap="butt">
     {deviceRoutes.map(d=><path key={d} d={d} vectorEffect="non-scaling-stroke"/>)}
   </g>
   <g stroke="none"><Orbs outgoing/></g>
   <g className="device-art"><image transform="translate(290 0) scale(-1 1)" href="/reveal/tv.webp" x="32" y="94" width="226" height="181"/>
     <g transform="translate(32 94) scale(.4566) translate(124 272) skewY(-10.4)" fill="white" stroke="none">
       <rect x="-8" y="-18" width="357" height="38"/>
       <path fill="#0878bf" d="M10 -11L28 0L10 11Z"/>
       <path stroke="#0878bf" strokeWidth="5" d="M42 -7V7M52 -7V7"/>
       <path stroke="#b7dffc" strokeWidth="8" d="M74 0H282"/>
       <path stroke="#0878bf" strokeWidth="8" d="M74 0H188"/>
       <circle cx="188" cy="0" r="8" fill="#0878bf"/>
       <path fill="none" stroke="#0878bf" strokeWidth="3.5" d="M309 -4V-10H315M323 -10H329V-4M309 4V10H315M323 10H329V4"/>
     </g></g>
   <g className="device-art"><image href="/reveal/phone.webp" x="294" y="212" width="74" height="144"/></g>
   <g className="device-art"><image href="/reveal/tablet.webp" x="409" y="112" width="182" height="143"/></g>
   <g className="device-art"><image transform="translate(1336 0) scale(-1 1)" href="/reveal/mail.webp" x="594" y="237" width="148" height="128"/>
     <g transform="translate(623.8 278) rotate(-8) scale(.352)" fill="white" stroke="none">
       <rect x="-27" y="-28" width="54" height="56"/>
       <g stroke="#0878bf" strokeWidth="5.5"><circle cx="-12" cy="-12" r="7"/><circle cx="12" cy="12" r="7"/><path d="M-14 18L14 -18"/></g>
     </g></g>
   <g className="device-art"><image href="/reveal/pc.webp" x="729" y="77" width="196" height="197"/></g>
 </svg>
}
