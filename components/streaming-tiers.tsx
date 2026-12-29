"use client";
import {useRef} from "react";
import {Smartphone,Tv,MonitorPlay,X} from "lucide-react";
import "./streaming-tiers.css";

const tiers=[
 {title:"OTT Tier 3",icon:Smartphone,count:250,screen:"All devices",price:30,
 summary:"Reach viewers across TVs, computers, tablets and phones.",
 detail:"Choose from 250 premium and standard streaming networks. Build an audience around your ideal shoppers and use geographic targeting to focus your budget on the communities you serve.",
 publishers:[["CNN","cnn"],["HGTV","hgtv"],["Samsung","samsung"],["Pluto TV","pluto"],["Tubi","tubi"],["Roku","roku"]]},
 {title:"CTV Tier 2",icon:Tv,count:150,screen:"Connected TV only",price:50,
 summary:"Keep your commercial on the TV screen across a broad mix of networks.",
 detail:"Reach households on connected TVs across 150 premium and standard networks. Audience building and geographic targeting let you focus on likely buyers in your market while keeping delivery on TV screens.",
 publishers:[["Paramount+","paramount"],["Peacock","peacock"],["NFL Network","nfl-network"],["Fox News","foxnews"],["ESPN","espn"],["History Channel","history-channel"]]},
 {title:"CTV Tier 1",icon:MonitorPlay,count:100,screen:"Connected TV only",price:65,
 summary:"Select premium connected TV inventory with access to specialty publishers.",
 detail:"Choose from 100 premium streaming networks for connected TV campaigns. If a specific service matters to your media plan, we can check availability on platforms such as Netflix, Prime Video and Disney+ before launch.",
 publishers:[["Netflix","netflix"],["YouTube TV","youtubetv"],["Prime Video","amazon-prime-video"],["Disney+","disney-plus"],["Hulu","hulu"],["HBO Max","hbomax"]]}
];

function Tier({tier}:{tier:typeof tiers[number]}){
 const dialog=useRef<HTMLDialogElement>(null);
 const {title,icon:Icon,count,screen,price,summary,detail,publishers}=tier;
 const id="tier-"+price;
 return <>
  <article data-reveal className="stream-card">
   <Icon size={28} aria-hidden/>
   <h3>{title}</h3><p>{summary}</p>
   <button type="button" aria-label={"View "+title+" details"} aria-haspopup="dialog" onClick={()=>dialog.current?.showModal()}>View package</button>
  </article>
  <dialog className="stream-dialog" ref={dialog} aria-labelledby={id} onClick={e=>{if(e.target===e.currentTarget)dialog.current?.close()}}>
   <div className="stream-detail">
    <button type="button" className="stream-close" aria-label="Close package details" onClick={()=>dialog.current?.close()}><X size={21}/></button>
    <h2 id={id}>{title}</h2>
    <div className="stream-facts"><span>{count} networks</span><span>{screen}</span><span>From ${price} CPM</span></div>
    <p>{detail}</p>
    <h3>Example publishers</h3>
    <div className="stream-logos">{publishers.map(([name,file])=><div key={file} className={["nfl-network","history-channel"].includes(file)?"dark-logo":""}><img src={"/streaming/"+file+".webp"} alt={name}/></div>)}</div>
    <p className="stream-note">Publisher availability varies by campaign. Your audience and publisher selections affect the final rate.</p>
    <a className="primary-btn" href="/pricing/#ott-ctv" onClick={()=>dialog.current?.close()}>View OTT / CTV pricing</a>
   </div>
  </dialog>
 </>
}
export function StreamingTiers(){return <>{tiers.map(tier=><Tier tier={tier} key={tier.title}/>)}</>}
