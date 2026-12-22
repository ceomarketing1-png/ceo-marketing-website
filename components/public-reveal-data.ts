const sampleDays = 30;
// Fictional identities and deterministic sessions for the REVEAL design preview only.
export const revealSources = ['Google Ads', 'Facebook', 'Cars.com', 'Autotrader', 'Email', 'Organic Search', 'Direct', 'Bing', 'Referral'];
export const revealPages = ['/new-inventory', '/used-inventory', '/vehicles/jeep-wrangler', '/finance', '/contact'];
export const revealUsers = Array.from({length: 180}, (_, i) => ({
  id: i, name: `${['Alex','Jordan','Taylor','Morgan','Casey','Jamie','Riley','Avery','Cameron','Drew','Quinn','Parker'][i % 12]} ${['Bennett','Ellis','Hayes','Reed','Brooks','Perry','Lane','Cole','Wells','Gray','Hart','Blake','Ford','West','Stone'][Math.floor(i / 12)]}`,
  address: `${100 + i} Example Lane, Belton, MO 64012`, phone: `${i < 90 ? '202':'415'}-555-${String(100 + i%90).padStart(4,'0')}`,
  email: `demo.user${i + 1}@example.com`, income: ['$60,000–$80,000','$80,000–$100,000','$100,000–$120,000'][i % 3],
}));
export type RevealSession = { id: string; user: number; date: string; source: string; device: string; city: string; seconds: number; events: number; visits: number; purchases: number; geofence: number; call: boolean; crm: boolean; pages: {url: string; timestamp: string}[] };
export const revealSessions: RevealSession[] = [];
for (let day = 0; day < sampleDays; day++) {
  const date = new Date(Date.UTC(2026, 10, 1 + day)).toISOString().slice(0,10);
  for (let n = 0; n < 35 + (day * 17 % 39); n++) {
    const user = (day * 19 + n * 7) % 180;
    if (day < Math.floor(user / 9)) continue;
    const source = revealSources[(n * 13 + day) % (n % 5 === 0 ? 9 : 6)];
    const count = 2 + (n + day) % 3;
    const seconds = 80 + (user * 23 + day * 11) % 640;
    const stamp = Date.parse(`${date}T14:00:00Z`) + n * 360000;
    revealSessions.push({id: `${day}-${n}`, user, date, source, device: ['Mobile','Mobile','Mobile','Desktop','Desktop','Tablet'][n % 6], city: ['Belton','Kansas City','Raymore','Belton','Lee’s Summit','Other'][n % 6], seconds, events: count + 2 + n % 6, visits: n % 17 === 0 ? 1 : 0, purchases: n % 47 === 0 ? 1 : 0, geofence: n % 23 === 0 ? 1 : 0, call: user % 5 === 0, crm: user % 5 !== 0 && user % 3 === 0, pages: Array.from({length: count},(_,p)=>({url: `https://dealer.example.com${revealPages[(n+p)%5]}`, timestamp: new Date(stamp + p * Math.floor(seconds/count)*1000).toISOString()}))});
  }
}
export const selectReveal = (start: string, end: string, source = 'all') => revealSessions.filter(s => s.date >= start && s.date <= end && (source === 'all' || s.source === source));
export function revealTotals(rows: RevealSession[]) {
  return { users: new Set(rows.map(r=>r.user)).size, events: rows.reduce((v,r)=>v+r.events,0), visits: rows.reduce((v,r)=>v+r.visits,0), conversions: rows.reduce((v,r)=>v+r.purchases,0), seconds: rows.reduce((v,r)=>v+r.seconds,0) };
}
export function firstSessions(rows: RevealSession[]) {
  const first = new Map<number, RevealSession>();
  for (const row of rows) if (!first.has(row.user)) first.set(row.user,row);
  return first;
}
export const revealFirst = firstSessions(revealSessions);
export const duration = (seconds: number) => `${Math.floor(seconds/60)}m ${Math.round(seconds%60)}s`;

