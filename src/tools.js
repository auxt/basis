{
'use strict';
/* ---------- maths helpers ---------- */
const erf=x=>{const s=Math.sign(x);x=Math.abs(x);const t=1/(1+.3275911*x);const y=1-((((1.061405429*t-1.453152027)*t+1.421413741)*t-.284496736)*t+.254829592)*t*Math.exp(-x*x);return s*y};
const Phi=z=>.5*(1+erf(z/Math.SQRT2));
const phi=z=>Math.exp(-z*z/2)/Math.sqrt(2*Math.PI);
function invPhi(p){const a=[-39.69683028665376,220.9460984245205,-275.9285104469687,138.357751867269,-30.66479806614716,2.506628277459239],b=[-54.47609879822406,161.5858368580409,-155.6989798598866,66.80131188771972,-13.28068155288572],c=[-.007784894002430293,-.3223964580411365,-2.400758277161838,-2.549732539343734,4.374664141464968,2.938163982698783],d=[.007784695709041462,.3224671290700398,2.445134137142996,3.754408661907416];let q,r;
 if(p<.02425){q=Math.sqrt(-2*Math.log(p));return(((((c[0]*q+c[1])*q+c[2])*q+c[3])*q+c[4])*q+c[5])/((((d[0]*q+d[1])*q+d[2])*q+d[3])*q+1)}
 if(p>.97575){q=Math.sqrt(-2*Math.log(1-p));return-(((((c[0]*q+c[1])*q+c[2])*q+c[3])*q+c[4])*q+c[5])/((((d[0]*q+d[1])*q+d[2])*q+d[3])*q+1)}
 q=p-.5;r=q*q;return(((((a[0]*r+a[1])*r+a[2])*r+a[3])*r+a[4])*r+a[5])*q/(((((b[0]*r+b[1])*r+b[2])*r+b[3])*r+b[4])*r+1)}
function tInv(p,v){const z=invPhi(p);return z+(z**3+z)/(4*v)+(5*z**5+16*z**3+3*z)/(96*v*v)+(3*z**7+19*z**5+17*z**3-15*z)/(384*v**3)}
function npv(r,cf){return cf.reduce((s,c,t)=>s+c/(1+r)**t,0)}
function root(f,lo,hi){let a=lo,b=hi,fa=f(a),fb=f(b);if(!isFinite(fa)||!isFinite(fb)||fa*fb>0)return NaN;for(let i=0;i<200;i++){const m=(a+b)/2,fm=f(m);if(fa*fm<=0){b=m;fb=fm}else{a=m;fa=fm}}return(a+b)/2}
function rng(seed){return()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const f2=(x,d=2)=>isFinite(x)?x.toLocaleString('en-US',{minimumFractionDigits:d,maximumFractionDigits:d}):'—';
const pc=(x,d=2)=>isFinite(x)?(x*100).toFixed(d)+'%':'—';
const fmtT=v=>Math.abs(v)>=1e4?(v/1e3).toFixed(0)+'k':+v.toFixed(4)+'';

/* ---------- UI helpers ---------- */
const H=(tag,cls,html)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(html!=null)e.innerHTML=html;return e};
function frame(host){const t=H('div','tool'),c=H('div','tc'),v=H('div','tv'),r=H('div','readout');t.append(c,v);v.append(r);host.append(t);return{c,v,r}}
function controls(host,defs,cb){const box=H('div','ctls');const v={};
 box.innerHTML=defs.map(d=>{v[d.k]=d.v;if(d.opts)return`<label class="ctl sel"><span class="cl">${d.l}</span><select class="inp" data-s="${d.k}">${d.opts.map(([val,lab])=>`<option value="${val}"${val==d.v?' selected':''}>${lab}</option>`).join('')}</select></label>`;
  return`<label class="ctl"><span class="cl">${d.l}${d.u?` <span class="mute">(${d.u})</span>`:''}</span><input type="range" min="${d.min}" max="${d.max}" step="${d.step}" value="${d.v}" data-k="${d.k}" aria-label="${d.l}"><input type="number" step="${d.step}" value="${d.v}" data-n="${d.k}" inputmode="decimal" aria-label="${d.l} value"></label>`}).join('');
 box.addEventListener('input',e=>{const t=e.target;if(t.dataset.s){v[t.dataset.s]=t.value;cb(v);return}const k=t.dataset.k||t.dataset.n;if(!k)return;const x=parseFloat(t.value);if(!isFinite(x))return;v[k]=x;const o=box.querySelector(t.dataset.k?`[data-n="${k}"]`:`[data-k="${k}"]`);if(o)o.value=x;cb(v)});
 box.addEventListener('change',e=>{if(e.target.dataset.s){v[e.target.dataset.s]=e.target.value;cb(v)}});
 host.append(box);return v}
function readout(el,items){el.innerHTML=items.map(([l,val,key])=>`<div${key?' class="key"':''}><b>${val}</b><span>${l}</span></div>`).join('')}
function fig(host,h,draw){const d=H('div','fig');d.style.minHeight=h+'px';const s=document.createElementNS('http://www.w3.org/2000/svg','svg');d.append(s);host.append(d);
 const go=()=>{const W=s.clientWidth,Hh=s.clientHeight;if(W>0)s.innerHTML=draw(W,Hh,s)};const ro=new ResizeObserver(go);ro.observe(s);return go}
function note(host,txt){const p=H('p','note',txt);host.append(p);return p}
function ticks(a,b,n){if(!(b>a))return[a];const s=(b-a)/n,p=10**Math.floor(Math.log10(s)),e=s/p,st=(e<1.5?1:e<3?2:e<7?5:10)*p;const r=[];for(let v=Math.ceil(a/st-1e-9)*st;v<=b+st*1e-9;v+=st)r.push(+v.toFixed(10));return r}
const P=(pts)=>pts.map(p=>p.map(v=>+v.toFixed(1)).join(',')).join(' ');
/* generic chart: o={x:[a,b],y:[a,b],xf,yf,xl,yl,area:[{p,c,o}],series:[{p,c,w,d,l}],pts:[{x,y,c,r,l,hollow}],vl:[{x,c,l,d}],hl:[{y,c,l,d}],bars:[{x0,x1,y,c,l}]} */
function chart(W,Hh,o){const m={l:W<420?40:52,r:16,t:16,b:38};const[x0,x1]=o.x,[y0,y1]=o.y,iw=W-m.l-m.r,ih=Hh-m.t-m.b;
 const X=v=>m.l+(v-x0)/(x1-x0)*iw,Y=v=>m.t+(1-(v-y0)/(y1-y0))*ih,cl=(v,a,b)=>Math.max(a,Math.min(b,v));let s='';
 const yt=ticks(y0,y1,Hh<240?3:5),xt=o.xt||ticks(x0,x1,W<420?4:7);
 s+=yt.map(v=>`<line class="gr" x1="${m.l}" x2="${W-m.r}" y1="${Y(v)}" y2="${Y(v)}"/><text class="tk" x="${m.l-6}" y="${Y(v)+4}" text-anchor="end">${(o.yf||fmtT)(v)}</text>`).join('');
 s+=xt.map(v=>`<text class="tk" x="${X(v)}" y="${Hh-m.b+16}" text-anchor="middle">${(o.xf||fmtT)(v)}</text>`).join('');
 if(y0<0&&y1>0)s+=`<line class="ax" x1="${m.l}" x2="${W-m.r}" y1="${Y(0)}" y2="${Y(0)}"/>`;
 s+=`<line class="ax" x1="${m.l}" x2="${W-m.r}" y1="${m.t+ih}" y2="${m.t+ih}"/>`;
 (o.area||[]).forEach(a=>s+=`<polygon points="${P(a.p.map(([x,y])=>[X(x),Y(cl(y,y0,y1))]))}" style="fill:${a.c};opacity:${a.o??.18}"/>`);
 (o.bars||[]).forEach(b=>{const ya=Y(cl(Math.max(0,b.y),y0,y1)),yb=Y(cl(Math.min(0,b.y),y0,y1));s+=`<rect x="${X(b.x0)}" y="${ya}" width="${Math.max(1,X(b.x1)-X(b.x0))}" height="${Math.max(0,yb-ya)}" rx="2" style="fill:${b.c}"/>`;if(b.l)s+=`<text class="lb" x="${(X(b.x0)+X(b.x1))/2}" y="${b.y>=0?ya-5:yb+14}" text-anchor="middle">${b.l}</text>`});
 (o.vl||[]).forEach(l=>{s+=`<line x1="${X(l.x)}" x2="${X(l.x)}" y1="${m.t}" y2="${m.t+ih}" style="stroke:${l.c||'var(--mute)'};stroke-width:${l.w||1.5}" ${l.d?'stroke-dasharray="5 4"':''}/>`;if(l.l)s+=`<text class="lb" x="${X(l.x)+(l.anchor==='end'?-5:5)}" y="${m.t+12}" text-anchor="${l.anchor||'start'}">${l.l}</text>`});
 (o.hl||[]).forEach(l=>{s+=`<line x1="${m.l}" x2="${W-m.r}" y1="${Y(l.y)}" y2="${Y(l.y)}" style="stroke:${l.c||'var(--mute)'};stroke-width:1.5" ${l.d?'stroke-dasharray="5 4"':''}/>`;if(l.l)s+=`<text class="lb" x="${W-m.r-4}" y="${Y(l.y)-6}" text-anchor="end">${l.l}</text>`});
 (o.series||[]).forEach(se=>{const pts=se.p.filter(p=>isFinite(p[1])).map(([x,y])=>[X(x),Y(cl(y,y0-(y1-y0)*.05,y1+(y1-y0)*.05))]);s+=`<polyline points="${P(pts)}" style="fill:none;stroke:${se.c};stroke-width:${se.w||2.5};stroke-linejoin:round;opacity:${se.o??1}" ${se.d?'stroke-dasharray="6 5"':''}/>`;if(se.l&&pts.length){const lp=pts[Math.max(0,Math.min(se.li??pts.length-1,pts.length-1))];s+=`<text class="lb" x="${lp[0]-4}" y="${lp[1]-8}" text-anchor="end" style="fill:${se.c}">${se.l}</text>`}});
 (o.pts||[]).forEach(p=>{if(!isFinite(p.y))return;const cx=X(p.x),cy=Y(cl(p.y,y0,y1));s+=`<circle cx="${cx}" cy="${cy}" r="${p.r||5}" ${p.id?`data-i="${p.id}" class="drag"`:''} style="fill:${p.hollow?'var(--bg)':p.c};stroke:${p.c};stroke-width:2.5"/>`;if(p.l)s+=`<text class="lb" x="${cx+(p.left?-9:9)}" y="${cy-9}" text-anchor="${p.left?'end':'start'}">${p.l}</text>`});
 if(o.xl)s+=`<text class="tk" x="${W-m.r}" y="${Hh-4}" text-anchor="end">${o.xl}</text>`;
 if(o.yl)s+=`<text class="tk" x="${m.l}" y="${m.t-4}" text-anchor="start">${o.yl}</text>`;
 return s}
const lineC='var(--c,#0a5cff)',C2='#e6261f',C3='#00a05a',C4='#ffb400',C5='#8e44ad',MU='var(--mute)';
const T={};

/* ---------- Quantitative Methods ---------- */
T.tvm={n:'Time value of money solver',run(host){const{c,v,r}=frame(host);
 const F=[['N','N','Number of periods',10],['I','I/Y','Rate per period (%)',5],['PV','PV','Present value',-1000],['PMT','PMT','Payment per period',0],['FV','FV','Future value',0]];
 c.innerHTML=`<div class="ctls"><label class="ctl sel"><span class="cl">Solve for</span><select class="inp" id="tv-s">${F.map(f=>`<option value="${f[0]}"${f[0]==='FV'?' selected':''}>${f[1]}</option>`).join('')}</select></label>${F.map(f=>`<label class="ctl sel"><span class="cl">${f[1]} <span class="mute">${f[2]}</span></span><input class="inp" type="number" step="any" id="tv-${f[0]}" value="${f[3]}" inputmode="decimal"></label>`).join('')}<label class="ctl sel"><span class="cl">Payment timing</span><select class="inp" id="tv-bgn"><option value="0">End of period (ordinary annuity)</option><option value="1">Beginning of period (annuity due)</option></select></label></div>`;
 const kb=H('div','kbd');let cfs=[];const draw=fig(v,220,(W,Hh)=>{const n=cfs.length;if(!n)return'';const mx=Math.max(...cfs.map(Math.abs),1);return chart(W,Hh,{x:[-.5,n-.5],y:[-mx*1.15,mx*1.15],xt:ticks(0,n-1,Math.min(10,n-1||1)).filter(t=>Number.isInteger(t)),bars:cfs.map((y,t)=>({x0:t-.35,x1:t+.35,y,c:y>=0?C3:C2})),xl:'period',yl:'cash flow (inflow up, outflow down)'})});
 v.append(kb);note(v,'Sign convention as on the BA II Plus: money you pay out is negative, money you receive is positive. PV and FV usually have opposite signs.');
 const g=id=>parseFloat(c.querySelector('#tv-'+id).value);
 function calc(){const s=c.querySelector('#tv-s').value,t=+c.querySelector('#tv-bgn').value;F.forEach(f=>c.querySelector('#tv-'+f[0]).disabled=f[0]===s);
  let N=g('N'),i=g('I')/100,PV=g('PV'),PMT=g('PMT'),FV=g('FV');
  const f=(N,i,PV,PMT,FV)=>i===0?PV+PMT*N+FV:PV*(1+i)**N+PMT*(1+i*t)*((1+i)**N-1)/i+FV;
  let ans;
  if(s==='FV')ans=FV=-(f(N,i,PV,PMT,0));
  else if(s==='PV')ans=PV=i===0?-(PMT*N+FV):-(FV+PMT*(1+i*t)*((1+i)**N-1)/i)/(1+i)**N;
  else if(s==='PMT')ans=PMT=i===0?-(PV+FV)/N:-(PV*(1+i)**N+FV)/((1+i*t)*((1+i)**N-1)/i);
  else if(s==='N'){if(i===0)ans=N=-(PV+FV)/PMT;else{const A=PMT*(1+i*t)/i;ans=N=Math.log((A-FV)/(PV+A))/Math.log(1+i)}}
  else{ans=root(x=>f(N,x,PV,PMT,FV),-.9999,10);i=ans;ans=ans*100}
  const ok=isFinite(ans);readout(r,[[F.find(x=>x[0]===s)[1]+' result',ok?f2(ans,s==='N'?2:2)+(s==='I'?'%':''):'No solution',1]]);
  const n=Math.max(1,Math.min(60,Math.round(N)||1));cfs=Array.from({length:n+1},(_,k)=>(k===0?PV:0)+(t?(k<n?PMT:0):(k>0?PMT:0))+(k===n?FV:0));draw();
  const val=k=>k===s?'':f2(k==='N'?N:k==='I'?i*100:k==='PV'?PV:k==='PMT'?PMT:FV,4).replace(/\.?0+$/,'');
  kb.innerHTML=`BA II Plus: <kbd>2ND</kbd> <kbd>FV</kbd> (CLR TVM)${t?' · <kbd>2ND</kbd> <kbd>PMT</kbd> <kbd>2ND</kbd> <kbd>ENTER</kbd> (BGN) <kbd>2ND</kbd> <kbd>CPT</kbd>':''} · `+F.filter(x=>x[0]!==s).map(x=>`${val(x[0])} <kbd>${x[1]}</kbd>`).join(' ')+` · <kbd>CPT</kbd> <kbd>${F.find(x=>x[0]===s)[1]}</kbd>`}
 c.addEventListener('input',calc);c.addEventListener('change',calc);calc()}};

T.returns={n:'Time-weighted vs money-weighted return',run(host){const{c,v,r}=frame(host);let st;
 const draw=fig(v,240,(W,Hh)=>{if(!st)return'';const rs=st.rs;const mx=Math.max(.3,...rs.map(Math.abs))*1.2;return chart(W,Hh,{x:[.4,3.6],y:[-mx,mx],xt:[1,2,3],xf:v=>'Year '+v,yf:v=>Math.round(v*100)+'%',bars:rs.map((y,k)=>({x0:k+.7,x1:k+1.3,y,c:y>=0?C3:C2,l:pc(y,1)})),hl:[{y:st.tw,c:lineC,l:'TWR '+pc(st.tw)},{y:st.mw,c:C5,d:1,l:'MWR '+pc(st.mw)}]})});
 note(v,'You invest 100 at the start and add a contribution at the end of year 1. The time-weighted return ignores the timing of your flows (it is the geometric mean); the money-weighted return is the IRR of your own cash flows, so it rewards adding money before good years.');
 controls(c,[{k:'r1',l:'Year 1 return',min:-50,max:80,step:1,v:20,u:'%'},{k:'r2',l:'Year 2 return',min:-50,max:80,step:1,v:-10,u:'%'},{k:'r3',l:'Year 3 return',min:-50,max:80,step:1,v:15,u:'%'},{k:'x',l:'Contribution at end of year 1',min:0,max:300,step:10,v:100}],calc);
 function calc(p){const rs=[p.r1,p.r2,p.r3].map(x=>x/100);const V1=100*(1+rs[0]),V2=(V1+p.x)*(1+rs[1]),V3=V2*(1+rs[2]);
  const am=(rs[0]+rs[1]+rs[2])/3,tw=((1+rs[0])*(1+rs[1])*(1+rs[2]))**(1/3)-1,mw=root(m=>-100-p.x/(1+m)+V3/(1+m)**3,-.99,5);
  st={rs,tw,mw};readout(r,[['Arithmetic mean',pc(am)],['Geometric mean = TWR',pc(tw),1],['Money-weighted (IRR)',pc(mw)],['Ending value',f2(V3)]]);draw()}
 calc({r1:20,r2:-10,r3:15,x:100})}};

T.normal={n:'Normal distribution explorer',run(host){const{c,v,r}=frame(host);let st;
 const draw=fig(v,260,(W,Hh)=>{if(!st)return'';const{mu,s,x}=st,a=mu-4*s,b=mu+4*s,pts=[];for(let k=0;k<=160;k++){const z=a+(b-a)*k/160;pts.push([z,phi((z-mu)/s)/s])}const top=phi(0)/s*1.12;const tail=pts.filter(p=>p[0]<=x);
  return chart(W,Hh,{x:[a,b],y:[0,top],yf:()=>'',xf:v=>+(v).toFixed(1)+'%',area:tail.length?[{p:[[a,0],...tail,[x,0]],c:C2,o:.3}]:[],series:[{p:pts,c:lineC}],vl:[{x:mu,c:MU,d:1,l:'mean'},{x,c:C2,l:'x = '+x+'%',anchor:x>mu?'start':'end'},...[-2,-1,1,2].map(k=>({x:mu+k*s,c:'var(--line)',l:(k>0?'+':'')+k+'σ'}))],xl:'return'})});
 note(v,'About 68% of outcomes fall within one standard deviation of the mean, 95% within 1.96, and 99% within 2.58. The shaded area is the probability of a return below x — the shortfall probability.');
 controls(c,[{k:'mu',l:'Expected return',min:-10,max:20,step:.5,v:8,u:'%'},{k:'s',l:'Standard deviation',min:1,max:40,step:.5,v:15,u:'%'},{k:'x',l:'Threshold return x',min:-60,max:60,step:.5,v:-10,u:'%'}],calc);
 function calc(p){const z=(p.x-p.mu)/p.s;st=p;readout(r,[['z = (x − μ) / σ',f2(z)],['P(return < x)',pc(Phi(z)),1],['P(return > x)',pc(1-Phi(z))],['95% range',`${f2(p.mu-1.96*p.s,1)}% to ${f2(p.mu+1.96*p.s,1)}%`]]);draw()}
 calc({mu:8,s:15,x:-10})}};

T.hyp={n:'Hypothesis test visualiser',run(host){const{c,v,r}=frame(host);let st;
 const draw=fig(v,260,(W,Hh)=>{if(!st)return'';const{t,cr,tail}=st,lim=Math.max(4,Math.abs(t)+.6),pts=[];for(let k=0;k<=160;k++){const z=-lim+2*lim*k/160;pts.push([z,phi(z)])}
  const rej=[];if(tail!=='right')rej.push({p:[[-lim,0],...pts.filter(p=>p[0]<=-cr),[-cr,0]],c:C2,o:.3});if(tail!=='left')rej.push({p:[[cr,0],...pts.filter(p=>p[0]>=cr),[lim,0]],c:C2,o:.3});
  return chart(W,Hh,{x:[-lim,lim],y:[0,.46],yf:()=>'',area:rej,series:[{p:pts,c:lineC}],vl:[{x:t,c:'var(--ink)',w:2.5,l:'test statistic '+f2(t),anchor:t>0?'end':'start'},...(tail!=='right'?[{x:-cr,c:C2,d:1}]:[]),...(tail!=='left'?[{x:cr,c:C2,d:1}]:[])],xl:'t'})});
 note(v,'Red regions are where you reject H₀. A larger sample shrinks the standard error, so the same difference becomes more significant. Rejecting a true H₀ is a Type I error (probability α); failing to reject a false H₀ is a Type II error.');
 controls(c,[{k:'xb',l:'Sample mean',min:-5,max:15,step:.1,v:6.2,u:'%'},{k:'m0',l:'Hypothesised mean μ₀',min:-5,max:15,step:.1,v:5,u:'%'},{k:'s',l:'Sample standard deviation',min:.5,max:20,step:.1,v:4},{k:'n',l:'Sample size n',min:5,max:200,step:1,v:36},{k:'a',l:'Significance level',v:'0.05',opts:[['0.10','10%'],['0.05','5%'],['0.01','1%']]},{k:'tail',l:'Alternative hypothesis',v:'two',opts:[['two','Two-tailed: μ ≠ μ₀'],['right','Right-tailed: μ > μ₀'],['left','Left-tailed: μ < μ₀']]}],calc);
 function calc(p){const se=p.s/Math.sqrt(p.n),t=(p.xb-p.m0)/se,a=+p.a,df=p.n-1,cr=tInv(1-(p.tail==='two'?a/2:a),df);const rej=p.tail==='two'?Math.abs(t)>cr:p.tail==='right'?t>cr:t<-cr;
  st={t,cr,tail:p.tail};readout(r,[['Standard error s/√n',f2(se,3)],['t-statistic',f2(t),1],['Critical value (df '+df+')',(p.tail==='two'?'±':p.tail==='left'?'−':'')+f2(cr,3)],['Decision',rej?'Reject H₀':'Fail to reject H₀']]);draw()}
 calc({xb:6.2,m0:5,s:4,n:36,a:'0.05',tail:'two'})}};

T.mc={n:'Monte Carlo price simulator',run(host){const{c,v,r}=frame(host);let st,seed=7;
 const draw=fig(v,280,(W,Hh)=>{if(!st)return'';const ys=st.paths.flat();return chart(W,Hh,{x:[0,st.T],y:[Math.min(...ys)*.95,Math.max(...ys)*1.02],xl:'years',yl:'price',series:st.paths.slice(0,40).map((p,k)=>({p:p.map((y,j)=>[j*st.T/(p.length-1),y]),c:lineC,w:1.2,o:.35})),hl:[{y:100,c:MU,d:1,l:'start 100'},{y:st.p5,c:C2,d:1,l:'5th pct'},{y:st.p95,c:C3,d:1,l:'95th pct'}]})});
 const b=H('button','btn ghost noprint','Draw new random paths');b.onclick=()=>{seed++;calc(st.p)};v.append(b);
 note(v,'Each path follows a lognormal process: log returns are normal with mean (μ − σ²/2)·Δt and standard deviation σ·√Δt. The spread of ending prices widens with volatility and horizon, and the distribution is skewed right.');
 controls(c,[{k:'mu',l:'Expected annual return μ',min:-10,max:25,step:.5,v:8,u:'%'},{k:'s',l:'Annual volatility σ',min:2,max:80,step:1,v:25,u:'%'},{k:'T',l:'Horizon',min:.5,max:10,step:.5,v:3,u:'years'},{k:'n',l:'Number of paths',min:100,max:2000,step:100,v:500}],calc);
 function calc(p){const R=rng(seed),steps=60,dt=p.T/steps,mu=p.mu/100,s=p.s/100,paths=[],ends=[];
  const gz=()=>{let u=0,w=0;while(!u)u=R();while(!w)w=R();return Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*w)};
  for(let k=0;k<p.n;k++){let S=100;const pa=k<40?[S]:null;for(let j=0;j<steps;j++){S*=Math.exp((mu-s*s/2)*dt+s*Math.sqrt(dt)*gz());if(pa)pa.push(S)}ends.push(S);if(pa)paths.push(pa)}
  ends.sort((a,b)=>a-b);const q=x=>ends[Math.floor(x*(ends.length-1))],mean=ends.reduce((a,b)=>a+b,0)/ends.length;
  st={p,T:p.T,paths,p5:q(.05),p95:q(.95)};readout(r,[['Mean ending price',f2(mean),1],['Median',f2(q(.5))],['5th–95th percentile',f2(q(.05),0)+' – '+f2(q(.95),0)],['P(loss)',pc(ends.filter(x=>x<100).length/ends.length,1)]]);draw()}
 calc({mu:8,s:25,T:3,n:500})}};

T.reg={n:'Regression playground',run(host){const{c,v,r}=frame(host);
 let pts=[[-4,-6],[-2,-1],[-1,-3],[0,1],[1,2],[2,1],[3,5],[5,6]];let fit;
 c.innerHTML='<p class="small">Each point is one month: market excess return (x) against a stock\'s excess return (y). Drag the points to see how the fitted line, R² and the slope\'s t-statistic respond.</p>';
 const pre=H('div','row');[['Strong fit',[[-4,-6],[-2,-3],[-1,-1.5],[0,.2],[1,1.6],[2,2.9],[3,4.2],[5,7]]],['Noisy',[[-4,3],[-2,-4],[-1,5],[0,-2],[1,4],[2,-3],[3,6],[5,1]]],['Outlier',[[-4,-5],[-2,-2],[-1,-1],[0,0],[1,1],[2,2],[3,3],[5,-8]]]].forEach(([n,p])=>{const b=H('button','btn ghost',n);b.onclick=()=>{pts=p.map(x=>[...x]);calc()};pre.append(b)});c.append(pre);
 let sv;const draw=fig(v,300,(W,Hh,s)=>{sv=s;if(!fit)return'';return chart(W,Hh,{x:[-8,8],y:[-10,10],xl:'market excess return (%)',yl:'stock excess return (%)',series:[{p:[[-8,fit.b0-8*fit.b1],[8,fit.b0+8*fit.b1]],c:lineC,l:`ŷ = ${f2(fit.b0)} + ${f2(fit.b1)}x`,li:1}],vl:[],pts:pts.map((p,i)=>({x:p[0],y:p[1],c:'var(--ink)',r:8,id:i+1})),area:pts.map(p=>({p:[[p[0]-.04,p[1]],[p[0]+.04,p[1]],[p[0]+.04,fit.b0+fit.b1*p[0]],[p[0]-.04,fit.b0+fit.b1*p[0]]],c:C2,o:.6}))})});
 let drag=null;v.addEventListener('pointerdown',e=>{const i=e.target.dataset&&e.target.dataset.i;if(!i)return;drag=+i-1;e.target.setPointerCapture(e.pointerId);e.preventDefault()});
 v.addEventListener('pointermove',e=>{if(drag==null||!sv)return;const bb=sv.getBoundingClientRect(),W=bb.width,Hh=bb.height,ml=W<420?40:52;const x=-8+(e.clientX-bb.left-ml)/(W-ml-16)*16,y=10-(e.clientY-bb.top-16)/(Hh-54)*20;pts[drag]=[Math.max(-7.8,Math.min(7.8,+x.toFixed(1))),Math.max(-9.8,Math.min(9.8,+y.toFixed(1)))];calc()});
 v.addEventListener('pointerup',()=>drag=null);v.addEventListener('pointercancel',()=>drag=null);
 note(v,'The slope is the stock\'s beta against the market. Red bars are residuals. R² is the share of the variation in y explained by x; the standard error of estimate (SEE) is the typical size of a residual. One outlier can swing the slope.');
 function calc(){const n=pts.length,mx=pts.reduce((a,p)=>a+p[0],0)/n,my=pts.reduce((a,p)=>a+p[1],0)/n;let sxy=0,sxx=0,syy=0;pts.forEach(([x,y])=>{sxy+=(x-mx)*(y-my);sxx+=(x-mx)**2;syy+=(y-my)**2});
  const b1=sxy/sxx,b0=my-b1*mx,sse=pts.reduce((a,[x,y])=>a+(y-b0-b1*x)**2,0),r2=1-sse/syy,see=Math.sqrt(sse/(n-2)),sb1=see/Math.sqrt(sxx),t=b1/sb1;fit={b0,b1};
  readout(r,[['Slope b₁',f2(b1),1],['Intercept b₀',f2(b0)],['R²',f2(r2,3)],['SEE',f2(see)],['t-stat of slope (df '+(n-2)+')',f2(t)]]);draw()}
 calc()}};

T.frontier={n:'Two-asset portfolio and the efficient frontier',run(host){const{c,v,r}=frame(host);let st;
 const draw=fig(v,300,(W,Hh)=>{if(!st)return'';const{curve,pt,mv,rf,tan}=st;const xm=Math.max(...curve.map(p=>p[0]))*1.15,ym=Math.max(...curve.map(p=>p[1]),rf)*1.2;
  return chart(W,Hh,{x:[0,xm],y:[0,ym],xf:v=>Math.round(v)+'%',yf:v=>+v.toFixed(1)+'%',xl:'risk: standard deviation',yl:'expected return',series:[{p:curve,c:lineC},{p:[[0,rf],[pt[0],pt[1]],[pt[0]*1.6,rf+(pt[1]-rf)*1.6]],c:C4,d:1,w:2,l:'CAL',li:2}],pts:[{x:0,y:rf,c:C4,l:'risk-free'},{x:mv[0],y:mv[1],c:'var(--mute)',hollow:1,l:'min variance',left:1},{x:st.a[0],y:st.a[1],c:'var(--ink)',r:4,l:'A'},{x:st.b[0],y:st.b[1],c:'var(--ink)',r:4,l:'B'},{x:pt[0],y:pt[1],c:lineC,r:7,l:'your mix'},{x:tan[0],y:tan[1],c:C4,hollow:1,r:6,l:'max Sharpe',left:1}]})});
 note(v,'Lower correlation bends the curve to the left: diversification cuts risk without cutting expected return. At ρ = 1 the curve is a straight line; at ρ = −1 a zero-risk mix exists. The capital allocation line runs from the risk-free asset through your mix; its slope is the Sharpe ratio.');
 controls(c,[{k:'e1',l:'Asset A expected return',min:0,max:20,step:.5,v:6,u:'%'},{k:'s1',l:'Asset A standard deviation',min:1,max:40,step:.5,v:8,u:'%'},{k:'e2',l:'Asset B expected return',min:0,max:20,step:.5,v:12,u:'%'},{k:'s2',l:'Asset B standard deviation',min:1,max:40,step:.5,v:20,u:'%'},{k:'rho',l:'Correlation ρ',min:-1,max:1,step:.05,v:.2},{k:'w',l:'Weight in asset A',min:0,max:100,step:1,v:60,u:'%'},{k:'rf',l:'Risk-free rate',min:0,max:8,step:.25,v:2,u:'%'}],calc);
 function calc(p){const sd=w=>Math.sqrt(w*w*p.s1**2+(1-w)**2*p.s2**2+2*w*(1-w)*p.rho*p.s1*p.s2),er=w=>w*p.e1+(1-w)*p.e2;const curve=[];let mv=[1e9,0],tan=[0,0],bs=-1e9;
  for(let k=0;k<=100;k++){const w=k/100,s=sd(w),e=er(w);curve.push([s,e]);if(s<mv[0])mv=[s,e];const sh=s>1e-9?(e-p.rf)/s:-1e9;if(sh>bs){bs=sh;tan=[s,e]}}
  const w=p.w/100,s=sd(w),e=er(w);st={curve,pt:[s,e],mv,rf:p.rf,tan,a:[p.s1,p.e1],b:[p.s2,p.e2]};
  readout(r,[['Portfolio expected return',f2(e)+'%'],['Portfolio standard deviation',f2(s)+'%',1],['Sharpe ratio',f2((e-p.rf)/s,3)],['Covariance',f2(p.rho*p.s1*p.s2,1)+' %²']]);draw()}
 calc({e1:6,s1:8,e2:12,s2:20,rho:.2,w:60,rf:2})}};

T.sml={n:'CAPM and the security market line',run(host){const{c,v,r}=frame(host);let st;
 const draw=fig(v,280,(W,Hh)=>{if(!st)return'';const{rf,em,b,f,req}=st,ym=Math.max(rf+(em-rf)*2.2,f)*1.15;return chart(W,Hh,{x:[0,2.2],y:[Math.min(0,f-1),ym],yf:v=>+v.toFixed(1)+'%',xl:'beta',yl:'expected return',series:[{p:[[0,rf],[2.2,rf+(em-rf)*2.2]],c:lineC,l:'SML',li:1}],vl:[{x:1,c:'var(--line)',l:'market'}],pts:[{x:b,y:req,c:lineC,hollow:1,l:'required '+f2(req)+'%',left:1},{x:b,y:f,c:f>=req?C3:C2,r:7,l:'forecast '+f2(f)+'%'}]})});
 note(v,'Only systematic risk (beta) is priced. A stock whose forecast return plots above the SML has positive alpha and looks undervalued; below the line, it looks overvalued.');
 controls(c,[{k:'rf',l:'Risk-free rate',min:0,max:8,step:.25,v:3,u:'%'},{k:'em',l:'Expected market return',min:2,max:15,step:.25,v:9,u:'%'},{k:'b',l:'Stock beta',min:0,max:2.2,step:.05,v:1.3},{k:'f',l:'Your forecast return for the stock',min:-5,max:25,step:.25,v:12,u:'%'}],calc);
 function calc(p){const req=p.rf+p.b*(p.em-p.rf);st={...p,req};readout(r,[['Market risk premium',f2(p.em-p.rf)+'%'],['Required return (CAPM)',f2(req)+'%',1],['Alpha = forecast − required',(p.f-req>=0?'+':'')+f2(p.f-req)+'%'],['Verdict',p.f>req?'Undervalued':p.f<req?'Overvalued':'Fairly valued']]);draw()}
 calc({rf:3,em:9,b:1.3,f:12})}};

/* ---------- Corporate Finance ---------- */
T.npv={n:'NPV profile and IRR',run(host){const{c,v,r}=frame(host);let cf=[-1000,300,350,400,250,100],st;
 c.innerHTML=`<div class="ctls">${cf.map((x,t)=>`<label class="ctl sel"><span class="cl">Cash flow year ${t}</span><input class="inp" type="number" step="any" data-t="${t}" value="${x}" inputmode="decimal"></label>`).join('')}</div>`;
 const rv=controls(c,[{k:'r',l:'Discount rate (cost of capital)',min:0,max:30,step:.25,v:10,u:'%'}],()=>calc());
 c.addEventListener('input',e=>{if(e.target.dataset.t!=null){const x=parseFloat(e.target.value);if(isFinite(x)){cf[+e.target.dataset.t]=x;calc()}}});
 const draw=fig(v,280,(W,Hh)=>{if(!st)return'';const pts=[];for(let k=0;k<=60;k++){const x=k/2;pts.push([x,npv(x/100,cf)])}const ys=pts.map(p=>p[1]);return chart(W,Hh,{x:[0,30],y:[Math.min(0,...ys)*1.1,Math.max(0,...ys)*1.1],xf:v=>v+'%',xl:'discount rate',yl:'NPV',series:[{p:pts,c:lineC}],pts:[{x:rv.r,y:st.n,c:lineC,r:7,l:'NPV '+f2(st.n,0)},...(isFinite(st.irr)?[{x:st.irr*100,y:0,c:C2,hollow:1,l:'IRR '+pc(st.irr),left:1}]:[])]})});
 note(v,'The NPV profile crosses zero at the IRR. Accept a project when NPV > 0, which for conventional cash flows is the same as IRR > cost of capital. When ranking mutually exclusive projects and the two rules disagree, follow NPV.');
 function calc(){const n=npv(rv.r/100,cf),irr=root(x=>npv(x,cf),-.9,5);let cum=0,pb=NaN;for(let t=0;t<cf.length;t++){const prev=cum;cum+=cf[t];if(t>0&&prev<0&&cum>=0){pb=t-1+(-prev)/cf[t];break}}
  st={n,irr};readout(r,[['NPV at '+rv.r+'%',f2(n),1],['IRR',pc(irr)],['Payback',isFinite(pb)?f2(pb)+' years':'not reached'],['Profitability index',f2(1+n/Math.abs(cf[0]),3)]]);draw()}
 calc()}};

T.ccc={n:'Cash conversion cycle',run(host){const{c,v,r}=frame(host);let st;
 const draw=fig(v,200,(W,Hh)=>{if(!st)return'';const{dio,dso,dpo}=st,mx=Math.max(dio+dso,dpo)*1.08,X=x=>48+x/mx*(W-64),y1=36,y2=96,y3=150;
  return`<rect x="${X(0)}" y="${y1}" width="${X(dio)-X(0)}" height="30" rx="4" style="fill:${C4}"/><text class="lb" x="${X(0)+6}" y="${y1+20}">inventory ${dio}d</text><rect x="${X(dio)}" y="${y1}" width="${X(dio+dso)-X(dio)}" height="30" rx="4" style="fill:${C3}"/><text class="lb" x="${X(dio)+6}" y="${y1+20}">receivables ${dso}d</text>
  <rect x="${X(0)}" y="${y2}" width="${X(dpo)-X(0)}" height="30" rx="4" style="fill:${C5}"/><text class="lb" x="${X(0)+6}" y="${y2+20}">payables ${dpo}d</text>
  <line x1="${X(dpo)}" x2="${X(dio+dso)}" y1="${y3}" y2="${y3}" style="stroke:${st.cc>=0?C2:C3};stroke-width:6"/><text class="lb" x="${(X(dpo)+X(dio+dso))/2}" y="${y3+22}" text-anchor="middle">cash conversion cycle ${st.cc} days</text>
  <text class="tk" x="${X(0)}" y="${y1-8}">buy inventory</text><text class="tk" x="${X(dio+dso)}" y="${y1-8}" text-anchor="end">collect cash</text>`});
 note(v,'The operating cycle is days of inventory plus days of receivables. Supplier credit (days payable) finances part of it; the rest — the cash conversion cycle — must be funded by the company. Shorter is more liquid, but stretching payables can strain suppliers.');
 controls(c,[{k:'dio',l:'Days of inventory on hand (DOH/DIO)',min:0,max:150,step:1,v:60},{k:'dso',l:'Days of sales outstanding (DSO)',min:0,max:120,step:1,v:45},{k:'dpo',l:'Days of payables outstanding (DPO)',min:0,max:150,step:1,v:40},{k:'sales',l:'Annual sales',min:100,max:5000,step:100,v:1000,u:'millions'}],calc);
 function calc(p){const cc=p.dio+p.dso-p.dpo;st={...p,cc};readout(r,[['Operating cycle',p.dio+p.dso+' days'],['Cash conversion cycle',cc+' days',1],['Working capital tied up (≈ sales × CCC / 365)',f2(p.sales*cc/365,0)+'m']]);draw()}
 calc({dio:60,dso:45,dpo:40,sales:1000})}};

T.capstruct={n:'Capital structure and WACC',run(host){const{c,v,r}=frame(host);let st;
 const draw=fig(v,280,(W,Hh)=>{if(!st)return'';return chart(W,Hh,{x:[0,80],y:[0,Math.max(...st.re.map(p=>p[1]))*1.05],xf:v=>v+'%',yf:v=>+v.toFixed(0)+'%',xl:'debt / total capital',yl:'cost of capital',series:[{p:st.re,c:C2,l:'cost of equity',li:60},{p:st.rd,c:C5,l:'after-tax cost of debt',li:75},{p:st.wa,c:lineC,w:3.5,l:'WACC',li:30}],vl:[{x:st.dv,c:'var(--ink)',l:'your mix'}],pts:[{x:st.min[0],y:st.min[1],c:lineC,hollow:1,r:6,l:'minimum WACC',left:1}]})});
 note(v,'Illustrative static trade-off model. Debt is cheaper than equity and its interest is tax-deductible, so WACC first falls. Higher leverage raises the cost of equity (MM with taxes) and, past a point, the cost of debt as distress risk grows — so WACC bottoms out at an optimal mix.');
 controls(c,[{k:'dv',l:'Debt / total capital',min:0,max:80,step:1,v:30,u:'%'},{k:'r0',l:'Unlevered cost of capital',min:4,max:16,step:.25,v:10,u:'%'},{k:'rd',l:'Pre-tax cost of debt (low leverage)',min:1,max:10,step:.25,v:5,u:'%'},{k:'t',l:'Tax rate',min:0,max:40,step:1,v:25,u:'%'},{k:'k',l:'Leverage where distress costs start',min:10,max:70,step:1,v:40,u:'%'}],calc);
 function calc(p){const f=dv=>{const w=dv/100,t=p.t/100,rd=p.rd+Math.max(0,dv-p.k)**1.6*.06,de=w/(1-w),re=p.r0+(p.r0-rd)*(1-t)*de+Math.max(0,dv-p.k)**1.6*.05*de;return{rd,re,wacc:w*rd*(1-t)+(1-w)*re}};
  const re=[],rd=[],wa=[];let min=[0,1e9];for(let d=0;d<=80;d++){const x=f(d);re.push([d,x.re]);rd.push([d,x.rd*(1-p.t/100)]);wa.push([d,x.wacc]);if(x.wacc<min[1])min=[d,x.wacc]}
  const x=f(p.dv);st={re,rd,wa,dv:p.dv,min};readout(r,[['Cost of equity',f2(x.re)+'%'],['After-tax cost of debt',f2(x.rd*(1-p.t/100))+'%'],['WACC',f2(x.wacc)+'%',1],['Optimal debt share (model)',min[0]+'%']]);draw()}
 calc({dv:30,r0:10,rd:5,t:25,k:40})}};

/* ---------- Financial Statement Analysis ---------- */
T.statements={n:'Linked three-statement sandbox',run(host){
 const TX=[['Issue shares for cash, 50',{cash:50,pic:50},{cff:50}],['Borrow from a bank, 40',{cash:40,debt:40},{cff:40}],['Buy equipment for cash, 60',{cash:-60,ppe:60},{cfi:-60}],['Buy inventory on credit, 30',{inv:30,ap:30},{}],['Sell goods costing 20 for 35 on credit',{ar:35,inv:-20,re:15},{},{rev:35,cogs:20}],['Collect receivables, 25',{cash:25,ar:-25},{cfo:25}],['Pay suppliers, 30',{cash:-30,ap:-30},{cfo:-30}],['Record depreciation, 10',{ppe:-10,re:-10},{},{dep:10}],['Pay wages in cash, 8',{cash:-8,re:-8},{cfo:-8},{opex:8}],['Pay interest, 3',{cash:-3,re:-3},{cfo:-3},{int:3}],['Pay a dividend, 5',{cash:-5,re:-5},{cff:-5}]];
 const L={cash:'Cash',ar:'Receivables',inv:'Inventory',ppe:'PP&E (net)',ap:'Payables',debt:'Debt',pic:'Paid-in capital',re:'Retained earnings',rev:'Revenue',cogs:'Cost of goods sold',opex:'Operating expenses',dep:'Depreciation',int:'Interest expense',cfo:'Operating (CFO)',cfi:'Investing (CFI)',cff:'Financing (CFF)'};
 let B,I,CF,log,last;const reset=()=>{B={cash:100,ar:0,inv:0,ppe:0,ap:0,debt:0,pic:100,re:0};I={rev:0,cogs:0,opex:0,dep:0,int:0};CF={cfo:0,cfi:0,cff:0};log=[];last={}};reset();
 const wrap=H('div','');wrap.innerHTML='<p class="small">Start: a company with 100 of cash and 100 of paid-in capital. Apply transactions and watch all three statements move. Interest and dividends follow US GAAP classification; under IFRS, interest paid may sit in operating or financing, and dividends paid in operating or financing.</p>';
 const btns=H('div','row');TX.forEach((t,k)=>{const b=H('button','btn ghost',t[0]);b.style.whiteSpace='normal';b.style.textAlign='left';b.onclick=()=>{last={};Object.entries(t[1]).forEach(([a,x])=>{B[a]+=x;last[a]=1});Object.entries(t[2]).forEach(([a,x])=>{CF[a]+=x;last[a]=1});Object.entries(t[3]||{}).forEach(([a,x])=>{I[a]+=x;last[a]=1});log.push(t[0]);show()};btns.append(b)});
 const rb=H('button','btn','Reset');rb.onclick=()=>{reset();show()};btns.append(rb);
 const out=H('div','');wrap.append(btns,out);host.append(wrap);
 function tb(title,rows){return`<div><h3>${title}</h3><table>${rows.map(([k,val,bold])=>`<tr${last[k]?' class="chg"':''}><td${bold?' style="font-weight:700"':''}>${L[k]||k}</td><td class="n"${bold?' style="font-weight:700"':''}>${f2(val,0)}</td></tr>`).join('')}</table></div>`}
 function show(){const ni=I.rev-I.cogs-I.opex-I.dep-I.int,ta=B.cash+B.ar+B.inv+B.ppe,tl=B.ap+B.debt,te=B.pic+B.re,ind=ni+I.dep-B.ar-B.inv+B.ap;
  out.innerHTML=`<div class="tbl3" style="margin-top:16px">${tb('Income statement',[['rev',I.rev],['cogs',-I.cogs],['opex',-I.opex],['dep',-I.dep],['int',-I.int],['Net income',ni,1]])}${tb('Balance sheet',[['cash',B.cash],['ar',B.ar],['inv',B.inv],['ppe',B.ppe],['Total assets',ta,1],['ap',B.ap],['debt',B.debt],['pic',B.pic],['re',B.re],['Liabilities + equity',tl+te,1]])}${tb('Cash flow statement',[['cfo',CF.cfo],['cfi',CF.cfi],['cff',CF.cff],['Change in cash',CF.cfo+CF.cfi+CF.cff,1]])}</div>
  <p class="note">Assets ${f2(ta,0)} = liabilities ${f2(tl,0)} + equity ${f2(te,0)} ${Math.abs(ta-tl-te)<1e-9?'✓ balances':'✗'}. Indirect method check: net income ${f2(ni,0)} + depreciation ${f2(I.dep,0)} − increase in receivables ${f2(B.ar,0)} − increase in inventory ${f2(B.inv,0)} + increase in payables ${f2(B.ap,0)} = CFO ${f2(ind,0)}.${log.length?' Last: '+log[log.length-1]+'.':''}</p>`}
 show()}};

T.inventory={n:'Inventory methods: FIFO, LIFO, weighted average',run(host){const{c,v,r}=frame(host);let st;
 const draw=fig(v,260,(W,Hh)=>{if(!st)return'';const M=st.m,mx=Math.max(...M.flatMap(x=>[x.cogs,x.end,x.gp]))*1.18,bars=[];const cols=[C2,C4,C3];M.forEach((x,i)=>[x.cogs,x.end,x.gp].forEach((y,j)=>bars.push({x0:i+j*.26-.39,x1:i+j*.26-.15,y,c:cols[j],l:f2(y,0)})));
  return chart(W,Hh,{x:[-.6,2.6],y:[0,mx],xt:[0,1,2],xf:v=>['FIFO','Weighted avg','LIFO'][v]||'',bars,yl:'red COGS · amber ending inventory · green gross profit'})});
 note(v,'Beginning inventory: 100 units at 10. Two purchases of 100 units follow at rising (or falling) prices. When prices rise, FIFO gives lower COGS, higher profit and a more current balance-sheet inventory; LIFO does the opposite. LIFO is not permitted under IFRS.');
 controls(c,[{k:'p',l:'Price change per purchase',min:-20,max:30,step:1,v:10,u:'%'},{k:'u',l:'Units sold',min:0,max:300,step:5,v:220},{k:'sp',l:'Selling price per unit',min:10,max:40,step:1,v:20}],calc);
 function calc(p){const lots=[[100,10],[100,10*(1+p.p/100)],[100,10*(1+p.p/100)**2]],tot=lots.reduce((a,l)=>a+l[0]*l[1],0),u=Math.min(p.u,300);
  const take=ord=>{let left=u,cogs=0;for(const[n,cst]of ord){const q=Math.min(n,left);cogs+=q*cst;left-=q}return cogs};const fifo=take(lots),lifo=take([...lots].reverse()),wac=u*tot/300,rev=u*p.sp;
  st={m:[fifo,wac,lifo].map(cg=>({cogs:cg,end:tot-cg,gp:rev-cg}))};readout(r,[['Revenue',f2(rev,0)],['FIFO gross profit',f2(rev-fifo,0),1],['LIFO gross profit',f2(rev-lifo,0)],['LIFO reserve (FIFO − LIFO inventory)',f2(lifo-fifo,0)]]);draw()}
 calc({p:10,u:220,sp:20})}};

T.deprec={n:'Depreciation methods',run(host){const{c,v,r}=frame(host);let st;
 const draw=fig(v,260,(W,Hh)=>{if(!st)return'';return chart(W,Hh,{x:[0,st.n],y:[0,st.cost*1.05],xl:'year',yl:'carrying amount',series:[{p:st.sl.map((x,k)=>[k,x]),c:lineC,l:'straight-line',li:Math.ceil(st.n/2)},{p:st.db.map((x,k)=>[k,x]),c:C2,l:'double-declining',li:1}],hl:[{y:st.salv,c:MU,d:1,l:'salvage value'}]})});
 const tbl=H('div','scroll');v.append(tbl);
 note(v,'Accelerated methods front-load expense: lower early profit, lower early carrying amount, same total over the life. Cash flow is unaffected except through taxes.');
 controls(c,[{k:'cost',l:'Cost',min:1000,max:100000,step:1000,v:50000},{k:'salv',l:'Salvage value',min:0,max:20000,step:500,v:5000},{k:'n',l:'Useful life',min:2,max:15,step:1,v:5,u:'years'}],calc);
 function calc(p){const n=p.n,sl=[p.cost],db=[p.cost],ex=[];let bv=p.cost;for(let k=1;k<=n;k++){const s=(p.cost-p.salv)/n;let d=Math.min(bv*2/n,Math.max(0,bv-p.salv));if(k===n)d=Math.max(0,bv-p.salv);bv-=d;sl.push(p.cost-s*k);db.push(bv);ex.push([k,s,d])}
  st={...p,sl,db};readout(r,[['Straight-line expense per year',f2((p.cost-p.salv)/n,0),1],['DDB expense in year 1',f2(ex[0][2],0)],['DDB rate',pc(2/n,1)]]);
  tbl.innerHTML=`<table><tr><th>Year</th><th class="n">Straight-line</th><th class="n">Double-declining</th></tr>${ex.map(([k,s,d])=>`<tr><td>${k}</td><td class="n">${f2(s,0)}</td><td class="n">${f2(d,0)}</td></tr>`).join('')}</table>`;draw()}
 calc({cost:50000,salv:5000,n:5})}};

T.dupont={n:'DuPont ROE tree',run(host){const{c,v,r}=frame(host);const tree=H('div','');v.append(tree);
 note(v,'ROE = tax burden × interest burden × EBIT margin × asset turnover × leverage. The first three multiply to net profit margin. Two firms with the same ROE can get there very differently — high margin, fast turnover or heavy leverage.');
 controls(c,[{k:'tb',l:'Tax burden (net income / EBT)',min:.5,max:1,step:.01,v:.75},{k:'ib',l:'Interest burden (EBT / EBIT)',min:.4,max:1,step:.01,v:.9},{k:'em',l:'EBIT margin (EBIT / revenue)',min:0,max:40,step:.5,v:12,u:'%'},{k:'at',l:'Asset turnover (revenue / assets)',min:.2,max:3,step:.05,v:1.1},{k:'lev',l:'Leverage (assets / equity)',min:1,max:6,step:.1,v:2}],calc);
 function calc(p){const npm=p.tb*p.ib*p.em/100,roa=npm*p.at,roe=roa*p.lev;readout(r,[['ROE',pc(roe),1],['ROA',pc(roa)],['Net profit margin',pc(npm)]]);
  const box=(l,val)=>`<div style="background:var(--panel);border-radius:10px;padding:8px 12px;text-align:center"><b style="font-size:18px">${val}</b><div class="small mute">${l}</div></div>`;
  tree.innerHTML=`<div style="display:grid;gap:10px;justify-items:center">${box('ROE',pc(roe))}<div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;width:100%">${box('net profit margin',pc(npm))}${box('× asset turnover',f2(p.at))}${box('× leverage',f2(p.lev,1)+'×')}</div><div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;width:100%">${box('tax burden',f2(p.tb))}${box('× interest burden',f2(p.ib))}${box('× EBIT margin',pc(p.em/100,1))}</div></div>`}
 calc({tb:.75,ib:.9,em:12,at:1.1,lev:2})}};

/* ---------- Equities ---------- */
T.ddm={n:'Dividend discount model',run(host){const{c,v,r}=frame(host);let st;
 const draw=fig(v,260,(W,Hh)=>{if(!st)return'';const pts=[];for(let k=0;k<=60;k++){const rr=st.p.g2+.6+k*(16-st.p.g2-.6)/60;pts.push([rr,st.val(rr)])}const ys=pts.map(p=>p[1]).filter(isFinite);return chart(W,Hh,{x:[pts[0][0],16],y:[0,Math.min(Math.max(...ys),st.v*3)*1.05],xf:v=>+v.toFixed(0)+'%',xl:'required return r',yl:'intrinsic value',series:[{p:pts,c:lineC}],pts:[{x:st.p.r,y:st.v,c:lineC,r:7,l:'value '+f2(st.v)}]})});
 note(v,'Value is very sensitive to the gap between r and the long-run growth rate g. The Gordon growth model needs r > g. With a high-growth phase, value = PV of the explicit dividends + PV of the terminal value at the end of that phase.');
 controls(c,[{k:'d0',l:'Dividend just paid D₀',min:.1,max:10,step:.05,v:2},{k:'r',l:'Required return r',min:2,max:16,step:.1,v:9,u:'%'},{k:'g1',l:'High growth rate g₁',min:-5,max:30,step:.5,v:12,u:'%'},{k:'n',l:'Years of high growth',min:0,max:10,step:1,v:3},{k:'g2',l:'Long-run growth g₂',min:-2,max:7,step:.1,v:4,u:'%'}],calc);
 function calc(p){const val=rr=>{const r_=rr/100,g1=p.g1/100,g2=p.g2/100;if(r_<=g2)return NaN;let pv=0,d=p.d0;for(let t=1;t<=p.n;t++){d*=1+g1;pv+=d/(1+r_)**t}const tv=d*(1+g2)/(r_-g2);return pv+tv/(1+r_)**p.n};
  const vv=val(p.r);st={p,val,v:vv};const g2=p.g2/100,r_=p.r/100;readout(r,[['Intrinsic value',isFinite(vv)?f2(vv):'r must exceed g₂',1],['D₁ (next dividend)',f2(p.d0*(1+(p.n>0?p.g1:p.g2)/100))],['Terminal value at year '+p.n,r_>g2?f2(p.d0*(1+p.g1/100)**p.n*(1+g2)/(r_-g2)):'—'],['Justified leading P/E (if payout 40%)',r_>g2?f2(.4/(r_-g2),1)+'×':'—']]);draw()}
 calc({d0:2,r:9,g1:12,n:3,g2:4})}};

/* ---------- Fixed Income ---------- */
T.bond={n:'Bond pricer: price, yield, duration, convexity',run(host){const{c,v,r}=frame(host);let st;
 const price=(cpn,y,n,f)=>{const cf=100*cpn/f,rr=y/f,N=Math.round(n*f);let p=0;for(let t=1;t<=N;t++)p+=(cf+(t===N?100:0))/(1+rr)**t;return p};
 const draw=fig(v,290,(W,Hh)=>{if(!st)return'';const{p,P0,md,cv}=st,pts=[];for(let k=0;k<=60;k++){const y=Math.max(0,p.y-6)+k*12/60;pts.push([y,price(p.c/100,y/100,p.n,p.f)])}const ys=pts.map(q=>q[1]),y1=p.y+p.dy/100,lin=[[p.y-6,P0*(1+md*.06)],[p.y+6,P0*(1-md*.06)]];
  return chart(W,Hh,{x:[pts[0][0],pts[60][0]],y:[Math.min(...ys)*.95,Math.max(...ys)*1.03],xf:v=>+v.toFixed(0)+'%',xl:'yield to maturity',yl:'price per 100 par',series:[{p:pts,c:lineC,l:'actual price',li:10},{p:lin,c:C4,d:1,w:2,l:'duration estimate',li:1}],pts:[{x:p.y,y:P0,c:lineC,r:6,l:f2(P0)},{x:y1,y:st.P1,c:'var(--ink)',r:5,l:'actual '+f2(st.P1),left:p.dy<0},{x:y1,y:st.P0d,c:C4,hollow:1,r:5}],hl:[{y:100,c:MU,d:1,l:'par'}]})});
 note(v,'Price falls as yield rises, along a convex curve. Duration is the slope (a straight-line estimate); adding convexity corrects for the curvature, so the estimate improves for large yield moves. Coupon rate above yield means a premium price.');
 controls(c,[{k:'c',l:'Annual coupon rate',min:0,max:12,step:.25,v:5,u:'%'},{k:'y',l:'Yield to maturity',min:.25,max:15,step:.05,v:6,u:'%'},{k:'n',l:'Years to maturity',min:1,max:30,step:1,v:10},{k:'f',l:'Coupons per year',v:'2',opts:[['1','Annual'],['2','Semiannual']]},{k:'dy',l:'Yield change',min:-300,max:300,step:5,v:100,u:'bp'}],calc);
 function calc(p){p.f=+p.f;const P0=price(p.c/100,p.y/100,p.n,p.f),rr=p.y/100/p.f,N=Math.round(p.n*p.f),cf=p.c/p.f;let mac=0,cx=0;for(let t=1;t<=N;t++){const pv=(cf+(t===N?100:0))/(1+rr)**t;mac+=t*pv;cx+=t*(t+1)*pv}
  mac=mac/P0/p.f;const md=mac/(1+rr),cv=cx/(P0*(1+rr)**2)/p.f**2,dy=p.dy/1e4,P1=price(p.c/100,p.y/100+dy,p.n,p.f),est1=-md*dy,est2=-md*dy+.5*cv*dy*dy;
  st={p,P0,md,cv,P1,P0d:P0*(1+est1)};readout(r,[['Price',f2(P0),1],['Macaulay duration',f2(mac)+' yrs'],['Modified duration',f2(md)],['Convexity',f2(cv,1)],['Actual % change',pc(P1/P0-1)],['Duration + convexity estimate',pc(est2)]]);draw()}
 calc({c:5,y:6,n:10,f:'2',dy:100})}};

T.curve={n:'Spot, forward and par curves',run(host){const{c,v,r}=frame(host);let st;
 const draw=fig(v,270,(W,Hh)=>{if(!st)return'';const all=[...st.s,...st.fw,...st.par];return chart(W,Hh,{x:[.6,5.4],xt:[1,2,3,4,5],xf:v=>v+'y',y:[Math.min(0,...all)-.3,Math.max(...all)+.6],yf:v=>+v.toFixed(1)+'%',xl:'maturity',yl:'rate',series:[{p:st.s.map((y,k)=>[k+1,y]),c:lineC,l:'spot',li:4},{p:st.fw.map((y,k)=>[k+1,y]),c:C2,d:1,l:'1-year forward',li:4},{p:st.par.map((y,k)=>[k+1,y]),c:C3,l:'par',li:2}]})});
 const tbl=H('div','scroll');v.append(tbl);
 note(v,'Forward rates are implied by spot rates: (1 + S₂)² = (1 + S₁)(1 + f₁,₁). An upward-sloping spot curve gives forwards above spot and par yields just below spot. The par rate is also the fixed rate on a plain interest rate swap with annual payments.');
 controls(c,[1,2,3,4,5].map((k,i)=>({k:'s'+k,l:k+'-year spot rate',min:-1,max:10,step:.05,v:[2,2.6,3.1,3.4,3.6][i],u:'%'})),calc);
 function calc(p){const s=[1,2,3,4,5].map(k=>p['s'+k]),df=s.map((x,k)=>1/(1+x/100)**(k+1)),fw=s.map((x,k)=>k===0?x:((1+x/100)**(k+1)/(1+s[k-1]/100)**k-1)*100);let sum=0;const par=df.map(d=>{sum+=d;return(1-d)/sum*100});
  st={s,fw,par};readout(r,[['5-year par rate',f2(par[4],3)+'%',1],['Forward rate 4y→5y',f2(fw[4],3)+'%']]);
  tbl.innerHTML=`<table><tr><th>Year</th><th class="n">Spot</th><th class="n">Discount factor</th><th class="n">Forward (1y, starting a year earlier)</th><th class="n">Par</th></tr>${s.map((x,k)=>`<tr><td>${k+1}</td><td class="n">${f2(x,2)}%</td><td class="n">${f2(df[k],4)}</td><td class="n">${f2(fw[k],3)}%</td><td class="n">${f2(par[k],3)}%</td></tr>`).join('')}</table>`;draw()}
 calc({s1:2,s2:2.6,s3:3.1,s4:3.4,s5:3.6})}};

T.credit={n:'Expected loss and credit spread',run(host){const{c,v,r}=frame(host);let st;
 const draw=fig(v,220,(W,Hh)=>{if(!st)return'';const xs=[];for(let k=0;k<=40;k++){const pd=k*.25;xs.push([pd,pd*(1-st.p.rr/100)])}return chart(W,Hh,{x:[0,10],y:[0,10],xf:v=>v+'%',yf:v=>v+'%',xl:'annual probability of default',yl:'expected loss rate ≈ credit spread',series:[{p:xs,c:lineC}],pts:[{x:st.p.pd,y:st.el*100,c:lineC,r:7,l:pc(st.el)}]})});
 note(v,'Expected loss = probability of default × loss given default, where LGD = exposure × (1 − recovery rate). A yield spread roughly compensates for expected loss; in practice spreads also include liquidity and risk premiums. Seniority raises recovery.');
 controls(c,[{k:'pd',l:'Probability of default (1 year)',min:0,max:10,step:.05,v:2,u:'%'},{k:'rr',l:'Recovery rate',min:0,max:90,step:1,v:40,u:'%'},{k:'ead',l:'Exposure at default',min:1,max:1000,step:1,v:100,u:'millions'},{k:'md',l:'Modified duration of the bond',min:.5,max:15,step:.5,v:6},{k:'ds',l:'Change in spread',min:-200,max:300,step:5,v:50,u:'bp'}],calc);
 function calc(p){const el=p.pd/100*(1-p.rr/100);st={p,el};readout(r,[['Loss given default',f2(p.ead*(1-p.rr/100),1)+'m'],['Expected loss',f2(p.ead*el,2)+'m',1],['Expected loss rate',pc(el)],['Price change from spread move (≈ −MD × Δs)',pc(-p.md*p.ds/1e4)]]);draw()}
 calc({pd:2,rr:40,ead:100,md:6,ds:50})}};

T.waterfall={n:'Securitisation loss waterfall',run(host){const{c,v,r}=frame(host);let st;
 const draw=fig(v,260,(W,Hh)=>{if(!st)return'';const T_=st.tr,bw=Math.min(140,(W-80)/3-20),X=i=>50+i*(bw+24),top=24,h=Hh-60,sc=h/Math.max(...T_.map(t=>t.size));
  return T_.map((t,i)=>{const hh=t.size*sc,lost=t.loss*sc,y=top+h-hh;return`<rect x="${X(i)}" y="${y}" width="${bw}" height="${hh}" rx="4" style="fill:${lineC};opacity:.25"/><rect x="${X(i)}" y="${y}" width="${bw}" height="${lost}" rx="4" style="fill:${C2}"/><text class="lb" x="${X(i)+bw/2}" y="${top+h+18}" text-anchor="middle">${t.n}</text><text class="lb" x="${X(i)+bw/2}" y="${y-6}" text-anchor="middle">${f2(t.loss,1)} of ${t.size} lost</text>`}).join('')});
 note(v,'Losses on the collateral pool hit the most junior tranche first. Each tranche is protected by the tranches below it (subordination); senior investors lose only after the equity and mezzanine tranches are wiped out. Prepayments, by contrast, are allocated by the deal\'s rules for principal, not by this loss order.');
 controls(c,[{k:'eq',l:'Equity (residual) tranche',min:0,max:30,step:1,v:5,u:'% of pool'},{k:'mz',l:'Mezzanine tranche',min:0,max:40,step:1,v:15,u:'% of pool'},{k:'loss',l:'Pool losses',min:0,max:60,step:.5,v:8,u:'% of pool'}],calc);
 function calc(p){const sen=Math.max(0,100-p.eq-p.mz);let L=p.loss;const tr=[['Equity',p.eq],['Mezzanine',p.mz],['Senior',sen]].map(([n,size])=>{const x=Math.min(size,L);L-=x;return{n,size,loss:x}});
  st={tr};readout(r,[['Senior subordination',f2(p.eq+p.mz,0)+'%'],['Equity loss',pc(tr[0].size?tr[0].loss/tr[0].size:0,0)],['Mezzanine loss',pc(tr[1].size?tr[1].loss/tr[1].size:0,0)],['Senior loss',pc(sen?tr[2].loss/sen:0,1),1]]);draw()}
 calc({eq:5,mz:15,loss:8})}};

/* ---------- Derivatives ---------- */
T.payoff={n:'Option and forward payoff builder',run(host){const{c,v,r}=frame(host);
 let legs=[{t:'lc',k:100,pr:6,q:1}];const TY={lc:'Long call',sc:'Short call',lp:'Long put',sp:'Short put',ls:'Long underlying',ss:'Short underlying',lf:'Long forward',sf:'Short forward'};
 const pay=(l,S)=>{const s=l.t[0]==='l'?1:-1,k=l.t[1];let x=k==='c'?Math.max(0,S-l.k):k==='p'?Math.max(0,l.k-S):k==='s'?S-l.k:S-l.k;return s*l.q*x};
 const profit=(l,S)=>pay(l,S)-(l.t[1]==='c'||l.t[1]==='p'?(l.t[0]==='l'?1:-1)*l.q*l.pr:0);
 const PRE={'Covered call':[{t:'ls',k:100,pr:0,q:1},{t:'sc',k:110,pr:4,q:1}],'Protective put':[{t:'ls',k:100,pr:0,q:1},{t:'lp',k:95,pr:3,q:1}],'Bull call spread':[{t:'lc',k:95,pr:8,q:1},{t:'sc',k:110,pr:3,q:1}],'Long straddle':[{t:'lc',k:100,pr:6,q:1},{t:'lp',k:100,pr:5,q:1}],'Long forward':[{t:'lf',k:100,pr:0,q:1}]};
 const list=H('div','ctls'),pre=H('div','row'),add=H('div','row');c.append(pre,list,add);
 Object.entries(PRE).forEach(([n,ls])=>{const b=H('button','btn ghost',n);b.onclick=()=>{legs=ls.map(x=>({...x}));build()};pre.append(b)});
 const sel=H('select','inp');sel.innerHTML=Object.entries(TY).map(([k,n])=>`<option value="${k}">${n}</option>`).join('');const ab=H('button','btn','Add position');ab.onclick=()=>{legs.push({t:sel.value,k:100,pr:sel.value[1]==='c'||sel.value[1]==='p'?5:0,q:1});build()};add.append(sel,ab);
 function build(){list.innerHTML=legs.map((l,i)=>`<div style="background:var(--panel);border-radius:10px;padding:10px"><div class="row" style="justify-content:space-between"><b>${TY[l.t]}</b><button class="btn ghost" data-del="${i}" style="min-height:36px">Remove</button></div><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:6px"><label class="small">${l.t[1]==='s'?'Entry price':l.t[1]==='f'?'Forward price':'Strike'}<input class="inp" type="number" step="any" data-i="${i}" data-f="k" value="${l.k}"></label>${l.t[1]==='c'||l.t[1]==='p'?`<label class="small">Premium<input class="inp" type="number" step="any" data-i="${i}" data-f="pr" value="${l.pr}"></label>`:''}</div></div>`).join('')||'<p class="mute small">Add a position.</p>';calc()}
 list.addEventListener('input',e=>{const i=e.target.dataset.i;if(i==null)return;const x=parseFloat(e.target.value);if(isFinite(x)){legs[+i][e.target.dataset.f]=x;calc()}});
 list.addEventListener('click',e=>{const d=e.target.dataset.del;if(d!=null){legs.splice(+d,1);build()}});
 let st;const draw=fig(v,300,(W,Hh)=>{if(!st)return'';const ys=[...st.pay,...st.prof].map(p=>p[1]),lo=Math.min(...ys),hi=Math.max(...ys),pad=(hi-lo||10)*.12;return chart(W,Hh,{x:[st.lo,st.hi],y:[lo-pad,hi+pad],xl:'price of the underlying at expiration',yl:'at expiration — dashed: payoff, solid: profit',series:[{p:st.pay,c:MU,d:1,w:2},{p:st.prof,c:lineC,w:3}],pts:st.be.map(b=>({x:b,y:0,c:C2,hollow:1,l:'breakeven '+f2(b,1)}))})});
 note(v,'Payoff ignores the option premium; profit subtracts what was paid (or adds what was received). A long call has limited loss and unlimited upside; a short call the reverse. Forwards have symmetric, linear payoffs and no upfront premium.');
 function calc(){const ks=legs.map(l=>l.k),lo=Math.max(0,Math.min(...ks,100)*.6),hi=Math.max(...ks,100)*1.4,pay=[],prof=[];for(let k=0;k<=120;k++){const S=lo+(hi-lo)*k/120;pay.push([S,legs.reduce((a,l)=>a+pay_(l,S),0)]);prof.push([S,legs.reduce((a,l)=>a+profit(l,S),0)])}
  const be=[];for(let k=1;k<prof.length;k++){const[a,b]=[prof[k-1],prof[k]];if((a[1]<0&&b[1]>=0)||(a[1]>0&&b[1]<=0))be.push(a[0]+(b[0]-a[0])*(-a[1])/(b[1]-a[1]))}
  const net=legs.reduce((a,l)=>a+(l.t[1]==='c'||l.t[1]==='p'?(l.t[0]==='l'?-1:1)*l.pr:0),0),pv=prof.map(p=>p[1]);
  st={pay,prof,lo,hi,be};readout(r,[['Net premium',(net>=0?'+':'')+f2(net)+(net>=0?' received':' paid')],['Max profit in range',f2(Math.max(...pv))+(pv[120]>pv[119]+1e-9?' (rising)':''),1],['Max loss in range',f2(Math.min(...pv))+(pv[120]<pv[119]-1e-9?' (falling)':'')],['Breakeven',be.map(b=>f2(b,1)).join(', ')||'—']]);draw()}
 const pay_=pay;build()}};

T.forward={n:'Forward pricing and cost of carry',run(host){const{c,v,r}=frame(host);
 const out=H('div','');v.append(out);
 note(v,'No-arbitrage forward price: F₀ = (S₀ − PV of benefits + PV of costs) × (1 + r)ᵀ. If the market forward is higher, sell it and buy the asset with borrowed money (cash-and-carry); if lower, do the reverse. During the life, a long forward is worth Sₜ − PV of remaining benefits + PV of remaining costs − PV(F₀).');
 controls(c,[{k:'s0',l:'Spot price today S₀',min:10,max:200,step:.5,v:100},{k:'r',l:'Risk-free rate (annual)',min:0,max:10,step:.1,v:4,u:'%'},{k:'T',l:'Time to expiration',min:.25,max:3,step:.25,v:1,u:'years'},{k:'inc',l:'PV of income on the asset (dividends, coupons)',min:0,max:10,step:.1,v:1.5},{k:'cost',l:'PV of carrying costs (storage)',min:0,max:10,step:.1,v:0},{k:'mkt',l:'Quoted market forward price',min:50,max:250,step:.1,v:105},{k:'t',l:'Later valuation date t',min:0,max:3,step:.25,v:.5,u:'years'},{k:'st',l:'Spot price at t',min:10,max:250,step:.5,v:108}],calc);
 function calc(p){const F=(p.s0-p.inc+p.cost)*(1+p.r/100)**p.T,gap=p.mkt-F,t=Math.min(p.t,p.T),Vt=p.st-F/(1+p.r/100)**(p.T-t);
  readout(r,[['No-arbitrage forward F₀',f2(F),1],['Market − fair',(gap>=0?'+':'')+f2(gap)],['Value of long forward at t (no income left)',f2(Vt)]]);
  out.innerHTML=`<p>${Math.abs(gap)<.005?'The quoted forward is fair: no arbitrage.':gap>0?`The quoted forward is <b>too high</b>. Cash-and-carry: borrow ${f2(p.s0)}, buy the asset, sell the forward at ${f2(p.mkt)}. At expiration deliver the asset and repay the loan, locking in about ${f2(gap)} per unit.`:`The quoted forward is <b>too low</b>. Reverse cash-and-carry: short the asset, lend the proceeds, buy the forward at ${f2(p.mkt)}, locking in about ${f2(-gap)} per unit.`}</p>`}
 calc({s0:100,r:4,T:1,inc:1.5,cost:0,mkt:105,t:.5,st:108})}};

T.parity={n:'Put–call parity',run(host){const{c,v,r}=frame(host);const out=H('div','');v.append(out);
 note(v,'Fiduciary call (call + bond paying K) = protective put (put + underlying). Rearranging creates any position synthetically: for example, synthetic call = put + underlying − bond. If quoted prices break parity, buy the cheap side and sell the expensive side.');
 controls(c,[{k:'s',l:'Underlying price S₀',min:20,max:200,step:.5,v:52},{k:'k',l:'Strike K',min:20,max:200,step:.5,v:50},{k:'r',l:'Risk-free rate',min:0,max:10,step:.1,v:4,u:'%'},{k:'T',l:'Time to expiration',min:.1,max:3,step:.05,v:.5,u:'years'},{k:'c',l:'Call price',min:0,max:50,step:.05,v:4.5},{k:'p',l:'Quoted put price',min:0,max:50,step:.05,v:1.8}],calc);
 function calc(p){const pvk=p.k/(1+p.r/100)**p.T,fair=p.c+pvk-p.s,gap=p.p-fair;readout(r,[['PV of strike',f2(pvk)],['Parity put price c + PV(K) − S',f2(fair),1],['Quoted − parity',(gap>=0?'+':'')+f2(gap)]]);
  out.innerHTML=`<table><tr><th>Side</th><th class="n">Value</th></tr><tr><td>Fiduciary call: c + PV(K)</td><td class="n">${f2(p.c+pvk)}</td></tr><tr><td>Protective put: p + S₀ (quoted put)</td><td class="n">${f2(p.p+p.s)}</td></tr></table><p style="margin-top:10px">${Math.abs(gap)<.01?'Parity holds.':gap>0?'The put is <b>expensive</b>: sell the protective put side (write the put, short the underlying) and buy the fiduciary call (buy the call, lend PV of K) to lock in the difference.':'The put is <b>cheap</b>: buy the protective put (buy the put and the underlying) and sell the fiduciary call (write the call, borrow PV of K) to lock in the difference.'}</p>`}
 calc({s:52,k:50,r:4,T:.5,c:4.5,p:1.8})}};

T.binomial={n:'One-period binomial model',run(host){const{c,v,r}=frame(host);let st;
 const draw=fig(v,240,(W,Hh)=>{if(!st)return'';const x0=60,x1=W-120,ym=Hh/2,yu=40,yd=Hh-40;const nd=(x,y,a,b)=>`<circle cx="${x}" cy="${y}" r="6" style="fill:${lineC}"/><text class="lb" x="${x+12}" y="${y-4}">${a}</text><text class="lb" x="${x+12}" y="${y+14}" style="fill:var(--mute)">${b}</text>`;
  return`<line x1="${x0}" y1="${ym}" x2="${x1}" y2="${yu}" style="stroke:${lineC};stroke-width:3"/><line x1="${x0}" y1="${ym}" x2="${x1}" y2="${yd}" style="stroke:${lineC};stroke-width:3"/><text class="lb" x="${(x0+x1)/2}" y="${(ym+yu)/2-8}" text-anchor="middle">q = ${f2(st.q,3)}</text><text class="lb" x="${(x0+x1)/2}" y="${(ym+yd)/2+18}" text-anchor="middle">1 − q = ${f2(1-st.q,3)}</text>${nd(x0,ym,'S₀ = '+f2(st.p.s),'option = '+f2(st.v,3))}${nd(x1,yu,'S⁺ = '+f2(st.su),'payoff = '+f2(st.cu))}${nd(x1,yd,'S⁻ = '+f2(st.sd),'payoff = '+f2(st.cd))}`});
 note(v,'Risk-neutral probability q = (1 + r − d) / (u − d). The option value is the expected payoff under q, discounted at the risk-free rate. The hedge ratio says how many units of the underlying replicate the option; real-world probabilities never enter.');
 controls(c,[{k:'s',l:'Underlying price S₀',min:10,max:200,step:1,v:50},{k:'u',l:'Up factor u',min:1.01,max:2,step:.01,v:1.25},{k:'d',l:'Down factor d',min:.5,max:.99,step:.01,v:.8},{k:'r',l:'Risk-free rate for the period',min:0,max:15,step:.1,v:5,u:'%'},{k:'k',l:'Strike',min:10,max:200,step:1,v:50},{k:'ty',l:'Option',v:'c',opts:[['c','Call'],['p','Put']]}],calc);
 function calc(p){const R=1+p.r/100,q=(R-p.d)/(p.u-p.d),su=p.s*p.u,sd=p.s*p.d,po=S=>p.ty==='c'?Math.max(0,S-p.k):Math.max(0,p.k-S),cu=po(su),cd=po(sd),val=(q*cu+(1-q)*cd)/R,h=(cu-cd)/(su-sd);
  st={p,q,su,sd,cu,cd,v:val};readout(r,[['Option value',f2(val,3),1],['Risk-neutral probability q',q>0&&q<1?f2(q,4):'invalid: need d < 1 + r < u'],['Hedge ratio',f2(h,4)]]);draw()}
 calc({s:50,u:1.25,d:.8,r:5,k:50,ty:'c'})}};

/* ---------- Economics ---------- */
T.fx={n:'Cross rates and forward points',run(host){const{c,v,r}=frame(host);const out=H('div','');v.append(out);
 note(v,'Quotes read price currency per base currency: EUR/USD 1.10 means 1 euro costs 1.10 dollars. Covered interest parity: F = S × (1 + i_price × T) / (1 + i_base × T), using simple interest for periods under a year. The currency with the higher interest rate trades at a forward discount.');
 controls(c,[{k:'eu',l:'EUR/USD spot (USD per EUR)',min:.8,max:1.5,step:.0001,v:1.1},{k:'uj',l:'USD/JPY spot (JPY per USD)',min:80,max:200,step:.01,v:150},{k:'ie',l:'EUR interest rate',min:-1,max:8,step:.05,v:2.5,u:'%'},{k:'iu',l:'USD interest rate',min:-1,max:8,step:.05,v:4,u:'%'},{k:'T',l:'Forward term',min:1,max:24,step:1,v:6,u:'months'}],calc);
 function calc(p){const cross=p.eu*p.uj,T=p.T/12,F=p.eu*(1+p.iu/100*T)/(1+p.ie/100*T),pts=(F-p.eu)*1e4;
  readout(r,[['EUR/JPY cross',f2(cross,2),1],['EUR/USD forward',f2(F,4)],['Forward points',(pts>=0?'+':'')+f2(pts,1)]]);
  out.innerHTML=`<p>The euro trades at a forward <b>${F>p.eu?'premium':'discount'}</b> of ${pc(Math.abs(F/p.eu-1),3)} against the dollar, because the euro interest rate is ${p.ie<p.iu?'lower':'higher'} than the dollar rate. EUR/JPY = EUR/USD × USD/JPY: the USD cancels.</p>`}
 calc({eu:1.1,uj:150,ie:2.5,iu:4,T:6})}};

/* ---------- Alternative investments ---------- */
T.fees={n:'Hedge fund fee calculator',run(host){const{c,v,r}=frame(host);const out=H('div','');v.append(out);
 note(v,'Here the management fee is charged on year-end assets and the incentive fee is calculated net of the management fee, only on gains above the high-water mark and, if set, a hard hurdle. Fee terms vary by fund; always read which basis applies.');
 controls(c,[{k:'a0',l:'Assets at start of year',min:50,max:500,step:1,v:100,u:'millions'},{k:'hwm',l:'High-water mark',min:50,max:600,step:1,v:100,u:'millions'},{k:'g',l:'Gross return this year',min:-40,max:60,step:.5,v:20,u:'%'},{k:'m',l:'Management fee',min:0,max:3,step:.25,v:2,u:'%'},{k:'i',l:'Incentive fee',min:0,max:30,step:1,v:20,u:'%'},{k:'h',l:'Hard hurdle rate',min:0,max:10,step:.5,v:0,u:'%'}],calc);
 function calc(p){const end=p.a0*(1+p.g/100),mf=end*p.m/100,after=end-mf,base=Math.max(p.hwm,p.a0*(1+p.h/100)),inc=Math.max(0,after-base)*p.i/100,net=after-inc;
  readout(r,[['Management fee',f2(mf)+'m'],['Incentive fee',f2(inc)+'m'],['Total fees',f2(mf+inc)+'m'],['Net return to investors',pc(net/p.a0-1),1]]);
  out.innerHTML=`<p>Gross value ${f2(end)}m − management fee ${f2(mf)}m = ${f2(after)}m. Incentive fee applies above ${f2(base)}m. New high-water mark: ${f2(Math.max(p.hwm,net))}m.</p>`}
 calc({a0:100,hwm:100,g:20,m:2,i:20,h:0})}};

T.caprate={n:'Real estate direct capitalisation',run(host){const{c,v,r}=frame(host);let st;
 const draw=fig(v,240,(W,Hh)=>{if(!st)return'';const pts=[];for(let k=0;k<=50;k++){const cr=3+k*.14;pts.push([cr,st.noi/(cr/100)])}return chart(W,Hh,{x:[3,10],y:[0,Math.max(...pts.map(p=>p[1]))*1.05],xf:v=>v+'%',xl:'capitalisation rate',yl:'property value',series:[{p:pts,c:lineC}],pts:[{x:st.cr,y:st.val,c:lineC,r:7,l:f2(st.val,0)}]})});
 note(v,'Value = net operating income / cap rate. NOI is rental income less vacancy and operating expenses, before financing and depreciation. A cap rate is roughly the discount rate minus expected NOI growth, so falling rates or rising growth expectations raise values.');
 controls(c,[{k:'rent',l:'Potential gross rental income',min:100,max:5000,step:10,v:1200,u:'thousands'},{k:'vac',l:'Vacancy and collection loss',min:0,max:30,step:.5,v:5,u:'%'},{k:'opex',l:'Operating expenses',min:0,max:2000,step:10,v:380,u:'thousands'},{k:'cr',l:'Cap rate',min:3,max:10,step:.05,v:6,u:'%'}],calc);
 function calc(p){const noi=p.rent*(1-p.vac/100)-p.opex,val=noi/(p.cr/100);st={noi,val,cr:p.cr};readout(r,[['Net operating income',f2(noi,0)+'k'],['Value',f2(val,0)+'k',1]]);draw()}
 calc({rent:1200,vac:5,opex:380,cr:6})}};

T.commod={n:'Commodity futures return components',run(host){const{c,v,r}=frame(host);let st;
 const draw=fig(v,220,(W,Hh)=>{if(!st)return'';const it=st.items,mx=Math.max(...it.map(x=>Math.abs(x[1])),1)*1.3;return chart(W,Hh,{x:[-.6,it.length-.4],y:[-mx,mx],xt:it.map((_,i)=>i),xf:v=>(it[v]||[''])[0],yf:v=>v+'%',bars:it.map(([n,y],i)=>({x0:i-.3,x1:i+.3,y,c:i===it.length-1?lineC:y>=0?C3:C2,l:f2(y,1)+'%'}))})});
 note(v,'A fully collateralised long futures position earns three parts: the change in spot price, the roll return from replacing expiring contracts, and interest on the collateral. In backwardation (futures below spot) rolling earns a positive return; in contango it costs.');
 controls(c,[{k:'sp',l:'Spot price return',min:-30,max:30,step:.5,v:4,u:'%'},{k:'curve',l:'Futures curve slope (near vs next contract, per roll)',min:-3,max:3,step:.1,v:1,u:'% contango(+)/backwardation(−)'},{k:'rolls',l:'Rolls per year',min:1,max:12,step:1,v:4},{k:'cy',l:'Collateral yield',min:0,max:8,step:.1,v:3.5,u:'%'}],calc);
 function calc(p){const roll=-p.curve*p.rolls,items=[['Spot',p.sp],['Roll',roll],['Collateral',p.cy],['Total',p.sp+roll+p.cy]];st={items};readout(r,[['Curve shape',p.curve>0?'Contango':p.curve<0?'Backwardation':'Flat'],['Roll return',f2(roll,1)+'%'],['Total return (approx.)',f2(p.sp+roll+p.cy,1)+'%',1]]);draw()}
 calc({sp:4,curve:1,rolls:4,cy:3.5})}};

T.returns.sweep='x';
T.normal.sweep='x';
T.hyp.sweep='n';
T.mc.sweep='s';
T.frontier.sweep='rho';
T.sml.sweep='b';
T.npv.sweep='r';
T.ccc.sweep='dpo';
T.capstruct.sweep='dv';
T.inventory.sweep='p';
T.deprec.sweep='n';
T.dupont.sweep='lev';
T.ddm.sweep='r';
T.bond.sweep='y';
T.curve.sweep='s5';
T.credit.sweep='pd';
T.waterfall.sweep='loss';
T.forward.sweep='mkt';
T.parity.sweep='p';
T.binomial.sweep='u';
T.fx.sweep='iu';
T.fees.sweep='g';
T.caprate.sweep='cr';
T.commod.sweep='curve';
window.BASIS_TOOLS=T;window.BASIS_TOOLS_HELP={chart,ticks,f2,pc};
}
