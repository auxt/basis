{
'use strict';
const TOOLS=window.BASIS_TOOLS||{};
const TOPICS=[
 {k:'qm',n:'Quantitative Methods',w:[11,14],s:1,c:'#0a5cff'},
 {k:'ec',n:'Economics',w:[6,9],s:1,c:'#e0a100'},
 {k:'cf',n:'Corporate Finance',w:[6,9],s:1,c:'#8e44ad'},
 {k:'fsa',n:'Financial Statement Analysis',w:[11,14],s:1,c:'#00a05a'},
 {k:'eq',n:'Equities',w:[11,14],s:2,c:'#f07d00'},
 {k:'fi',n:'Fixed Income',w:[11,14],s:2,c:'#0097a7'},
 {k:'dv',n:'Derivatives',w:[6,9],s:2,c:'#e05297'},
 {k:'alt',n:'Alternative Investments',w:[6,9],s:2,c:'#8b5a2b'},
 {k:'pc',n:'Portfolio Construction',w:[8,12],s:2,c:'#5b6b7f'},
 {k:'eth',n:'Ethical and Professional Standards',w:[10,15],s:1,c:'#e6261f'}];
TOPICS.forEach((t,i)=>{t.no=i+1;t.mid=(t.w[0]+t.w[1])/2});
const TK=Object.fromEntries(TOPICS.map(t=>[t.k,t]));
const MODS=TOPICS.flatMap(t=>window.BASIS.mods.filter(m=>m.t===t.k));
const MK=Object.fromEntries(MODS.map(m=>[m.id,m]));
const QS=MODS.flatMap(m=>m.q),QK=Object.fromEntries(QS.map(q=>[q.id,q]));
const TAGS={concept:'Concept gap',formula:'Formula slip',calc:'Calculator slip',misread:'Misread the question',time:'Ran out of time'};
const DAY=864e5,INT=[1,3,7,21];
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt=s=>esc(s).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/\n/g,'<br>');
const pct=x=>x==null?'—':Math.round(x*100)+'%';
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const today=()=>{const d=new Date();return`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`};
const dstr=t=>new Date(t).toLocaleDateString(undefined,{day:'numeric',month:'short',year:'numeric'});
const mmss=ms=>{const s=Math.max(0,Math.round(ms/1000));const h=Math.floor(s/3600),m=Math.floor(s%3600/60);return(h?h+':'+String(m).padStart(2,'0'):m)+':'+String(s%60).padStart(2,'0')};

/* ---------- state ---------- */
const KEY='basis.v1';
const blank=()=>({v:1,q:{},cards:{},tags:[],mocks:[],set:{exam:'',target:70,t:0},mt:{},last:''});
let S=blank();try{const x=JSON.parse(localStorage.getItem(KEY));if(x&&x.v===1)S=Object.assign(blank(),x)}catch(e){}
const dirty=new Set();
function save(k){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}if(k){dirty.add(k);if(k!=='meta')S.mt[k]=Date.now()}queueSync()}
function record(q,ok,ms){const r=S.q[q.id]||{h:'',n:0,last:0,ms:0,box:-1,due:0};r.h=(r.h+(ok?'1':'0')).slice(-5);const w=Math.min(r.n,4);r.ms=Math.round((r.ms*w+ms)/(w+1));r.n++;r.last=Date.now();
 if(!ok){r.box=0;r.due=Date.now()+DAY}else if(r.box>=0){r.box++;if(r.box>=INT.length){r.box=-1;r.due=0}else r.due=Date.now()+INT[r.box]*DAY}
 S.q[q.id]=r;save(q.mod)}
function qScore(r){if(!r||!r.n)return 0;const h=r.h.slice(-3),acc=[...h].filter(x=>x==='1').length/h.length,days=(Date.now()-r.last)/DAY,decay=Math.pow(.5,Math.max(0,days-7)/45);return acc*decay*(r.ms>90000?.85:1)}
function mastery(m){if(!m.q.some(q=>S.q[q.id]))return null;return m.q.reduce((a,q)=>a+qScore(S.q[q.id]),0)/m.q.length}
function topicM(t){const ms=MODS.filter(m=>m.t===t.k);return ms.reduce((a,m)=>a+(mastery(m)||0),0)/ms.length}
function readiness(){const sw=TOPICS.reduce((a,t)=>a+t.mid,0);return TOPICS.reduce((a,t)=>a+t.mid*topicM(t),0)/sw}
const isDue=q=>{const r=S.q[q.id];return r&&r.box>=0&&r.due<=Date.now()};
const dueQs=()=>QS.filter(isDue);
const modDue=m=>m.q.some(isDue);
function weakest(n){return MODS.map(m=>({m,p:TK[m.t].mid*(1-(mastery(m)||0))*(mastery(m)==null?.8:1)})).sort((a,b)=>b.p-a.p).slice(0,n).map(x=>x.m)}
function nextMod(){if(S.last&&MK[S.last]){const m=MK[S.last],mm=mastery(m);if(mm==null||mm<.75)return m}return MODS.find(m=>mastery(m)==null)||weakest(1)[0]}
function daysLeft(){if(!S.set.exam)return null;const[y,mo,d]=S.set.exam.split('-').map(Number);const ex=new Date(y,mo-1,d),n=new Date();n.setHours(0,0,0,0);return Math.round((ex-n)/DAY)}

/* ---------- cloud sync (artifact db) and Claude tutor ---------- */
let DB=null,COL=null,SAMPLE=null,DL=null,syncT=0,busy=false;
const cloud=t=>{const e=$('#cloud');if(e)e.textContent=t};
function mergeDoc(d){if(!d||!d.k)return false;let changed=false;
 if(d.k==='meta'){if(d.set&&(d.set.t||0)>(S.set.t||0)){S.set=d.set;changed=true}
  const ids=new Set(S.mocks.map(x=>x.id));(d.mocks||[]).forEach(x=>{if(!ids.has(x.id)){S.mocks.push(x);changed=true}});S.mocks.sort((a,b)=>a.t-b.t);S.mocks=S.mocks.slice(-40);
  const tids=new Set(S.tags.map(x=>x.id));(d.tags||[]).forEach(x=>{if(!tids.has(x.id)){S.tags.push(x);changed=true}});S.tags.sort((a,b)=>a.t-b.t);S.tags=S.tags.slice(-400);
  if(d.last&&(d.lt||0)>(S.lt||0)){S.last=d.last;S.lt=d.lt}return changed}
 Object.entries(d.q||{}).forEach(([id,r])=>{const l=S.q[id];if(!l||r.last>l.last){S.q[id]=r;changed=true}});
 if((d.c||0)>(S.cards[d.k]||0)){S.cards[d.k]=d.c;changed=true}return changed}
function docFor(k){if(k==='meta')return{k,set:S.set,mocks:S.mocks.slice(-40),tags:S.tags.slice(-400),last:S.last,lt:S.lt||0,t:Date.now()};const m=MK[k];const q={};m.q.forEach(x=>{if(S.q[x.id])q[x.id]=S.q[x.id]});return{k,q,c:S.cards[k]||0,t:Date.now()}}
function queueSync(){if(!COL)return;clearTimeout(syncT);syncT=setTimeout(push,1500)}
async function push(){if(!COL||busy)return;busy=true;cloud('Syncing…');try{for(const k of[...dirty]){dirty.delete(k);try{const ref=COL.doc(k);const cur=await ref.get();if(cur&&cur.exists)mergeDoc(cur.data());await ref.set(docFor(k))}catch(e){dirty.add(k);throw e}}cloud('Synced across your devices')}catch(e){cloud('Sync paused — saved on this device');setTimeout(queueSync,15000)}busy=false;if(dirty.size)queueSync()}
async function initCloud(){if(!(window.claude&&window.claude.use))return;
 claude.use('sample').then(s=>{if(s){SAMPLE=s;document.body.classList.add('has-ai')}}).catch(()=>{});
 claude.use('downloads').then(d=>{if(d)DL=d}).catch(()=>{});
 try{const[db,user]=await Promise.all([claude.use('db'),claude.use('user')]);if(!db||!user)return;const id=await user.id();if(!id)return;
  const col=db.collection('data/users/'+id);cloud('Connecting…');const timer=setTimeout(()=>cloud('Saved on this device'),10000);
  const snap=await col.get();clearTimeout(timer);let ch=false;(snap.docs||[]).forEach(d=>{if(mergeDoc(d.data()))ch=true});
  if(snap.metadata&&snap.metadata.fromCache&&!(snap.docs||[]).length){cloud('Saved on this device');return}
  COL=col;try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}
  const have=new Map((snap.docs||[]).map(d=>{const x=d.data();return[x.k,x]}));
  MODS.forEach(m=>{const loc=m.q.some(q=>S.q[q.id]);if(!loc)return;const c=have.get(m.id);if(!c||m.q.some(q=>S.q[q.id]&&(!c.q||!c.q[q.id]||c.q[q.id].last<S.q[q.id].last)))dirty.add(m.id)});
  dirty.add('meta');cloud('Synced across your devices');if(ch)route();queueSync()}catch(e){cloud('Saved on this device')}}
async function askClaude(prompt,box){if(!SAMPLE)return;box.classList.add('show');box.textContent='Thinking…';
 try{const res=await SAMPLE(prompt,{modelTier:'quick',onText:({text})=>{box.textContent=text}});box.textContent=res.text}catch(e){box.textContent=e&&e.code==='rate_limited'?'Claude is busy — try again in a minute.':'Claude could not answer right now.'}}
async function download(name,data,type){try{if(DL){await DL.save({filename:name,data});return true}}catch(e){return false}
 try{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([data],{type}));a.download=name;document.body.append(a);a.click();a.remove();return true}catch(e){return false}}

/* ---------- shared pieces ---------- */
const main=()=>$('#main');
let KEYH=null;document.addEventListener('keydown',e=>{if(KEYH&&!/INPUT|SELECT|TEXTAREA/.test(e.target.tagName))KEYH(e)});
let TICK=null;const stopTick=()=>{clearInterval(TICK);TICK=null};
function station(m,cur){const mm=mastery(m)||0,t=TK[m.t];return`<a class="st${modDue(m)?' due':''}${cur?' here':''}" href="#m-${m.id}" style="--c:${t.c};--m:${Math.round(mm*360)}deg" title="${m.i}. ${esc(m.n)} — ${mastery(m)==null?'not started':pct(mm)+' mastered'}"><span></span><em style="font-style:normal">${m.i}</em></a>`}
function lineRow(t,cur){const ms=MODS.filter(m=>m.t===t.k),tm=topicM(t);return`<div class="lrow" style="--c:${t.c}"><a class="lname" href="#t-${t.k}"><i>${t.no}</i><span><b>${esc(t.n)}</b><span>${t.w[0]}–${t.w[1]}% · ${ms.length} modules · ${pct(tm)}</span></span></a><div class="scroll"><div class="track" style="min-width:${ms.length*36}px"><i class="rail"></i>${ms.map(m=>station(m,m.id===cur)).join('')}</div></div></div>`}
function mItem(m){const mm=mastery(m),t=TK[m.t],seen=m.q.filter(q=>S.q[q.id]).length;return`<a class="mitem" href="#m-${m.id}" style="--c:${t.c};--m:${Math.round((mm||0)*360)}deg"><span class="no"><em>${m.i}</em></span><span><b>${esc(m.n)}</b><small>${seen}/${m.q.length} questions tried${m.tool&&TOOLS[m.tool]?' · tool: '+esc(TOOLS[m.tool].n):''}${modDue(m)?' · review due':''}</small></span><span class="bar"><i style="width:${Math.round((mm||0)*100)}%"></i></span></a>`}

/* ---------- question runner (practice) ---------- */
function runPractice(host,qs,title,onDone){stopTick();let i=0;const res=[];const items=qs.map(q=>({q,perm:shuffle([0,1,2])}));let t0=0,answered=false;
 function show(){answered=false;const{q,perm}=items[i],m=MK[q.mod],t=TK[q.t];host.style.setProperty('--c',t.c);t0=Date.now();
  host.innerHTML=`<div class="runner"><div class="rhead"><span>${esc(title)}</span><span>Question ${i+1} of ${items.length} · <a href="#m-${m.id}">${esc(t.n)} ${m.i}</a></span><span class="timer" id="tm">0:00</span></div><p class="stem">${fmt(q.stem)}</p><div class="choices">${perm.map((ci,k)=>`<button class="choice" data-k="${k}"><b>${'ABC'[k]}</b><span>${fmt(q.ch[ci])}</span></button>`).join('')}</div><div id="fbk"></div><p class="small mute noprint">Keys: 1–3 or A–C to answer, Enter for next.</p></div>`;
  stopTick();TICK=setInterval(()=>{const e=host.querySelector('#tm');if(!e)return stopTick();const ms=Date.now()-t0;e.textContent=mmss(ms);e.classList.toggle('slow',ms>90000)},500)}
 function answer(k){if(answered)return;answered=true;stopTick();const{q,perm}=items[i],ms=Date.now()-t0,ok=perm[k]===q.a;record(q,ok,ms);res.push({q,ok,ms});
  host.querySelectorAll('.choice').forEach((b,j)=>{b.disabled=true;if(perm[j]===q.a)b.classList.add('right');else if(j===k)b.classList.add('wrong')});
  const fb=host.querySelector('#fbk');fb.innerHTML=`<div class="fb"><div class="v ${ok?'ok':'no'}">${ok?'Correct':'Not quite — the answer is '+'ABC'[perm.indexOf(q.a)]}</div><p style="margin:0">${fmt(q.ex)}</p>${ok?'':`<div class="tags" id="tg"><span class="small mute" style="align-self:center">Why did you miss it?</span>${Object.entries(TAGS).map(([k2,l])=>`<button data-tag="${k2}">${l}</button>`).join('')}</div>`}<div class="row" style="margin-top:12px"><button class="btn ghost needai" id="ask">Ask Claude to explain differently</button></div><div class="ai" id="aibox"></div></div><button class="btn primary" id="nx">${i+1<items.length?'Next question':'See results'}</button>`;
  const nx=fb.querySelector('#nx');nx.focus({preventScroll:true});nx.onclick=next;
  const tg=fb.querySelector('#tg');if(tg)tg.onclick=e=>{const tag=e.target.dataset.tag;if(!tag)return;tg.querySelectorAll('button').forEach(b=>b.classList.toggle('on',b===e.target));S.tags=S.tags.filter(x=>!(x.q===q.id&&Date.now()-x.t<6e5));S.tags.push({id:Date.now().toString(36)+Math.random().toString(36).slice(2,6),q:q.id,mod:q.mod,tag,t:Date.now()});save('meta')};
  fb.querySelector('#ask').onclick=()=>askClaude(`You are a patient CFA Level I tutor. A candidate answered this practice question.\n\nQuestion: ${q.stem}\nChoices: A) ${q.ch[perm[0]]} B) ${q.ch[perm[1]]} C) ${q.ch[perm[2]]}\nCorrect answer: ${'ABC'[perm.indexOf(q.a)]}) ${q.ch[q.a]}\nCandidate chose: ${'ABC'[k]}) ${q.ch[perm[k]]}\nReference explanation: ${q.ex}\n\nExplain the idea in a different way from the reference, in under 140 words of plain text, no markdown. ${ok?'Reinforce why the answer is right and name the most tempting wrong choice and its trap.':'Say exactly what misconception leads to the chosen answer, then show the correct reasoning step by step.'}`,fb.querySelector('#aibox'))}
 function next(){if(!answered)return;i++;if(i<items.length)show();else end()}
 function end(){KEYH=null;const c=res.filter(x=>x.ok).length,tt=res.reduce((a,x)=>a+x.ms,0),miss=res.filter(x=>!x.ok).map(x=>x.q);
  host.innerHTML=`<div class="runner"><h2>${c} of ${res.length} correct</h2><p class="mute">Average ${mmss(tt/res.length)} per question against the exam pace of 1:30.${miss.length?' Missed questions return in your review queue tomorrow.':''}</p><table><tr><th>#</th><th>Module</th><th>Result</th><th class="n">Time</th></tr>${res.map((x,j)=>`<tr><td>${j+1}</td><td><a href="#m-${x.q.mod}">${esc(TK[x.q.t].n)} ${MK[x.q.mod].i}</a></td><td style="color:var(--${x.ok?'ok':'bad'});font-weight:700">${x.ok?'Correct':'Missed'}</td><td class="n">${mmss(x.ms)}</td></tr>`).join('')}</table><div class="row" style="margin-top:16px">${miss.length?'<button class="btn primary" id="rm">Retry the missed ones</button>':''}<button class="btn" id="dn">Done</button></div></div>`;
  const rm=host.querySelector('#rm');if(rm)rm.onclick=()=>runPractice(host,miss,title+' — retry',onDone);host.querySelector('#dn').onclick=()=>onDone?onDone():route()}
 host.onclick=e=>{const b=e.target.closest('.choice');if(b&&!b.disabled)answer(+b.dataset.k)};
 KEYH=e=>{const k={1:0,2:1,3:2,a:0,b:1,c:2}[e.key.toLowerCase()];if(k!=null&&!answered){answer(k);e.preventDefault()}else if(e.key==='Enter'&&answered){next();e.preventDefault()}};
 show()}

/* ---------- views ---------- */
function setNav(h){document.querySelectorAll('#nav a').forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+h))}
function viewMap(){setNav('map');const dl=daysLeft(),nm=nextMod(),due=dueQs().length,started=MODS.filter(m=>mastery(m)!=null).length,wk=weakest(5);
 main().innerHTML=`<section class="band"><div class="wrap">
 <div class="stats"><div class="stat"><b>${pct(readiness())}</b><span>exam readiness, weighted by topic</span></div><div class="stat"><b>${dl==null?'—':dl}</b><span>${dl==null?'<a href="#setup">set your exam date</a>':'days to your exam'}</span></div><div class="stat"><b>${due}</b><span>questions due for review</span></div><div class="stat"><b>${started}<span style="font-size:.5em;color:var(--mute)">/${MODS.length}</span></b><span>modules started</span></div></div>
 <h1 class="h1">Your Level I network</h1>
 <div class="net">${TOPICS.map(t=>lineRow(t,nm&&nm.id)).join('')}</div>
 <div class="legend"><span><span class="st" style="--c:var(--mute);--m:0deg"><span></span></span> not started</span><span><span class="st" style="--c:var(--mute);--m:180deg"><span></span></span> half mastered</span><span><span class="st" style="--c:var(--mute);--m:360deg"><span></span></span> mastered</span><span><span class="st due" style="--c:var(--mute);--m:0deg"><span></span></span> review due</span><span>Lines run in the order of the official topic outline; weights are the 2027 ranges.</span></div>
 </div></section>
 <section class="band" style="padding-top:0"><div class="wrap grid2">
 <div><h2>Next stop</h2>${nm?`<p><b>${esc(TK[nm.t].n)} ${nm.i}:</b> ${esc(nm.n)}</p><div class="row"><a class="btn primary" href="#m-${nm.id}">Continue</a>${due?`<a class="btn" href="#review">Review ${due} due</a>`:''}<button class="btn ghost" data-act="weak">Fix my weakest — 20 min</button></div>`:''}</div>
 <div><h2>Weakest heavy modules</h2><div class="mlist">${wk.map(mItem).join('')}</div></div></div></section>`}
function viewTopic(k){const t=TK[k];if(!t)return viewMap();setNav('');const ms=MODS.filter(m=>m.t===k);
 main().innerHTML=`<section class="band lhead" style="--c:${t.c}"><div class="wrap"><div class="crumb"><a href="#map">Network</a> · Line ${t.no}</div><h1 class="h1">${esc(t.n)}</h1><p class="mute">${t.w[0]}–${t.w[1]}% of the exam · exam session ${t.s} · ${ms.length} modules · ${ms.reduce((a,m)=>a+m.q.length,0)} questions · ${pct(topicM(t))} mastered</p>
 <div class="scroll" style="margin:12px 0 18px"><div class="track" style="min-width:${ms.length*36}px;--c:${t.c}"><i class="rail"></i>${ms.map(m=>station(m)).join('')}</div></div>
 <div class="row"><button class="btn primary" data-act="tprac" data-t="${k}">Practise 10 mixed questions</button><a class="btn ghost" href="#formulas" data-scroll="f-${k}">Formula sheet</a></div>
 <div id="trun" style="margin-top:18px"></div>
 <div class="mlist" style="margin-top:10px">${ms.map(mItem).join('')}</div></div></section>`}
let MSTEP={};
function viewModule(id){const m=MK[id];if(!m)return viewMap();setNav('');S.last=id;S.lt=Date.now();save();const t=TK[m.t],ms=MODS.filter(x=>x.t===m.t),idx=MODS.indexOf(m),hasTool=m.tool&&TOOLS[m.tool];
 const XX=(window.BASIS.xs||{})[id]||{};const steps=[['learn','Learn'],...(XX.an&&window.BASIS_ANIM?[['watch','Watch']]:[]),...(XX.ex?[['example','Example']]:[]),...(hasTool?[['explore','Explore']]:[]),['formulas','Formulas'],['practise','Practise']];let step=MSTEP[id]||'learn';if(!steps.some(s=>s[0]===step))step='learn';
 const mm=mastery(m);
 main().innerHTML=`<section class="band lhead" style="--c:${t.c}"><div class="wrap"><div class="crumb"><a href="#map">Network</a> · <a href="#t-${t.k}">${esc(t.n)}</a> · Module ${m.i} of ${ms.length}</div><h1 class="h1">${esc(m.n)}</h1><p class="mute">${mm==null?'Not started':pct(mm)+' mastered'} · ${m.cards.length} cards${XX.an?' · animation':''}${XX.ex?' · worked example':''} · ${m.q.length} questions${modDue(m)?' · review due':''}</p>
 <div class="steps" role="tablist">${steps.map(([k,l])=>`<button role="tab" data-step="${k}" class="${k===step?'on':''}"><span>${l}</span></button>`).join('')}</div></div></section>
 <section class="band" style="--c:${t.c};padding-top:8px"><div class="wrap" id="stepbody"></div>
 <div class="wrap row" style="justify-content:space-between;margin-top:28px">${idx>0?`<a class="btn ghost" href="#m-${MODS[idx-1].id}">← ${esc(TK[MODS[idx-1].t].n)} ${MODS[idx-1].i}</a>`:'<span></span>'}${idx<MODS.length-1?`<a class="btn ghost" href="#m-${MODS[idx+1].id}">${esc(TK[MODS[idx+1].t].n)} ${MODS[idx+1].i} →</a>`:''}</div></section>`;
 main().querySelector('.steps').onclick=e=>{const b=e.target.closest('[data-step]');if(!b)return;MSTEP[id]=b.dataset.step;main().querySelectorAll('.steps button').forEach(x=>x.classList.toggle('on',x===b));renderStep(m,b.dataset.step,steps)};
 renderStep(m,step,steps)}
function renderStep(m,step,steps){const host=$('#stepbody');stopTick();KEYH=null;host.onclick=null;const go=s=>{MSTEP[m.id]=s;main().querySelectorAll('.steps button').forEach(x=>x.classList.toggle('on',x.dataset.step===s));renderStep(m,s,steps);host.scrollIntoView({block:'start',behavior:'smooth'})};
 const nextStep=steps[steps.findIndex(s=>s[0]===step)+1];
 if(step==='learn'){let i=Math.min(S.cards[m.id]||0,m.cards.length-1);if(i<0)i=0;
  const draw=()=>{const[h,b]=m.cards[i];host.innerHTML=`<div class="card"><p class="small mute" style="margin-bottom:6px">Card ${i+1} of ${m.cards.length}</p><h3>${fmt(h)}</h3>${b.split('\n\n').map(p=>`<p>${fmt(p)}</p>`).join('')}</div><div class="dots">${m.cards.map((_,k)=>`<i class="${k<=i?'on':''}"></i>`).join('')}</div><div class="row"><button class="btn" id="pv" ${i?'':'disabled'}>Previous</button>${i<m.cards.length-1?'<button class="btn primary" id="nv">Next card</button>':`<button class="btn primary" id="nv">${nextStep?'Go to '+nextStep[1]:'Done'}</button>`}</div>
   <div class="needai" style="margin-top:22px;display:none;flex-direction:column;gap:8px;max-width:760px"><label class="small" for="aq"><b>Ask Claude about this module</b></label><div class="row"><input class="inp" id="aq" placeholder="For example: why does duration fall as the coupon rises?" style="flex:1;min-width:220px"><button class="btn" id="ab">Ask</button></div><div class="ai" id="aibox"></div></div>`;
   const nd=host.querySelector('.needai');if(SAMPLE)nd.style.display='flex';
   host.querySelector('#pv').onclick=()=>{i--;draw()};host.querySelector('#nv').onclick=()=>{if(i<m.cards.length-1){i++;if(i>(S.cards[m.id]||0)){S.cards[m.id]=i;save(m.id)}draw()}else{S.cards[m.id]=m.cards.length;save(m.id);nextStep?go(nextStep[0]):route()}};
   const ab=host.querySelector('#ab');ab.onclick=()=>{const qq=host.querySelector('#aq').value.trim();if(!qq)return;askClaude(`You are a concise CFA Level I tutor. The candidate is studying the module "${m.n}" (${TK[m.t].n}). Lesson notes:\n${m.cards.map(c=>c[0]+': '+c[1]).join('\n')}\nFormulas: ${m.f.join('; ')}\n\nQuestion: ${qq}\n\nAnswer in under 160 words of plain text, no markdown. Use a small numeric example if it helps. If the question is outside Level I scope, say so briefly.`,host.querySelector('#aibox'))};
   KEYH=e=>{if(e.key==='ArrowRight')host.querySelector('#nv').click();if(e.key==='ArrowLeft'&&i)host.querySelector('#pv').click()}};
  draw()}
 else if(step==='watch'){const X=window.BASIS.xs[m.id];host.innerHTML=`<h2>${esc(X.an.title||'See it move')}</h2>`;try{window.BASIS_ANIM.play(host,X.an)}catch(e){host.innerHTML+='<p class="mute">This animation could not start.</p>'}const b=document.createElement('div');b.className='row';b.style.marginTop='14px';b.innerHTML=`<button class="btn primary">Go to ${nextStep[1]}</button>`;b.firstChild.onclick=()=>go(nextStep[0]);host.append(b)}
 else if(step==='example'){const X=window.BASIS.xs[m.id],[ti,sc,st,ans,tk,keys]=X.ex;let k=0;
  host.innerHTML=`<h2>Worked example: ${fmt(ti)}</h2><div class="scen">${fmt(sc)}</div><ol class="wsteps" id="ws"></ol><div id="wsend"></div><div class="row noprint" id="wsbtn" style="margin-top:14px"><button class="btn primary" id="wn">Show the first step</button><button class="btn ghost" id="wa">Show the full solution</button></div>${X.rw&&X.rw.length?`<h2 style="margin-top:34px">In the real world</h2><div class="rw">${X.rw.map(([h,b])=>`<div><h3>${fmt(h)}</h3><p style="margin:0">${fmt(b)}</p></div>`).join('')}</div>`:''}<div class="row" style="margin-top:22px"><button class="btn primary" id="gx">Go to ${nextStep[1]}</button></div>`;
  const ws=host.querySelector('#ws'),add=()=>{const[l,tx,c]=st[k];const li=document.createElement('li');li.innerHTML=`<div><b>${fmt(l)}</b>${tx?`<span>${fmt(tx)}</span>`:''}${c?`<div class="calc">${fmt(c)}</div>`:''}</div>`;ws.append(li);k++;if(k>=st.length){host.querySelector('#wsbtn').remove();host.querySelector('#wsend').innerHTML=`<div class="ans"><b>Answer:</b> ${fmt(ans)}</div>${tk?`<p style="max-width:72ch">${fmt(tk)}</p>`:''}${keys?`<div class="kbd" style="max-width:820px">${fmt(keys)}</div>`:''}`}else host.querySelector('#wn').textContent='Show the next step'};
  host.querySelector('#wn').onclick=add;host.querySelector('#wa').onclick=()=>{while(k<st.length)add()};host.querySelector('#gx').onclick=()=>go(nextStep[0]);
  KEYH=e=>{if(e.key==='ArrowRight'&&k<st.length){add();e.preventDefault()}}}
 else if(step==='explore'){const tl=TOOLS[m.tool];host.innerHTML=`<h2>${esc(tl.n)}</h2>`;try{tl.run(host)}catch(e){host.innerHTML+='<p class="mute">This tool could not start.</p>'}
  const sw=tl.sweep&&host.querySelector(`input[type=range][data-k="${tl.sweep}"]`);if(sw){const pb=document.createElement('button');pb.className='btn ghost noprint';pb.style.marginBottom='12px';pb.textContent='Play: sweep '+(sw.getAttribute('aria-label')||'the key input').toLowerCase();let anim=null;pb.onclick=()=>{if(anim){cancelAnimationFrame(anim);anim=null;pb.textContent='Play: sweep '+(sw.getAttribute('aria-label')||'').toLowerCase();return}const lo=+sw.min,hi=+sw.max,st0=+sw.step||1,orig=+sw.value,t0=performance.now(),D=7000;pb.textContent='Stop';const f=ts=>{if(!sw.isConnected)return;const u=((ts-t0)%D)/D,ph=u<.5?u*2:2-u*2,val=Math.round((lo+(hi-lo)*ph)/st0)*st0;sw.value=+val.toFixed(6);sw.dispatchEvent(new Event('input',{bubbles:true}));if(ts-t0<D*2)anim=requestAnimationFrame(f);else{sw.value=orig;sw.dispatchEvent(new Event('input',{bubbles:true}));anim=null;pb.textContent='Play: sweep '+(sw.getAttribute('aria-label')||'').toLowerCase()}};anim=requestAnimationFrame(f)};host.querySelector('h2').after(pb)}
  if(m.tool==='statements'){const pb=document.createElement('button');pb.className='btn ghost noprint';pb.style.marginBottom='12px';pb.textContent='Play all transactions';pb.onclick=()=>{const bs=[...host.querySelectorAll('.tool ~ * .btn, .row .btn')].filter(x=>x.textContent!=='Reset'&&x!==pb&&!/Go to/.test(x.textContent));const rs=[...host.querySelectorAll('.btn')].find(x=>x.textContent==='Reset');if(rs)rs.click();bs.forEach((x,i)=>setTimeout(()=>{if(x.isConnected)x.click()},700*(i+1)))};host.querySelector('h2').after(pb)}const b=document.createElement('div');b.className='row';b.style.marginTop='18px';b.innerHTML=`<button class="btn primary">Go to ${nextStep?nextStep[1]:'practice'}</button>`;b.firstChild.onclick=()=>go(nextStep?nextStep[0]:'practise');host.append(b)}
 else if(step==='formulas'){host.innerHTML=`<h2>Formula and definition sheet</h2><ul class="flist">${m.f.map(f=>`<li>${fmt(f)}</li>`).join('')}</ul><div class="row" style="margin-top:18px"><button class="btn primary" id="gp">Go to Practise</button></div>`;host.querySelector('#gp').onclick=()=>go('practise')}
 else{const st=m.q.map(q=>S.q[q.id]);host.innerHTML=`<h2>Practise</h2><p class="mute">${m.q.length} exam-style questions with three choices. Aim for about 90 seconds each.</p><div class="qgrid">${m.q.map((q,k)=>{const r=st[k];return`<button title="${r?(r.h.slice(-1)==='1'?'last answer correct':'last answer missed'):'not tried'}" style="${r?`border:2px solid var(--${r.h.slice(-1)==='1'?'ok':'bad'})`:''}">${k+1}</button>`}).join('')}</div><div class="row"><button class="btn primary" id="go">Start ${m.q.length} questions</button>${st.some(r=>r&&r.h.slice(-1)==='0')?'<button class="btn" id="gm">Retry the ones I missed</button>':''}</div><div id="run" style="margin-top:20px"></div>`;
  const run=host.querySelector('#run'),done=()=>viewModule(m.id);host.querySelector('#go').onclick=()=>{host.querySelector('.row').remove();runPractice(run,shuffle(m.q),m.n,done)};const gm=host.querySelector('#gm');if(gm)gm.onclick=()=>{host.querySelector('.row').remove();runPractice(run,m.q.filter(q=>S.q[q.id]&&S.q[q.id].h.slice(-1)==='0'),m.n+' — missed',done)}}}
function viewReview(){setNav('review');const due=dueQs(),soon=QS.filter(q=>{const r=S.q[q.id];return r&&r.box>=0&&r.due>Date.now()}).length,wk=weakest(8);
 main().innerHTML=`<section class="band"><div class="wrap"><h1 class="h1">Review</h1><p class="mute">Missed questions come back after 1, 3, 7 and 21 days. Answer one correctly at each step and it leaves the queue.</p>
 <div class="stats"><div class="stat"><b>${due.length}</b><span>due now</span></div><div class="stat"><b>${soon}</b><span>scheduled later</span></div></div>
 <div class="row"><button class="btn primary" data-act="rev" ${due.length?'':'disabled'}>Review ${Math.min(20,due.length)} due questions</button><button class="btn" data-act="weak">Fix my weakest — 20 min</button></div><div id="rrun" style="margin-top:20px"></div>
 <h2 style="margin-top:30px">Weak spots by exam impact</h2><p class="mute small">Ranked by topic weight × how much of the module is not yet mastered.</p><div class="mlist">${wk.map(mItem).join('')}</div></div></section>`}
function weakSession(host){const ms=weakest(4);let qs=[];ms.forEach(m=>{const pool=shuffle(m.q).sort((a,b)=>qScore(S.q[a.id])-qScore(S.q[b.id]));qs.push(...pool.slice(0,4))});qs=shuffle(qs).slice(0,13);runPractice(host,qs,'Fix my weakest',()=>route())}

/* ---------- mock exam ---------- */
function mockPick(n,sess){const ts=TOPICS.filter(t=>!sess||t.s===sess),sw=ts.reduce((a,t)=>a+t.mid,0);let alloc=ts.map(t=>({t,x:n*t.mid/sw}));alloc.forEach(a=>a.n=Math.floor(a.x));let left=n-alloc.reduce((a,b)=>a+b.n,0);[...alloc].sort((a,b)=>(b.x-b.n)-(a.x-a.n)).slice(0,left).forEach(a=>a.n++);
 const out=[];alloc.forEach(a=>{const pool=QS.filter(q=>q.t===a.t.k);const pick=shuffle(pool).sort((x,y)=>(S.q[x.id]?1:0)-(S.q[y.id]?1:0)).slice(0,a.n);out.push(...pick)});return shuffle(out)}
function viewMock(){setNav('mock');const tg=S.set.target||70;
 main().innerHTML=`<section class="band"><div class="wrap"><h1 class="h1">Mock exam</h1><p class="mute">Questions are drawn in proportion to the 2027 topic weights, timed at the exam pace of 90 seconds each. No feedback until you submit. Unseen questions are drawn first.</p>
 <div class="grid2" style="margin-top:10px">${[['full',180,'Full exam','Two sessions of 90 questions, 2 h 15 min each, with a break between.'],['s1',90,'Session 1','Ethics, Quantitative Methods, Economics, Financial Statement Analysis, Corporate Finance.'],['s2',90,'Session 2','Equities, Fixed Income, Derivatives, Alternative Investments, Portfolio Construction.'],['q',45,'Quarter mock','45 mixed questions in 67 minutes.']].map(([k,n,l,d])=>`<div class="card" style="min-height:0"><h3>${l} · ${n} questions</h3><p class="small mute">${d}</p><button class="btn primary" data-act="mock" data-k="${k}">Start</button></div>`).join('')}</div>
 <h2 style="margin-top:30px">Past mocks</h2>${S.mocks.length?`<div class="scroll"><table><tr><th>Date</th><th>Mock</th><th class="n">Score</th><th>vs your ${tg}% target</th></tr>${[...S.mocks].reverse().map(x=>`<tr><td>${dstr(x.t)}</td><td>${esc(x.l)}</td><td class="n">${Math.round(x.c/x.n*100)}%</td><td style="color:var(--${x.c/x.n*100>=tg?'ok':'bad'});font-weight:700">${x.c/x.n*100>=tg?'Above':'Below'}</td></tr>`).join('')}</table></div>`:'<p class="mute">None yet.</p>'}</div></section>`}
function runMock(kind){const cfg={full:[[1,90],[2,90]],s1:[[1,90]],s2:[[2,90]],q:[[0,45]]}[kind],label={full:'Full exam',s1:'Session 1',s2:'Session 2',q:'Quarter mock'}[kind];
 const sessions=cfg.map(([s,n])=>mockPick(n,s||0).map(q=>({q,perm:shuffle([0,1,2]),a:null,f:false,ms:0})));let si=0,i=0,tEnd=0,tq=0;const host=main();setNav('mock');
 function startSession(){i=0;tEnd=Date.now()+sessions[si].length*90000;tq=Date.now();draw();stopTick();TICK=setInterval(()=>{const e=$('#mt');if(!e)return stopTick();const left=tEnd-Date.now();e.textContent=mmss(left)+' left';e.classList.toggle('slow',left<600000);if(left<=0){stopTick();finishSession()}},1000)}
 function track(){const it=sessions[si][i];it.ms+=Date.now()-tq;tq=Date.now()}
 function draw(){const it=sessions[si][i],q=it.q,ss=sessions[si];host.style.setProperty('--c',TK[q.t].c);
  host.innerHTML=`<section class="band"><div class="wrap runner"><div class="rhead"><span>${label}${sessions.length>1?' · session '+(si+1)+' of 2':''}</span><span>Question ${i+1} of ${ss.length} · ${ss.filter(x=>x.a!=null).length} answered</span><span class="timer" id="mt">${mmss(tEnd-Date.now())} left</span></div>
  <p class="stem">${fmt(q.stem)}</p><div class="choices">${it.perm.map((ci,k)=>`<button class="choice${it.a===k?' sel':''}" data-k="${k}"><b>${'ABC'[k]}</b><span>${fmt(q.ch[ci])}</span></button>`).join('')}</div>
  <div class="row"><button class="btn" data-m="prev" ${i?'':'disabled'}>Previous</button><button class="btn ${it.f?'primary':'ghost'}" data-m="flag">${it.f?'Flagged':'Flag for review'}</button><button class="btn primary" data-m="next">${i<ss.length-1?'Next':'Review and submit'}</button></div>
  <details style="margin-top:18px"><summary class="small" style="cursor:pointer;min-height:44px;display:flex;align-items:center">Jump to a question (grey = answered, amber = flagged)</summary><div class="qgrid">${ss.map((x,k)=>`<button data-j="${k}" class="${x.a!=null?'a':''} ${x.f?'f':''} ${k===i?'cur':''}">${k+1}</button>`).join('')}</div></details>
  <div class="row" style="margin-top:14px"><button class="btn ghost" data-m="submit">Submit this session now</button></div></div></section>`}
 function finishSession(){track();stopTick();if(si<sessions.length-1){si++;KEYH=null;host.innerHTML=`<section class="band"><div class="wrap"><h1 class="h1">Session 1 complete</h1><p class="mute">Take your optional break. The exam gives about 30 minutes. Session 2 starts its own 2 h 15 min clock when you press start.</p><button class="btn primary" id="s2">Start session 2</button></div></section>`;$('#s2').onclick=()=>{bindKeys();startSession()};return}report()}
 function report(){KEYH=null;const all=sessions.flat(),by={};let c=0;all.forEach(x=>{const ok=x.a!=null&&x.perm[x.a]===x.q.a;if(ok)c++;(by[x.q.t]=by[x.q.t]||[0,0]);by[x.q.t][1]++;if(ok)by[x.q.t][0]++;if(x.a!=null)record(x.q,ok,Math.max(1000,x.ms))});
  const tg=S.set.target||70;S.mocks.push({id:Date.now().toString(36),t:Date.now(),l:label,n:all.length,c,by});S.mocks=S.mocks.slice(-40);save('meta');
  host.innerHTML=`<section class="band"><div class="wrap"><h1 class="h1">${label}: ${Math.round(c/all.length*100)}%</h1><p class="mute">${c} of ${all.length} correct · your target ${tg}%. CFA Institute does not publish the pass mark; the target is your own.</p>
  <h2>By topic</h2><div style="display:grid;gap:10px;max-width:760px">${TOPICS.filter(t=>by[t.k]).map(t=>{const[a,b]=by[t.k],p=a/b*100;return`<div style="--c:${t.c}"><div class="row" style="justify-content:space-between"><b>${esc(t.n)}</b><span class="small"><b>${Math.round(p)}%</b> · ${a}/${b}</span></div><div class="bar" style="position:relative;height:12px"><i style="width:${p}%"></i><span style="position:absolute;top:-3px;bottom:-3px;left:${tg}%;width:2px;background:var(--ink)"></span></div></div>`}).join('')}</div>
  <p class="small mute" style="margin-top:10px">The black mark is your target. Results by topic mirror the performance summary the exam gives.</p>
  <h2 style="margin-top:24px">Questions</h2><div class="scroll"><table><tr><th>#</th><th>Topic</th><th>Your answer</th><th>Correct</th></tr>${all.map((x,k)=>{const ok=x.a!=null&&x.perm[x.a]===x.q.a;return`<tr><td>${k+1}</td><td><a href="#m-${x.q.mod}">${esc(TK[x.q.t].n)} ${MK[x.q.mod].i}</a></td><td style="color:var(--${ok?'ok':'bad'});font-weight:700">${x.a==null?'Blank':'ABC'[x.a]+(ok?' ✓':' ✗')}</td><td>${'ABC'[x.perm.indexOf(x.q.a)]}: ${fmt(x.q.ch[x.q.a])}</td></tr>`}).join('')}</table></div>
  <div class="row" style="margin-top:16px"><a class="btn primary" href="#review">Go to review</a><a class="btn" href="#map">Network</a></div></div></section>`}
 function bindKeys(){KEYH=e=>{const k={1:0,2:1,3:2,a:0,b:1,c:2}[e.key.toLowerCase()];if(k!=null){sessions[si][i].a=k;draw();e.preventDefault()}else if(e.key==='ArrowRight'&&i<sessions[si].length-1){track();i++;draw()}else if(e.key==='ArrowLeft'&&i){track();i--;draw()}}}
 host.onclick=e=>{const ch=e.target.closest('.choice');if(ch){sessions[si][i].a=+ch.dataset.k;draw();return}const j=e.target.closest('[data-j]');if(j){track();i=+j.dataset.j;draw();return}const b=e.target.closest('[data-m]');if(!b)return;const m=b.dataset.m,ss=sessions[si];
  if(m==='prev'&&i){track();i--;draw()}else if(m==='flag'){ss[i].f=!ss[i].f;draw()}else if(m==='next'){track();if(i<ss.length-1){i++;draw()}else{const un=ss.filter(x=>x.a==null).length,fl=ss.filter(x=>x.f).length;b.outerHTML=`<button class="btn primary" data-m="submit">Submit${un?' — '+un+' blank':''}${fl?', '+fl+' flagged':''}</button>`}}
  else if(m==='submit'){if(b.dataset.sure){host.onclick=null;finishSession()}else{b.dataset.sure=1;b.textContent='Tap again to submit this session'}}};
 window.__mockActive=true;bindKeys();startSession()}

function viewFormulas(scrollTo){setNav('formulas');const HOSTED=!!(window.claude&&window.claude.use);
 main().innerHTML=`<section class="band"><div class="wrap"><h1 class="h1">Formula book</h1><p class="mute">Every module's formula and definition sheet, by topic.</p><div class="row noprint">${HOSTED?'':'<button class="btn" data-act="print">Print</button>'}<button class="btn" data-act="dlf">Download as a web page</button></div>
 <div class="scroll noprint" style="display:flex;gap:6px;margin:16px 0">${TOPICS.map(t=>`<a class="pill" href="#formulas" data-scroll="f-${t.k}" style="text-decoration:none;border-left:5px solid ${t.c}">${esc(t.n)}</a>`).join('')}</div>
 ${TOPICS.map(t=>`<div id="f-${t.k}" style="--c:${t.c};margin-top:26px"><h2 style="border-bottom:6px solid ${t.c};padding-bottom:6px">${esc(t.n)}</h2>${MODS.filter(m=>m.t===t.k).map(m=>`<h3 style="margin-top:16px"><a href="#m-${m.id}">${m.i}. ${esc(m.n)}</a></h3><ul class="flist">${m.f.map(f=>`<li>${fmt(f)}</li>`).join('')}</ul>`).join('')}</div>`).join('')}</div></section>`;
 if(scrollTo){const e=document.getElementById(scrollTo);if(e)setTimeout(()=>e.scrollIntoView(),30)}}
function viewProgress(){setNav('progress');const tg=S.set.target||70,tc={};S.tags.forEach(x=>tc[x.tag]=(tc[x.tag]||0)+1);const tot=Object.values(tc).reduce((a,b)=>a+b,0);
 const rows=TOPICS.map(t=>{const qs=QS.filter(q=>q.t===t.k),rs=qs.map(q=>S.q[q.id]).filter(Boolean),n=rs.reduce((a,r)=>a+r.n,0),last=rs.filter(r=>r.h.slice(-1)==='1').length;return{t,tried:rs.length,all:qs.length,acc:rs.length?last/rs.length:null,ms:rs.length?rs.reduce((a,r)=>a+r.ms,0)/rs.length:null,m:topicM(t)}});
 main().innerHTML=`<section class="band"><div class="wrap"><h1 class="h1">Progress</h1>
 <div class="scroll"><table><tr><th>Topic</th><th class="n">Weight</th><th class="n">Mastery</th><th class="n">Questions tried</th><th class="n">Last answer right</th><th class="n">Avg time</th></tr>${rows.map(r=>`<tr><td><a href="#t-${r.t.k}" style="border-left:5px solid ${r.t.c};padding-left:8px;text-decoration:none;font-weight:600">${esc(r.t.n)}</a></td><td class="n">${r.t.w[0]}–${r.t.w[1]}%</td><td class="n">${pct(r.m)}</td><td class="n">${r.tried}/${r.all}</td><td class="n">${pct(r.acc)}</td><td class="n" style="${r.ms>90000?'color:var(--warn);font-weight:700':''}">${r.ms==null?'—':mmss(r.ms)}</td></tr>`).join('')}</table></div>
 <div class="grid2" style="margin-top:30px"><div><h2>Mistake log</h2>${tot?`<div style="display:grid;gap:10px">${Object.entries(TAGS).map(([k,l])=>`<div><div class="row" style="justify-content:space-between"><span>${l}</span><b>${tc[k]||0}</b></div><div class="bar"><i style="width:${(tc[k]||0)/tot*100}%;background:var(--ink)"></i></div></div>`).join('')}</div><h3 style="margin-top:18px">Recent</h3><table>${[...S.tags].reverse().slice(0,10).map(x=>QK[x.q]?`<tr><td>${dstr(x.t)}</td><td><a href="#m-${x.mod}">${esc(TK[QK[x.q].t].n)} ${MK[x.mod].i}</a></td><td>${TAGS[x.tag]}</td></tr>`:'').join('')}</table>`:'<p class="mute">When you miss a question, tag why. Patterns show up here.</p>'}</div>
 <div><h2>Mock results</h2>${S.mocks.length?`<table><tr><th>Date</th><th>Mock</th><th class="n">Score</th></tr>${[...S.mocks].reverse().slice(0,10).map(x=>`<tr><td>${dstr(x.t)}</td><td>${esc(x.l)}</td><td class="n" style="color:var(--${x.c/x.n*100>=tg?'ok':'bad'});font-weight:700">${Math.round(x.c/x.n*100)}%</td></tr>`).join('')}</table>`:'<p class="mute">No mocks yet.</p>'}
 <h2 style="margin-top:26px">Your data</h2><p class="small mute">${COL?'Progress syncs to your private store and follows you to any device where you open Basis.':'Progress is saved in this browser. Export it to move between devices.'}</p><div class="row"><button class="btn" data-act="exj">Export JSON</button><button class="btn" data-act="exc">Export CSV</button><label class="btn ghost" style="cursor:pointer">Import JSON<input type="file" accept="application/json,.json" id="imp" hidden></label></div><p class="small" id="dmsg"></p></div></div></div></section>`;
 $('#imp').onchange=async e=>{const f=e.target.files[0];if(!f)return;try{const d=JSON.parse(await f.text());if(d.v!==1||!d.q)throw 0;Object.entries(d.q).forEach(([id,r])=>{if(QK[id]&&(!S.q[id]||r.last>S.q[id].last))S.q[id]=r});mergeDoc({k:'meta',set:d.set,mocks:d.mocks,tags:d.tags});Object.keys(d.cards||{}).forEach(k=>{if(MK[k])S.cards[k]=Math.max(S.cards[k]||0,d.cards[k])});MODS.forEach(m=>dirty.add(m.id));save('meta');$('#dmsg').textContent='Imported and merged.';setTimeout(viewProgress,600)}catch(err){$('#dmsg').textContent='That file is not a Basis export.'}}}
function viewSetup(){setNav('setup');let armed=false;
 main().innerHTML=`<section class="band"><div class="wrap" style="max-width:760px"><h1 class="h1">Setup</h1>
 <div class="ctls" style="max-width:420px"><label class="ctl sel"><span class="cl">Exam date</span><input class="inp" type="date" id="ex" value="${esc(S.set.exam)}" min="${today()}"></label><p class="small mute" style="margin:0">2027 Level I windows: February, May, August and November. Check your booked date on the CFA Institute site.</p>
 <label class="ctl"><span class="cl">Mock score target <span class="mute">(%)</span></span><input type="range" min="50" max="90" step="1" value="${S.set.target}" data-k="tg"><input type="number" min="50" max="90" value="${S.set.target}" data-n="tg"></label></div>
 <h2 style="margin-top:30px">About the exam</h2><p>180 three-choice questions in two sessions of 135 minutes, 90 questions each, about 90 seconds per question. No penalty for wrong answers, so never leave one blank. Only the TI BA II Plus or HP 12C calculators are allowed.</p>
 <h2 style="margin-top:24px">About Basis</h2><p>${MODS.length} modules, ${QS.length} questions and ${Object.keys(TOOLS).length} interactive tools, written from scratch for the 2027 Level I outline. This is the first, broad release: every module has lesson cards, a formula sheet and five questions; more questions and tools come next.</p><p class="mute small">Basis is not affiliated with or endorsed by CFA Institute and does not replace the official curriculum.</p>
 <h2 style="margin-top:24px">Reset</h2><p class="small mute">Erase all progress on this device${COL?' and in your synced store':''}. Export first if you might want it back.</p><button class="btn" id="rs">Reset all progress</button></div></section>`;
 const sv=()=>{S.set.t=Date.now();save('meta')};$('#ex').onchange=e=>{S.set.exam=e.target.value;sv()};
 main().querySelector('.ctls').addEventListener('input',e=>{const k=e.target.dataset.k||e.target.dataset.n;if(k!=='tg')return;const x=Math.max(50,Math.min(90,+e.target.value||70));S.set.target=x;main().querySelectorAll('[data-k=tg],[data-n=tg]').forEach(i=>{if(i!==e.target)i.value=x});sv()});
 $('#rs').onclick=async e=>{if(!armed){armed=true;e.target.textContent='Tap again to erase everything';return}const set=S.set;S=blank();S.set={...set,t:Date.now()};try{localStorage.setItem(KEY,JSON.stringify(S))}catch(err){}if(COL){for(const m of MODS){try{await COL.doc(m.id).set({k:m.id,q:{},c:0,t:Date.now(),reset:1})}catch(err){}}dirty.add('meta');queueSync()}e.target.textContent='Progress erased';armed=false}}

/* ---------- export ---------- */
function exportCSV(){const L=['question_id,topic,module,module_name,attempts,last5,avg_seconds,last_answered,review_box,review_due'];QS.forEach(q=>{const r=S.q[q.id];if(!r)return;const m=MK[q.mod];L.push([q.id,TK[q.t].n,m.i,'"'+m.n.replace(/"/g,'""')+'"',r.n,"'"+r.h,(r.ms/1000).toFixed(0),new Date(r.last).toISOString(),r.box,r.due?new Date(r.due).toISOString():''].join(','))});return L.join('\n')}
function formulaHTML(){return`<!DOCTYPE html><html><head><meta charset="utf-8"><title>Basis formula book</title><style>body{font:15px/1.5 system-ui,sans-serif;max-width:860px;margin:30px auto;padding:0 16px}h2{border-bottom:5px solid #121417;padding-bottom:4px;margin-top:30px}li{margin:4px 0}</style></head><body><h1>Basis — Level I formula book</h1>${TOPICS.map(t=>`<h2>${esc(t.n)}</h2>${MODS.filter(m=>m.t===t.k).map(m=>`<h3>${m.i}. ${esc(m.n)}</h3><ul>${m.f.map(f=>`<li>${fmt(f)}</li>`).join('')}</ul>`).join('')}`).join('')}</body></html>`}

/* ---------- routing and global actions ---------- */
function route(){stopTick();KEYH=null;const mh=main();mh.onclick=null;mh.style.removeProperty('--c');const h=decodeURIComponent(location.hash.slice(1))||'map';
 if(h.startsWith('t-'))viewTopic(h.slice(2));else if(h.startsWith('m-'))viewModule(h.slice(2));else({map:viewMap,review:viewReview,mock:viewMock,formulas:viewFormulas,progress:viewProgress,setup:viewSetup}[h]||viewMap)();
 if(!PENDING_SCROLL)window.scrollTo(0,0);else{viewFormulas(PENDING_SCROLL);PENDING_SCROLL=null}}
let PENDING_SCROLL=null;
window.addEventListener('hashchange',route);
document.addEventListener('click',async e=>{const s=e.target.closest('[data-scroll]');if(s){const id=s.dataset.scroll;if(location.hash==='#formulas'){e.preventDefault();const el=document.getElementById(id);if(el)el.scrollIntoView()}else PENDING_SCROLL=id;return}
 const a=e.target.closest('[data-act]');if(!a)return;const act=a.dataset.act;
 if(act==='weak'){const host=$('#rrun')||(()=>{location.hash='review';return null})();if(host)weakSession(host);else setTimeout(()=>{const h2=$('#rrun');if(h2)weakSession(h2)},50)}
 else if(act==='rev'){runPractice($('#rrun'),shuffle(dueQs()).slice(0,20),'Review',()=>route())}
 else if(act==='tprac'){const t=a.dataset.t;runPractice($('#trun'),shuffle(QS.filter(q=>q.t===t)).slice(0,10),TK[t].n,()=>route())}
 else if(act==='mock')runMock(a.dataset.k);
 else if(act==='print')window.print();
 else if(act==='dlf'){const ok=await download('Basis formula book.html',formulaHTML(),'text/html');a.textContent=ok?'Downloaded':'Download not available here'}
 else if(act==='exj'){const ok=await download('basis-progress-'+today()+'.json',JSON.stringify(S),'application/json');$('#dmsg').textContent=ok?'Exported.':'Export was declined or is not available here.'}
 else if(act==='exc'){const ok=await download('basis-results-'+today()+'.csv',exportCSV(),'text/csv');$('#dmsg').textContent=ok?'Exported.':'Export was declined or is not available here.'}});
route();
setTimeout(initCloud,0);
window.__basis={S,MODS,QS,TOPICS};
}
