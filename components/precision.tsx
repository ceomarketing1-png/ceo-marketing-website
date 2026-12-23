"use client";

import {useEffect} from "react";
import {Globe, Target, MonitorPlay, Smartphone, MousePointer2, BarChart3, Users, CarFront, CheckCircle2, ListChecks, Laptop, ShieldCheck, Search, Database, ChartNoAxesCombined} from "lucide-react";
import {Header, Footer} from "./home";

const booking = "https://calendly.com/ceomarketing/new-meeting-1";
const targets = [
  {url:"dealer-a.example/new-inventory/suvs", category:"New SUVs"},
  {url:"dealer-b.example/new-inventory/trucks", category:"New trucks"},
  {url:"dealer-c.example/specials", category:"Current offers"},
  {url:"dealer-d.example/used-inventory", category:"Pre-owned vehicles"},
];
const steps = [
  {icon:ListChecks,title:"Select your targets",text:"Identify competing dealerships, specific inventory pages, makes and models relevant to your campaign."},
  {icon:Users,title:"Build your audience",text:"Use activity associated with selected URLs to reach an audience showing relevant shopping intent, where signals are available."},
  {icon:MonitorPlay,title:"Deliver your message",text:"Serve model-specific display or video creative across eligible websites, apps and devices."},
  {icon:MousePointer2,title:"Bring them to your site",text:"Direct interested shoppers to your own inventory, specials or campaign landing page."},
];
const tracking = [
  {icon:BarChart3,title:"Campaign performance",text:"Review impressions, clicks and click-through rate, with trends over your selected date range."},
  {icon:Laptop,title:"Device breakdown",text:"Understand how your ads are performing across desktop, smartphone and tablet."},
  {icon:Globe,title:"Competitor breakdown",text:"See which targeted competitor URLs are contributing traffic and where the campaign is gaining traction."},
  {icon:MonitorPlay,title:"Creative performance",text:"Compare ad creative and messaging to help refine future offers and campaigns."},
];
export const faqs = [
  {q:"Can I target specific vehicles or inventory?",a:"Yes. We can build a target list around relevant competitor inventory URLs, such as new-car search results for a specific make or model, rather than targeting an entire dealership website."},
  {q:"Where do my ads appear?",a:"Your display and video ads can be delivered across eligible publisher websites and apps. We use approved inventory and campaign controls; placements depend on availability, format and campaign settings."},
  {q:"Where do shoppers go after clicking?",a:"We can send a shopper to a chosen destination on your dealership website, such as a model-specific inventory results page, a vehicle listing, a special offer or your homepage."},
  {q:"How is pricing structured?",a:"Precision URL Targeting campaigns can be planned using a cost-per-thousand-impressions model (CPM). We’ll recommend a budget based on the target audience, campaign objectives and desired reach."},
  {q:"How does this work with REVEAL?",a:"Precision URL Targeting helps acquire new, relevant visitors. REVEAL can then connect available website activity and identity signals to build an audience for coordinated follow-up."},
];

function TargetVisual(){
 return <div className="precision-targets" aria-label="Example competitor URL target list">
   <div className="target-top"><div className="target-heading"><Target size={22}/><strong>Target URL list</strong></div><span className="target-count">4 selected</span></div>
   <div className="target-list">{targets.map(t=><div className="target-row" key={t.url}><span className="target-globe"><Globe size={18}/></span><span className="target-url"><b>{t.url}</b><small>{t.category}</small></span><CheckCircle2 className="target-check" size={19}/></div>)}</div>
   <div className="target-summary"><Users size={19}/><span>Build a focused in-market audience</span></div>
   <small className="target-example">Illustrative URLs for a sample campaign</small>
 </div>
}
function ReportingVisual(){
 return <div className="report-demo precision-report" aria-label="Example Precision URL Targeting reporting dashboard">
   <div className="report-heading"><span className="report-dot"/><strong>Precision URL Targeting</strong><small>Example report</small></div>
   <div className="precision-metrics">{["Impressions","Clicks","CTR"].map((label,i)=><div key={label}><small>{label}</small><b>{["124,500","1,820","1.46%"][i]}</b></div>)}</div>
   <div className="chart-area"><div className="chart-label">Performance over time</div><div className="precision-chart-legend"><span><i/> Impressions</span><span><i/> Clicks</span></div><div className="report-line"><svg viewBox="0 0 440 144" preserveAspectRatio="none" role="img" aria-label="Example line chart showing impressions and clicks over time">{[8,40,72,104,136].map(y=><line key={y} className="report-gridline" x1="0" y1={y} x2="440" y2={y}/>)}<polyline className="report-trend" points="4,104 44,93 84,101 124,69 164,83 204,53 244,61 284,31 324,49 364,23 404,40 436,15"/><polyline className="precision-second-line" points="4,127 44,111 84,119 124,94 164,101 204,82 244,94 284,64 324,77 364,47 404,67 436,42"/></svg></div></div>
   <div className="precision-mini-table"><div className="precision-table-header"><strong>Competitor performance</strong><small>Clicks</small></div>{[["Dealer A","760"],["Dealer B","580"],["Dealer C","480"]].map(([name,value])=><div key={name}><span>{name}</span><b>{value}</b></div>)}</div>
 </div>
}
export default function PrecisionPage(){
 useEffect(()=>{
  if(!("IntersectionObserver" in window)||window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;
  const els=Array.from(document.querySelectorAll<HTMLElement>(".precision-page [data-reveal]"));
  const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("scroll-visible");observer.unobserve(entry.target)}}),{threshold:0.05});
  els.forEach(el=>{if(el.getBoundingClientRect().top>=window.innerHeight)el.classList.add("scroll-reveal");observer.observe(el)});
  return()=>{observer.disconnect();els.forEach(el=>el.classList.remove("scroll-visible","scroll-reveal"))};
 },[]);
 return <>
 <Header/>
 <main className="precision-page" id="main-content">
  <section className="precision-hero wrap">
   <div className="hero-copy" data-reveal><h1>Precision URL <span>Targeting.</span></h1><p>Capture users actively shopping your competitors’ websites. Get your dealership in front of the right people while they’re still in the market.</p></div>
  </section>
  <section className="precision-intro wrap">
   <div className="precision-split">
    <div className="precision-copy" data-reveal><h2>Choose a set of URLs.<br/>Begin targeting.</h2><p className="precision-lead">Build an in-market, third-party audience around the websites and vehicle inventory your potential customers are actively exploring.</p><p>Instead of relying solely on broad demographics or general automotive interests, Precision URL Targeting builds campaigns around selected competitor websites and relevant inventory pages. Choose the specific URLs you want to target and we’ll help build the audience strategy around your goals.</p></div>
    <div data-reveal><TargetVisual/></div>
   </div>
   <div className="precision-split precision-media">
    <div className="precision-device-block" data-reveal><img src="/precision/ad-devices.webp" alt="Example mobile display advertisement and in-stream automotive video advertisement on a laptop" width="1200" height="800" loading="lazy"/><div className="precision-device-labels"><span><Smartphone size={17}/> Mobile display ads</span><span><MonitorPlay size={17}/> In-stream video</span></div></div>
    <div className="precision-copy" data-reveal><h2>Get in front of your competitors’ audience quickly.</h2><p>Reach relevant shoppers with your own offers across eligible premium websites and apps, on smartphones, tablets and computers.</p><p>Our team helps coordinate creative, audience selection and delivery, keeping your message relevant to the vehicles people are already researching.</p><div className="precision-inline-benefits"><span><CheckCircle2 size={18}/> Model-specific creative</span><span><CheckCircle2 size={18}/> Display and video formats</span><span><CheckCircle2 size={18}/> Approved publisher inventory</span></div></div>
   </div>
  </section>
  <section className="section precision-process">
   <div className="wrap"><div className="section-intro center" data-reveal><h2>From competitive shopping<br/>to your showroom.</h2><p>A focused strategy for reaching shoppers and introducing them to your inventory, without having to rely on them discovering your dealership first.</p></div>
    <div className="precision-steps">{steps.map((step,i)=><article className="precision-step" key={step.title} data-reveal><div className="precision-step-icon"><step.icon size={27} strokeWidth={1.7}/></div><h3>{step.title}</h3><p>{step.text}</p></article>)}</div>
   </div>
  </section>
  <section className="section wrap precision-split precision-landing">
   <div className="precision-copy" data-reveal><h2>Make your offer the next thing they see.</h2><p>Turn competitive shopping intent into an opportunity for your dealership. A shopper looking at a new SUV on another dealer’s site could receive a relevant ad featuring your inventory, pricing or current offer.</p><p>When they click, send them directly to the most relevant page on your website — whether that’s a model-specific search results page (SRP), a vehicle detail page (VDP), a current special or your homepage.</p><a className="primary-btn" href={booking}>Plan your campaign</a></div>
   <div className="precision-destination" data-reveal><img src="/precision/shopper-devices.webp" alt="Illustrative competitor automotive inventory browsing and a model-specific vehicle display advertisement" width="1200" height="800" loading="lazy"/><div className="destination-panel"><CarFront size={24}/><div><b>Relevant inventory. Relevant offers.</b><p>Send shoppers to the page that matches their interests.</p></div></div></div>
  </section>
  <section className="section precision-report-section">
   <div className="wrap precision-split"><div className="precision-copy" data-reveal><h2>Know what’s driving your traffic.</h2><p>Monitor your Precision URL Targeting campaigns in the CEO client portal. View performance over time, understand which targeting sources and creatives are contributing to engagement, and use the findings to guide your strategy.</p><div className="precision-report-features">{tracking.map(t=><div key={t.title}><t.icon size={22}/><span><b>{t.title}</b><small>{t.text}</small></span></div>)}</div><a className="text-link" href="/technology/">Explore reporting and technology</a></div><div data-reveal><ReportingVisual/></div></div>
  </section>
  <section className="section wrap">
   <div className="precision-reveal" data-reveal><div className="precision-reveal-copy"><div className="reveal-mark">REVEAL</div><h2>Don’t stop at the first visit.</h2><p>Precision URL Targeting helps bring new shoppers to your website. Pair it with REVEAL to understand the activity behind those visits, connect available shopper signals and build a qualified audience for cross-channel retargeting.</p><a className="primary-btn" href="/reveal/">Discover REVEAL</a></div><div className="precision-reveal-flow"><div><Target size={24}/><span><b>Acquire</b><small>Precision URL Targeting</small></span></div><div><Search size={24}/><span><b>Identify</b><small>REVEAL visitor intelligence</small></span></div><div><MonitorPlay size={24}/><span><b>Re-engage</b><small>Coordinated advertising</small></span></div></div></div>
  </section>
  <section className="section precision-faq"><div className="wrap"><div className="section-intro center" data-reveal><h2>Precision URL Targeting FAQ</h2></div><div className="precision-faq-list" data-reveal>{faqs.map(f=><details key={f.q}><summary>{f.q}<span aria-hidden="true" className="faq-toggle"/></summary><p>{f.a}</p></details>)}</div></div></section>
  <section className="contact-section"><div className="wrap contact-content" data-reveal><div><h2>Capture your next opportunity.</h2><p>Tell us which vehicles you want to sell and which competitors you want to reach.</p></div><div className="contact-actions"><a className="primary-btn" href={booking}>Schedule a consultation</a><a className="contact-email" href="mailto:info@captureeveryopportunity.com">Email our team</a></div></div></section>
 </main>
 <Footer/>
 </>
}
