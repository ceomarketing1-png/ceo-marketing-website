import {Globe, Building2, ListChecks, CarFront, ClipboardList, BrainCircuit, Users} from "lucide-react";

export function AudienceVisualizer(){
 // Four beats per loop. Showroom and sales signals arrive together.
 const delays=["0s","1.8s","5.4s","1.8s","3.6s"];
 const sources=[{label:"Website visits",icon:Globe},{label:"Showroom visits",icon:Building2},{label:"3rd party addressable lists",icon:ListChecks},{label:"Past sales data",icon:CarFront},{label:"Past service data",icon:ClipboardList}];
 const routes=["M50 0 C50 86 200 92 250 154","M150 0 C150 75 220 103 250 154","M250 0 L250 154","M350 0 C350 22 400 24 400 47 L400 89 C400 117 285 116 250 154","M450 0 C450 22 400 24 400 47 L400 89 C400 117 285 116 250 154"];
 return <div className="audience-visualizer" data-reveal aria-label="Animated illustration of new customer acquisition and retention sources feeding a REVEAL audience for real-time retargeting.">
 <div className="audience-source-groups"><div>New acquisition</div><div>Customer retention</div></div>
 <div className="audience-source-grid">{sources.map(({label,icon:Icon},i)=><div key={label} className={"audience-source "+(i<3?"acquire":"retain")} style={{animationDelay:delays[i]}}><div className="audience-source-icon"><Icon size={23} strokeWidth={1.8}/></div><strong>{label}</strong></div>)}</div>
 <div className="audience-router">
 <svg className="audience-routes" viewBox="0 0 500 154" preserveAspectRatio="none" aria-hidden="true">
 {routes.map((d,i)=><path key={i} d={d} fill="none" stroke={i<3?"#a5c9e8":"#9acfc4"} strokeWidth="1.7" strokeDasharray="4 4" vectorEffect="non-scaling-stroke"/>)}
 {routes.map((d,i)=><circle className="audience-particle" key={i} r="5.5" fill={i<3?"#2589ca":"#229c86"} opacity="0"><animateMotion path={d} begin={delays[i]} dur="7.2s" repeatCount="indefinite" keyPoints="0;0;1;1" keyTimes="0;.05;.24;1" calcMode="linear"/><animate attributeName="opacity" begin={delays[i]} dur="7.2s" values="0;0;1;1;0;0" keyTimes="0;.045;.06;.22;.24;1" repeatCount="indefinite"/></circle>)}
 </svg>
 <div className="audience-predictor"><BrainCircuit size={19}/><div><strong>Purchase predictor</strong><small>Algorithm prioritizes people most likely to convert from sales and service lists</small></div></div>
 </div>
 <div className="audience-reveal-target"><img src="/reveal/reveal-logo.png" alt="REVEAL"/><div><strong>REVEAL audience</strong><small>Real-time retargeting</small></div><span className="audience-target-icon"><Users size={25}/></span></div>
 </div>
}
