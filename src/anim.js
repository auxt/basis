{
'use strict';
const HP=window.BASIS_TOOLS_HELP;const{chart,f2}=HP;
const RM=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
const ez=t=>t<.5?2*t*t:1-(-2*t+2)**2/2,cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),lerp=(a,b,t)=>a+(b-a)*t;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const num=(x,u='')=>{const cur=u==='€'||u==='$',d=Number.isInteger(+x.toFixed(6))||Math.abs(x)>=100?0:cur?2:-1;const s=d<0?x.toLocaleString('en-US',{maximumFractionDigits:2}):f2(x,d);return u==='%'?s+'%':(u||'')+s};
function wrap(s,n){const w=String(s).split(' '),L=[];let c='';w.forEach(x=>{if((c+' '+x).trim().length>n&&c){L.push(c);c=x}else c=(c+' '+x).trim()});if(c)L.push(c);return L}
const SC={};

/* timeline: cash flows slide to today (pv) or to the horizon (fv) */
SC.timeline=sp=>{const r=sp.r,fl=sp.flows,mode=sp.mode||'pv',T=Math.max(...fl.map(f=>f[0])),u=sp.unit||'';
 const v=fl.map(([t,a])=>mode==='pv'?a/(1+r)**t:a*(1+r)**(T-t)),tot=v.reduce((a,b)=>a+b,0);
 const caps=sp.caps||[`${fl.length} cash flows sit on a timeline.`,mode==='pv'?`Discount each one to today at ${f2(r*100,1)}%: divide by (1 + r)ᵗ. Later flows shrink more.`:`Compound each one forward to year ${T} at ${f2(r*100,1)}%.`,`Add them up: ${mode==='pv'?'present':'future'} value = ${num(tot,u)}.`];
 return{beats:caps,draw(W,H,b,t){const n=fl.length,pvz=mode==='pv',zone=Math.min(W*.34,260),x0=pvz?zone+30:28,x1=pvz?W-24:W-zone-30,X=k=>x0+(T?k/T:0)*(x1-x0),ax=H*.56,mx=Math.max(...fl.map(f=>Math.abs(f[1])),...v.map(Math.abs),Math.abs(tot)),sc=(H*.32)/mx,bw=Math.max(10,Math.min(34,(x1-x0)/(T+1)*.5));
  let s=`<line x1="${x0-8}" x2="${x1+8}" y1="${ax}" y2="${ax}" class="ax" style="stroke-width:2"/>`;
  for(let k=0;k<=T;k++)s+=`<line x1="${X(k)}" x2="${X(k)}" y1="${ax-4}" y2="${ax+4}" class="ax"/><text class="tk" x="${X(k)}" y="${ax+18}" text-anchor="middle">${k}</text>`;
  s+=`<text class="tk" x="${x1}" y="${ax+34}" text-anchor="end">${esc(sp.xl||'years')}</text>`;
  const zx=pvz?14:W-zone-6;s+=`<rect x="${zx}" y="${ax-H*.5}" width="${zone}" height="${H*.93}" rx="10" style="fill:var(--bg);opacity:.7"/><text class="tk" x="${zx+zone/2}" y="${ax+H*.43-8}" text-anchor="middle">${pvz?'value today':'value at year '+T}</text>`;
  const bar=(x,h,c,lab,op=1)=>{const y=h>=0?ax-h:ax;return`<rect x="${x-bw/2}" y="${y}" width="${bw}" height="${Math.max(1,Math.abs(h))}" rx="3" style="fill:${c};opacity:${op}"/>`+(lab?`<text class="lb" x="${x}" y="${h>=0?ax-h-6:ax-h+14}" text-anchor="middle">${lab}</text>`:'')};
  const col=a=>a>=0?'var(--c,#0a5cff)':'#e6261f',slot=i=>zx+zone/2+(i-(n-1)/2)*Math.min(bw+6,(zone-20)/n);
  fl.forEach(([tt,a],i)=>{const k=b===0?ez(cl(t*n-i*.8)):1;
   if(b===0)s+=bar(X(tt),a*sc*k,col(a),k>.9?num(a,u):'',k);
   else if(b===1){const p=ez(cl(t*1.6-i*.6/n));s+=bar(X(tt),a*sc,col(a),'',.18);s+=bar(lerp(X(tt),slot(i),p),lerp(a,v[i],p)*sc,col(a),p>.95?num(v[i],u):'',1)}
   else{s+=bar(X(tt),a*sc,col(a),'',.12)}});
  if(b>=2){const p=ez(t);let up=0,dn=0;fl.forEach((f,i)=>{const h=v[i]*sc,x=lerp(slot(i),zx+zone/2,p);let y;if(h>=0){y=ax-up-h;up+=h}else{y=ax+dn;dn+=-h}s+=`<rect x="${x-bw/2}" y="${lerp(v[i]>=0?ax-h:ax,y,p)}" width="${bw}" height="${Math.max(1,Math.abs(h))}" rx="3" style="fill:${col(v[i])};opacity:${.55+.45*(i%2)}"/>`});
   if(p>.9)s+=`<text class="lb" x="${zx+zone/2}" y="${tot>=0?ax-up-10:ax+dn+18}" text-anchor="middle" style="font-size:15px">${esc(sp.total||(pvz?'PV':'FV'))} = ${num(tot,u)}</text>`}
  return s}}};

/* flow: parties and the money or securities moving between them */
SC.flow=sp=>({beats:[sp.intro,...sp.steps.map(s=>s[3])],draw(W,H,b,t){const nd={},tr=W<560,bwid=tr?Math.min(150,W*.42):Math.min(170,W*.24),bh=46;
 if(tr){const ord=[];sp.steps.forEach(st=>[st[0],st[1]].forEach(i=>{if(!ord.includes(i))ord.push(i)}));sp.nodes.forEach(n=>{if(!ord.includes(n[0]))ord.push(n[0])});const n=ord.length;ord.forEach((id,k)=>{const nn=sp.nodes.find(z=>z[0]===id);nd[id]={l:nn[1],c:nn[4],x:k%2?W-14-bwid/2:14+bwid/2,y:22+bh/2+(n>1?k*(H-44-bh)/(n-1):0)}})}
 else sp.nodes.forEach(([id,l,x,y,c])=>{nd[id]={l,x:20+bwid/2+(x/100)*(W-40-bwid),y:22+bh/2+(y/100)*(H-44-bh),c}});
 const clip=(a,bb)=>{const dx=bb.x-a.x,dy=bb.y-a.y,k=Math.min(Math.abs(dx)>1e-6?(bwid/2+4)/Math.abs(dx):1e9,Math.abs(dy)>1e-6?(bh/2+4)/Math.abs(dy):1e9);return[a.x+dx*k,a.y+dy*k]};
 let s='<defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0L10,5L0,10z" style="fill:var(--ink)"/></marker></defs>';
 const seen={};sp.steps.forEach((st,i)=>{if(i+1>b)return;const A=nd[st[0]],B=nd[st[1]];if(!A||!B)return;const key=[st[0],st[1]].sort().join('|');const off=(seen[key]=(seen[key]||0)+1)%2?0:16,dir=st[0]<st[1]?1:-1;
  let[ax,ay]=clip(A,B),[bx,by]=clip(B,A);const nx=-(by-ay),ny=bx-ax,L=Math.hypot(nx,ny)||1,o=off*dir;ax+=nx/L*o;ay+=ny/L*o;bx+=nx/L*o;by+=ny/L*o;
  const cur=i+1===b,p=cur?ez(cl(t*1.15)):1,ex=lerp(ax,bx,p),ey=lerp(ay,by,p);
  s+=`<line x1="${ax}" y1="${ay}" x2="${ex}" y2="${ey}" style="stroke:${cur?'var(--ink)':'var(--mute)'};stroke-width:${cur?2.5:1.5};opacity:${cur?1:.5}" ${p>.98?'marker-end="url(#ah)"':''}/>`;
  const mxp=(ax+bx)/2+nx/L*(dir*10),myp=(ay+by)/2+ny/L*(dir*10);
  if(cur&&p<.98)s+=`<circle cx="${ex}" cy="${ey}" r="8" style="fill:${st[4]||'var(--c,#0a5cff)'}"/>`;
  if(st[2]&&(p>.5||!cur))s+=`<text class="lb" x="${mxp}" y="${myp-4}" text-anchor="middle" style="opacity:${cur?1:.65}">${esc(st[2])}</text>`});
 Object.values(nd).forEach(n=>{const op=b===0?ez(t):1,L=wrap(n.l,Math.max(10,Math.floor(bwid/8.2)));s+=`<g style="opacity:${op}"><rect x="${n.x-bwid/2}" y="${n.y-bh/2}" width="${bwid}" height="${bh}" rx="10" style="fill:var(--bg);stroke:${n.c||'var(--c,#0a5cff)'};stroke-width:2.5"/>${L.slice(0,2).map((ln,k)=>`<text x="${n.x}" y="${n.y+(k-(Math.min(L.length,2)-1)/2)*15+5}" text-anchor="middle" style="font:600 13px var(--f);fill:var(--ink)">${esc(ln)}</text>`).join('')}</g>`});
 return s}});

/* bars: grow one by one, or a waterfall bridge */
SC.bars=sp=>{const it=sp.items,u=sp.unit||'',wf=sp.mode==='waterfall';const caps=[sp.intro,...it.map(x=>x[2])];if(wf&&sp.total)caps.push(sp.totalCap||`Total: ${num(it.reduce((a,x)=>a+x[1],0),u)}.`);
 return{beats:caps,draw(W,H,b,t){let s='';
  if(!wf){const mx=Math.max(...it.map(x=>Math.abs(x[1])))*1.15,neg=it.some(x=>x[1]<0),lw=Math.min(190,W*.34),x0=lw+(neg?(W-lw-30)/2:10),sc=(W-lw-40-(neg?(W-lw-30)/2:0))/mx,rh=Math.min(42,(H-20)/it.length),gap=rh*.25;
   if(neg)s+=`<line x1="${x0}" x2="${x0}" y1="8" y2="${H-8}" class="ax"/>`;
   it.forEach(([l,v,_c,c],i)=>{const shown=b>i+1?1:b===i+1?ez(t):0,y=10+i*rh,w=v*sc*shown;s+=`<text class="lb" x="${lw-8}" y="${y+rh/2+4}" text-anchor="end" style="opacity:${b>=i+1?1:.45}">${esc(l)}</text><rect x="${w>=0?x0:x0+w}" y="${y+gap/2}" width="${Math.abs(w)}" height="${rh-gap}" rx="4" style="fill:${c||'var(--c,#0a5cff)'}"/>`;if(shown>.9)s+=`<text class="lb" x="${w>=0?x0+w+6:x0+w-6}" y="${y+rh/2+4}" text-anchor="${w>=0?'start':'end'}">${num(v,u)}</text>`});return s}
  const vals=[];let run=0;it.forEach(([l,v],i)=>{vals.push([run,run+v]);run+=v});const all=[0,...vals.flat(),run],lo=Math.min(...all),hi=Math.max(...all),pad=(hi-lo)*.12||1,n=it.length+(sp.total?1:0),bw=(W-60)/n,Y=v=>H-34-(v-lo+pad)/(hi-lo+2*pad)*(H-60);
  s+=`<line x1="20" x2="${W-10}" y1="${Y(0)}" y2="${Y(0)}" class="ax"/>`;
  it.forEach(([l,v],i)=>{const shown=b>i+1?1:b===i+1?ez(t):0;if(shown<=0&&b<i+1){s+=`<text class="tk" x="${40+i*bw+bw/2}" y="${H-12}" text-anchor="middle">${esc(wrap(l,12)[0])}</text>`;return}const[a,z]=vals[i],zz=lerp(a,z,shown),c=i===0?'var(--mute)':v>=0?'#00a05a':'#e6261f';
   s+=`<rect x="${40+i*bw+bw*.15}" y="${Math.min(Y(a),Y(zz))}" width="${bw*.7}" height="${Math.max(1,Math.abs(Y(a)-Y(zz)))}" rx="3" style="fill:${c}"/>`;if(i<it.length-1&&shown>.95)s+=`<line x1="${40+i*bw+bw*.85}" x2="${40+(i+1)*bw+bw*.15}" y1="${Y(z)}" y2="${Y(z)}" style="stroke:var(--mute);stroke-dasharray:3 3"/>`;
   s+=`<text class="tk" x="${40+i*bw+bw/2}" y="${H-12}" text-anchor="middle">${esc(wrap(l,12)[0])}</text>`;if(shown>.9)s+=`<text class="lb" x="${40+i*bw+bw/2}" y="${Math.min(Y(a),Y(z))-6}" text-anchor="middle">${i===0?num(v,u):(v>=0?'+':'')+num(v,u)}</text>`});
  if(sp.total&&b>it.length){const p=ez(t),i=it.length;s+=`<rect x="${40+i*bw+bw*.15}" y="${Math.min(Y(0),Y(run*p))}" width="${bw*.7}" height="${Math.abs(Y(0)-Y(run*p))}" rx="3" style="fill:var(--c,#0a5cff)"/><text class="tk" x="${40+i*bw+bw/2}" y="${H-12}" text-anchor="middle">${esc(sp.total)}</text>`;if(p>.9)s+=`<text class="lb" x="${40+i*bw+bw/2}" y="${Math.min(Y(0),Y(run))-6}" text-anchor="middle">${num(run,u)}</text>`}
  return s}}};

/* curve: functions drawn progressively, with a moving point, shading and markers */
SC.curve=sp=>({beats:sp.beats.map(x=>x.cap),draw(W,Hh,b,t){const bt=sp.beats,first={};bt.forEach((x,i)=>(x.show||[]).forEach(k=>{if(first[k]==null)first[k]=i}));const[a0,a1]=sp.x,N=120,e=ez(t);
 const series=sp.s.map((se,k)=>{if(first[k]==null||first[k]>b)return null;const fr=first[k]===b?e:1,m=Math.max(2,Math.round(N*fr)),pts=[];for(let j=0;j<=m;j++){const x=a0+(a1-a0)*j/N;const y=se.f(x);if(isFinite(y))pts.push([x,y])}return{p:pts,c:se.c||'var(--c,#0a5cff)',d:se.d,w:se.w,l:fr>.95?se.l:'',li:se.li}}).filter(Boolean);
 const cur=bt[b],prev=b>0?bt[b-1]:null,o={x:sp.x,y:sp.y,xf:sp.xf,yf:sp.yf,xl:sp.xl,yl:sp.yl,series,pts:[],vl:[],hl:[],area:[]};
 bt.slice(0,b+1).forEach((x,i)=>{(x.vl||[]).forEach(v=>o.vl.push({...v,c:v.c||'var(--mute)',d:1}));(x.hl||[]).forEach(v=>o.hl.push({...v,c:v.c||'var(--mute)',d:1}));(x.mk||[]).forEach(p=>o.pts.push({...p,c:p.c||'var(--ink)'}))});
 bt.slice(0,b+1).forEach((x,i)=>{if(!x.area)return;const A=x.area,se=sp.s[A.s],op=i===b?e:1,pts=[];for(let j=0;j<=60;j++){const xx=A.a+(A.b-A.a)*j/60;pts.push([xx,se.f(xx)])}o.area.push({p:[[A.a,A.y0||0],...pts,[A.b,A.y0||0]],c:A.c||'var(--c,#0a5cff)',o:.25*op})});
 if(cur.pt){const P=cur.pt,se=sp.s[P.s],px=prev&&prev.pt&&prev.pt.s===P.s?lerp(prev.pt.x,P.x,e):P.x;o.pts.push({x:px,y:se.f(px),c:se.c||'var(--c,#0a5cff)',r:7,l:P.l?(typeof P.l==='function'?P.l(px,se.f(px)):P.l):''})}
 return chart(W,Hh,o)}});

/* player */
function play(host,spec){const mk=SC[spec.type];if(!mk)return;const S=mk(spec),n=S.beats.length;let b=0,t=RM?1:0,run=!RM,hold=null,raf=null,lastTs=0;
 const box=document.createElement('div');box.className='scene';const narrow=host.clientWidth<560;box.innerHTML=`<div class="fig" style="min-height:${narrow&&spec.type==='flow'?Math.max(420,spec.nodes.length*78+30):narrow?Math.min(spec.h||320,300):(spec.h||320)}px"><svg></svg></div><div class="cap" aria-live="polite"></div><div class="row noprint sctl"><button class="btn ghost" data-a="restart">Restart</button><button class="btn ghost" data-a="prev">Back</button><button class="btn primary" data-a="play"></button><button class="btn ghost" data-a="next">Next</button><span class="dots sdots"></span></div>`;host.append(box);
 const svg=box.querySelector('svg'),cap=box.querySelector('.cap'),pb=box.querySelector('[data-a=play]'),dots=box.querySelector('.sdots');
 function render(){const W=svg.clientWidth,H=svg.clientHeight;if(W>0)svg.innerHTML=S.draw(W,H,b,t);cap.innerHTML=`<b>${b+1}/${n}</b> ${esc(S.beats[b]||'')}`;pb.textContent=run?'Pause':(b===n-1&&t>=1?'Replay':'Play');dots.innerHTML=S.beats.map((_,i)=>`<i class="${i<=b?'on':''}"></i>`).join('')}
 function loop(ts){if(!box.isConnected){cancelAnimationFrame(raf);return}if(!run){raf=null;return}const dt=lastTs?(ts-lastTs)/1000:0;lastTs=ts;if(t<1){t=Math.min(1,t+dt/(spec.dur||1.8));render();raf=requestAnimationFrame(loop)}else{raf=null;if(b<n-1)hold=setTimeout(()=>{if(!run||!box.isConnected)return;b++;t=0;lastTs=0;raf=requestAnimationFrame(loop)},spec.hold||2200);else{run=false;render()}}}
 const go=()=>{clearTimeout(hold);cancelAnimationFrame(raf);lastTs=0;if(run)raf=requestAnimationFrame(loop);else render()};
 box.querySelector('.sctl').onclick=e=>{const a=e.target.dataset.a;if(!a)return;clearTimeout(hold);
  if(a==='play'){if(b===n-1&&t>=1&&!run){b=0;t=RM?1:0}run=!run;if(RM)run=false;go()}
  else if(a==='restart'){b=0;t=RM?1:0;go()}else if(a==='prev'){run=false;b=Math.max(0,b-1);t=1;go()}else if(a==='next'){run=false;if(b<n-1){b++;t=RM?1:0}if(!RM){run=false;const s0=performance.now();const step=ts=>{t=Math.min(1,(ts-s0)/1000/(spec.dur||1.8));render();if(t<1&&box.isConnected)requestAnimationFrame(step)};requestAnimationFrame(step)}else render()}};
 const ro=new ResizeObserver(()=>render());ro.observe(svg);render();if(run)raf=requestAnimationFrame(loop)}
window.BASIS_ANIM={play,SC};
}
