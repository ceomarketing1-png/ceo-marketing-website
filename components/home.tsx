"use client";
import { useEffect, useRef, useState } from "react";
import { Menu, X, Globe, MapPin, MonitorPlay, Mail, Radio, Smartphone, Users, MousePointer2, BarChart3, CarFront, Database, Search, CheckCircle2, Layers3, Target, ShieldCheck, Laptop, UserRound, Megaphone, Network, ChartNoAxesCombined, Headphones, CalendarDays, List, Scan, Tv, RectangleHorizontal, MailOpen, ContactRound, ScanLine } from "lucide-react";
import {AudienceVisualizer} from "./audience-visualizer";
import { SiteArrow } from "./site-arrow";
const services = [
  { name:"REVEAL", href:"/reveal/", icon:Search, desc:"Understand the people behind your traffic and the actions they take." },
  { name:"Precision URL Targeting", href:"/precision-url-targeting/", icon:Target, desc:"Reach in-market shoppers researching your competitors online." },
  { name:"OTT / CTV Streaming", href:"/ott-streaming/", icon:MonitorPlay, desc:"Deliver video messages to the audience that matters." },
  { name:"Geofencing", href:"/geofencing-2/", icon:MapPin, desc:"Reach audiences based on real-world location activity." },
  { name:"Geocoding", href:"/geocoding-2/", icon:Users, desc:"Connect household audiences with relevant advertising." },
  { name:"AutoNetwork", href:"/the-autonetwork/", icon:CarFront, desc:"Drive qualified shoppers directly to dealer inventory." },
  { name:"Co-Pilot Program", href:"/co-pilot/", icon:ChartNoAxesCombined, desc:"Get personalized strategy, reporting and ongoing support." },
];
const pricing = [{name:"À la Carte",href:"/pricing/"},{name:"REVEAL Pixel Packages",href:"/pricing/reveal-pixel/"},{name:"REVEAL Geo Packages",href:"/pricing/reveal-geo/"}];
const about = [{name:"Our Approach",href:"/what-we-do/"},{name:"Reporting & Technology",href:"/technology/"},{name:"Case Studies",href:"/case-studies/"},{name:"About Us",href:"/about-us/"},{name:"FAQ",href:"/faq/"},{name:"Contact",href:"/#contact"}];
const booking="https://calendly.com/ceomarketing/new-meeting-1";
const channels = [
  {name:"OTT / CTV",icon:MonitorPlay,platforms:"Connected TV · Streaming · Online video",description:"Bring your dealership's message to the screens your shoppers watch, with targeted streaming and video campaigns."},
  {name:"Display & Audio",icon:Radio,platforms:"Web · Apps · Streaming audio",description:"Maintain an ongoing presence across digital publishers and listening experiences, using a consistent audience strategy."},
  {name:"Social Media",icon:Smartphone, platforms:"Facebook · Instagram · LinkedIn · Reddit · TikTok",description:"Keep your dealership visible in the feeds where shoppers spend time, with messaging aligned to their interests."},
  {name:"Direct Mail & Email",icon:Mail,platforms:"Inbox · Mailbox",description:"Connect digital interest with relevant, personalized outreach through supported direct channels."},
];
const brands=[["NAPA","NAPA-logo.png"],["Chevrolet","chevrolet.webp"],["Nissan","Nissan-logo.png"],["Ford","Ford-logo.png"],["RAM","ram.webp"],["Volkswagen","volkswagen-vw-logo.png"],["Jeep","jeep.webp"],["Carpet One","Carpet-One-square.png"],["Florida Blue","florida-blue-horiz.png"],["Toyota","toyota.webp"],["Johnstone Supply","johnstone-supply-logo.png"],["Morton Buildings","morton-buildings-logo.png"],["Subaru","subaru.webp"],["Rottermond Jewelers","Rottermond-jewelers.jpg"],["Huntington Jewelers","huntington-jewelers.jpg"]];
export const pixel=[
 {name:"Pixel",price:"$750",intro:"Know your website audience.",features:["Website visitor identification","Timestamped browsing activity","REVEAL reporting dashboard"]},
 {name:"Pixel+",price:"$1,499",intro:"Turn insight into engagement.",features:["Everything in Pixel","Build re-engagement audiences","Coordinated cross-channel retargeting"],featured:true},
 {name:"Pixel+ Cleansed",price:"$3,499",intro:"Make every audience work harder.",features:["Visitor intelligence and identification","Data hygiene and audience refinement","Coordinated cross-channel retargeting"]},
];
export const geo=[
 {name:"GEO",price:"$100",unit:"per location",intro:"Understand physical shopping activity.",features:["Your store and competitor locations","Foot traffic intelligence","Audience identification where available"]},
 {name:"GEO+",price:"$200",unit:"per location",intro:"Bring physical audiences into your strategy.",features:["GEO audience intelligence","Build location-based audiences","Coordinated cross-channel retargeting"]},
];
function Logo(){return <a className="logo" href="/" aria-label="CEO Marketing home"><img src="/ceo-logo.jpg" alt="CEO Marketing" width="145" height="52"/></a>}
export function Header(){
 const [menu,setMenu]=useState<string|null>(null);const [mobile,setMobile]=useState(false);const ref=useRef<HTMLElement>(null);
 useEffect(()=>{const close=(e:MouseEvent)=>{if(!ref.current?.contains(e.target as Node)){setMenu(null);setMobile(false)}};const esc=(e:KeyboardEvent)=>{if(e.key==="Escape"){setMenu(null);setMobile(false)}};document.addEventListener("click",close);document.addEventListener("keydown",esc);return()=>{document.removeEventListener("click",close);document.removeEventListener("keydown",esc)}},[]);
 const groups=[{name:"Services",links:[{name:"All services",href:"/#services"},...services]},{name:"Pricing",links:pricing},{name:"About",links:about}];
 return <header ref={ref} className="header"><div className="nav-wrap"><Logo/><button aria-label={mobile?"Close navigation":"Open navigation"} aria-expanded={mobile} className="mobile-toggle" onClick={()=>setMobile(!mobile)}>{mobile?<X/>:<Menu/>}</button><nav className={mobile?"nav open":"nav"} aria-label="Main navigation">{groups.map(g=><div className="nav-group" key={g.name}><button className="nav-btn" aria-expanded={menu===g.name} onClick={()=>setMenu(menu===g.name?null:g.name)}>{g.name}</button>{menu===g.name&&<div className="dropdown">{g.links.map(l=><a key={l.name} href={l.href} onClick={()=>{setMenu(null);setMobile(false)}}>{l.name}</a>)}</div>}</div>)}<a className="contact-link" href="/#contact" onClick={()=>{setMenu(null);setMobile(false)}}>Contact</a><a className="portal" href="https://captureeveryopportunity.app/">Client Portal</a></nav></div></header>
}
function Journey(){
 const events=[{icon:Globe,time:"MON · 9:14 AM",title:"Marketplace discovery",detail:"Viewed a vehicle listing",status:"Acquisition"},{icon:Laptop,time:"TUE · 12:42 PM",title:"Dealer website visit",detail:"Explored two vehicle detail pages",status:"Website activity"},{icon:MapPin,time:"FRI · 3:21 PM",title:"Showroom visit",detail:"Location activity matched",status:"Physical activity"},{icon:CarFront,time:"MON · 10:08 AM",title:"Vehicle purchase",detail:"Sales record matched where available",status:"Outcome"}];
 return <div className="journey-panel"><div className="journey-top"><div><img className="journey-brand" src="/reveal/reveal-logo.png" alt="REVEAL"/><h2>Uncover shoppers’ journeys from start to finish</h2><p>Bring available digital and physical activity into a single shopper view.</p></div><a href="/reveal/" className="text-link">Explore REVEAL</a></div><div className="journey-layout"><div className="profile"><div className="profile-icon"><UserRound size={30}/></div><strong>Shopper profile</strong><span>Illustrative customer journey</span><div className="profile-divider"/><div><small>Interest</small><b>Pre-owned SUV</b></div><div><small>Signals connected</small><b>Website · Location · Sales</b></div><div className="status"><span/> Journey activity</div></div><div className="timeline">{events.map(e=><div className="event" key={e.title}><div className="event-marker"><e.icon size={19}/></div><div className="event-content"><small>{e.time}</small><strong>{e.title}</strong><p>{e.detail}</p><span>{e.status}</span></div></div>)}</div></div></div>
}
const channelLogos = [
 [{name:"HBO Max",file:"hbomax"},{name:"Hulu",file:"hulu"},{name:"Paramount+",file:"paramount"},{name:"Netflix",file:"netflix"},{name:"Peacock",file:"peacock"}],
 [{name:"Google",file:"google"},{name:"ESPN",file:"espn"},{name:"Fox News",file:"foxnews"},{name:"iHeartRadio",file:"iheartradio"},{name:"Spotify",file:"spotify"}],
 [{name:"Facebook",file:"facebook"},{name:"Instagram",file:"instagram"},{name:"LinkedIn",file:"linkedin"},{name:"Reddit",file:"reddit"},{name:"TikTok",file:"tiktok"}],
 [{name:"Gmail",file:"gmail"},{name:"Outlook",file:"outlook"},{name:"6×9 postcard",icon:ContactRound},{name:"Personal letter",icon:MailOpen}],
];
function ChannelGraphic({active,icon:Icon}:{active:number;icon:typeof Smartphone}){
 const logos=channelLogos[active];
 const positions=logos.length===4?[[21,24],[79,24],[21,77],[79,77]]:[[50,12],[15,37],[85,37],[25,83],[75,83]];
 return <div className="channel-visual channel-network" key={active}>
 <svg className="network-lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">{positions.map(([x,y],i)=><line key={i} x1="50" y1="51" x2={x} y2={y} vectorEffect="non-scaling-stroke"/>)}</svg>
 <div className="orb-center"><Icon size={39}/></div>
 {logos.map((logo,i)=><div className="network-node" key={logo.name} style={{left:positions[i][0]+"%",top:positions[i][1]+"%"}} title={logo.name}>
 {"file" in logo?<img src={"/channels/"+logo.file+".svg"} alt={logo.name}/>:<><logo.icon size={27} strokeWidth={1.6}/><small>{logo.name}</small></>}
 </div>)}
 </div>
}
function ChannelSection(){
 const [active,setActive]=useState(0);const c=channels[active];
 return <section className="section channel-section"><div className="wrap"><div className="section-intro center"><h2>Stay in front of the right shoppers.<br/><span className="blue">Everywhere they go.</span></h2><p>One audience strategy. Multiple ways to reach it. We coordinate the channels, so your team doesn't have to manage disconnected campaigns.</p></div><div className="channel-grid"><div className="channel-stack" aria-label="Advertising channels"><div className="stack-source">Use the REVEAL audience to serve cross-channel</div>{channels.map((ch,i)=><button key={ch.name} className={active===i?"channel-choice selected":"channel-choice"} onClick={()=>setActive(i)} aria-pressed={active===i}><ch.icon size={23}/><span><b>{ch.name}</b><small>{ch.platforms}</small></span><SiteArrow size={18}/></button>)}</div><div className="channel-detail" aria-live="polite"><ChannelGraphic active={active} icon={c.icon}/><h3>{c.name}</h3><p>{c.description}</p><a className="text-link" href="#packages">Explore REVEAL packages</a></div></div></div></section>
}
export function PackageCard({p}:{p:{name:string;price:string;intro:string;features:string[];featured?:boolean;unit?:string}}){
 return <article className={p.featured?"package featured":"package"}><div className="package-head"><h3>{p.name}</h3><p>{p.intro}</p></div><div className="package-price">{p.price}{p.unit&&<small className="price-unit">{p.unit}</small>}</div><ul>{p.features.map(f=><li key={f}><CheckCircle2 size={17}/><span>{f}</span></li>)}</ul><a className={p.featured?"primary-btn":"outline-btn"} href={booking}>Discuss {p.name}</a></article>
}
function BrandSlider(){
 return <section className="brands continuous-brands" aria-label="Client logos"><div className="wrap"><div className="section-intro center" data-reveal>
 <h2 style={{fontSize:"clamp(24px, 2.3vw, 32px)"}}>Who we've worked with</h2>
 <p>Since 2005, CEO Marketing has worked directly with businesses to uncover opportunities, refine campaigns and make marketing more accountable.</p>
 </div></div><div className="wrap brand-marquee"><div className="brand-belt">{[0,1].map(copy=><div className="brand-group" key={copy} aria-hidden={copy===1?true:undefined}>{brands.map(([name,file])=><div key={name} className="brand-item"><img src={"/brands/"+file} alt={copy===1?"":name} loading="lazy"/></div>)}</div>)}</div></div></section>
}
export function Footer(){return <footer className="footer"><div className="wrap footer-main"><div><Logo/><p>Capture Every Opportunity.</p><p>5031 E. Rosa Parks Place, Suite 101<br/>Sioux Falls, SD 57110</p></div><div><h3>Solutions</h3>{services.slice(0,5).map(s=><a key={s.name} href={s.href}>{s.name}</a>)}</div><div><h3>Company</h3>{about.map(a=><a key={a.name} href={a.href}>{a.name}</a>)}</div><div><h3>Get in touch</h3><a href="mailto:info@captureeveryopportunity.com">info@captureeveryopportunity.com</a><a href={booking}>Schedule a conversation</a><a href="https://captureeveryopportunity.app/">Client Portal</a></div></div><div className="wrap footer-bottom"><span>© {new Date().getFullYear()} CEO Marketing</span><a href="/privacy-policy/">Privacy Policy</a></div></footer>}
export default function Home(){
 useEffect(()=>{
  if(!("IntersectionObserver" in window)||window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;
  const elements=Array.from(document.querySelectorAll<HTMLElement>(".hero-copy, .three-ways > a, .journey-panel, .section-intro, .benefit-grid article, .home-audience, .channel-stack, .channel-detail, .service-card, .package-group, .reporting-grid > div, .brand-marquee, .contact-content, .footer-main"));
  const observer=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("scroll-visible");observer.unobserve(entry.target)}})},{threshold:0.04});
  elements.forEach(el=>{if(el.getBoundingClientRect().top>=window.innerHeight)el.classList.add("scroll-reveal");observer.observe(el)});
  return()=>{observer.disconnect();elements.forEach(el=>el.classList.remove("scroll-reveal","scroll-visible"))};
 },[]);
 return <><Header/><main id="main-content"><section className="hero wrap"><div className="hero-copy"><h1>Capture Every{" "}<br/><span>Opportunity</span></h1><p>Connect the data, reach the right shoppers, and see what's driving results. One coordinated marketing partner for your dealership.</p></div><div className="three-ways">{[{word:"Identify",description:"Connect your available data to find the shoppers most likely to become customers."},{word:"Engage",description:"Stay in front of your audience across the channels and screens they use every day."},{word:"Reveal",description:"Understand how shoppers interact with your dealership and what drives results."}].map(item=><a href={"/what-we-do/#"+item.word.toLowerCase()} key={item.word}><strong>{item.word}</strong><small>{item.description}</small></a>)}</div><div id="reveal"><Journey/></div></section>
 <section className="section benefits"><div className="wrap"><div className="section-intro"><h2>Your data should work together.<br/>So should your marketing.</h2><p>Dealerships have no shortage of data or advertising tools. The challenge is bringing the right signals together and using them to create real opportunities.</p></div><div className="benefit-grid"><article><div className="benefit-icons"><span><List size={27}/></span><span><MapPin size={27}/></span><span><svg width="27" height="27" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="8" cy="7" r="3.2"/><circle cx="17" cy="8" r="2.8"/><path d="M1 19v-2c0-3.1 3.1-5.2 7-5.2s7 2.1 7 5.2v2Zm16 0v-2a7.1 7.1 0 0 0-1.8-4.7c.6-.2 1.2-.3 1.8-.3 3.4 0 6 1.9 6 4.8V19Z"/></svg></span></div><h3>Better data builds better audiences</h3><p>Build your strategy around available website activity, customer lists, competitive shopping signals and location intelligence. Refine your audience before you spend on reaching it.</p></article><article><div className="benefit-icons"><span><Smartphone size={27}/></span><span><Tv size={27}/></span><span><Mail size={27}/></span></div><h3>Digital omnipresence</h3><p>Stop managing separate campaigns with separate audiences. Let us plan the mix of channels around a shared audience, with a coordinated approach to ongoing engagement.</p></article></div></div></section>
 <ChannelSection/>
 <div className="wrap home-audience"><AudienceVisualizer/></div>
 <section className="section" id="services"><div className="wrap"><div className="section-intro split"><div><h2>Powerful solutions tailored to your business</h2><p>Choose an individual service or let CEO Marketing build a coordinated strategy around your dealership's goals.</p></div></div><ServiceGrid/></div></section>
 <section id="packages" className="section package-section"><div className="wrap"><div className="section-intro center"><h2>REVEAL packages</h2><p>Choose the level of audience intelligence and engagement that fits your dealership. Our team helps coordinate the strategy, the channels and the reporting.</p><div className="package-jump"><a href="#pixel-packages">Website audience packages</a><a href="#geo-packages">Location audience packages</a></div></div><div id="pixel-packages" className="package-group"><h3 className="group-heading">REVEAL Pixel</h3><div className="package-grid">{pixel.map(p=><PackageCard key={p.name} p={p}/>)}</div></div><div id="geo-packages" className="package-group"><h3 className="group-heading">REVEAL GEO</h3><div className="package-grid two">{geo.map(p=><PackageCard key={p.name} p={p}/>)}</div></div><p className="package-note">Package scope, available channels and terms are confirmed during consultation.</p></div></section>
 <section className="section reporting"><div className="wrap reporting-grid"><div><h2>Clear reporting.<br/>Better conversations.</h2><p>See how people interact with your business, what held their attention and how your marketing is performing. Your dashboard brings available activity and campaign results together in a way your team can actually use.</p><a href="/technology/" className="text-link">Reporting & technology</a></div><div className="report-demo"><div className="report-heading"><span className="report-dot"/><strong>REVEAL · Audience overview</strong></div><div className="report-metrics"><div><small>Website activity</small><b>Traffic overview</b></div><div><small>Audience insights</small><b>Matched visitors</b></div></div><div className="chart-area"><div className="chart-label">Engagement over time</div><div className="report-line"><svg viewBox="0 0 440 144" preserveAspectRatio="none" role="img" aria-label="Illustrative line graph of engagement over time">{[12,42,72,102,132].map(y=><line key={y} className="report-gridline" x1="0" y1={y} x2="440" y2={y}/>)}<polyline className="report-trend" points={[35,53,43,68,58,64,47,73,61,85,67,95,76,81,68,92,86,100].map((v,i)=>[4+i*432/17,132-v*1.16].join(",")).join(" ")}/></svg></div></div></div></div></section>
 <BrandSlider/>
 <section className="contact-section" id="contact"><div className="wrap contact-content"><div><h2>Let's find your next opportunity</h2><p>Tell us what you're working toward. We'll help you choose the right strategy.</p></div><div className="contact-actions"><a className="primary-btn" href={booking}><CalendarDays size={18}/> Schedule a conversation</a><a className="contact-email" href="mailto:info@captureeveryopportunity.com">Email our team</a></div></div></section>
 </main><Footer/></>
}


function ServiceGrid(){return <div className="service-grid">{services.map(s=><a className="service-card" key={s.name} href={s.href}><s.icon size={25}/><h3>{s.name}</h3><p>{s.desc}</p><span>Learn more</span></a>)}</div>}
export function ServicesIndex(){
 return <><Header/><main className="wrap section precision-page" id="main-content">
  <div className="section-intro center"><h1 className="text-4xl font-semibold">Automotive marketing services</h1><p>Find shoppers, reach them across channels and track their path from the first visit to a sale.</p></div>
  <ServiceGrid/><div className="service-options-action"><a className="primary-btn" href="/pricing/">Compare pricing</a></div>
 </main><Footer/></>
}
export function ContactPage(){
 return <><Header/><main id="main-content" className="wrap section">
 <div className="section-intro center"><h1 className="text-4xl font-semibold">Contact CEO Marketing</h1>
 <p>Tell us about your dealership and what you want to accomplish.</p>
 <p><a className="text-link" href="mailto:info@captureeveryopportunity.com">info@captureeveryopportunity.com</a><br/><a className="text-link" href="tel:+16056509920">(605) 650-9920</a></p>
 <p>5031 E. Rosa Parks Place, Suite 101<br/>Sioux Falls, SD 57110</p></div>
 <div className="service-options-action"><a className="primary-btn" href={booking}>Schedule a conversation</a></div>
 </main><Footer/></>
}
