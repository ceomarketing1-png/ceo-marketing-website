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

const deviceRoutes=[
 "M500 0 C428 55 145 14 145 94",
 "M500 0 C430 57 331 77 331 212",
 "M500 0 V112",
 "M500 0 C570 55 668 95 668 237",
 "M500 0 C590 48 827 10 827 77"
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
   const interval=()=>2000+Math.random()*500;
   const router=root.querySelector<HTMLElement>(".audience-router")!;
   const descriptions=root.querySelectorAll<HTMLElement>(".acquire small");
   const travel=Array.from(paths,()=>1150);
   // Start just below each caption, keeping stacked layouts clear of intervening cards.
   const resize=new ResizeObserver(()=>{
     const box=router.getBoundingClientRect();
     if(!box.height)return;
     descriptions.forEach((caption,i)=>{
       const gap=box.width>620?Math.max(0,box.top-caption.getBoundingClientRect().bottom-3):0;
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
         <strong>{label}</strong>
       </div>
       {detail&&<small>{detail}</small>}
     </div>)}
     <div className="audience-predictor">
       <strong><BrainCircuit size={18}/>Purchase predictor</strong>
       <small>Our algorithm identifies past sales and service customers most likely to convert.</small>
       <small>Stay top-of-mind with past customers right when they need you, whether it’s for a new vehicle or an oil change.</small>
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
   {/* Smart TV, streaming tiles and remote */}
   <g className="device-art" transform="translate(45 94) scale(.8)">
     <rect width="250" height="145" rx="7" fill="white"/>
     <rect x="8" y="8" width="234" height="124" rx="2" fill="#eff9ff" strokeWidth="2"/>
     <path d="M44 145l-15 16m175-16 15 16M120 139h10"/>
     <circle cx="125" cy="52" r="27" fill="white"/>
     <path d="M118 40l19 12-19 12Z" fill="#cceaff"/>
     <g strokeWidth="2.5"><path d="M206 24q10-9 20 0m-16 5q6-5 12 0m-6 5h.5"/>
     {[22,75,128,181].map(x=><rect key={x} x={x} y="95" width="45" height="24" rx="4" fill="white"/>)}
     <path d="M37 107h15m38 0h15m38 0h15m38 0h15"/></g>
     <g transform="translate(235 105) rotate(14)" fill="white"><rect width="27" height="83" rx="10"/><circle cx="13.5" cy="29" r="8"/><path d="M12 10h3M8 48h1m9 0h1M8 58h1m9 0h1M9 70h9"/></g>
   </g>
   {/* Phone with a mobile listing */}
   <g className="device-art" transform="translate(302.2 212) scale(.8)">
     <rect width="72" height="142" rx="13" fill="#eef8ff"/>
     <path d="M25 9h22M26 134h20M-3 30v12m0 7v9M75 42v15"/>
     <rect x="8" y="23" width="56" height="44" rx="4" fill="white"/>
     <path d="M9 60l17-17 12 11 8-8 17 16M11 80h42M11 90h30"/>
     <circle cx="48" cy="34" r="4" strokeWidth="2"/>
     <rect x="11" y="105" width="50" height="13" rx="6" fill="#cdeaff"/>
   </g>
   {/* Landscape tablet and stylus */}
   <g className="device-art" transform="translate(428.8 112) scale(.8)">
     <rect width="178" height="124" rx="12" fill="white"/>
     <rect x="9" y="9" width="160" height="106" rx="5" fill="#eff9ff" strokeWidth="2"/>
     <path d="M21 22h30m93 0h12M9 33h160M111 51h44m-44 12h33m-33 13h39"/>
     <rect x="20" y="46" width="78" height="56" rx="4" fill="white"/>
     <path d="M20 94l26-26 19 19 12-12 21 21M111 93h24"/>
     <circle cx="78" cy="58" r="5"/>
     <path d="M32 139l12-4h101a4 4 0 0 1 0 8H44Z" fill="white"/>
   </g>
   {/* Direct mail with a stamped insert */}
   <g className="device-art" transform="translate(601.6 249) scale(.8) rotate(-8 83 54)">
     <path d="M0 18L83-15l83 33v88H0Z" fill="#def2ff"/>
     <rect x="16" y="-3" width="134" height="94" rx="4" fill="white"/>
     <path d="M33 15h41M33 26h59M33 37h51M116 9h21v21h-21Z" strokeWidth="2.8"/>
     <path d="M0 18l83 57 83-57v88H0Z" fill="#f2faff"/>
     <path d="M0 106l66-43m34 0 66 43"/>
   </g>
   {/* Desktop PC with browser, tower, keyboard and mouse */}
   <g className="device-art" transform="translate(745.4 77) scale(.8)">
     <rect width="204" height="131" rx="7" fill="white"/>
     <rect x="9" y="9" width="186" height="103" rx="2" fill="#edf8ff" strokeWidth="2"/>
     <path d="M9 29h186M20 19h1m8 0h1m8 0h1m16 0h105M99 121h6M86 131l-5 22h42l-5-22M66 153h72"/>
     <g strokeWidth="2.6"><rect x="21" y="41" width="95" height="59" rx="4" fill="white"/>
     <path d="M130 47h50m-50 12h36m-36 13h46m-46 18h24M33 78l6-12 13-4 12-10h20l11 13 8 5v10H33Z"/>
     <circle cx="50" cy="80" r="6" fill="white"/><circle cx="88" cy="80" r="6" fill="white"/></g>
     <rect x="215" y="20" width="44" height="134" rx="5" fill="#f4fbff"/>
     <path d="M225 35h24m-24 10h24m-24 82h24m-24 9h24"/>
     <circle cx="237" cy="67" r="6"/>
     <path d="M31 166h142l10 25H21Z" fill="#edf8ff"/>
     <path d="M40 175h125M37 183h131" strokeDasharray="5 6" strokeWidth="2.5"/>
     <rect x="202" y="164" width="23" height="33" rx="11"/><path d="M213.5 165v9"/>
   </g>
 </svg>
}
