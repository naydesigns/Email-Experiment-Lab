// The two screens: the meeting chat that leads in, and the lab. What each shows and what each control does.
let S=START(),ui={sel:1,vs:1,blk:'app',show:'pair',app:'gmail',dev:'d',focus:null,lang:'en',lens:'design',panel:'',about:'',draft:'',ctext:'',into:'new'},past=[],next=[],lastKey='',lastT=0,AI={crit:{},busy:'',err:'',figMsg:'',done:null};
function mark(k=''){const t=Date.now();if(k&&k==lastKey&&t-lastT<1500){lastT=t;return}lastKey=k;lastT=t;past.push(toDocs(S));if(past.length>60)past.shift();next=[]}
function hist(){$('undo').disabled=!past.length;$('redo').disabled=!next.length}
const cur=()=>S.variants[ui.sel];
const ico=n=>`<svg class="i" viewBox="0 -960 960 960" aria-hidden="true"><path d="${IC[n]}"/></svg>`;
const person=(k,s='')=>`<span class="pp ${s}" style="background:${TEAM[k].c}" aria-hidden="true">${TEAM[k].n.split(' ').map(x=>x[0]).join('')}</span>`;
const CL='<span class="pp cl" aria-hidden="true">C</span>';

/* ---------- screen 1: the meeting chat ---------- */
function vChat(){const msg=(k,t,x)=>`<div class="msg">${person(k)}<div><div class="by"><b>${TEAM[k].n}</b>${t}</div><p>${x}</p></div></div>`,row=(n,x,t,on)=>`<div class="cr${on?' on':''}"><span class="pp" style="background:${on||'#605d66'}" aria-hidden="true">${n.split(' ').slice(0,2).map(w=>w[0].toUpperCase()).join('')}</span><div><b>${n}</b><span>${x}</span></div><small>${t}</small></div>`;
 $('chat').innerHTML=`<div class="crail" aria-hidden="true">${[['notifications','Activity'],['chat','Chat'],['groups','Teams'],['calendar_month','Calendar']].map(([i,n])=>`<span class="${n=='Chat'?'on':''}">${ico(i)}${n}</span>`).join('')}</div>
 <aside class="clist" aria-label="Chats"><h2>Chat</h2>${row(MEET.t,'Claude: Hi Joe. Looks like you will need…','10:46','#4f378b')}${row('Design team','Tom: New type styles are in the library','9:32')}${row('Checkout squad','Marcus: Deploy is done','9:05')}${row('Grace Kim','You: Sounds good, see you at 10','8:51')}</aside>
 <main class="conv"><div class="chd"><div><h1>${MEET.t}</h1><small>Joe, ${Object.values(TEAM).map(t=>t.n.split(' ')[0]).join(', ')} and Claude</small></div></div>
 <div class="feed">${msg('grace','10:02','Customers open order confirmations far more than our marketing emails. Let’s start there. The goal is app installs, without more support contacts.')}
 ${msg('priya','10:21','The order has to come first. If promotion leads, the email can count as marketing.')}
 ${msg('lena','10:34','We will A/B test this. Please change one thing per variant so we can read the result.')}
 <div class="ended">${ico('calendar_month')}Meeting ended at 10:45. Notes are saved to this chat.</div>
 <div class="msg">${CL}<div><div class="by"><b>Claude</b><span class="tag">Agent</span>10:46</div><p>Hi Joe. Looks like you will need to design variants of the order confirmation email for A/B testing. I set up a workspace from today’s meeting and notes, so you can start designing.</p>
 <section class="cta"><div><h2>Your order confirmation workspace is ready</h2><ul><li>${ico('check')}Goal and hypothesis from the meeting</li><li>${ico('check')}Three priorities, and who owns what</li><li>${ico('check')}${SAMPLES.length} past tests and studies, plus industry figures</li><li>${ico('check')}The current email and a proposed design, side by side</li></ul><a class="go btnl" href="#lab" id="enter">Go to Email experiment lab ${ico('arrow_forward')}</a></div><div class="peek" aria-hidden="true"><div>${client(S.variants[0],{c:'gmail',w:'d'})}</div></div></section></div></div></div>
 <div class="cbox" aria-hidden="true">Type a message</div><p class="scene">Prototype scene. The company, people, messages and test results are invented.</p></main>`}

/* ---------- email preview ---------- */
const art={sofa:'<path d="M10 26a6 6 0 0 1 6-6h32a6 6 0 0 1 6 6v10H10z" fill="#c9bfa8"/><path d="M32 20v16" stroke="#a99e85" stroke-width="1.500"/><rect x="5" y="29" width="10" height="17" rx="4" fill="#b5aa91"/><rect x="49" y="29" width="10" height="17" rx="4" fill="#b5aa91"/><rect x="13" y="35" width="38" height="11" rx="2" fill="#d8cfba"/><path d="M12 46v5M52 46v5" stroke="#6b4a2f" stroke-width="3"/>',
 table:'<ellipse cx="32" cy="22" rx="21" ry="6" fill="#8a5a36"/><ellipse cx="32" cy="20.500" rx="21" ry="6" fill="#a8703f"/><path d="M19 26l-4 26M45 26l4 26M32 28v22" stroke="#6b4a2f" stroke-width="3" stroke-linecap="round"/>',
 ottoman:'<rect x="11" y="24" width="42" height="19" rx="7" fill="#d8cfba"/><path d="M11 33h42" stroke="#a99e85" stroke-width="1.500"/><path d="M17 43v7M47 43v7" stroke="#6b4a2f" stroke-width="3"/>',
 lamp:'<path d="M23 10h18l6 16H17z" fill="#e3b562"/><path d="M32 26v26" stroke="#23261f" stroke-width="2.500"/><ellipse cx="32" cy="53" rx="11" ry="3" fill="#23261f"/>',
 throw:'<path d="M14 14h36v32H14z" fill="#7d8f82"/><path d="M14 22h36M14 30h36M14 38h36" stroke="#a9b8ad" stroke-width="2.500"/><path d="M17 46v6M23 46v6M29 46v6M35 46v6M41 46v6M47 46v6" stroke="#7d8f82" stroke-width="2"/>'};
const pic=k=>`<svg viewBox="0 0 64 64" aria-hidden="true">${art[k]}</svg>`;
const phone='<svg viewBox="0 0 84 120" aria-hidden="true"><rect x="8" y="3" width="68" height="114" rx="11" fill="#23261f"/><rect x="13" y="9" width="58" height="102" rx="6" fill="#dfe6dd"/><path d="M13 78 32 56l14 14 25-34" fill="none" stroke="#5c7f6d" stroke-width="3" stroke-dasharray="1 6" stroke-linecap="round"/><path d="M71 36m-15-2a8 8 0 1 1 13 6l-6.500 9-6-9z" fill="#1f4438"/><circle cx="62.500" cy="34" r="3" fill="#fff"/><rect x="19" y="89" width="34" height="5" rx="2.500" fill="#1f4438"/><rect x="19" y="98" width="24" height="4" rx="2" fill="#8fa598"/></svg>';
const CLIENTS={gmail:{n:'Gmail'},apple:{n:'Apple Mail'},outlook:{n:'Outlook'}},DEV={d:'desktop',m:'phone'};
const tx=t=>{const x=tr(ui.lang,t);return x==null?`<mark>${esc(t)}</mark>`:esc(x)};
/* o: {c: mail app, w: d or m, on: editable in place, lens} */
function mail(v,o){const T=TYPES[S.type],on=o.on,ed=(k,f,l)=>on?`contenteditable="plaintext-only" role="textbox" spellcheck="true" aria-label="${BK[k].n}: ${l}" data-p="@${v.id}/${k}/${f}"`:'';
 let n=2;const tag=(b,x)=>o.lens=='legal'?`<em class="tg">${PROMO[b.k]?'Promotion':'About the order'}</em>`:o.lens=='a11y'?`<em class="tg">${n++}. ${x}</em>`:'';
 const ALT={app:'Heading, text, button. Drawing is decorative',cross:'Heading, text, 3 pictures: ottoman, floor lamp, wool throw, button'};
 const one=b=>{const p=PROMO[b.k],cls=`${p?'pr ':''}${on&&ui.blk==b.k?'on ':''}${o.lens=='legal'?(p?'lp ':'lt '):''}${o.lens=='a11y'?'la ':''}`,at=COPY[b.k]&&on?`data-pick="${b.k}"`:'';
  if(b.k=='details')return`<section class="${cls}">${tag(b,'Heading, list, 2 pictures: linen sofa, walnut side table')}<h4>${tx('Order #48213')}</h4><div class="it">${pic('sofa')}<span>${tx('Linen sofa, three seats')}<br><small>${tx('Quantity 1')}</small></span>$1,290.00</div><div class="it">${pic('table')}<span>${tx('Walnut side table')}<br><small>${tx('Quantity 1')}</small></span>$240.00</div><div class="tot"><span>${tx('Freight delivery')}</span>$89.00</div><div class="tot"><b>${tx('Total')}</b><b>$1,619.00</b></div></section>`;
  const t=`<h4 ${ed(b.k,'head','headline')}>${tx(b.head)}</h4><p ${ed(b.k,'body','text')}>${tx(b.body)}</p>`,c=p&&b.cta.trim()?`<span class="${b.style=='link'?'lnk':'cta'}" ${ed(b.k,'cta','button label')}>${tx(b.cta)}</span>`:'';
  const x={app:()=>`<div class="app">${phone}<div>${t}${c}</div></div>`,cross:()=>`${t}<div class="pg">${[['ottoman','Ottoman',320],['lamp','Floor lamp',180],['throw','Wool throw',95]].map(([i,m,d])=>`<div>${pic(i)}${tx(m)}<br>$${d}</div>`).join('')}</div>${c}`,
   delivery:()=>`${t}<div class="st">${['Ordered','Packed','On the truck','At your door'].map((s,i)=>`<span class="${i?'':'at'}">${tx(s)}</span>`).join('')}</div>`,payment:()=>`${t}<div class="pay">${[1,2,3,4].map(i=>`<span class="${i>1?'':'at'}"><b>$404.75</b>${i} / 4</span>`).join('')}</div>`}[b.k];
  return`<section class="${cls}" ${at}>${tag(b,ALT[b.k]||(p?'Heading, text, button':'Heading, text'))}${x?x():t+c}</section>`};
 return`<div class="mail" lang="${ui.lang}"><div class="hd">${o.lens=='a11y'?'<em class="tg">1. Main heading</em>':''}<i>Oakhollow</i><strong>${tx(T.h)}</strong>${tx(T.s)}</div>${v.blocks.map(one).join('')}</div>`}
function client(v,o){const c=o.c,ph=o.w=='m',sj=v.subject.trim()?tx(v.subject):'(no subject)',av='<span class="av" aria-hidden="true">O</span>',time='<span class="t">10:52 AM</span>';
 const row=c=='gmail'&&!ph?`<div class="lrow" style="grid-template-columns:110px minmax(0,1fr) auto"><b>Oakhollow</b><span><b style="display:inline">${sj}</b> <span class="pv" style="display:inline">- ${tx(v.pre)}</span></span>${time}</div>`
  :`<div class="lrow">${c=='apple'?'<i style="width:10px;height:10px;border-radius:50%;background:#08f"></i>':av}<div><b>Oakhollow</b><span>${sj}</span><span class="pv">${tx(v.pre)}</span></div>${time}</div>`;
 return`<div class="client c-${c} ${ph?'ph':''}"><div class="cap">In the inbox</div><div class="inbox">${row}</div><div class="open"><h3>${sj}</h3><div class="from">${av}<div>Oakhollow<small>${c=='gmail'?'to me':'To: Dana Reyes'}</small></div><span class="lrow">${time}</span></div></div>${mail(v,o)}</div>`}

/* ---------- lab views ---------- */
const opt=(o,s)=>Object.entries(o).map(([k,x])=>`<option value="${k}"${k==s?' selected':''}>${esc(x.n)}</option>`).join('');
const key=i=>`<i class="k" style="background:${COL[i]}"></i>`,nm=i=>`${L[i]}. ${esc(S.variants[i].name)}`;
const fld=(id,l,p,v,x='',on='')=>`<label class="li"><span>${l} ${on?`<i data-on="${on}"></i>`:''}</span><input id="${id}" data-p="${p}" value="${esc(v)}" ${x}></label>`;
const sec=(h,b,x='')=>`<section class="sec"><div class="hd2"><h2>${h}</h2><span>${x}</span></div><div class="card">${b}</div></section>`;
const seg=(k,o,l)=>`<div class="seg" role="group" aria-label="${l}">${o.map(([x,n])=>`<button id="${k}-${x}" data-a="ui" data-k="${k}" data-x="${x}" aria-pressed="${ui[k]==x}">${n}</button>`).join('')}</div>`;
const openC=(v,k)=>COMMENTS.filter(c=>c.v==v.id&&!c.done&&(!k||c.k==k)).length,badge=(n,w='open comment')=>n?`<span class="badge" aria-label="${n} ${w}${n>1?'s':''}">${n}</span>`:'';
const PARTS=v=>({'':{n:'Whole variant'},subject:{n:'Subject line'},pre:{n:'Preview text'},...Object.fromEntries(v.blocks.map(b=>[b.k,{n:BK[b.k].n}]))});
const evi=ids=>(Array.isArray(ids)?ids:[]).map(i=>SAMPLES.find(x=>x.id===i)).filter(Boolean);
const why=ids=>{const e=evi(ids);return e.length?`<div class="meta">Based on: ${e.map(x=>esc(x.title)).join('; ')} (sample)</div>`:''};

/* the project context, all on one page in a modal */
function vBrief(){const fits=relevant(cur()),sec=(h,b,x='')=>`<section class="${x}"><h2>${h}</h2>${b}</section>`,ev=k=>SAMPLES.filter(e=>e.kind==k).map(e=>{const c=S.cites.includes(e.id);
  return`<div class="ev" id="ev-${e.id}"><div class="evh"><b>${esc(e.title)}</b>${e.r?`<span class="chip ${e.result}">${e.r}</span>`:''}</div><p>${esc(e.finding)}</p><div class="evf"><small>${esc(e.source)}, sample${fits.includes(e)?`. Fits version ${L[ui.sel]}`:''}</small><button class="link" id="ct-${e.id}" data-a="cite" data-x="${e.id}" aria-pressed="${c}" aria-label="${c?'Remove from':'Cite in'} hypothesis: ${esc(e.title)}">${c?'Cited. Remove':'Cite in hypothesis'}</button></div></div>`}).join('');
 $('ctxs').innerHTML=`Carried over from <a href="#chat">${MEET.t}</a> and its notes. ${MEET.when}`;
 $('brief').innerHTML=sec('Top 3 things to care about',`<ol class="top3">${TOP3.map(([h,b])=>`<li><div><b>${h}</b><p>${b}</p></div></li>`).join('')}</ol>`,'full')
 +`<div class="col">${sec('Past experiments',ev('experiment'))}</div>
 <div class="col">${sec('Customer research',ev('research'))}${sec('Hypothesis',`<label class="li"><span>What we expect, and why</span><textarea id="hyp" rows="5" data-p="hyp" maxlength="800">${esc(S.hyp)}</textarea></label>`)}</div>
 <div class="col">${sec('Key owners',Object.entries(TEAM).map(([k,t])=>`<div class="own">${person(k)}<div><b>${t.n}</b><small>${t.r}. ${t.d}</small></div><button class="link" id="own-${k}" data-a="askp" data-x="${k}" aria-label="Ask ${t.n}">Ask</button></div>`).join(''))}
 ${sec('Industry analysis',`<p>Typical share of emails opened</p>${INDUSTRY.bars.map(([n,v],i)=>`<div class="bar"><span>${n}</span><i><u style="width:${v}%"${i==1?' class="me"':''}></u></i><b>${v}%</b></div>`).join('')}<small>Source: <a href="${INDUSTRY.url}">${INDUSTRY.src}</a></small><p class="nb">${INDUSTRY.note}</p>`)}</div>`}

function vTools(){const v=cur(),n=S.variants.length,f=ui.focus;
 $('tools').innerHTML=`<div class="vars"><div class="vt" role="group" aria-label="Versions of the email">${S.variants.map((x,j)=>`<button id="v${j}" data-a="sel" data-i="${j}" aria-pressed="${j==ui.sel}">${key(j)}<span class="t">${nm(j)}</span>${badge(openC(x))}<i data-on="${x.id}"></i></button>`).join('')}</div>
 <button class="ib" id="dup" data-a="dup" aria-label="Duplicate ${L[ui.sel]}" title="Duplicate ${L[ui.sel]}" ${n>3?'disabled':''}>${ico('content_copy')}</button><button class="ib" id="del" data-a="del" aria-label="Delete ${L[ui.sel]}" title="Delete ${L[ui.sel]}" ${ui.sel?'':'disabled'}>${ico('delete')}</button><label class="sel goal"><span>Business goal</span><select id="goal" data-p="goal">${opt(GOALS,S.goal)}</select></label></div>
 <div class="opts">${f?`<button class="out" id="allv" data-a="unfocus">${ico('grid_view')}Back to previews</button><b>${CLIENTS[f.c].n} on ${DEV[f.w]}</b>`:`${seg('app',Object.entries(CLIENTS).map(([k,c])=>[k,c.n]),'Mail app')}${seg('dev',[['d','Desktop'],['m','Phone'],['all','Both']],'Device')}${n>2?seg('show',[['pair','A and '+L[pair()[1]]],['all','All versions']],'Versions shown'):''}`}
 ${seg('lens',[['design','Design'],['legal','Legal'],['a11y','Accessibility']],'View as')}<label class="sel"><span>Language</span><select id="lang">${LANGS.map(l=>`<option value="${l.k}"${l.k==ui.lang?' selected':''}>${l.n}</option>`).join('')}</select></label></div>${vNote(v)}`;paintPeers()}
/* one line that says what the chosen view shows */
function vNote(v){const l=LANGS.find(x=>x.k==ui.lang),t=[];
 if(ui.lens=='legal')t.push(`<b>${Math.round(share(v)*100)}% of ${L[ui.sel]} is promotion.</b> House rule: a third at most, and below the order. ${TEAM.priya.n} in Legal decides.`);
 if(ui.lens=='a11y')t.push(`<b>Reading order, as a screen reader meets it.</b> Lowest text contrast in this email is ${lowest().toFixed(1)}:1. WCAG AA asks for 4.5:1.`);
 if(ui.lang!='en'){const m=textsOf(v).filter(x=>tr(ui.lang,x)==null).length;t.push(`<b>${l.n} draft, not yet reviewed.</b> ${m?`${m} text${m>1?'s are':' is'} still in English, underlined in the email.`:'Switch to English to edit.'}${m&&CX.sample?` <button class="link" id="trgo" data-a="trans" ${AI.busy?'disabled':''}>${AI.busy=='trans'?'Translating…':'Translate with Claude'}</button>`:m?' Claude can translate them when this page is open in claude.ai.':''}${AI.err&&AI.errK=='trans'?` <span class="red">${esc(AI.err)}</span>`:''}`)}
 return t.length?`<div class="note" role="status">${t.map(x=>`<p>${x}</p>`).join('')}</div>`:''}

/* the canvas compares today's email with one proposed design: the open one, or the last one opened */
function pair(){const n=S.variants.length;if(ui.sel)ui.vs=ui.sel;return n<2?[0]:[0,clamp(ui.vs,1,n-1)]}
const WID={d:640,m:360};let stageW=0;
function vStage(){const el=$('stage'),v=cur(),f=ui.focus,sl=el.scrollLeft,st=el.scrollTop,W=el.clientWidth-(innerWidth<=820?24:48);stageW=el.clientWidth;
 const frame=(x,o,z,cap,d)=>`<figure style="width:${Math.floor(WID[o.w]*z)}px"><figcaption>${cap}</figcaption><div class="fr" ${d||''} style="--z:${z};zoom:${z};width:${WID[o.w]}px">${client(x,{...o,lens:ui.lens})}</div></figure>`;
 const openB=(c,w,j)=>`data-a="open" data-c="${c}" data-w="${w}" data-i="${j}"`,cap=(n,c,w,j,l)=>`<button class="link" id="fo-${c}-${w}-${j}" ${openB(c,w,j)} aria-label="Open ${l}">${n}</button>`;let h;
 if(f){const z=Math.min(1,W/WID[f.w]),sh=SHOTS[v.id];h=`<div class="grp solo">${frame(v,{...f,on:ui.lang=='en'&&ui.lens=='design'},z,ui.lang=='en'&&ui.lens=='design'?'Click any wording in the email to edit it':nm(ui.sel))}${sh?`<figure style="width:${Math.min(560,W)}px"><figcaption>Figma frame</figcaption><img class="shot" src="${sh}" alt="The linked Figma frame"></figure>`:''}</div>`}
 else{const c=ui.app,js=ui.show=='all'?S.variants.map((x,j)=>j):pair(),k=js.length,ws=ui.dev=='all'?['d','m']:[ui.dev],two=ws.length>1,unit=ws.reduce((s,w)=>s+WID[w],0);
  const z=innerWidth<=820?Math.min(1,(W-12)/unit):clamp((W-32*(k-1)-(two?12*k:0))/(k*unit),.24,1);
  h=`<div class="grps">${js.map(j=>`<section class="app3"><h3>${j?'Proposed design':'Current design'}</h3><div class="grp">${ws.map(w=>frame(S.variants[j],{c,w},z,cap(two&&w=='m'?'Phone':key(j)+nm(j),c,w,j,nm(j)+' in '+CLIENTS[c].n+' on '+DEV[w]),openB(c,w,j))).join('')}</div></section>`).join('')}</div>`}
 el.innerHTML=h+'<p class="foot">Previews are close approximations. Send a real test before launch. Oakhollow and this order are invented.</p>';el.scrollLeft=sl;el.scrollTop=st}

/* prompt to design */
const IDEAS=[{n:'Answer the delivery question first',ks:['details','delivery','help','app'],name:'Delivery plan',ev:['s1'],w:'Added a delivery plan right after the order, because buyers look for the date first. Everything else matches the current email.'},
 {n:'Move the app card up, beside the order',ks:['details','app','help'],name:'App card higher',ev:['s4','s2'],w:'Moved the app card to just after the order details. It is the only change, so the test result will be easy to read.'},
 {n:'Cover payment, returns and warranty',ks:['details','delivery','payment','care','help','app'],pre:PRE2,name:'All questions answered',ev:['s8','s1'],w:'Added delivery, payment, returns and warranty, and took the price out of the preview text. This changes several things, so test it as one new design.'}];
function vAsk(){const full=S.variants.length>3,can=ui.sel>0,into=full?'change':can?ui.into:'new',b=AI.busy=='ask',d=AI.done,stuck=full&&!can;
 $('ask').innerHTML=`${d&&S.variants.some(v=>v.id==d.id)?`<div class="ans" role="status">${CL}<div><p>${esc(d.why)}</p>${why(d.ev)}${d.demo?'<div class="meta">Prepared example, because Claude is not connected here.</div>':''}</div><button class="ib" id="ansx" data-a="ansx" aria-label="Dismiss">${ico('close')}</button></div>`:''}
 ${AI.err&&AI.errK=='ask'?`<p class="err" role="alert">${esc(AI.err)}</p>`:''}
 <form id="aform"><div class="ideas">${IDEAS.map((x,i)=>S.variants.some(v=>v.blocks.map(b=>b.k).join()==x.ks.join())?'':`<button type="button" class="out" id="id${i}" data-a="idea" data-i="${i}" ${b||full?'disabled':''}>${x.n}</button>`).join('')}</div>
 <div class="box">${CL}<textarea id="aq" rows="1" maxlength="600" aria-label="Describe a design to Claude" placeholder="${stuck?'Four versions is the limit. Pick B, C or D to change it':b?'Claude is designing…':into=='new'?`Describe a new version, starting from ${L[ui.sel]}`:`Describe a change to ${L[ui.sel]}`}" ${b||stuck?'disabled':''}>${esc(ui.draft)}</textarea>${can&&!full?`<label class="sel"><span class="vh">Apply to</span><select id="into"><option value="new">New version</option><option value="change"${into=='change'?' selected':''}>Change ${L[ui.sel]}</option></select></label>`:''}<button class="go ib" aria-label="Design it" ${b||stuck?'disabled':''}>${ico('send')}</button></div></form>`}

/* right-hand panels */
const RAIL=[['content','edit_note','Content'],['checks','fact_check','Checks'],['comments','comment','Comments']];
const err=k=>AI.err&&AI.errK==k?`<p class="err" role="alert">${esc(AI.err)}</p>`:'';
function vSide(){const v=cur(),bad=checks(v).filter(x=>!x.ok).length;
 $('rail').innerHTML=RAIL.map(([k,i,n])=>`<button id="r-${k}" data-a="panel" data-x="${k}" aria-pressed="${ui.panel==k}"><span>${ico(i)}${k=='checks'?badge(bad,'open check'):k=='comments'?badge(openC(v)):''}</span>${n}</button>`).join('');
 document.body.dataset.panel=ui.panel;$('side').hidden=!ui.panel;if(!ui.panel){$('side').innerHTML='';return}
 $('side').innerHTML=`<div class="phd"><h2>${{content:'Content of ',checks:'Checks on ',comments:'Comments on '}[ui.panel]+L[ui.sel]}</h2><button class="ib" id="px" data-a="panel" data-x="${ui.panel}" aria-label="Close panel">${ico('close')}</button></div>${{content:pContent,checks:pChecks,comments:pTalk}[ui.panel](v)}`;
 if(ui.panel=='comments')vTalk();paintPeers()}
function pContent(v){const p='@'+v.id,left=Object.keys(COPY).filter(k=>at(v,k)<0),busy=AI.busy=='fig';
 return`<div class="card">${fld('vname','Version name',p+'/name',v.name,'maxlength="60"')+fld('subj','Subject line',p+'/subject',v.subject,'maxlength="150"',v.id+'/subject')+fld('pre','Preview text',p+'/pre',v.pre,'maxlength="200"',v.id+'/pre')+v.blocks.map((b,j)=>{const c=COPY[b.k],on=c&&ui.blk==b.k,q=p+'/'+b.k,n=BK[b.k].n;
 return`<div class="blk${on?' on':''}"><div class="row"><button class="nm" id="b-${b.k}" ${c?`data-a="blk" data-k="${b.k}" aria-expanded="${!!on}"`:'disabled style="opacity:1" title="Filled in from the order"'}>${n}${badge(openC(v,b.k))} <i data-on="${v.id}/${b.k}"></i></button><button class="ic" id="up-${b.k}" data-a="mv" data-i="${j}" data-d="-1" aria-label="Move ${n} up" ${j?'':'disabled'}>${ico('keyboard_arrow_up')}</button><button class="ic" id="dn-${b.k}" data-a="mv" data-i="${j}" data-d="1" aria-label="Move ${n} down" ${j<v.blocks.length-1?'':'disabled'}>${ico('keyboard_arrow_down')}</button>${NEED.includes(b.k)?'<span class="ic"></span>':`<button class="ic" id="rm-${b.k}" data-a="rm" data-i="${j}" aria-label="Remove ${n}">${ico('close')}</button>`}</div>
 ${on?`${fld('bh','Headline',q+'/head',b.head,'maxlength="120"')}<label class="li"><span>Text</span><textarea id="bb" rows="4" data-p="${q}/body" maxlength="400">${esc(b.body)}</textarea></label>${PROMO[b.k]?`${fld('bc','Button label',q+'/cta',b.cta,'maxlength="40"')}<label class="li"><span>Shown as</span><select id="bs" data-p="${q}/style"><option value="button">Button</option><option value="link"${b.style=='link'?' selected':''}>Text link</option></select></label>`:''}`:''}</div>`}).join('')+(left.length?`<div class="blk"><select id="add" aria-label="Add a block"><option value="">Add a block</option>${left.map(k=>`<option value="${k}">${BK[k].n}</option>`).join('')}</select></div>`:'')}</div>
 <section class="sec"><div class="hd2"><h2>Figma frame for ${L[ui.sel]}</h2></div><div class="card">${fld('fig','Link to the frame',p+'/fig',v.fig,'type="url" inputmode="url" placeholder="https://www.figma.com/design/…" autocomplete="off"')}<div class="btn"><button class="wide" id="figgo" data-a="fig" ${busy?'disabled':''}>${busy?'Reading the frame…':'Bring in this frame'}</button></div></div>
 <p class="foot" id="figmsg" role="status">${esc(AI.figMsg)||'Shows the frame beside the email and copies its wording into this version. You can undo it.'}</p></section>`}
function pChecks(v){const c=checks(v),s=signsOf(v),me=s.find(x=>x.by==(CX.me?.id||'you')),cr=AI.crit[v.id],ok=s.some(x=>x.state=='ok'&&!x.old),no=s.some(x=>x.state=='no'&&!x.old),n=L[ui.sel];
 return[...new Set(c.map(x=>x.g))].map(g=>sec(g,c.filter(x=>x.g==g).sort((a,b)=>a.ok-b.ok).map(x=>`<div class="ck"><svg viewBox="0 -960 960 960" role="img" aria-label="${x.ok?'Passed':'Needs a look'}" fill="var(--${x.ok?'green':'orange'})"><path d="${IC[x.ok?'check_circle':'error']}"/></svg><div><h3>${x.t}</h3>${x.ok?'':`<p>${esc(x.why)}</p><button class="link" data-a="askp" data-x="${x.o}">Ask ${TEAM[x.o].n}, ${TEAM[x.o].r}</button>`}</div></div>`).join(''))).join('')+`
 <section class="sec"><div class="hd2"><h2>Claude’s critique</h2></div>${cr?`<div class="card">${cr.p.map(x=>`<div class="item"><div class="meta">${esc((PARTS(v)[x.block]||{n:'Whole variant'}).n)}</div><p>${esc(x.point)}</p>${why(x.evidence)}</div>`).join('')}</div>${cr.h!==print(v)?'<p class="foot">Written before your latest edits.</p>':''}`:''}
 <button class="wide" id="crit" data-a="crit" style="margin-top:${cr?12:0}px" ${CX.sample&&!AI.busy?'':'disabled'}>${AI.busy=='crit'?`Claude is reading ${n}…`:cr?'Critique again':'Critique '+n}</button>${err('crit')}${CX.sample?'':'<p class="foot">Claude works when this page is open in claude.ai and you are signed in.</p>'}</section>
 ${ui.sel?`<section class="sec"><div class="hd2"><h2>${no?'Changes requested':ok?n+' is approved':n+' is waiting for approval'}</h2></div>${s.length?`<div class="card" style="margin-bottom:12px">${s.map(x=>`<div class="item"><div class="meta">${x.by=='you'?'':face(x.by)}<span class="res">${esc(who(x.by))}</span>${x.state=='ok'?'approved':'asked for changes'}</div>${x.old?'<p>The version has changed since. Review it again.</p>':''}</div>`).join('')}</div>`:''}
 <div class="half"><button id="s-no" class="out" data-a="sign" data-x="no" aria-pressed="${me?.state=='no'&&!me.old}">Ask for changes</button><button id="s-ok" class="go" data-a="sign" data-x="ok" aria-pressed="${me?.state=='ok'&&!me.old}">${me?.state=='ok'&&!me.old?'Approved':'Approve '+n}</button></div>${me&&!me.old?'<button class="link" id="s-un" data-a="sign" data-x="">Withdraw my review</button>':''}</section>`:''}`}
const pTalk=v=>`<div id="talk"></div><form id="cform"><div class="card"><label class="li"><span>About</span><select id="cabout">${opt(PARTS(v),ui.about)}</select></label><label class="li"><span>Comment on ${L[ui.sel]}</span><textarea id="ctext" rows="3" maxlength="1000">${esc(ui.ctext)}</textarea></label></div><button class="go wide" style="margin-top:12px">Add comment</button></form>`;
function vTalk(){const v=cur(),P=PARTS(v),l=COMMENTS.filter(c=>c.v==v.id).sort((a,b)=>a.done-b.done||a.at-b.at);
 $('talk').innerHTML=`<div class="card">${l.map(c=>`<div class="item${c.done?' done':''}"><div class="meta">${c.by&&c.by!='you'?face(c.by):''}<span class="res">${esc(who(c.by))}</span><span>${esc(c.k?P[c.k]?.n||'Removed block':'Whole variant')}</span><span>${new Date(+c.at).toLocaleDateString('en-US',{month:'short',day:'numeric'})}</span></div><p>${esc(c.text)}</p><button class="link" id="cd-${esc(c.id)}" data-a="done" data-x="${esc(c.id)}">${c.done?'Reopen':'Resolve'}</button></div>`).join('')||'<div class="item"><p>No comments yet. Content designers and reviewers can leave them here, and edit the wording themselves under Content.</p></div>'}</div>`}

/* ---------- drawing without interrupting whoever is typing ---------- */
let late={},ptr=false,raf=0;
const typing=el=>{const a=document.activeElement;return el.contains(a)&&a.matches('input,textarea,[contenteditable]')?a:null};
const PAINT={brief:vBrief,tools:vTools,side:vSide,stage:vStage,ask:vAsk};
function paint(id,force){const el=$(id),a=typing(el);
 if(a&&!force){late[id]=1;el.querySelectorAll('[data-p]').forEach(x=>{if(x==a)return;const v=get(x.dataset.p);if(v===undefined)return;if('value'in x){if(x.value!==v)x.value=v}else if(x.textContent!==v)x.textContent=v});if(id=='side'&&ui.panel=='comments')vTalk();return}
 delete late[id];const f=document.activeElement?.id,inside=el.contains(document.activeElement);PAINT[id]();if(inside&&f&&$(f)&&document.activeElement!==$(f))$(f).focus({preventScroll:true})}
function settle(){setTimeout(()=>{if(!ptr)for(const id in late)if(!typing($(id)))paint(id)})}
function bar(){ui.sel=clamp(ui.sel,0,S.variants.length-1)}
function render(){bar();for(const id in PAINT)paint(id,true);hist();here()}
function soft(){if(CX.mode=='wait')return;cancelAnimationFrame(raf);raf=requestAnimationFrame(()=>{if(ptr){for(const id in PAINT)late[id]=1;return}bar();for(const id in PAINT)paint(id);hist()})}

/* a field's address: a plain key, or @variant/field, or @variant/block/field */
function spot(p){if(p[0]!='@')return[S,p];const[i,a,b]=p.slice(1).split('/'),v=S.variants.find(x=>x.id==i);return b?[v?.blocks.find(x=>x.k==a),b]:[v,a]}
const get=p=>{const[o,k]=spot(p);return o?.[k]};
const MAX={head:120,body:400,cta:40};
addEventListener('input',e=>{const t=e.target,p=t.dataset?.p;if(t.id=='aq')ui.draft=t.value;if(t.id=='ctext')ui.ctext=t.value;if(!p||t.tagName=='SELECT')return;const[o,k]=spot(p);if(!o)return;
 mark(p);o[k]='value'in t?t.value:t.textContent.replace(/\s+/g,' ').slice(0,MAX[k]);save();if(p!='hyp')for(const id in PAINT)if(id!='brief'&&(!$(id).contains(t)||id=='side'))paint(id)});
addEventListener('change',e=>{const t=e.target,p=t.dataset.p;
 if(t.id=='cabout')ui.about=t.value;
 else if(t.id=='lang'){ui.lang=t.value;AI.err='';render()}
 else if(t.id=='into'){ui.into=t.value;render()}
 else if(t.id=='add'){if(!t.value)return;mark();const v=cur();v.blocks.splice(BK[t.value].g?at(v,'help'):at(v,'details')+1,0,P(t.value));ui.blk=t.value;save();render()}
 else if(p&&t.tagName=='SELECT'){const[o,k]=spot(p);if(!o)return;mark();o[k]=t.value;save();render()}});
async function ai(k,f){if(AI.busy||!CX.sample)return;AI.busy=k;AI.err='';render();try{await f()}catch(e){AI.err=aiErr(e);AI.errK=k}AI.busy='';soft()}
const pickFirst=()=>{const v=cur();if(!v.blocks.some(b=>b.k==ui.blk&&COPY[b.k]))ui.blk=promos(v)[0]?.k||'help'};
/* a request becomes a new version, or changes the open one; undo takes it back */
function put(nv,into,i,note){mark();if(into=='change'){const t=S.variants[i];Object.assign(t,{name:nv.name,subject:nv.subject||t.subject,pre:nv.pre||t.pre,blocks:nv.blocks});ui.sel=i}else{const b=S.variants[i];S.variants.push({...nv,subject:nv.subject||b.subject,pre:nv.pre||b.pre,id:uid(),fig:''});ui.sel=S.variants.length-1}
 ui.focus=null;ui.show='pair';ui.into='new';pickFirst();AI.done={...note,id:cur().id};save();render()}
function design(q,into){const i=ui.sel,id=cur().id;AI.done=null;ai('ask',async()=>{const r=await askDesign(q,cur()),x=r?.variant;if(!Array.isArray(x?.order))throw{code:'invalid_json'};
 const at=S.variants.findIndex(v=>v.id==id);if(at<0||into=='new'&&S.variants.length>3)throw{code:'invalid_json'};ui.draft='';AI.busy='';put(fromAI(x,S.variants.length),into,at,{why:str(r.why,'Here is the new version.'),ev:r.evidence})})}
const ACT={
 sel(d){ui.sel=+d.i;pickFirst();ui.about='';AI.figMsg='';AI.err='';if(!ui.focus)ui.show='pair';render()},
 open(d){ui.sel=+d.i;ui.focus={c:d.c,w:d.w};ui.panel='content';pickFirst();render();$('stage').scrollTop=0;$('allv').focus({preventScroll:true})},
 unfocus(){ui.focus=null;render();$('stage').scrollTop=0},
 blk(d){ui.blk=ui.blk==d.k?null:d.k;if(ui.blk)ui.about=ui.blk;render()},
 ui(d){ui[d.k]=d.x;render();$(d.k+'-'+d.x)?.focus({preventScroll:true})},
 panel(d){ui.panel=ui.panel==d.x?'':d.x;render();if(!ui.panel)$('r-'+d.x).focus();else $('side').scrollTop=0},
 ctx(){if(!$('ctx').open){$('ctx').showModal();$('ctx').scrollTop=0}},
 ctxx(){$('ctx').close()},
 askp(d){$('ctx').close();ui.panel='comments';ui.about='';ui.ctext=`@${TEAM[d.x].n}: `;render();const t=$('ctext');t.focus();t.setSelectionRange(t.value.length,t.value.length)},
 mv(d){mark();const b=cur().blocks,i=+d.i,j=i+ +d.d;[b[i],b[j]]=[b[j],b[i]];save();render()},
 rm(d){mark();cur().blocks.splice(+d.i,1);pickFirst();save();render()},
 dup(){mark();const c=copy(cur());c.id=uid();c.name=('Copy of '+c.name).slice(0,60);S.variants.push(c);ui.sel=S.variants.length-1;save();render()},
 del(){if(!ui.sel)return;mark();S.variants.splice(ui.sel,1);ui.sel--;pickFirst();save();render()},
 undo(){if(past.length){next.push(toDocs(S));S=fromDocs(past.pop());lastKey='';save();render()}},
 redo(){if(next.length){past.push(toDocs(S));S=fromDocs(next.pop());lastKey='';save();render()}},
 cite(d){mark();S.cites=S.cites.includes(d.x)?S.cites.filter(x=>x!=d.x):[...S.cites,d.x];save();render()},
 ansx(){AI.done=null;paint('ask',true);$('aq').focus()},
 async done(d){await setDone(d.x,!COMMENTS.find(c=>c.id==d.x)?.done);soft()},
 async sign(d){await sign(cur(),d.x);soft()},
 idea(d){const x=IDEAS[+d.i],a=S.variants[0];if(CX.sample){ui.sel=0;design(x.n+'.','new');return}
  put({name:x.name,subject:a.subject,pre:x.pre||a.pre,blocks:x.ks.map(k=>copy(a.blocks.find(b=>b.k==k)||P(k)))},'new',0,{why:x.w,ev:x.ev,demo:true})},
 trans(){const l=LANGS.find(x=>x.k==ui.lang),t=textsOf(cur()).filter(x=>tr(l.k,x)==null);ai('trans',async()=>{const r=await askTranslate(l.n,t);if(!Array.isArray(r)||r.length!=t.length||r.some(x=>typeof x!='string'||!x.trim()))throw{code:'invalid_json'};keepTr(l.k,Object.fromEntries(t.map((x,i)=>[x,r[i].slice(0,800)])))})},
 crit(){const v=cur(),h=print(v);ai('crit',async()=>{const r=await askCritique(v);if(!Array.isArray(r)||!r.length)throw{code:'invalid_json'};AI.crit[v.id]={h,p:r.slice(0,5).map(x=>({block:str(x?.block,''),point:str(x?.point,''),evidence:x?.evidence}))}})},
 async fig(){const v=cur(),id=v.id,url=v.fig,say=t=>{AI.figMsg=t};if(AI.busy)return;
  if(!figRef(url)){say('Paste a link to one frame. In Figma, right-click the frame and choose Copy link to selection.');render();return}
  if(!CX.mcp){say('Open this page in claude.ai with your Figma connector on, then try again.');render();return}
  AI.busy='fig';render();
  try{SHOTS[id]=await figShot(url);ui.focus||={c:ui.app,w:'d'};say('The frame is beside the email.');soft();
   if(CX.sample){try{const r=fromAI(await askFigma(await figText(url)),1),x=S.variants.find(y=>y.id==id);if(x){mark();x.blocks=r.blocks;x.subject=r.subject||x.subject;x.pre=r.pre||x.pre;pickFirst();save();say('The frame is beside the email, and its wording is in this version. Check it before you share.')}}
    catch(e){say('The frame is beside the email, but its wording could not be copied. '+(e?.code in{server_not_connected:1,needs_reauth:1,tool_error:1}?figErr(e):aiErr(e)))}}}
  catch(e){say(figErr(e))}AI.busy='';soft()}};
addEventListener('click',e=>{if(e.target.id=='ctx')return $('ctx').close();const b=e.target.closest('[data-a]');if(b&&!b.disabled)return ACT[b.dataset.a](b.dataset,b);const s=e.target.closest('[data-pick]');
 if(s&&ui.blk!=s.dataset.pick){ui.blk=ui.about=s.dataset.pick;document.querySelectorAll('[data-pick]').forEach(x=>x.classList.toggle('on',x==s));if(!typing($('side')))paint('side')}});
addEventListener('submit',async e=>{e.preventDefault();
 if(e.target.id=='aform'){const q=$('aq').value.trim();if(!q)return $('aq').focus();if(!CX.sample){AI.err='Claude works when this page is open in claude.ai and you are signed in. The suggestions above work here too.';AI.errK='ask';render();return}design(q,S.variants.length>3?'change':ui.sel?ui.into:'new');return}
 if(e.target.id!='cform')return;const text=$('ctext').value.trim();if(!text)return $('ctext').focus();const c={v:cur().id,k:$('cabout').value,text};
 if(await addComment(c)){ui.ctext='';$('ctext').value='';paint('side',true);paint('tools');$('ctext').focus()}});
addEventListener('keydown',e=>{if(e.key!='Enter'||e.isComposing)return;if(e.target.isContentEditable){e.preventDefault();e.target.blur()}else if(e.target.id=='aq'&&!e.shiftKey){e.preventDefault();$('aform').requestSubmit()}});
addEventListener('pointerdown',()=>ptr=true,true);for(const n of['pointerup','pointercancel'])addEventListener(n,()=>{ptr=false;settle()},true);
addEventListener('focusin',here);addEventListener('focusout',()=>{settle();setTimeout(here)});
/* which screen: #lab, or the chat that leads to it */
function route(){const lab=location.hash=='#lab';$('ctx').close();$('chat').hidden=lab;$('lab').hidden=!lab;document.body.dataset.view=lab?'lab':'chat';if(lab)render();else{vChat();scrollTo(0,0)}}
addEventListener('hashchange',route);
const fit=new ResizeObserver(()=>{const w=$('stage').clientWidth;if(w&&w!=stageW&&!typing($('stage')))vStage()});fit.observe($('stage'));
for(const[i,n]of[['back','arrow_back'],['undo','undo'],['redo','redo'],['ctxx','close']])$(i).innerHTML=ico(n);
$('ctxo').innerHTML=ico('description')+'<span>Project context</span>';
$('work').inert=true;hist();route();connect();
