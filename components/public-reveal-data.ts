// Deterministic, entirely synthetic reporting data. Only 50 profiles are exposed.
export const revealSources = ['Google Ads', 'Facebook', 'Cars.com', 'Autotrader', 'Email', 'Organic Search', 'Direct', 'Bing', 'Referral'];
export const revealPages = ['/new-inventory', '/used-inventory', '/vehicles/ford-explorer', '/vehicles/jeep-wrangler', '/finance', '/contact', '/special-offers'];
function seeded(seed:number){return ()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}}
const rand=seeded(826173);
const pick=<T,>(a:readonly T[]):T=>a[Math.floor(rand()*a.length)];
function weighted<T>(a:readonly T[],w:number[]){let r=rand()*w.reduce((x,y)=>x+y,0);for(let i=0;i<a.length;i++){r-=w[i];if(r<0)return a[i]}return a[a.length-1]}
const firstNames=['Natalie','Landon','Brianna','Marcus','Elena','Isaac','Maya','Gavin','Leah','Colin','Tessa','Derek','Amelia','Travis','Kira','Oscar','Sienna','Nolan','Audrey','Ethan','Clara','Miles','Naomi','Jasper','Brooke','Elliot','Jenna','Caleb','Mara','Grant','Lydia','Silas','Vanessa','Trevor','Paige','Devon','Sofia','Felix','Jillian','Maxwell','Ivy','Adrian','Lila','Dominic','Zoe','Jared','Nora','Carter','Alicia','Simon','Kayla','Hugo'];
const surnames=['Bennett','Ellis','Hayes','Reed','Brooks','Perry','Lane','Cole','Wells','Gray','Hart','Blake','Ford','West','Stone','Ramirez','Hughes','Owens','Foster','Kim','Patel','Soto','Price','Nguyen','Anders','Clark','Miller','Fischer','Walsh','Morris','Mendoza','Sullivan','Reynolds','Singh','Baker','Holland','Dawson','Pearson','Ortiz','Cruz','Vance','Rogers','Wright','Moss','Shaw','Chen','Fry','Gardner','Marsh','Bishop'];
const cities=['Belton, MO 64012','Kansas City, MO 64114','Raymore, MO 64083','Lee’s Summit, MO 64063','Overland Park, KS 66212','Olathe, KS 66062','Independence, MO 64055','Lenexa, KS 66215'];
const streets=['Example Ridge Dr','Example Meadow Ct','Example Birch Ave','Example Park Ln','Example Willow St','Example Pine Way','Example Lake Rd','Example Oak Blvd','Example Summit Pl'];
const uniqueNames=new Set<string>();
export const revealUsers=Array.from({length:50},(_,i)=>{
 let first=pick(firstNames),last=pick(surnames);while(uniqueNames.has(first+' '+last)){first=pick(firstNames);last=pick(surnames)}uniqueNames.add(first+' '+last);
 return {id:i,name:first+' '+last,address:`${100+Math.floor(rand()*8900)} ${pick(streets)}, ${pick(cities)}`,phone:`${pick(['816','913','605','402','515','785'])}-555-${String(100+((i*37)%100)).padStart(4,'0')}`,email:`${first.toLowerCase()}.${last.toLowerCase()}${Math.floor(rand()*89)+10}@${pick(['example.com','example.net','example.org'])}`,income:pick(['$45,000–$60,000','$60,000–$80,000','$80,000–$100,000','$100,000–$120,000','$120,000+'])};
});
export type RevealSession = { id: string; user: number; date: string; source: string; device: string; city: string; seconds: number; events: number; visits: number; purchases: number; geofence: number; call: boolean; crm: boolean; pages: {url: string; timestamp: string}[] };
const daily=[64,70,83,79,68,92,112,103,74,68,88,96,103,121,87,79,72,91,115,123,105,95,78,69,87,100,116,109,91,97];
const sourceWeights=[35,17,9,6,3,14,9,5,2],conversionRates=[.035,.016,.058,.027,.078,.025,.019,.011,.005];
let nextId=0;
const drafts:{row:RevealSession;stamp:number;count:number}[]=[];
for(let day=0;day<daily.length;day++){
 const date=new Date(Date.UTC(2026,10,day+1)).toISOString().slice(0,10), previous=nextId,used=new Set<number>();
 const repeatTarget=day===0?0:Math.min(previous,Math.round(daily[day]*(.17+rand()*.11)));
 for(let n=0;n<daily[day];n++){
  let user:number;
  if(n<repeatTarget){
   do{user=Math.floor(rand()*(rand()<.14?Math.min(50,previous):previous));}while(used.has(user));
  }else user=nextId++;
  used.add(user);
  const source=weighted(revealSources,sourceWeights),count=2+Math.floor(rand()*5),seconds=35+Math.floor(rand()*225),stamp=Date.parse(date+'T06:00:00Z')+Math.floor(rand()*16*3600000);
  const purchase=rand()<conversionRates[revealSources.indexOf(source)],visit=purchase||rand()<.075,call=rand()<.075,crm=!call&&(visit||rand()<.19);
  drafts.push({row:{id:`${day}-${n}`,user,date,source,device:weighted(['Mobile','Desktop','Tablet'],[65,30,5]),city:weighted(['Kansas City','Belton','Raymore','Lee’s Summit','Overland Park','Olathe','Other'],[28,16,10,12,13,8,13]),seconds,events:count+Math.floor(rand()*10),visits:Number(visit),purchases:Number(purchase),geofence:Number(rand()<.04),call,crm,pages:[]},stamp,count});
 }
}
const ratio=145*drafts.length/drafts.reduce((s,d)=>s+d.row.seconds,0);
for(const d of drafts)d.row.seconds=Math.round(d.row.seconds*ratio);
const delta=145*drafts.length-drafts.reduce((s,d)=>s+d.row.seconds,0);
for(let i=0;i<Math.abs(delta);i++)drafts[i%drafts.length].row.seconds+=Math.sign(delta);
export const revealSessions:RevealSession[]=drafts.map(({row,stamp,count})=>({...row,pages:Array.from({length:count},(_,p)=>({url:`https://dealer.example.com${pick(revealPages)}`,timestamp:new Date(stamp+Math.floor(p*row.seconds/(count-1))*1000).toISOString()}))})).sort((a,b)=>a.pages[0].timestamp.localeCompare(b.pages[0].timestamp));
export const selectReveal = (start:string,end:string,source='all')=>revealSessions.filter(s=>s.date>=start&&s.date<=end&&(source==='all'||s.source===source));
export function revealTotals(rows:RevealSession[]){return {users:new Set(rows.map(r=>r.user)).size,events:rows.reduce((v,r)=>v+r.events,0),visits:rows.reduce((v,r)=>v+r.visits,0),conversions:rows.reduce((v,r)=>v+r.purchases,0),seconds:rows.reduce((v,r)=>v+r.seconds,0)}}
export function firstSessions(rows:RevealSession[]){const first=new Map<number,RevealSession>();for(const row of rows)if(!first.has(row.user))first.set(row.user,row);return first}
export const revealFirst=firstSessions(revealSessions);
export const duration=(seconds:number)=>{const n=Math.round(seconds);return `${Math.floor(n/60)}m ${n%60}s`};
