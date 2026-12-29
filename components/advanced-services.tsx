"use client";
import {useEffect,useRef} from "react";
import {Activity, BarChart3, Building2, CarFront, ChartNoAxesCombined, Database, Globe, Mail, MapPin, MonitorPlay, MousePointer2, Radio, Search, Smartphone, Target, Users, CalendarDays, Handshake, Settings2, Tag, UserRound, ListChecks, Monitor, Mouse, FileText, Phone, KeyRound, CircleHelp} from "lucide-react";
import {AudienceVisualizer} from "./audience-visualizer";
import {Header,Footer} from "./home";
import {RevealReport} from "./public-reveal-report";

const booking="https://calendly.com/ceomarketing/new-meeting-1";
function useFade(){
 useEffect(()=>{
 if(!("IntersectionObserver" in window)||window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;
 const els=Array.from(document.querySelectorAll<HTMLElement>(".advanced-page [data-reveal]"));
 const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("scroll-visible");observer.unobserve(entry.target)}}),{threshold:.035});
 els.forEach(el=>{if(el.getBoundingClientRect().top>=window.innerHeight)el.classList.add("scroll-reveal");observer.observe(el)});
 return()=>observer.disconnect();
 },[]);
}
function Intro({title,children}:{title:string;children:React.ReactNode}){return <div className="section-intro advanced-intro" data-reveal><h2>{title}</h2><p>{children}</p></div>}
function FAQ({items}:{items:{q:string;a:string}[]}){return <section className="wrap section"><Intro title="Frequently asked questions"> </Intro><div className="precision-faq-list" data-reveal>{items.map(({q,a})=><details key={q}><summary>{q}<span className="faq-toggle"/></summary><p>{a}</p></details>)}</div></section>}
function EndCTA({title,body}:{title:string;body:string}){return <section className="contact-section"><div className="wrap contact-content" data-reveal><div><h2>{title}</h2><p>{body}</p></div><div className="contact-actions"><a className="primary-btn" href={booking}>Schedule a conversation</a><a href="/contact/" className="text-link">Contact us</a></div></div></section>}
function PixelVisual(){return <div className="advanced-demo pixel-visual" aria-label="Illustration of a matched website visitor">
 <div className="pixel-match"><div className="adv-icon"><UserRound size={29}/></div><div><strong>Example shopper</strong><small>Matched identity</small></div><span className="match-pill">Matched</span></div>
 <div className="pixel-fields"><div><small>Contact information</small><b>Name, email, phone</b></div><div><small>First recorded source</small><b>Paid search</b></div><div><small>Shopping interest</small><b>New SUVs</b></div><div><small>Time on site</small><b>4m 32s</b></div></div>
 <div className="pixel-history"><b>Website activity</b>{[["10:02 AM","New inventory"],["10:04 AM","SUV vehicle details"],["10:06 AM","Current offers"]].map(([time,page])=><div key={time}><span>{time}</span><i/><strong>{page}</strong></div>)}</div>
 </div>}
const channels=[{icon:MonitorPlay,label:"OTT / CTV",hint:"Streaming video"},{icon:Smartphone,label:"Display & social",hint:"Web and apps"},{icon:Mail,label:"Email & direct mail",hint:"Direct outreach"},{icon:Radio,label:"Digital audio",hint:"Streaming audio"}];
function ReengageFlow(){return <div className="reengage-flow" data-reveal>
 <div className="flow-stage"><div className="adv-icon"><Globe size={28}/></div><h3>Always-on collection</h3><p>Website activity and newly matched visitors, day and night.</p><div className="drip-dots" aria-hidden="true">{[0,1,2,3,4].map(i=><i key={i} style={{animationDelay:i*.25+"s"}}/>)}</div></div>
 <div className="flow-stage flow-center"><img src="/reveal/reveal-logo.png" alt="REVEAL"/><h3>One connected audience</h3><p>Segment by interest, recency and available identity data. Refresh as shoppers return.</p></div>
 <div className="flow-stage flow-channels"><h3>Coordinated follow-up</h3>{channels.map(({icon:Icon,label,hint})=><div key={label}><Icon size={22}/><span><b>{label}</b><small>{hint}</small></span></div>)}</div>
 </div>}

function GeoJourneyGraphic(){
 const journeys=[
   {outcome:"competitor",steps:[
     {date:"Monday 11/23",label:"Dealer website research",icon:Monitor},
     {date:"Wednesday 11/25",label:"Form fill",icon:FileText},
     {date:"Thursday 11/26",label:"Visit to your showroom",icon:Building2},
     {date:"Saturday 11/28",label:"Competitor showroom visit",icon:Building2}
   ]},
   {outcome:"purchase",steps:[
     {date:"Tuesday 11/24",label:"Competitor showroom visit",icon:Building2},
     {date:"Thursday 11/26",label:"Dealer website research",icon:Monitor},
     {date:"Friday 11/27",label:"Call logged",icon:Phone},
     {date:"Monday 11/30",label:"Purchase",icon:KeyRound}
   ]}
 ];
 const questions=[
   "If a shopper showed genuine interest in a vehicle on your website, what may have caused that interest to shift?",
   "Who visited your physical lot without converting? What do we know about their buyer journey so far? How can they be converted?",
   "When a buyer visited a competitor before purchasing from you, what may have brought them to your dealership instead?"
 ];
 return <div className="geo-buyer-journey" data-reveal>
   <h2 style={{marginBottom:16}}>Use GEO to reveal answers</h2>
   <p style={{maxWidth:820,margin:"0 auto 36px",color:"var(--muted)",lineHeight:1.7}}>Answer valuable questions about the buyer journey using real life examples from what we know about the identified individuals. Get important insights into where your store excels or needs work based on where people are either converting or dropping off.</p>
   {journeys.map(({outcome,steps})=><ol className="geo-buyer-steps" key={outcome} aria-label={"Buyer journey ending in "+steps[3].label.toLowerCase()}>
     {steps.map(({date,label,icon:Icon},i)=><li key={date} className={"geo-buyer-step"+(i===3?" "+outcome:"")}>
       <div className="geo-buyer-icon" aria-hidden="true"><Icon size={26} strokeWidth={1.8}/>{Icon===Monitor&&<Mouse className="geo-journey-mouse" size={16}/>}</div>
       <small>{date}</small><strong>{label}</strong>
     </li>)}
   </ol>)}
   <div className="geo-buyer-questions">{questions.map(q=><p key={q}><CircleHelp size={21} aria-hidden="true"/>{q}</p>)}</div>
 </div>
}
function GeoSignals(){return <div className="geo-signals" data-reveal><h3>Add GEO Signals to your REVEAL stack</h3><div className="geo-sonars">{[{title:"Your dealership",text:"Traffic identification of people driving through your lot or on your showroom floor"},{title:"Your Competitors",text:"Traffic identification of people actively visiting the competition"}].map(({title,text})=><div key={title}><div className="geo-sonar-disc" aria-hidden="true"><div className="sonar-sweep"/><i/><i/><i/><span className="sonar-dot dot-one"/><span className="sonar-dot dot-two"/><span className="sonar-dot dot-three"/></div><h4>{title}</h4><p>{text}</p></div>)}</div></div>}
export function ReportPreview(){
 const scroll=useRef<HTMLDivElement>(null);
 function navigate(id:string){const root=scroll.current;const target=root?.querySelector("#"+id);if(root&&target)root.scrollTo({top:root.scrollTop+target.getBoundingClientRect().top-root.getBoundingClientRect().top-12,behavior:"smooth"});}
 return <div className="public-reveal-preview" data-reveal>
 <div className="preview-top"><div><img src="/reveal/reveal-logo.png" alt="REVEAL"/></div><div className="preview-period"><CalendarDays size={16}/><span>Sample report · Nov 1 – 30, 2026</span></div></div>
 <div className="preview-nav"><div>{[["overview","Traffic"],["acquisition","Acquisition"],["user-overview","User overview"]].map(([id,label])=><button key={id} onClick={()=>navigate(id)}>{label}</button>)}</div></div>
 <div className="preview-scroll" ref={scroll} tabIndex={0} aria-label="Interactive REVEAL reporting preview"><RevealReport start="2026-11-01" end="2026-11-30"/></div>
 </div>
}
export const revealFAQ=[
 {q:"How much of my website traffic can REVEAL identify?",a:"Our typical estimate is about 40% of total website traffic. Match rates vary with the traffic mix, browser and device signals, available data and consent. No solution can reliably identify 100% of visitors. Even a partial audience gives you opportunities that anonymous traffic alone cannot."},
 {q:"What can REVEAL tell me about an identifiable shopper?",a:"Depending on available matches, you can see identity and contact information, the source associated with each visit, specific pages and vehicles viewed, and timestamped activity over time. Not every record has every field."},
 {q:"Do I have to use a separate vendor for every advertising channel?",a:"No. Our managed re-engagement programs coordinate eligible audiences and campaign delivery across selected channels. Media mix, audience availability and package scope determine what runs."},
 {q:"Can REVEAL integrate with my CRM and DMS?",a:"That is the goal of the connected reporting approach. Where authorized integrations or exports are available, we can match website and location signals with CRM and DMS records. Coverage depends on access, match quality and the data supplied."},
 {q:"Is REVEAL GEO the same as geofencing or geocoding?",a:"No. REVEAL GEO is an identity and visit-matching data source. Geofencing and geocoding are separate targeting products. GEO can provide a complementary audience or a stand-alone audience for re-engagement, depending on available matches."},
 {q:"Does first-source attribution prove which campaign sold a car?",a:"It identifies the earliest recorded source in the available customer history and connects subsequent activity where possible. It is useful for evaluating the journey, but does not prove causal impact or capture every interaction."},
 {q:"How is the information used responsibly?",a:"We work with authorized data, available consent and applicable platform and privacy requirements. Audiences and outreach depend on eligibility, matching coverage and opt-out controls."}
];
export function RevealPage(){useFade();return <><Header/><main className="precision-page advanced-page" id="main-content">
 <section className="precision-hero wrap advanced-hero"><div className="hero-copy" data-reveal><img className="reveal-hero-logo" src="/reveal/reveal-logo.png" alt="REVEAL"/><h1 className="reveal-new-subheading">Uncover hidden customer opportunities and turn them into measurable results</h1></div></section>
 <section className="precision-intro wrap"><div className="precision-split"><div className="precision-copy" data-reveal><h2>See the person behind the pageview</h2><p className="precision-lead">Your website is full of valuable shopping signals. Most are left behind when a visitor leaves without submitting a lead.</p><p>REVEAL uses an identity pixel on your dealership website to connect available visitor information with the pages they view, their acquisition source and timestamped activity. Where a match is available, uncover names, contact details and other associated information.</p><p>See which vehicles and offers held their attention, build more relevant audiences and understand who is coming back. Instead of starting from an anonymous session count, you have usable information about real shopping journeys.</p></div><div data-reveal><PixelVisual/></div></div></section>
 <section className="advanced-tint"><div className="wrap section"><Intro title="Identify today. Re-engage tomorrow.">Every day, new identifiable traffic enters REVEAL. Turn that continuous stream into cross-channel marketing without having to assemble a different vendor for every platform.</Intro><ReengageFlow/><div className="advanced-below" data-reveal><p>From streaming and display to social, email, direct mail and audio, we plan the right mix of channels around one eligible audience. As shoppers return and interests change, we can refresh segments and coordinate follow-up rather than treating each campaign as a disconnected project.</p><p>One managed program. Less vendor juggling. More opportunities to stay in front of the people already considering your dealership.</p></div></div></section>
 <section className="wrap section"><div className="precision-split"><div className="precision-copy" data-reveal><h2>A fully connected customer view</h2><p className="precision-lead">Build a dealership-focused customer data platform around the information you already have.</p><p>When authorized CRM and DMS data is available, REVEAL can connect it with website activity, campaign sources and location matches. Look at the first recorded source, subsequent interactions, showroom visits and outcomes in context.</p><p>Understand the way customers actually shop, without depending on a GA4 specialist to piece together every website widget and traffic source. Use first-source attribution to ask better questions about acquisition and follow-up, while recognizing that recorded activity is not a complete account of every touchpoint.</p></div>
 <AudienceVisualizer/></div>
 <div className="preview-intro" data-reveal><h2>Explore the REVEAL CDP for yourself</h2></div><ReportPreview/></section>
 <section className="advanced-tint"><div className="wrap section"><div className="precision-split"><div className="precision-copy" data-reveal><h2>REVEAL <span className="adv-blue">GEO</span></h2><p className="precision-lead">Add the showroom visit to the customer journey.</p><p>Distinct from geofencing or geocoding, REVEAL GEO uses a matching signal and third-party databases to associate available location activity with identifiable people. It can uncover the same types of information as the website pixel, where matches exist.</p><p>Use GEO audiences alongside the website pixel or on their own for re-engagement. When an identified shopper visits your dealership or a competitor, that additional signal helps you understand what happens after online research.</p><p>Are prospects visiting competitors after viewing your inventory? Are they comparing offers before returning? Knowing where the journey changes helps you assess when a potential sale may be slipping away. Combine observed visits with available CRM and DMS outcomes rather than assuming a visit means a sale.</p></div><GeoSignals/></div>
 <GeoJourneyGraphic/></div></section>
 <section className="wrap section"><div className="precision-reveal" data-reveal><div className="precision-copy"><h2>Know whom to reach next with Co-Pilot</h2><p>Bring eligible first-party dealership lists, sales and service history together with GEO and pixel data. A purchase-prediction methodology uses available signals to help prioritize people who may be in market now.</p><p>Co-Pilot combines that prioritization with dealership experience to plan relevant offers, inventory focus and timely outreach. Predictions guide marketing decisions; they are not guarantees of purchase.</p><a className="primary-btn" href="/co-pilot/">Explore Co-Pilot</a></div><div className="data-stack predictor"><div className="data-inputs">{["Dealer lists","Sales & service","REVEAL Pixel","REVEAL GEO"].map(x=><div key={x}><Database size={20}/><b>{x}</b></div>)}</div><div className="data-join"/><div className="data-output"><ChartNoAxesCombined size={26}/><div><b>Purchase prediction</b><small>Prioritize eligible outreach</small></div></div><div className="predict-ranks"><span>High priority · engage now</span><span>Monitor for new intent</span><span>Continue relevant follow-up</span></div></div></div></section>
 <FAQ items={revealFAQ}/><EndCTA title="Make more of every opportunity" body="Let’s build a connected audience and re-engagement strategy around your dealership."/>
 </main><Footer/></>}
const scope=[
 {icon:CarFront,title:"Inventory direction",text:"Identify the models and stock that need attention. Align campaign priorities with actual inventory, sales objectives and dealership needs."},
 {icon:Tag,title:"Pricing & offers",text:"Review market-leader pricing and regional competitive offers and incentives. Develop compelling, relevant reasons for shoppers to choose your store."},
 {icon:Handshake,title:"Vendor coordination",text:"Bring vendors and dealership teams into the same conversation so media, inventory, messaging and lead follow-up support a shared strategy."},
 {icon:BarChart3,title:"CRM & GA4 visibility",text:"Work with your team on tracking, CRM records, source consistency and GA4 reporting to make attribution more useful and reduce disconnected reporting."},
 {icon:Target,title:"Audience priorities",text:"Use REVEAL and other eligible first-party data to identify higher-priority opportunities and shape the campaigns we should run next."},
 {icon:ListChecks,title:"Ongoing accountability",text:"Review what is working, what needs to change and how the dealership and marketing teams can act on the same information."}
];
const stages=[["Week 1","Understand the store","Review inventory, objectives, current vendors, tracking and the competitive landscape."],["Week 2","Build a market plan","Review pricing, regional offers and incentives; agree on model focus and compelling messaging."],["Week 3","Connect the moving parts","Coordinate vendors, CRM, GA4 and campaign strategy around shared priorities."],["Week 4","Put the process in place","Review early signals, refine priorities and establish the ongoing reporting and decision-making cadence."],["Every month","Check in and refine","Review services, methods, market changes and attribution with your team; agree on next steps."]];
export function CopilotPage(){useFade();return <><Header/><main className="precision-page advanced-page" id="main-content">
 <section className="precision-hero wrap advanced-hero"><div className="hero-copy" data-reveal><span className="adv-kicker">Co-Pilot Program</span><h1>Bring dealership operations<br className="desktop-break"/> and <span>marketing together</span></h1><p>Hands-on guidance from someone who understands what it takes to run a dealership — and how to put marketing to work for it.</p></div></section>
 <section className="precision-intro wrap"><div className="precision-split"><div className="precision-copy" data-reveal><h2>Experience on both sides of the business</h2><p className="precision-lead">A marketing agency can deliver campaigns. But the best campaigns start with what is actually happening inside the dealership.</p><p>Co-Pilot brings a team member with years of experience running multiple successful dealerships and working in automotive marketing directly into the conversation. He understands inventory, pricing, vendor relationships, sales processes and the everyday pressures of the store.</p><p>Through small, hands-on sessions over the first 30 days, he helps your team and your marketing partners work together. The goal is not another vendor to manage. It is a practical way to make your existing resources more effective.</p></div><div data-reveal><img className="adv-photo" src="/reveal/consultation.webp" alt="Illustration of dealership staff and a marketing consultant reviewing a laptop together" loading="lazy"/><small className="service-visual-note">Illustrative dealership consultation</small></div></div></section>
 <section className="advanced-tint"><div className="wrap section"><Intro title="Three roles. One shared objective.">The dealer supplies the cars. CEO Marketing supplies the services. Co-Pilot supplies the methods that help them work together.</Intro><div className="copilot-roles" data-reveal>{[{icon:CarFront,title:"Your dealership",text:"Inventory, market knowledge and business decisions."},{icon:MonitorPlay,title:"CEO Marketing",text:"Audience acquisition, coordinated campaigns and reporting."},{icon:Handshake,title:"Co-Pilot",text:"Hands-on guidance, priorities and a process everyone can follow."}].map(({icon:Icon,title,text})=><article key={title}><Icon size={36}/><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>
 <section className="wrap section"><Intro title="What we work on together">Focus on the decisions that connect your inventory and market position to the way customers discover, shop and buy.</Intro><div className="service-option-grid" data-reveal>{scope.map(({icon:Icon,title,text})=><article key={title}><Icon size={27}/><h3>{title}</h3><p>{text}</p></article>)}</div></section>
 <section className="advanced-tint"><div className="wrap section"><Intro title="The first 30 days, then a monthly check-in">A series of short working sessions, followed by ongoing monthly guidance. The exact agenda adapts to your dealership’s needs.</Intro><div className="copilot-stages" data-reveal>{stages.map(([when,title,detail],i)=><article key={when}><span className="stage-when">{when}</span><span className="stage-dot"><CalendarDays size={20}/></span><div><h3>{title}</h3><p>{detail}</p></div>{i===4&&<span className="stage-recurring">Ongoing</span>}</article>)}</div></div></section>
 <section className="wrap section"><Intro title="Add Co-Pilot to the services you already use">Co-Pilot can complement any CEO Marketing service, especially the two that help connect audience acquisition to what happens afterward.</Intro><div className="copilot-products" data-reveal><article><img src="/reveal/reveal-logo.png" alt="REVEAL"/><h3>Turn connected data into decisions</h3><p>Use matched pixel activity, GEO signals and authorized dealership data to prioritize relevant outreach and evaluate customer journeys.</p><a className="outline-btn" href="/reveal/">Explore REVEAL</a></article><article><span className="copilot-product-icon"><Target size={33}/></span><h3>Precision URL Targeting</h3><p>Align competitor, model and inventory audience targets with pricing, offers and the dealership’s current sales priorities.</p><a className="outline-btn" href="/precision-url-targeting/">Explore Precision URL</a></article></div></section>
 <EndCTA title="Let’s work together" body="Talk through your dealership’s goals and where Co-Pilot can make operations and marketing work better together."/>
 </main><Footer/></>}
