"use client";
import {useEffect,useRef,useState} from "react";
import {Globe, Building2, ListChecks, CarFront, ClipboardList, BrainCircuit, Users} from "lucide-react";

const sources=[
 {label:"Website visits",icon:Globe,detail:"Identified users browsing your website. Picked up via pixel and verified by our data partners."},
 {label:"Showroom visits",icon:Building2,detail:"Identified on-site visitors, picked up via geolocation and verified by our data partners."},
 {label:"3rd party addressable lists",icon:ListChecks,detail:"A pool of potential buyers from third-party databases, filtered to fit your criteria."},
 {label:"Past sales data",icon:CarFront},
 {label:"Past service data",icon:ClipboardList}
];
const routes=["M50 0 C50 86 200 92 250 154","M150 0 C150 75 220 103 250 154","M250 0 L250 154","M350 0 C350 80 290 110 250 154","M450 0 C450 86 300 92 250 154"];
const limit=250;
function startMotion(node:SVGAnimateMotionElement|null){node?.beginElement()}
type Ping={id:number,source:number};

export function AudienceVisualizer(){
 const panel=useRef<HTMLDivElement>(null);
 const [counts,setCounts]=useState(()=>sources.map(()=>0));
 const [moving,setMoving]=useState<Ping[]>([]);
 const total=counts.reduce((a,b)=>a+b,0)-moving.length;
 useEffect(()=>{
   const root=panel.current!;
   const timers=new Set<number>();
   let launched=0;
   function later(fn:()=>void,ms:number){
     const timer=window.setTimeout(()=>{timers.delete(timer);fn()},ms);
     timers.add(timer);
   }
   function schedule(source:number){
     if(launched>=limit)return;
     later(()=>{
       if(launched>=limit)return;
       const id=++launched;
       setCounts(prev=>prev.map((n,i)=>i===source?n+1:n));
       setMoving(prev=>[...prev,{source,id}]);
       later(()=>setMoving(prev=>prev.filter(p=>p.id!==id)),900);
       schedule(source);
     },400+100*Math.floor(Math.random()*12));
   }
   const observer=new IntersectionObserver(entries=>{
     if(!entries.some(e=>e.isIntersecting))return;
     observer.disconnect();
     if(window.matchMedia("(prefers-reduced-motion: reduce)").matches){
       setCounts(sources.map(()=>limit/sources.length));
       return;
     }
     sources.forEach((_,i)=>schedule(i));
   });
   observer.observe(root);
   return ()=>{observer.disconnect();timers.forEach(t=>window.clearTimeout(t))};
 },[]);
 return <div ref={panel} className="audience-visualizer" data-reveal role="group" aria-label="Example of acquisition and retention sources feeding a REVEAL audience">
   <div className="audience-source-grid">
     <div className="source-band">New acquisition</div>
     <div className="source-band retention">Customer retention</div>
     {sources.map(({label,icon:Icon,detail},i)=><div key={label} className={"source-column "+(i<3?"acquire":"retain")}>
       <div className="audience-source" key={counts[i]} style={{animationName:counts[i]?"source-ping":"none"}}>
         <div className="audience-source-icon"><Icon size={23} strokeWidth={1.8}/></div>
         <strong>{label}</strong><b>{counts[i]}</b>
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
     </svg>
     {moving.map(({source,id})=><svg key={id} className="audience-routes" viewBox="0 0 500 154" preserveAspectRatio="none">
       <circle r="4" fill={source<3?"#2589ca":"#229c86"}><animateMotion begin="indefinite" ref={startMotion} path={routes[source]} dur="0.9s" fill="freeze"/></circle>
     </svg>)}
   </div>
   <div className="audience-reveal-target">
     <img src="/reveal/reveal-logo.png" alt="REVEAL"/>
     <div><strong>REVEAL audience</strong><small>Real-time retargeting</small></div>
     <b key={total}><Users size={19}/>{total}</b>
   </div>
 </div>
}
