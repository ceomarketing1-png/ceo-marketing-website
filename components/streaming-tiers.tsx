"use client";
import {blended,streamingCPM} from "./streaming-prices";
import {useRef} from "react";
import {X} from "lucide-react";
import "./streaming-tiers.css";

const tiers=[
 {title:"OTT Tier 3",count:250,screen:"All devices",price:streamingCPM[3],
 summary:"Reach viewers across TVs, computers, tablets and phones.",
 detail:"Choose from 250 premium and standard streaming networks. Build an audience around your ideal shoppers and use geographic targeting to focus your budget on the communities you serve.",
 publishers:[["CNN","cnn"],["HGTV","hgtv"],["Samsung","samsung"],["Pluto TV","pluto"],["Tubi","tubi"],["Roku","roku"]]},
 {title:"CTV Tier 2",count:150,screen:"Connected TV only",price:streamingCPM[2],
 summary:"Keep your commercial on the TV screen across a broad mix of networks.",
 detail:"Reach households on connected TVs across 150 premium and standard networks. Audience building and geographic targeting let you focus on likely buyers in your market while keeping delivery on TV screens.",
 publishers:[["Paramount+","paramount"],["Peacock","peacock"],["NFL Network","nfl-network"],["Fox News","foxnews"],["ESPN","espn"],["History Channel","history-channel"]]},
 {title:blended.title,count:null,screen:"TV, mobile and web",price:streamingCPM.blended,
 summary:blended.desc,
 detail:"Your campaign follows your audience across publishers. A shopper can see your commercial on a premium connected TV app at home or while streaming video on a phone.",
 publishers:[["Netflix","netflix"],["Hulu","hulu"],["Peacock","peacock"],["ESPN","espn"],["Tubi","tubi"],["Roku","roku"]]},
 {title:"CTV Tier 1",count:100,screen:"Connected TV only",price:streamingCPM[1],
 summary:"Select premium connected TV inventory with access to specialty publishers.",
 detail:"Choose from 100 premium streaming networks for connected TV campaigns. If a specific service matters to your media plan, we can check availability on platforms such as Netflix, Prime Video and Disney+ before launch.",
 publishers:[["Netflix","netflix"],["YouTube TV","youtubetv"],["Prime Video","amazon-prime-video"],["Disney+","disney-plus"],["Hulu","hulu"],["HBO Max","hbomax"]]}
];

function Tier({tier}:{tier:typeof tiers[number]}){
 const dialog=useRef<HTMLDialogElement>(null);
 const {title,count,screen,price,summary,detail,publishers}=tier;
 const fixed=title===blended.title;
 const id="tier-"+title.toLowerCase().replace(/[^a-z0-9]+/g,"-");
 return <>
  <article data-reveal className={fixed?"stream-card blended-package":"stream-card"}>
   <h3>{title}</h3><p>{summary}</p>
   <button type="button" aria-label={"View "+title+" details"} aria-haspopup="dialog" onClick={()=>dialog.current?.showModal()}>View package</button>
  </article>
  <dialog className="stream-dialog" ref={dialog} aria-labelledby={id} onClick={e=>{if(e.target===e.currentTarget)dialog.current?.close()}}>
   <div className="stream-detail">
    <button type="button" className="stream-close" aria-label="Close package details" onClick={()=>dialog.current?.close()}><X size={21}/></button>
    <h2 id={id}>{title}</h2>
    <div className="stream-facts"><span>{count ? count+" networks" : "All publishers"}</span><span>{screen}</span><span>{!fixed && "From "}${price} CPM</span></div>
    <p>{detail}</p>
    {fixed && <ul className="blended-features">{blended.features.map(item=><li key={item}>{item}</li>)}</ul>}
    <h3>Example publishers</h3>
    <div className="stream-logos">{publishers.map(([name,file])=><div key={file} className={["nfl-network","history-channel"].includes(file)?"dark-logo":""}><img src={"/streaming/"+file+".webp"} alt={name}/></div>)}</div>
    <p className="stream-note">Publisher availability varies by campaign. {!fixed && "Your audience and publisher selections affect the final rate."}</p>
    <a className="primary-btn" href="/pricing/#ott-ctv" onClick={()=>dialog.current?.close()}>View OTT / CTV pricing</a>
   </div>
  </dialog>
 </>
}
export function StreamingTiers(){return <>{tiers.map(tier=><Tier tier={tier} key={tier.title}/>)}</>}
