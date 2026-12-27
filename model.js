// Sample content, design checks, evidence and the shared data shape. No DOM in this file.
/* ---------- reference data ---------- */
const TYPES={confirm:{n:'Order confirmation',h:'Thanks, Dana. Your order is confirmed.',s:'We will email you again when it ships.'},shipped:{n:'Shipping update'},delivered:{n:'Delivery notice'}};
const GOALS={app:{n:'App installs'},buy:{n:'Repeat purchases'},refer:{n:'Referrals sent'},calm:{n:'Fewer support contacts'}};
/* Every block of the email. g: the promotion's goal, absent when the block is about the order. w: rough share of space. */
const BK={details:{n:'Order details',w:3},
 delivery:{n:'Delivery plan',w:1.8,head:'Your delivery plan',body:'Two people will bring your sofa inside between January 14 and 16. We will call the day before to agree a two-hour window.'},
 payment:{n:'Payment plan',w:1.4,head:'Your payment plan',body:'Four monthly payments, with no interest and no fees. The first was taken today.'},
 care:{n:'Returns and warranty',w:1.2,head:'Returns and warranty',body:'Change your mind within 30 days of delivery and we will collect it. The frame is covered for 10 years.'},
 help:{n:'Help',w:1,head:'Questions about your order?',body:'Reply to this email and a person will answer.'},
 app:{n:'App download',g:'app',w:1.6,head:'Follow your delivery in the app',body:'See where your sofa is, change the delivery day and keep your receipt in one place.',cta:'Get the app'},
 cross:{n:'Goes well with',g:'buy',w:2,head:'Goes well with your sofa',body:'Same linen, same walnut. Add them now and they arrive on the same truck.',cta:'See the pieces'},
 offer:{n:'Next-order offer',g:'buy',w:1.2,head:'$100 off your next order',body:'Use code ANDEL100 on orders over $500 in the next 60 days.',cta:'Use my $100'},
 refer:{n:'Refer a friend',g:'refer',w:1.2,head:'Give $50, get $50',body:'Send a friend $50 off their first order. You get the same when they buy.',cta:'Send the gift'}};
const PROMO=Object.fromEntries(Object.entries(BK).filter(([,b])=>b.g)),COPY=Object.fromEntries(Object.entries(BK).filter(([,b])=>b.head)),NEED=['details','help'];
const COL=['var(--s0)','var(--s1)','var(--s2)','var(--s3)'],L='ABCD';
const $=i=>document.getElementById(i),esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const copy=o=>JSON.parse(JSON.stringify(o)),clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
const P=(k,o)=>COPY[k]?{k,head:BK[k].head,body:BK[k].body,...(BK[k].g?{cta:BK[k].cta,style:'button'}:{}),...o}:{k};
const SUBJ='Your Andel order #48213 is confirmed',PRE='Two items, $1,619.00. Thank you for your order.',PRE2='Here is your delivery plan and what happens next.';
const V=(id,name,ks,o)=>({id,name,subject:SUBJ,pre:PRE,blocks:ks.map(k=>P(k)),fig:'',...o});
// what the lab opens with: today's email, one proposed design that changes a single thing, and the context from the kickoff
const START=()=>({name:'Order confirmation, app and delivery',type:'confirm',goal:'app',cites:[],hyp:'If the email answers the delivery question first and offers the app beside it, more customers will install the app, because they want to follow a large delivery.',
 variants:[V('oc-a','Current email',['details','help','app']),V('oc-b','Delivery plan',['details','delivery','help','app'])]});

/* ---------- carried over from the kickoff (invented people and meeting) ---------- */
// when the current email was produced, shown beside its title in the lab
const PRODUCED={iso:'2026-10-06T09:30',t:'Oct 6, 2026, 9:30 AM'};
const MEET={t:'Order confirmation kickoff',when:'Today, 10:00 to 10:45'};
const TEAM={priya:{n:'Priya Nair',r:'Legal',d:'Consent and pay-later terms'},marcus:{n:'Marcus Bell',r:'Engineering',d:'Template limits'},lena:{n:'Lena Ortiz',r:'Data analytics',d:'Test design'},
 tom:{n:'Tom Adeyemi',r:'Content design',d:'Copy and translations'},grace:{n:'Grace Kim',r:'Product',d:'Goal and final approval'}};
const TOP3=[['Answer the big-purchase questions','Delivery date, payment, returns. Today’s email has none.'],
 ['Tie the app to the delivery','Tracking is why people install. Make it the only ask.'],
 ['Keep the order first','Promotion goes below it, a third of the email at most.']];
const INDUSTRY={bars:[['Shipping confirmations',63],['Order confirmations',58],['Marketing campaigns',30]],src:'Omnisend, 2025 ecommerce data',url:'https://www.omnisend.com/blog/email-marketing-benchmarks/',
 note:'Purchases over $200 bring more worry and longer waits. Clear delivery, payment and return details help prevent support tickets and chargebacks.'};

/* ---------- checks ---------- */
const promoWord=s=>/(% ?off|\$\d+ ?off|\bfree\b|\bsave\b|\bdeals?\b|\boffer\b|\bdownload\b|\bapp\b|\bdiscount\b|\bsale\b)/i.test(s);
const at=(v,k)=>v.blocks.findIndex(b=>b.k==k),promos=v=>v.blocks.filter(b=>PROMO[b.k]);
function changes(v){const a=S.variants[0],out=[];if(v===a)return out;
 if(v.subject!=a.subject)out.push('Subject line');if(v.pre!=a.pre)out.push('Preview text');
 const ka=a.blocks.map(b=>b.k),kv=v.blocks.map(b=>b.k);
 kv.filter(k=>!ka.includes(k)).forEach(k=>out.push(BK[k].n+' added'));ka.filter(k=>!kv.includes(k)).forEach(k=>out.push(BK[k].n+' removed'));
 if(ka.filter(k=>kv.includes(k)).join()!=kv.filter(k=>ka.includes(k)).join())out.push('Block order');
 v.blocks.forEach(b=>{const o=a.blocks.find(x=>x.k==b.k);if(!o||!COPY[b.k])return;if(o.head!=b.head||o.body!=b.body||o.cta!=b.cta)out.push(BK[b.k].n+' copy');if(o.style!=b.style)out.push(BK[b.k].n+' button style')});
 return out}
const share=v=>{const w=b=>BK[b.k].w*(b.style=='link'?.6:1),pr=promos(v);return pr.reduce((s,b)=>s+w(b),0)/(1.2+v.blocks.reduce((s,b)=>s+w(b),0))};
// colours the email uses, text on ground, so contrast is measured and not assumed
const MAILC={ink:'#1c1d14',dim:'#4f5040',brand:'#b5472b',paper:'#ffffff',tint:'#f4f1e4',head:'#1c1d14',cream:'#f6f3e4'};
const lum=h=>{const c=[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255).map(x=>x<=.04045?x/12.92:((x+.055)/1.055)**2.4);return .2126*c[0]+.7152*c[1]+.0722*c[2]},ratio=(a,b)=>{const[x,y]=[lum(a),lum(b)].sort((p,q)=>q-p);return(x+.05)/(y+.05)};
const lowest=()=>Math.min(ratio(MAILC.ink,MAILC.tint),ratio(MAILC.dim,MAILC.paper),ratio(MAILC.paper,MAILC.brand),ratio(MAILC.brand,MAILC.tint),ratio(MAILC.cream,MAILC.head));
const vague=s=>/^(click|tap|press)?\s*(here|more|learn more|read more|see more|go|link)[.!]?$/i.test(s.trim());
/* o: who can settle it. g: the group it is listed under. */
function checks(v){const d=at(v,'details'),pr=promos(v),sh=share(v),ch=changes(v),g=[...new Set(pr.map(b=>BK[b.k].g))],has=k=>at(v,k)>=0,out=[],add=(g,o,ok,y,n,why)=>out.push({g,o,ok:!!ok,t:ok?y:n,why});
 const gone=['delivery','payment','care'].filter(k=>!has(k)).map(k=>BK[k].n.toLowerCase());
 add('Order','grace',!gone.length,'Big-purchase questions are answered','Big-purchase questions are open','Missing: '+gone.join(', ')+'.');
 if(v!==S.variants[0])add('Experiment','lena',ch.length==1,'One change from A',ch.length?ch.length+' changes from A':'Identical to A',ch.length?ch.join(', ')+(ch.length>1?'. If it wins, you will not know which change did it.':'.'):'There is nothing to test yet.');
 add('Experiment','lena',g.length<2,'One ask','Competing asks','It asks for '+g.map(x=>GOALS[x].n.toLowerCase()).join(' and ')+'. They split attention and blur the result.');
 add('Legal and privacy','priya',!v.blocks.some((b,i)=>PROMO[b.k]&&i<d),'Order details come first','Promotion sits above the order','US rules (CAN-SPAM) look at whether the transactional content leads. If it does not, the email can count as marketing.');
 add('Legal and privacy','priya',sh<=1/3,'Mostly transactional','Too much promotion',`About ${Math.round(sh*100)}% of the email is promotional. House rule: a third at most.`);
 add('Legal and privacy','priya',!promoWord(v.subject)&&v.subject.trim(),'Subject is about the order',v.subject.trim()?'Subject reads like an ad':'Subject is empty','Customers search for this email later, and an ad-like subject can make it a marketing email.');
 add('Legal and privacy','priya',!/[$€£¥]\s?\d|\d\s?[$€£¥]/.test(v.subject+' '+v.pre),'No prices on the lock screen','The price shows on the lock screen','Phones show the subject and preview text in notifications. Leave the amount out.');
 const pays=v.blocks.find(b=>b.k=='payment');if(pays)add('Legal and privacy','priya',pays.head==BK.payment.head&&pays.body==BK.payment.body,'Payment wording is the standard text','Payment wording has changed','Pay-later terms are regulated. Ask for a legal review of the new wording.');
 const texts=textsOf(v),miss=LANGS.slice(1).map(l=>[l.n,texts.filter(t=>tr(l.k,t)==null).length]).filter(x=>x[1]);
 add('Localization','tom',!miss.length,'Translated into every language','Some text is not translated',miss.map(([n,c])=>`${n}: ${c}`).join(', ')+'.');
 const long=LANGS.filter(l=>(tr(l.k,v.subject)??v.subject).length>50).map(l=>l.n);
 add('Localization','tom',!long.length,'Subject fits phones in every language','Subject may be cut off','Over 50 characters in '+long.join(', ')+'.');
 const wide=LANGS.filter(l=>pr.some(b=>(tr(l.k,b.cta)??b.cta).length>24)).map(l=>l.n);
 add('Localization','tom',!wide.length,'Buttons fit in every language','A button label is too long','Over 24 characters in '+wide.join(', ')+'.');
 add('Accessibility','marcus',pr.every(b=>b.cta.trim()&&!vague(b.cta)),'Buttons say what they do','A button label is unclear','Say what happens on tap, for example “Get the app”. Screen readers read labels on their own.');
 add('Accessibility','marcus',lowest()>=4.5,'Text contrast passes WCAG AA','Text contrast is too low',`Lowest is ${lowest().toFixed(1)}:1. Aim for 4.5:1.`);
 return out}
/* every piece of wording a customer reads in this variant */
const textsOf=v=>[...new Set([v.subject,v.pre,...v.blocks.flatMap(b=>[b.head,b.body,b.cta])].filter(x=>x&&x.trim()))];

/* ---------- state ---------- */
// drafts saved before the Andel rebrand carry the old sample brand
const rebrand=s=>s.replace(/Oakhollow/g,'Andel').replace(/OAK100/g,'ANDEL100');
const str=(x,d,n=400)=>typeof x==='string'?rebrand(x).slice(0,n):d;
const uid=()=>Math.random().toString(36).slice(2,10);
function cleanV(v,i){const seen={},b=[];
 for(const x of Array.isArray(v?.blocks)?v.blocks:[]){const k=x?.k;if(typeof k!='string'||seen[k]||!Object.hasOwn(BK,k))continue;seen[k]=1;
  b.push(!COPY[k]?{k}:P(k,{head:str(x.head,BK[k].head,120),body:str(x.body,BK[k].body,400),...(BK[k].g?{cta:str(x.cta,BK[k].cta,40),style:x.style=='link'?'link':'button'}:{})}))}
 if(!seen.details)b.unshift({k:'details'});if(!seen.help)b.push(P('help'));
 return{id:/^[\w-]{1,24}$/.test(v?.id)?v.id:uid(),name:str(v?.name,'Variant '+(L[i]||''),60),subject:str(v?.subject,'',150),pre:str(v?.pre,'',200),blocks:b,fig:figRef(v?.fig)?v.fig:''}}
function clean(o){ // rebuild anything loaded from storage or teammates, so only known fields survive
 if(!Array.isArray(o?.variants)||!o.variants.length)throw Error('An experiment needs at least one version of the email.');
 const s=START();s.name=str(o.name,s.name,90);s.hyp=str(o.hyp,'',800);s.cites=SAMPLES.map(x=>x.id).filter(i=>Array.isArray(o.cites)&&o.cites.includes(i));
 if(Object.hasOwn(TYPES,o.type))s.type=o.type;if(Object.hasOwn(GOALS,o.goal))s.goal=o.goal;
 const ids={};s.variants=o.variants.slice(0,4).map(cleanV).map(v=>{if(ids[v.id])v.id=uid();ids[v.id]=1;return v});return s}
// https://figma.com/design/<file>/<name>?node-id=1-2, or its /branch/<key>/ form
function figRef(u){try{const x=new URL(u),p=x.pathname.split('/').filter(Boolean),n=(x.searchParams.get('node-id')||'').replace('-',':');
 const f=p[2]=='branch'?p[3]:p[1];return x.protocol=='https:'&&/^(www\.)?figma\.com$/.test(x.hostname)&&p[0]=='design'&&/^[0-9a-zA-Z]{22,128}$/.test(f)&&/^\d+:\d+$/.test(n)?{fileKey:f,nodeId:n}:null}catch{return null}}

/* The shared form: one record for the experiment, one per variant, copy keyed by block.
   Two people editing different fields then never overwrite each other. */
function toDocs(s){const{name,hyp,type,goal,cites}=s,vs={};
 s.variants.forEach((v,pos)=>vs[v.id]={pos,name:v.name,subject:v.subject,pre:v.pre,fig:v.fig,order:v.blocks.map(b=>b.k),copy:Object.fromEntries(v.blocks.filter(b=>COPY[b.k]).map(({k,...c})=>[k,c]))});
 return copy({meta:{name,hyp,type,goal,cites},vs})}
function fromDocs(d){return clean({...d.meta,variants:Object.entries(d.vs).sort(([a,x],[b,y])=>(x.pos-y.pos)||(a<b?-1:1)).map(([id,v])=>({...v,id,blocks:(Array.isArray(v.order)?v.order:[]).map(k=>({...v.copy?.[k],k}))}))})}
const isO=x=>x&&typeof x=='object'&&!Array.isArray(x);
function diff(a,b){let o;for(const k in b){const x=a?.[k],y=b[k];if(isO(y)&&isO(x)){const d=diff(x,y);if(d)(o||={})[k]=d}else if(JSON.stringify(x)!==JSON.stringify(y))(o||={})[k]=y}return o}
function over(a,p){const o={...a};for(const k in p)o[k]=isO(p[k])&&isO(o[k])?over(o[k],p[k]):p[k];return o}
function diffDocs(a,b){const vs={};for(const i in b.vs){const d=a.vs[i]?diff(a.vs[i],b.vs[i]):b.vs[i];if(d)vs[i]=d}for(const i in a.vs)if(!b.vs[i])vs[i]=null;return{meta:diff(a.meta,b.meta),vs}}
function overDocs(a,p){const vs={...a.vs};for(const i in p.vs)if(p.vs[i]===null)delete vs[i];else if(vs[i])vs[i]=over(vs[i],p.vs[i]);else if(p.vs[i].order)vs[i]=p.vs[i];return{meta:over(a.meta,p.meta||{}),vs}}
const same=p=>!p.meta&&!Object.keys(p.vs).length;
// a short fingerprint of what a reviewer looked at, so an approval goes stale when the design changes
const print=v=>{let h=7;for(const c of JSON.stringify([S.type,v.subject,v.pre,v.blocks]))h=Math.imul(h,31)+c.charCodeAt(0)|0;return h};

/* ---------- evidence ---------- */
// Invented examples, always labelled Sample on screen.
const SAMPLES=[
 {id:'s4',kind:'experiment',title:'App card beside the delivery date',finding:'Support contacts held steady. Tested in the shipping update.',source:'28-day A/B test',type:'shipped',goal:'app',block:'app',pos:'mid',result:'won',r:'Installs +18%'},
 {id:'s8',kind:'experiment',title:'Payment schedule in the email',finding:'Fewer customers asked when the next payment is due. App installs did not change.',source:'28-day A/B test',type:'confirm',goal:'calm',block:'payment',result:'won',r:'Billing contacts −22%'},
 {id:'s5',kind:'experiment',title:'Offer above the order details',finding:'More customers wrote in to ask whether the order went through. Rolled back.',source:'14-day A/B test',type:'confirm',goal:'buy',pos:'top',result:'lost',r:'Contacts +9%'},
 {id:'s6',kind:'experiment',title:'Six matching pieces instead of three',finding:'Showing more products did not change purchases.',source:'21-day A/B test',type:'confirm',goal:'buy',block:'cross',result:'flat',r:'No clear difference'},
 {id:'s1',kind:'research',title:'Buyers look for the delivery date first',finding:'In task sessions, people skipped anything above the order summary, and some thought the order had failed.',source:'Usability study',type:'confirm',block:'delivery'},
 {id:'s2',kind:'research',title:'Tracking is the reason to install',finding:'Interviewees described the app as “where my sofa is”. Discounts did not come up.',source:'Customer interviews',goal:'app',block:'app'}];
const place=(v,i)=>i<at(v,'details')?'top':i>at(v,'help')?'low':'mid';
// evidence that fits a variant: it must not be about a block or position the variant lacks
function relevant(v){return SAMPLES.map(e=>{const bs=v.blocks.map((b,i)=>({k:b.k,p:place(v,i)}));
  if(e.block&&!bs.some(b=>b.k==e.block&&(!e.pos||b.p==e.pos)))return[0,e];if(!e.block&&e.pos&&!bs.some(b=>PROMO[b.k]&&b.p==e.pos))return[0,e];
  return[(e.goal==S.goal?3:e.goal?-1:0)+(e.block?3:0)+(e.pos?3:0)+(e.type==S.type?1:0)+(!e.goal&&!e.block&&!e.pos?1:0),e]}).filter(x=>x[0]>0).sort((a,b)=>b[0]-a[0]).slice(0,4).map(x=>x[1])}
