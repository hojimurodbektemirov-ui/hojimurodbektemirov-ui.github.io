{
const TOP={s:"Sanoq sistemalari",i:"Axborot o'lchovi",m:"Mantiq algebrasi",a:"Algoritmlar",p:"Python",e:"Excel",h:"HTML va CSS",n:"Kompyuter va tarmoqlar",d:"Ma'lumotlar bazasi",w:"Ofis dasturlari va xavfsizlik",c:"Scratch",t:"Kodlash va kompyuter tarixi",k:"Pedagogika va metodika"};
const SHORT={s:"Sanoq",i:"Axborot",m:"Mantiq",a:"Algoritm",p:"Python",e:"Excel",h:"HTML",n:"Tarmoq",d:"MB",w:"Ofis",c:"Scratch",t:"Tarix",k:"Pedagogika"};
const TK=Object.keys(TOP),Q=window.Q||[],L=window.L||{},DAY=864e5;
const $=s=>document.querySelector(s),esc=t=>String(t).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const pad=n=>String(n).padStart(2,"0"),dkey=t=>{const d=new Date(t);return d.getFullYear()+"-"+pad(d.getMonth()+1)+"-"+pad(d.getDate())};
const dshort=t=>{const d=new Date(t);return pad(d.getDate())+"."+pad(d.getMonth()+1)};
const MON=["yan","fev","mar","apr","may","iyn","iyl","avg","sen","okt","noy","dek"];
const dlong=t=>{const d=new Date(t);return d.getDate()+"-"+MON[d.getMonth()]};
const byTopic=k=>Q.map((q,i)=>i).filter(i=>Q[i][0]===k);
const PAST=Q.map((q,i)=>i).filter(i=>Q[i][5]);
$("#fQ").textContent=Q.length;$("#fP").textContent=PAST.length;

// ---------- holat ----------
let st={log:[],errs:{},exams:[],read:{}};
try{const o=JSON.parse(localStorage.getItem("ps-att")||"null");if(o)st=Object.assign(st,o);else{const old=JSON.parse(localStorage.getItem("att-inf")||"null");if(old){st.errs=old.errs||{};st.read=old.read||{}}}}catch(e){}
const save=()=>{if(st.log.length>8000)st.log=st.log.slice(-8000);try{localStorage.setItem("ps-att",JSON.stringify(st))}catch(e){}};
function record(i,ok,ms){st.log.push([Date.now(),i,ok?1:0,Math.round(ms||0)]);if(ok)delete st.errs[i];else st.errs[i]=1}

// ---------- namuna ma'lumot (faqat bo'sh holatda) ----------
function demo(){
  let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
  const now=new Date();now.setHours(19,0,0,0);const log=[],exams=[];
  for(let d=96;d>=1;d--){
    if(rnd()<.3)continue;const day=now.getTime()-d*DAY-Math.floor(rnd()*13)*36e5,skill=.5+.4*(1-d/96),n=8+Math.floor(rnd()*30);
    for(let j=0;j<n;j++){const i=Math.floor(rnd()*Q.length),hard=Q[i][0]==="p"||Q[i][0]==="m"?.1:0;log.push([day+j*50000,i,rnd()<skill-hard?1:0,20000+rnd()*70000])}
    if(d%11===3){const sc=Math.round(Math.min(97,(skill-.05)*100+rnd()*8)),right=Math.round(sc*.4);
      exams.push({ts:day+36e5,n:40,right,score:Math.round(right/40*100),mins:80,used:Math.round(45+rnd()*30),res:Array.from({length:40},()=>rnd()<right/40),ids:shuf(Q.map((q,i)=>i)).slice(0,40),dur:Array.from({length:40},()=>Math.round(25+rnd()*110))})}
  }
  return {log,exams,errs:{},read:{}};
}
let DEMO=null;const D=()=>{if(st.log.length||st.exams.length)return st;return DEMO||(DEMO=demo())};
const isDemo=()=>!st.log.length&&!st.exams.length;

// ---------- hisob-kitob ----------
function stats(s){
  const last={},att={},okA={},days={};
  s.log.forEach(([t,i,ok])=>{last[i]=ok;const k=Q[i]?Q[i][0]:null;if(!k)return;att[k]=(att[k]||0)+1;okA[k]=(okA[k]||0)+ok;const dk=dkey(t);days[dk]=(days[dk]||0)+1});
  const T={};TK.forEach(k=>{const ids=byTopic(k),seen=ids.filter(i=>i in last).length,cor=ids.filter(i=>last[i]===1).length;T[k]={total:ids.length,seen,cor,att:att[k]||0,okA:okA[k]||0,p:(cor+.25*(ids.length-seen))/ids.length}});
  const subjTot=TK.filter(k=>k!=="k").reduce((a,k)=>a+T[k].total,0);
  const pred=Math.round(100*(35/40*TK.filter(k=>k!=="k").reduce((a,k)=>a+T[k].p*T[k].total/subjTot,0)+5/40*T.k.p));
  const seen=Object.keys(last).length,cor=Object.values(last).filter(v=>v===1).length,atts=s.log.length,okAll=s.log.reduce((a,l)=>a+l[2],0);
  let streak=0;for(let d=new Date();;d=new Date(d.getTime()-DAY)){if(days[dkey(d)])streak++;else if(streak||dkey(d)!==dkey(Date.now()))break}
  let best=0,run=0;Object.keys(days).sort().forEach((k,ix,arr)=>{const prev=ix&&new Date(k)-new Date(arr[ix-1])<=DAY*1.5;run=prev?run+1:1;best=Math.max(best,run)});
  return {last,T,pred,seen,cor,atts,okAll,days,streak,bestStreak:best};
}

// ---------- grafik yordamchilari ----------
const FIG={},ro=new ResizeObserver(es=>es.forEach(e=>FIG[e.target.id]&&FIG[e.target.id]()));
function fig(id,draw){const el=document.getElementById(id);if(!el)return;if(!el.querySelector("svg"))el.innerHTML='<svg></svg><div class="tip"></div>';
  const s=el.querySelector("svg"),tip=el.querySelector(".tip");FIG[id]=()=>{const W=el.clientWidth,H=el.clientHeight;if(!W)return;s.setAttribute("viewBox",`0 0 ${W} ${H}`);s.onpointermove=s.onpointerleave=null;tip.classList.remove("on");draw(s,W,H,tip)};ro.observe(el);FIG[id]()}
function tipAt(tip,W,x,y,html){tip.innerHTML=html;tip.classList.add("on");const w=tip.offsetWidth,h=tip.offsetHeight;tip.style.left=Math.max(0,Math.min(W-w,x+14))+"px";tip.style.top=Math.max(-10,y-h-10)+"px"}
const svgPt=(s,e)=>{const r=s.getBoundingClientRect();return [e.clientX-r.left,e.clientY-r.top]};
const emptyTxt=(s,W,H,t)=>{s.innerHTML=`<text x="${W/2}" y="${H/2}" text-anchor="middle" style="font-size:14px">${esc(t)}</text>`};
function spark(vals,bars){if(vals.length<2)return `<svg viewBox="0 0 100 36" preserveAspectRatio="none" aria-hidden="true"><line x1="0" y1="34" x2="100" y2="34" stroke="var(--line)" stroke-width="2" vector-effect="non-scaling-stroke"/></svg>`;
  const mx=Math.max(...vals,1),mn=bars?0:Math.min(...vals),n=vals.length,Y=v=>34-(v-mn)/((mx-mn)||1)*30;
  if(bars){const w=100/n;return `<svg viewBox="0 0 100 36" preserveAspectRatio="none" aria-hidden="true">${vals.map((v,i)=>`<rect x="${i*w+w*.15}" y="${Y(v)}" width="${w*.7}" height="${Math.max(0,34-Y(v))||.5}" rx=".6" fill="var(--h3)"/>`).join("")}</svg>`}
  const pts=vals.map((v,i)=>`${(i/(n-1)*100).toFixed(2)},${Y(v).toFixed(2)}`).join(" ");
  return `<svg viewBox="0 0 100 36" preserveAspectRatio="none" aria-hidden="true"><polygon points="0,36 ${pts} 100,36" fill="color-mix(in srgb,var(--blue) 14%,transparent)"/><polyline points="${pts}" fill="none" stroke="var(--blue)" stroke-width="2" vector-effect="non-scaling-stroke" stroke-linejoin="round"/></svg>`}

function gauge(score){
  const cx=120,cy=130,r=94,a=v=>Math.PI*(1-v/100),P=v=>[cx+r*Math.cos(a(v)),cy-r*Math.sin(a(v))];
  const arc=(v0,v1)=>{const[p,q]=[P(v0),P(v1)];return `M${p[0].toFixed(1)} ${p[1].toFixed(1)}A${r} ${r} 0 0 1 ${q[0].toFixed(1)} ${q[1].toFixed(1)}`};
  const t1=[cx+(r-18)*Math.cos(a(86)),cy-(r-18)*Math.sin(a(86))],t2=[cx+(r+12)*Math.cos(a(86)),cy-(r+12)*Math.sin(a(86))],col=score>=86?"#3cc47c":"#ffb27a";
  $("#gauge").innerHTML=`<path d="${arc(0,100)}" fill="none" stroke="#343a42" stroke-width="18" stroke-linecap="round"/>${score>0?`<path d="${arc(0,Math.max(1,score))}" fill="none" stroke="${col}" stroke-width="18" stroke-linecap="round"/>`:""}
  <line x1="${t1[0]}" y1="${t1[1]}" x2="${t2[0]}" y2="${t2[1]}" stroke="#ffd166" stroke-width="3" stroke-linecap="round"/><text x="${t2[0]+4}" y="${t2[1]-2}" fill="#ffd166" style="font:600 12px var(--mono)">86</text>
  <text x="${cx}" y="${cy-14}" text-anchor="middle" fill="#fff" style="font:700 52px var(--hf)">${score}</text><text x="${cx}" y="${cy+12}" text-anchor="middle" fill="#a9afb8" style="font:500 13px Manrope,system-ui,sans-serif">taxminiy ball / 100</text>
  <text x="${cx-r}" y="${cy+30}" text-anchor="middle" fill="#7b828c" style="font:500 11px var(--mono)">0</text><text x="${cx+r}" y="${cy+30}" text-anchor="middle" fill="#7b828c" style="font:500 11px var(--mono)">100</text>`;
  $("#gauge").setAttribute("aria-label","Taxminiy ball: "+score+" / 100");
}

// ---------- bosh sahifa ----------
function renderHome(){
  const s=D(),S=stats(s),demoOn=isDemo();$("#demoBar").hidden=!demoOn;$("#demoBar2").hidden=!demoOn;
  const real=stats(st);$("#xp").textContent=(st.log.reduce((a,l)=>a+l[2],0)*10).toLocaleString("ru-RU")+" XP";$("#streak").textContent=real.streak+" kun";
  if(!window._g){window._g=1;const t0=performance.now(),go=t=>{const k=Math.min(1,(t-t0)/1100);gauge(Math.round(S.pred*(1-(1-k)**3)));if(k<1)requestAnimationFrame(go)};matchMedia('(prefers-reduced-motion: reduce)').matches?gauge(S.pred):requestAnimationFrame(go)}else gauge(S.pred);
  const le=s.exams[s.exams.length-1],r=le&&le.res;
  $("#sheet").innerHTML=Array.from({length:r?r.length:40},(_,k)=>`<span class="bb ${r?(r[k]===true?"ok":"no"):""}">${k+1}</span>`).join("");
  $("#sheetL").textContent=le?`oxirgi sinov: ${dshort(le.ts)} · ${le.right}/${le.n} · ${le.score} ball`:"hali sinov yechilmagan";
  // KPI
  const days30=Array.from({length:30},(_,k)=>S.days[dkey(Date.now()-(29-k)*DAY)]||0);
  const cum=[];{const seenSet=new Set,lim=Date.now()-29*DAY;let base=0;s.log.forEach(l=>{if(l[0]<lim){if(!seenSet.has(l[1])){seenSet.add(l[1]);base++}}});
    for(let k=0;k<30;k++){const end=new Date(Date.now()-(29-k)*DAY);end.setHours(23,59,59);s.log.forEach(l=>{if(l[0]<=end&&!seenSet.has(l[1])){seenSet.add(l[1])}});cum.push(seenSet.size)}}
  const accDays=Object.keys(S.days).sort().slice(-14).map(dk=>{const ls=s.log.filter(l=>dkey(l[0])===dk);return Math.round(ls.reduce((a,l)=>a+l[2],0)/ls.length*100)});
  const sc=s.exams.map(e=>e.score),acc=S.atts?Math.round(S.okAll/S.atts*100):0;
  const K=[["Ko'rilgan savollar",`${S.seen}<span class="mut" style="font-size:.5em"> / ${Q.length}</span>`,`${Math.round(S.seen/Q.length*100)}% qamrov · 30 kunlik o'sish`,spark(cum)],
    ["Javoblar aniqligi",acc+"%",`${S.okAll} / ${S.atts} urinish to'g'ri`,spark(accDays)],
    ["Faollik seriyasi",S.streak+" kun",`eng uzun seriya: ${S.bestStreak} kun · 30 kun`,spark(days30,1)],
    ["Eng yaxshi sinov",sc.length?Math.max(...sc):"—",sc.length?`oxirgisi: ${sc[sc.length-1]} · jami ${sc.length} ta sinov`:"hali sinov yechilmagan",spark(sc)]];
  $("#kpis").innerHTML=K.map(([l,v,d,g])=>`<div class="card kpi"><div class="l">${l}</div><div class="v">${v}</div><div class="d">${d}</div>${g}</div>`).join("");
  fig("fPath",(sv,W,H,tip)=>route(sv,W,H,tip,stats(D())));
  fig("fLine",(sv,W,H,tip)=>lineChart(sv,W,H,tip,D().exams));
  fig("fRadar",(sv,W,H,tip)=>radar(sv,W,H,tip,stats(D())));
  fig("fHeat",(sv,W,H,tip)=>heat(sv,W,H,tip,stats(D()).days));
  fig("fDonut",(sv,W,H,tip)=>donut(sv,W,H,tip,stats(D())));
  const segs=[["var(--okf)","To'g'ri yechilgan",S.cor],["var(--badf)","Hali xato",S.seen-S.cor],["var(--h0)","Ko'rilmagan",Q.length-S.seen]];
  $("#donutLg").innerHTML=segs.map(([c,l,v])=>`<span><i style="background:${c}"></i>${l}: <b class="num">${v}</b></span>`).join("");
  const weak=TK.slice().sort((a,b)=>S.T[a].cor/S.T[a].total-S.T[b].cor/S.T[b].total).slice(0,3);
  $("#recs").innerHTML=weak.map(k=>{const t=S.T[k],p=t.cor/t.total,C=2*Math.PI*26;
    return `<div class="card rec"><svg width="64" height="64" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="26" fill="none" stroke="var(--h0)" stroke-width="7"/><circle cx="32" cy="32" r="26" fill="none" stroke="var(--h3)" stroke-width="7" stroke-linecap="round" stroke-dasharray="${(p*C).toFixed(1)} ${C}" transform="rotate(-90 32 32)"/><text x="32" y="37" text-anchor="middle" fill="currentColor" style="font:700 14px var(--hf)">${Math.round(p*100)}%</text></svg>
    <h3>${esc(TOP[k])}</h3><span class="mut">${t.cor} / ${t.total} savol to'g'ri · ${t.total-t.seen} tasi hali ko'rilmagan</span>
    <div class="acts"><button class="btn sm" data-lesson="${k}">Darsni o'qish</button><button class="btn sm pri" data-prac="${k}">Mashq qilish</button></div></div>`}).join("");
}
function lineChart(s,W,H,tip,ex){
  if(!ex.length)return emptyTxt(s,W,H,"Hali sinov yechilmagan — birinchisini boshlang");
  const m={l:34,r:16,t:14,b:28},w=W-m.l-m.r,h=H-m.t-m.b,n=ex.length,X=i=>m.l+(n===1?w/2:i/(n-1)*w),Y=v=>m.t+h-v/100*h;
  let g=[0,25,50,75,100].map(v=>`<line class="ax" x1="${m.l}" x2="${W-m.r}" y1="${Y(v)}" y2="${Y(v)}"/><text x="${m.l-8}" y="${Y(v)+4}" text-anchor="end">${v}</text>`).join("");
  g+=`<line x1="${m.l}" x2="${W-m.r}" y1="${Y(86)}" y2="${Y(86)}" stroke="#e0a400" stroke-width="1.5" stroke-dasharray="5 4"/><text x="${m.l+6}" y="${Y(86)-6}" style="fill:var(--ink);font-weight:700">86 · ustama chegarasi</text>`;
  const step=Math.ceil(n/Math.max(2,Math.floor(w/(W<520?70:56))));
  g+=ex.map((e,i)=>i%step&&i!==n-1?"":`<text x="${X(i)}" y="${H-8}" text-anchor="middle">${dshort(e.ts)}</text>`).join("");
  const pts=ex.map((e,i)=>`${X(i)},${Y(e.score)}`).join(" ");
  g+=`<polygon points="${X(0)},${Y(0)} ${pts} ${X(n-1)},${Y(0)}" fill="color-mix(in srgb,var(--blue) 12%,transparent)"/><polyline class="dr" pathLength="1" points="${pts}" fill="none" stroke="var(--blue)" stroke-width="2" stroke-linejoin="round"/>`;
  g+=ex.map((e,i)=>`<circle cx="${X(i)}" cy="${Y(e.score)}" r="5" fill="${e.score>=86?"var(--okf)":"var(--blue)"}" stroke="var(--card)" stroke-width="2"/>`).join("");
  const le=ex[n-1];g+=`<text x="${X(n-1)}" y="${Y(le.score)-12}" text-anchor="${n>1?"end":"middle"}" style="fill:var(--ink);font:700 13px var(--mono)">${le.score}</text>`;
  s.innerHTML=g+`<line id="xh" y1="${m.t}" y2="${m.t+h}" stroke="var(--mut)" stroke-width="1" opacity="0"/>`;
  const xh=s.querySelector("#xh");
  s.onpointermove=e=>{const[x]=svgPt(s,e);const i=Math.max(0,Math.min(n-1,Math.round(n===1?0:(x-m.l)/w*(n-1)))),d=ex[i];xh.setAttribute("x1",X(i));xh.setAttribute("x2",X(i));xh.setAttribute("opacity",".5");
    tipAt(tip,W,X(i),Y(d.score),`${dlong(d.ts)} · ${i+1}-sinov<br><b>${d.score} ball</b> · ${d.right}/${d.n} to'g'ri${d.score>=86?"<br>✓ ustama chegarasidan o'tdi":""}`)};
  s.onpointerleave=()=>{xh.setAttribute("opacity","0");tip.classList.remove("on")};
}
function radar(s,W,H,tip,S){
  const cx=W/2,cy=H/2+4,R=Math.min(W/2-(W<420?44:70),H/2-30),n=TK.length,A=i=>-Math.PI/2+i/n*2*Math.PI,P=(i,v)=>[cx+R*v*Math.cos(A(i)),cy+R*v*Math.sin(A(i))];
  let g=[.25,.5,.75,1].map(v=>`<polygon points="${TK.map((k,i)=>P(i,v).join(",")).join(" ")}" fill="none" class="ax"/>`).join("");
  g+=`<polygon points="${TK.map((k,i)=>P(i,.86).join(",")).join(" ")}" fill="none" stroke="#e0a400" stroke-dasharray="4 4"/>`;
  g+=TK.map((k,i)=>{const[x,y]=P(i,1),[lx,ly]=P(i,1.13),c=Math.cos(A(i));return `<line class="ax" x1="${cx}" y1="${cy}" x2="${x}" y2="${y}"/><text x="${lx}" y="${ly+4}" text-anchor="${Math.abs(c)<.2?"middle":c>0?"start":"end"}" style="fill:var(--ink)">${SHORT[k]}</text>`}).join("");
  const vals=TK.map(k=>S.T[k].cor/S.T[k].total);
  g+=`<polygon points="${vals.map((v,i)=>P(i,v).join(",")).join(" ")}" fill="color-mix(in srgb,var(--blue) 22%,transparent)" stroke="var(--blue)" stroke-width="2" stroke-linejoin="round" class="pop" style="transform-box:view-box;transform-origin:${cx}px ${cy}px"/>`;
  g+=vals.map((v,i)=>{const[x,y]=P(i,v);return `<circle cx="${x}" cy="${y}" r="4.5" fill="var(--blue)" stroke="var(--card)" stroke-width="2"/>`}).join("");
  s.innerHTML=g;
  s.onpointermove=e=>{const[x,y]=svgPt(s,e);let bi=-1,bd=1e9;vals.forEach((v,i)=>{const[px,py]=P(i,Math.max(v,.12)),d=(px-x)**2+(py-y)**2;if(d<bd){bd=d;bi=i}});
    if(bd>40*40){tip.classList.remove("on");return}const k=TK[bi],t=S.T[k],[px,py]=P(bi,vals[bi]);tipAt(tip,W,px,py,`${esc(TOP[k])}<br><b>${Math.round(vals[bi]*100)}%</b> · ${t.cor}/${t.total} to'g'ri`)};
  s.onpointerleave=()=>tip.classList.remove("on");
}
function heat(s,W,H,tip,days){
  const weeks=W<520?13:20,lw=26,tm=18,gap=3,cs=Math.max(6,Math.min((W-lw)/weeks-gap,(H-tm)/7-gap)),today=new Date();today.setHours(12,0,0,0);
  const dow=(today.getDay()+6)%7,start=today.getTime()-((weeks-1)*7+dow)*DAY,lvl=c=>!c?0:c<10?1:c<20?2:c<35?3:4,cells=[];
  let g=["Du","","Cho","","Ju","",""].map((t,r)=>t?`<text x="0" y="${tm+r*(cs+gap)+cs*.75}">${t}</text>`:"").join(""),lastM=-1;
  for(let w=0;w<weeks;w++)for(let r=0;r<7;r++){const t=start+(w*7+r)*DAY;if(t>today.getTime()+DAY/2)continue;const d=new Date(t),c=days[dkey(t)]||0,x=lw+w*(cs+gap),y=tm+r*(cs+gap);
    if(r===0&&d.getMonth()!==lastM&&w<weeks-1){lastM=d.getMonth();g+=`<text x="${x}" y="11">${MON[lastM]}</text>`}
    cells.push([x,y,t,c]);g+=`<rect x="${x}" y="${y}" width="${cs}" height="${cs}" rx="3" fill="var(--h${lvl(c)})"/>`}
  s.innerHTML=g;
  s.onpointermove=e=>{const[x,y]=svgPt(s,e),c=cells.find(([cx,cy])=>x>=cx-1&&x<=cx+cs+1&&y>=cy-1&&y<=cy+cs+1);if(!c){tip.classList.remove("on");return}tipAt(tip,W,c[0],c[1],`${dlong(c[2])}<br><b>${c[3]}</b> ta savol`)};
  s.onpointerleave=()=>tip.classList.remove("on");
}
function donut(s,W,H,tip,S){
  const segs=[["var(--okf)","To'g'ri yechilgan",S.cor],["var(--badf)","Hali xato",S.seen-S.cor],["var(--h0)","Ko'rilmagan",Q.length-S.seen]].filter(x=>x[2]>0);
  const cx=W/2,cy=H/2,R=Math.min(W,H)/2-8,r=R*.66,tot=Q.length;let a0=-Math.PI/2,g="";const arcs=[];
  segs.forEach(([c,l,v])=>{const a1=a0+v/tot*2*Math.PI-(segs.length>1?.02:0),big=a1-a0>Math.PI?1:0,p=(a,rr)=>`${cx+rr*Math.cos(a)} ${cy+rr*Math.sin(a)}`;
    g+=segs.length===1?`<circle cx="${cx}" cy="${cy}" r="${(R+r)/2}" fill="none" stroke="${c}" stroke-width="${R-r}"/>`:`<path d="M${p(a0,R)}A${R} ${R} 0 ${big} 1 ${p(a1,R)}L${p(a1,r)}A${r} ${r} 0 ${big} 0 ${p(a0,r)}Z" fill="${c}"/>`;arcs.push([a0,a1+.02,l,v]);a0=a1+.02});
  g+=`<text x="${cx}" y="${cy+4}" text-anchor="middle" style="fill:var(--ink);font:700 ${Math.round(R/3.2)}px var(--hf)">${Math.round(S.cor/tot*100)}%</text><text x="${cx}" y="${cy+R/3.2}" text-anchor="middle">to'g'ri yechilgan</text>`;
  s.innerHTML=g;
  s.onpointermove=e=>{const[x,y]=svgPt(s,e),d=Math.hypot(x-cx,y-cy);if(d<r||d>R){tip.classList.remove("on");return}let a=Math.atan2(y-cy,x-cx);if(a<-Math.PI/2)a+=2*Math.PI;const f=arcs.find(([b,c])=>a>=b&&a<c);if(f)tipAt(tip,W,x,y,`${f[2]}<br><b>${f[3]}</b> ta · ${Math.round(f[3]/tot*100)}%`)};
  s.onpointerleave=()=>tip.classList.remove("on");
}
function timeChart(s,W,H,tip,e){
  if(!e||!e.dur)return emptyTxt(s,W,H,"Sinov yechilgandan keyin shu yerda ko'rinadi");
  const n=e.dur.length,m={l:34,r:8,t:16,b:22},w=W-m.l-m.r,h=H-m.t-m.b,mx=Math.max(60,...e.dur)*1.1,bw=w/n,Y=v=>m.t+h-v/mx*h,avg=Math.round(e.dur.reduce((a,b)=>a+b,0)/n);
  const ticks=[0,Math.round(mx/2/30)*30,Math.floor(mx/30)*30].filter((v,i,a)=>a.indexOf(v)===i);
  let g=ticks.map(v=>`<line class="ax" x1="${m.l}" x2="${W-m.r}" y1="${Y(v)}" y2="${Y(v)}"/><text x="${m.l-6}" y="${Y(v)+4}" text-anchor="end">${v}</text>`).join("");
  g+=e.dur.map((v,i)=>`<rect x="${m.l+i*bw+1}" y="${Y(v)}" width="${Math.max(1,bw-2)}" height="${Math.max(1,Y(0)-Y(v))}" rx="${Math.min(3,bw/4)}" fill="${e.res[i]===true?"var(--okf)":"var(--badf)"}"/>`).join("");
  g+=`<line x1="${m.l}" x2="${W-m.r}" y1="${Y(avg)}" y2="${Y(avg)}" stroke="var(--ink)" stroke-dasharray="4 4"/><text x="${W-m.r}" y="${Y(avg)-6}" text-anchor="end" style="fill:var(--ink);font-weight:700;paint-order:stroke;stroke:var(--card);stroke-width:5px">o'rtacha ${avg} s</text>`;
  g+=[1,Math.ceil(n/2),n].map(i=>`<text x="${m.l+(i-.5)*bw}" y="${H-6}" text-anchor="middle">${i}</text>`).join("");
  s.innerHTML=g;
  s.onpointermove=ev=>{const[x]=svgPt(s,ev),i=Math.floor((x-m.l)/bw);if(i<0||i>=n){tip.classList.remove("on");return}const q=Q[e.ids[i]];tipAt(tip,W,m.l+i*bw,Y(e.dur[i]),`${i+1}-savol · ${esc(q?SHORT[q[0]]:"")}<br><b>${e.dur[i]} s</b> · ${e.res[i]===true?"to'g'ri":"xato"}`)};
  s.onpointerleave=()=>tip.classList.remove("on");
}
function weekChart(s,W,H,tip,log){
  const now=new Date();now.setHours(0,0,0,0);const mon=now.getTime()-((now.getDay()+6)%7)*DAY,wk=[];
  for(let k=9;k>=0;k--){const a=mon-k*7*DAY,ls=log.filter(l=>l[0]>=a&&l[0]<a+7*DAY);wk.push({a,n:ls.length,acc:ls.length?Math.round(ls.reduce((x,l)=>x+l[2],0)/ls.length*100):null})}
  if(!wk.some(x=>x.n))return emptyTxt(s,W,H,"Hali urinishlar yo'q");
  const m={l:34,r:8,t:18,b:40},w=W-m.l-m.r,h=H-m.t-m.b,bw=w/10,Y=v=>m.t+h-v/100*h;
  let g=[0,50,100].map(v=>`<line class="ax" x1="${m.l}" x2="${W-m.r}" y1="${Y(v)}" y2="${Y(v)}"/><text x="${m.l-6}" y="${Y(v)+4}" text-anchor="end">${v}%</text>`).join("");
  g+=wk.map((d,i)=>{const x=m.l+i*bw+bw*.18,bW=bw*.64;return (d.acc==null?"":`<rect x="${x}" y="${Y(d.acc)}" width="${bW}" height="${Y(0)-Y(d.acc)}" rx="4" fill="${i===9?"var(--blue)":"var(--h2)"}"/>`+(W>480||i%2?`<text x="${x+bW/2}" y="${Y(d.acc)-5}" text-anchor="middle" style="fill:var(--ink);font:600 11px var(--mono)">${d.acc}</text>`:""))
    +`<text x="${x+bW/2}" y="${H-22}" text-anchor="middle">${W>480||i%2===1?dshort(d.a):""}</text><text x="${x+bW/2}" y="${H-6}" text-anchor="middle" style="font:500 11px var(--mono)">${d.n}</text>`}).join("");
  s.innerHTML=g;
  s.onpointermove=e=>{const[x]=svgPt(s,e),i=Math.floor((x-m.l)/bw),d=wk[i];if(!d){tip.classList.remove("on");return}tipAt(tip,W,m.l+i*bw,Y(d.acc||0),`${dlong(d.a)} haftasi<br><b>${d.acc==null?"—":d.acc+"%"}</b> aniqlik · ${d.n} ta savol`)};
  s.onpointerleave=()=>tip.classList.remove("on");
}


// ---------- yo'l xaritasi ----------
function smooth(p){let d=`M${p[0][0]} ${p[0][1]}`;for(let i=0;i<p.length-1;i++){const a=p[i-1]||p[i],b=p[i],c=p[i+1],e=p[i+2]||c;d+=`C${b[0]+(c[0]-a[0])/6} ${b[1]+(c[1]-a[1])/6} ${c[0]-(e[0]-b[0])/6} ${c[1]-(e[1]-b[1])/6} ${c[0]} ${c[1]}`}return d}
function route(s,W,H,tip,S){
  const el=s.parentNode,n=TK.length,vert=W<700,want=vert?n*74+110:300;if(Math.abs(el.clientHeight-want)>2){el.style.height=want+"px";return}
  const pts=TK.map((k,i)=>vert?[W/2+Math.sin(i*1.1)*Math.min(W*.24,110),46+i*74]:[44+i*(W-130)/(n-1),H/2+Math.sin(i*.95)*H*.22]);
  const fin=vert?[W/2,H-40]:[W-34,H/2],all=[...pts,fin],v=TK.map(k=>S.T[k].cor/S.T[k].total);
  let reach=0;while(reach<n&&v[reach]>=.86)reach++;
  let g=`<path d="${smooth(all)}" fill="none" stroke="var(--line)" stroke-width="10" stroke-linecap="round"/><path d="${smooth(all)}" fill="none" stroke="var(--card)" stroke-width="2" stroke-dasharray="2 8" stroke-linecap="round"/>`;
  if(reach>0)g+=`<path class="dr" pathLength="1" d="${smooth(all.slice(0,reach+(reach===n?1:0)))}" fill="none" stroke="var(--yellow)" stroke-width="10" stroke-linecap="round"/>`;
  const R=19,C=2*Math.PI*R;
  g+=TK.map((k,i)=>{const[x,y]=pts[i],p=v[i],col=p>=.86?"var(--yellow)":p>0?"var(--blue)":"var(--h0)",lab=vert?(Math.sin(i*1.1)>=0?-1:1):(i%2?1:-1);
    const tx=vert?x+lab*(R+12):x,ty=vert?y+5:y+lab*(R+20)+(lab>0?8:0),anc=vert?(lab<0?"end":"start"):"middle";
    return `<g class="st" data-i="${i}" tabindex="0" role="button" aria-label="${esc(TOP[k])}: ${Math.round(p*100)}%"><circle cx="${x}" cy="${y}" r="${R+6}" fill="var(--bg)" stroke="var(--line)" stroke-width="2"/><circle class="o" cx="${x}" cy="${y}" r="${R}" fill="var(--card)" stroke="var(--h0)" stroke-width="4"/>
    ${p>0?`<circle cx="${x}" cy="${y}" r="${R}" fill="none" stroke="${col}" stroke-width="4" stroke-linecap="round" stroke-dasharray="${(p*C).toFixed(1)} ${C}" transform="rotate(-90 ${x} ${y})"/>`:""}
    <text x="${x}" y="${y+4}" text-anchor="middle" style="fill:var(--ink);font:700 12px var(--mono)">${i+1}</text>
    <text x="${tx}" y="${ty}" text-anchor="${anc}" style="fill:var(--ink);font-weight:700;font-size:13px">${SHORT[k]} <tspan style="fill:var(--mut);font:500 12px var(--mono)">${Math.round(p*100)}%</tspan></text></g>`}).join("");
  const[fx,fy]=fin,done=reach===n;
  g+=`<g><circle cx="${fx}" cy="${fy}" r="26" fill="${done?"var(--yellow)":"var(--navy)"}" stroke="var(--yellow)" stroke-width="3"/><text x="${fx}" y="${fy+5}" text-anchor="middle" fill="${done?"#1a1d21":"#ffd166"}" style="font:700 14px var(--hf)">100</text></g>`;
  s.innerHTML=g;
  const open=t=>{const st=t.closest(".st");if(st){openLesson(TK[+st.dataset.i]);location.hash="darslar"}};
  s.onclick=e=>open(e.target);s.onkeydown=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();open(e.target)}};
  s.onpointermove=e=>{const st=e.target.closest(".st");if(!st){tip.classList.remove("on");return}const i=+st.dataset.i,k=TK[i],t=S.T[k];tipAt(tip,W,pts[i][0],pts[i][1]-24,`${i+1}. ${esc(TOP[k])}<br><b>${t.cor}/${t.total}</b> to'g'ri · ${t.total-t.seen} ko'rilmagan`)};
  s.onpointerleave=()=>tip.classList.remove("on");
}
// ---------- treemap ----------
function tree(s,W,H,tip,S){
  const items=TK.map(k=>({k,v:S.T[k].total,p:S.T[k].cor/S.T[k].total})).sort((a,b)=>b.v-a.v),out=[];
  const tm=(it,x,y,w,h)=>{if(!it.length)return;if(it.length===1){out.push({...it[0],x,y,w,h});return}const tot=it.reduce((a,b)=>a+b.v,0);let acc=0,k=0;while(k<it.length-1&&acc+it[k].v<=tot/2){acc+=it[k].v;k++}if(!k){acc=it[0].v;k=1}const f=acc/tot;
    if(w>=h){tm(it.slice(0,k),x,y,w*f,h);tm(it.slice(k),x+w*f,y,w*(1-f),h)}else{tm(it.slice(0,k),x,y,w,h*f);tm(it.slice(k),x,y+h*f,w,h*(1-f))}};
  tm(items,0,0,W,H);const lv=p=>Math.min(4,Math.floor(p*5));
  s.innerHTML=out.map(r=>{const L=lv(r.p),fg=L>=3?"var(--on3)":"var(--ink)",big=r.w>118&&r.h>46;
    return `<g class="cell" data-k="${r.k}" style="cursor:pointer"><rect x="${r.x+1.5}" y="${r.y+1.5}" width="${Math.max(0,r.w-3)}" height="${Math.max(0,r.h-3)}" rx="8" fill="var(--h${L})"/>
    ${r.w>54&&r.h>30?`<text x="${r.x+10}" y="${r.y+22}" style="fill:${fg};font-weight:700;font-size:${big?14:12}px">${esc(big?TOP[r.k].split(" ")[0]:SHORT[r.k])}</text>`:""}
    ${big?`<text x="${r.x+10}" y="${r.y+42}" style="fill:${fg};font:500 12px var(--mono);opacity:.85">${Math.round(r.p*100)}% · ${r.v} savol</text>`:""}</g>`}).join("");
  s.onclick=e=>{const c=e.target.closest(".cell");if(c){startPractice(c.dataset.k);location.hash="mashq"}};
  s.onpointermove=e=>{const c=e.target.closest(".cell");if(!c){tip.classList.remove("on");return}const r=out.find(o=>o.k===c.dataset.k),t=S.T[r.k];tipAt(tip,W,r.x+r.w/2,r.y+16,`${esc(TOP[r.k])}<br><b>${Math.round(r.p*100)}%</b> · ${t.cor}/${t.total} to'g'ri<br>${Math.round(t.total/Q.length*100)}% barcha savollardan`)};
  s.onpointerleave=()=>tip.classList.remove("on");
}
// ---------- soat ----------
function clock(s,W,H,tip,log){
  if(!log.length)return emptyTxt(s,W,H,"Hali urinishlar yo'q");
  const h=Array.from({length:24},()=>[0,0]);log.forEach(l=>{const x=new Date(l[0]).getHours();h[x][0]++;h[x][1]+=l[2]});
  const mx=Math.max(...h.map(x=>x[0])),cx=W/2,cy=H/2,R=Math.min(W,H)/2-26,r0=R*.38,A=i=>(i/24)*2*Math.PI-Math.PI/2,sw=Math.max(4,2*Math.PI*r0/24*.62);
  const best=h.map((x,i)=>[i,x[0]>=Math.max(5,mx*.15)?x[1]/x[0]:-1]).sort((a,b)=>b[1]-a[1])[0][0];
  let g=[.5,1].map(f=>`<circle cx="${cx}" cy="${cy}" r="${r0+(R-r0)*f}" fill="none" class="ax"/>`).join("")+`<circle cx="${cx}" cy="${cy}" r="${r0-4}" fill="none" class="ax"/>`;
  g+=h.map((x,i)=>{if(!x[0])return "";const a=A(i),l=r0+(R-r0)*x[0]/mx;return `<line x1="${cx+r0*Math.cos(a)}" y1="${cy+r0*Math.sin(a)}" x2="${cx+l*Math.cos(a)}" y2="${cy+l*Math.sin(a)}" stroke="${i===best?"var(--yellow)":"var(--h3)"}" stroke-width="${sw}" stroke-linecap="round"/>`}).join("");
  g+=[0,6,12,18].map(i=>{const a=A(i);return `<text x="${cx+(R+16)*Math.cos(a)}" y="${cy+(R+16)*Math.sin(a)+4}" text-anchor="middle" style="font:500 12px var(--mono)">${pad(i)}:00</text>`}).join("");
  const bh=h[best];g+=`<text x="${cx}" y="${cy-2}" text-anchor="middle" style="fill:var(--ink);font:700 ${Math.round(r0/2.6)}px var(--hf)">${pad(best)}:00</text><text x="${cx}" y="${cy+16}" text-anchor="middle">eng aniq soat</text>`;
  s.innerHTML=g;$("#clockNote").innerHTML=`Eng yaxshi natija <b>${pad(best)}:00–${pad((best+1)%24)}:00</b> oralig'ida: aniqlik <b>${Math.round(bh[1]/bh[0]*100)}%</b> (${bh[0]} ta savol). Sinovni shu vaqtga rejalashtiring.`;
  s.onpointermove=e=>{const[x,y]=svgPt(s,e),d=Math.hypot(x-cx,y-cy);if(d<r0*.7||d>R+10){tip.classList.remove("on");return}let a=Math.atan2(y-cy,x-cx)+Math.PI/2;if(a<0)a+=2*Math.PI;const i=Math.round(a/(2*Math.PI)*24)%24,v=h[i];tipAt(tip,W,x,y,`${pad(i)}:00–${pad((i+1)%24)}:00<br><b>${v[0]}</b> ta savol${v[0]?` · ${Math.round(v[1]/v[0]*100)}% to'g'ri`:""}`)};
  s.onpointerleave=()=>tip.classList.remove("on");
}
// ---------- mavzu x hafta ----------
function matrix(s,W,H,tip,log){
  const nw=W<520?6:10,now=new Date();now.setHours(0,0,0,0);const mon=now.getTime()-((now.getDay()+6)%7)*DAY,w0=mon-(nw-1)*7*DAY;
  const M={};log.forEach(([t,i,ok])=>{if(t<w0||!Q[i])return;const w=Math.floor((t-w0)/(7*DAY)),key=Q[i][0]+w;M[key]=M[key]||[0,0];M[key][0]++;M[key][1]+=ok});
  const lw=W<520?78:170,top=22,gap=3,cw=(W-lw)/nw,ch=(H-top)/TK.length,col=p=>p<.5?"var(--badf)":p<.7?"var(--h1)":p<.86?"var(--h2)":"var(--h4)";
  let g=Array.from({length:nw},(_,w)=>`<text x="${lw+w*cw+cw/2}" y="14" text-anchor="middle">${dshort(w0+w*7*DAY)}</text>`).join("");
  g+=TK.map((k,r)=>`<text x="0" y="${top+r*ch+ch/2+4}" style="fill:var(--ink)">${esc(W<520?SHORT[k]:TOP[k])}</text>`+Array.from({length:nw},(_,w)=>{const m=M[k+w],x=lw+w*cw,y=top+r*ch;
    return m?`<rect x="${x+gap/2}" y="${y+gap/2}" width="${cw-gap}" height="${ch-gap}" rx="5" fill="${col(m[1]/m[0])}"/>`:`<rect x="${x+gap/2}" y="${y+gap/2}" width="${cw-gap}" height="${ch-gap}" rx="5" fill="none" stroke="var(--grid)" stroke-dasharray="3 3"/>`}).join("")).join("");
  s.innerHTML=g;
  s.onpointermove=e=>{const[x,y]=svgPt(s,e),w=Math.floor((x-lw)/cw),r=Math.floor((y-top)/ch);if(w<0||w>=nw||r<0||r>=TK.length){tip.classList.remove("on");return}const k=TK[r],m=M[k+w];
    tipAt(tip,W,lw+w*cw,top+r*ch,`${esc(TOP[k])} · ${dlong(w0+w*7*DAY)} haftasi<br>${m?`<b>${Math.round(m[1]/m[0]*100)}%</b> · ${m[1]}/${m[0]} to'g'ri`:"savol yechilmagan"}`)};
  s.onpointerleave=()=>tip.classList.remove("on");
}

// ---------- tahlil ----------
function renderTahlil(){
  const s=D(),S=stats(s);
  $("#tBars").innerHTML=TK.map(k=>{const t=S.T[k];return `<button class="hb" data-prac="${k}" title="${esc(TOP[k])}: mashq qilish"><span>${esc(TOP[k])}</span><span class="tr"><i style="width:${t.seen/t.total*100}%"></i><s style="width:${t.cor/t.total*100}%"></s></span><span class="n">${t.cor}/${t.total}</span></button>`}).join("");
  fig("fTree",(sv,W,H,tip)=>tree(sv,W,H,tip,stats(D())));
  fig("fClock",(sv,W,H,tip)=>clock(sv,W,H,tip,D().log));
  fig("fMatrix",(sv,W,H,tip)=>matrix(sv,W,H,tip,D().log));
  fig("fWeek",(sv,W,H,tip)=>weekChart(sv,W,H,tip,D().log));
  const le=s.exams[s.exams.length-1];$("#timeSub").textContent=le?`${dlong(le.ts)} sinovi, ${le.n} savol. Ustun balandligi — sekund.`:"Har ustun — bitta savol, sekundlarda.";
  fig("fTime",(sv,W,H,tip)=>{const e=D().exams;timeChart(sv,W,H,tip,e[e.length-1])});
  $("#exTable").innerHTML=s.exams.length?`<tr><th>Sana</th><th class="r">Savollar</th><th class="r">To'g'ri</th><th class="r">Ball</th><th class="r">Vaqt</th><th>Holat</th></tr>`+s.exams.slice().reverse().map(e=>`<tr><td class="nw">${dlong(e.ts)}</td><td class="r num">${e.n}</td><td class="r num">${e.right}</td><td class="r num"><b>${e.score}</b></td><td class="r num">${e.used||"—"} daq</td><td>${e.score>=86?'<span class="okt">✓ Ustama chegarasi</span>':`<span class="mut">86 gacha ${Math.ceil(.86*e.n-e.right)} ta javob</span>`}</td></tr>`).join(""):`<tr><td class="mut">Hali sinov yechilmagan.</td></tr>`;
}
$("#reset").onclick=()=>{$("#resetQ").innerHTML=`<span class="mut">Barcha urinishlar, sinovlar va xatolar o'chadi.</span> <button class="btn sm" id="resetY" style="border-color:var(--bad);color:var(--bad)">Ha, o'chirish</button> <button class="btn sm" id="resetN">Bekor qilish</button>`;
  $("#resetY").onclick=()=>{st={log:[],errs:{},exams:[],read:{}};save();$("#resetQ").textContent="Natijalar o'chirildi.";refresh()};$("#resetN").onclick=()=>$("#resetQ").textContent=""};

// ---------- mashq ----------
const optsOf=i=>shuf(Q[i][3].map((t,k)=>({t,ok:k===0})));
function qHTML(i,opts,num,total,picked,sel,blank){
  const q=Q[i];
  return `<div class="qmeta"><span>${esc(TOP[q[0]])}${q[5]?'<span class="tag">O\'tgan attestatsiya</span>':""}</span><span class="num">${num} / ${total}</span></div>
  <p class="qtext">${esc(q[1])}</p>${q[2]?`<pre>${esc(q[2])}</pre>`:""}
  <div class="opts">${opts.map((o,k)=>{let c="";if(picked!=null){if(o.ok)c="ok";else if(k===picked)c="no"}else if(k===sel)c="sel";
    return `<button class="opt ${c}" data-k="${k}" ${picked!=null?"disabled":""} aria-pressed="${k===sel||k===picked}"><span class="k">${"ABCD"[k]}</span><span>${esc(o.t)}</span></button>`}).join("")}</div>
  ${picked!=null?`<div class="expl"><b>${blank?"Javob berilmagan.":opts[picked].ok?"To'g'ri!":"Noto'g'ri."}</b> ${esc(q[4])}</div>`:""}`;
}
let cur="all",pList=[],pPos=0,pOpts=[],pPick=null,pRes=[],pT0=0;
const pool=k=>k==="past"?PAST:k==="all"?Q.map((q,i)=>i):byTopic(k);
function renderTopics(){
  const S=stats(st);
  $("#topics").innerHTML=["all","past",...TK].map(k=>{const ids=pool(k),ok=ids.filter(i=>S.last[i]===1).length;
    return `<button class="tp${k==="past"?" past":""}" data-t="${k}" aria-pressed="${k===cur}"><span>${k==="all"?"Barcha mavzular":k==="past"?"O'tgan attestatsiya savollari":esc(TOP[k])}</span><small>${ok}/${ids.length}</small><span class="meter"><span style="width:${ok/ids.length*100}%"></span></span></button>`}).join("");
}
function startPractice(k){cur=k;pList=shuf(pool(k));pPos=0;pRes=[];loadP();renderTopics()}
function loadP(){if(pPos<pList.length)pOpts=optsOf(pList[pPos]);pPick=null;pT0=Date.now();drawP()}
function drawP(){
  const right=pRes.filter(Boolean).length;
  if(pPos>=pList.length){$("#practice").innerHTML=`<div class="empty"><div class="big">${right}/${pList.length}</div><p>Mavzu yakunlandi. Xatolar «Xatolar» bo'limiga yozildi.</p><button class="btn pri" id="pAgain">Qaytadan boshlash</button></div>`;$("#pAgain").onclick=()=>startPractice(cur);return}
  $("#practice").innerHTML=`<div class="pbar"><i style="width:${pPos/pList.length*100}%"></i></div>`+qHTML(pList[pPos],pOpts,pPos+1,pList.length,pPick)+`<div class="acts"><button class="btn pri" id="pNext" ${pPick==null?"disabled":""}>Keyingi savol</button><span class="mut">Bu sessiya: <b class="num">${right}</b> to'g'ri / ${pRes.length}${pRes.length?` · ${Math.round(right/pRes.length*100)}%`:""}</span></div><div class="trail" aria-hidden="true">${pRes.slice(-60).map(r=>`<i class="${r?"ok":"no"}"></i>`).join("")}</div>`;
  $("#pNext").onclick=()=>{pPos++;loadP()};
}
function pickP(k){if(pPick!=null||pPos>=pList.length)return;pPick=k;const ok=pOpts[k].ok;pRes.push(ok);record(pList[pPos],ok,Date.now()-pT0);save();drawP();renderTopics();refreshLite();$("#pNext").focus()}
$("#practice").addEventListener("click",e=>{const b=e.target.closest(".opt");if(b)pickP(+b.dataset.k)});
$("#topics").addEventListener("click",e=>{const b=e.target.closest(".tp");if(b)startPractice(b.dataset.t)});

// ---------- sinov ----------
let ex=null,tick=null,cfg={n:40,m:80};
function examIntro(){
  clearInterval(tick);ex=null;const s=st.exams,le=s[s.length-1];
  $("#exam").innerHTML=`<h2>Sinovni sozlang</h2><p class="mut">Mutaxassislik savollari barcha mavzulardan tasodifiy tanlanadi, o'tgan attestatsiya savollari ham aralashadi. 86 ball — +70% ustama chegarasi.</p>
  <div class="setup"><button class="choice" data-n="40" aria-pressed="${cfg.n===40}"><b>40 savol</b><span>35 mutaxassislik + 5 pedagogika</span></button><button class="choice" data-n="50" aria-pressed="${cfg.n===50}"><b>50 savol</b><span>35 mutaxassislik + 15 pedagogika</span></button></div>
  <div class="setup">${[60,80,120].map(m=>`<button class="choice" data-m="${m}" aria-pressed="${cfg.m===m}"><b>${m} daqiqa</b><span>${m===80?"tavsiya etiladi":m===60?"qattiq rejim":"bemalol"}</span></button>`).join("")}</div>
  <div class="acts"><button class="btn pri" id="exGo">Sinovni boshlash</button>${le?`<span class="mut">Oxirgi natija: <b>${le.score} ball</b> (${dlong(le.ts)})</span>`:""}</div>`;
  $("#exGo").onclick=startExam;
}
function startExam(){
  const n=cfg.n,sub=shuf(Q.map((q,i)=>i).filter(i=>Q[i][0]!=="k")).slice(0,35),ped=shuf(byTopic("k")).slice(0,n-35),ids=[...sub,...ped];
  ex={n,ids,opts:ids.map(optsOf),ans:Array(n).fill(null),dur:Array(n).fill(0),pos:0,t0:Date.now(),enter:Date.now(),end:Date.now()+cfg.m*6e4,mins:cfg.m};
  tick=setInterval(()=>{if(!ex)return;const r=ex.end-Date.now();if(r<=0)finish();else{const t=$("#tmr");if(t){t.textContent=fmt(r);t.classList.toggle("low",r<5*6e4)}}},1000);drawExam();
}
const fmt=r=>{const s=Math.max(0,Math.ceil(r/1000));return pad(Math.floor(s/60))+":"+pad(s%60)};
function go(p){ex.dur[ex.pos]+=Date.now()-ex.enter;ex.enter=Date.now();ex.pos=p;drawExam()}
function drawExam(){
  const i=ex.pos,a=ex.ans[i],done=ex.ans.filter(x=>x!=null).length;
  $("#exam").innerHTML=`<div class="acts" style="margin:0 0 6px;justify-content:space-between"><span class="timer" id="tmr">${fmt(ex.end-Date.now())}</span><span class="mut">Javob berildi: <b class="num">${done}</b> / ${ex.n}</span></div><div class="pbar"><i style="width:${done/ex.n*100}%"></i></div>
  ${qHTML(ex.ids[i],ex.opts[i],i+1,ex.n,null,a).replace(/<span class="tag">.*?<\/span>/,"")}
  <div class="acts"><button class="btn" id="exPrev" ${i===0?"disabled":""}>Oldingi</button><button class="btn pri" id="exNext">${i===ex.n-1?"Yakunlash":"Keyingi"}</button><button class="btn" id="exEnd">Testni topshirish</button></div>
  <div class="qnav">${ex.ans.map((x,k)=>`<button data-j="${k}" class="${x!=null?"done":""} ${k===i?"cur":""}" aria-label="${k+1}-savol">${k+1}</button>`).join("")}</div>`;
  $("#exPrev").onclick=()=>go(i-1);$("#exNext").onclick=()=>{if(i===ex.n-1)confirmEnd();else go(i+1)};$("#exEnd").onclick=confirmEnd;
}
function confirmEnd(){
  const left=ex.ans.filter(x=>x==null).length;if(!left)return finish();
  const r=document.createElement("div");r.className="warn";r.innerHTML=`<b>${left} ta savol javobsiz qoldi.</b> Baribir topshirasizmi?<div class="acts" style="margin-top:10px"><button class="btn pri" id="yes">Ha, topshirish</button><button class="btn" id="no">Davom etish</button></div>`;
  $("#exam").prepend(r);$("#yes").onclick=finish;$("#no").onclick=drawExam;$("#yes").focus();
}
$("#exam").addEventListener("click",e=>{
  const c=e.target.closest(".choice");if(c&&!ex){if(c.dataset.n)cfg.n=+c.dataset.n;if(c.dataset.m)cfg.m=+c.dataset.m;examIntro();return}
  if(!ex)return;const b=e.target.closest(".opt");if(b){ex.ans[ex.pos]=+b.dataset.k;drawExam();return}const n=e.target.closest("[data-j]");if(n)go(+n.dataset.j)});
function finish(){
  clearInterval(tick);ex.dur[ex.pos]+=Date.now()-ex.enter;
  const res=ex.ids.map((id,k)=>ex.ans[k]!=null&&ex.opts[k][ex.ans[k]].ok);
  res.forEach((ok,k)=>record(ex.ids[k],ok,ex.dur[k]));
  const N=ex.n,right=res.filter(Boolean).length,score=Math.round(right/N*100);
  const e={ts:Date.now(),n:N,right,score,mins:ex.mins,used:Math.max(1,Math.round((Date.now()-ex.t0)/6e4)),res,ids:ex.ids,dur:ex.dur.map(d=>Math.round(d/1000))};
  st.exams.push(e);if(st.exams.length>60)st.exams=st.exams.slice(-60);save();
  const byT={};ex.ids.forEach((id,k)=>{const t=Q[id][0];byT[t]=byT[t]||[0,0];byT[t][1]++;if(res[k])byT[t][0]++});
  const rows=Object.entries(byT).sort((x,y)=>x[1][0]/x[1][1]-y[1][0]/y[1][1]);
  $("#exam").innerHTML=`<div class="empty"><div class="big" style="color:${score>=86?"var(--ok)":"var(--bad)"}">${score}</div><p><b>${right} / ${N}</b> to'g'ri · ${e.used} daqiqa. ${score===100?"Mukammal natija!":score>=86?"Ustama chegarasidan o'tdingiz. Endi 100 ga intiling.":"86 ballgacha yana "+Math.ceil(.86*N-right)+" ta to'g'ri javob kerak."}</p></div>
  <div class="g2 eq" style="margin-top:0"><div class="ch"><h3>Mavzular bo'yicha</h3><p class="sub">Eng zaif mavzu tepada.</p><div class="hbars">${rows.map(([t,[a,b]])=>`<button class="hb" data-prac="${t}"><span>${esc(TOP[t])}</span><span class="tr"><s style="width:${a/b*100}%;background:${a===b?"var(--okf)":"var(--h3)"}"></s></span><span class="n">${a}/${b}</span></button>`).join("")}</div></div>
  <div class="ch"><h3>Har savolga sarflangan vaqt</h3><p class="sub">Uzoq o'ylangan va xato savollar — takrorlash uchun birinchi nomzod.</p><div class="fig" id="fTimeR"></div><div class="lg"><span><i style="background:var(--okf)"></i>To'g'ri</span><span><i style="background:var(--badf)"></i>Xato yoki bo'sh</span></div></div></div>
  <h3 style="margin-top:28px">Xatolar tahlili</h3>${ex.ids.map((id,k)=>res[k]?"":`<div class="card" style="margin:12px 0">${qHTML(id,ex.opts[k],k+1,N,ex.ans[k]==null?ex.opts[k].findIndex(o=>o.ok):ex.ans[k],null,ex.ans[k]==null)}</div>`).join("")||"<p>Xato yo'q.</p>"}
  <div class="acts"><button class="btn pri" id="exAgain">Yangi sinov</button><a class="btn" href="#tahlil">Tahlilni ko'rish</a></div>`;
  ex=null;$("#exAgain").onclick=examIntro;fig("fTimeR",(sv,W,H,tip)=>timeChart(sv,W,H,tip,e));refresh();scrollTo(0,0);
}

// ---------- xatolar ----------
let eList=[],ePos=0,eOpts=[],ePick=null,eT0=0;
function renderErrs(){
  const ids=Object.keys(st.errs).map(Number).filter(i=>Q[i]);$("#errN").hidden=!ids.length;$("#errN").textContent=ids.length;
  if(ePick!=null&&eList.length)return;
  if(!ids.length){$("#errs").innerHTML=`<div class="empty"><h2>Xatolar ro'yxati bo'sh</h2><p class="mut">Mashq yoki sinovda xato qilgan savollaringiz shu yerga tushadi.</p><a class="btn pri" href="#mashq">Mashqqa o'tish</a></div>`;return}
  eList=shuf(ids);ePos=0;eOpts=optsOf(eList[0]);ePick=null;eT0=Date.now();drawE();
}
function drawE(){
  $("#errs").innerHTML=qHTML(eList[ePos],eOpts,ePos+1,eList.length,ePick)+`<div class="acts"><button class="btn pri" id="eNext" ${ePick==null?"disabled":""}>Keyingi</button></div>`;
  $("#eNext").onclick=()=>{ePos++;if(ePos>=eList.length){ePick=null;eList=[];renderErrs()}else{eOpts=optsOf(eList[ePos]);ePick=null;eT0=Date.now();drawE()}};
}
function pickE(k){if(ePick!=null||!eList.length)return;ePick=k;record(eList[ePos],eOpts[k].ok,Date.now()-eT0);save();drawE();refreshLite();$("#eNext").focus()}
$("#errs").addEventListener("click",e=>{const b=e.target.closest(".opt");if(b)pickE(+b.dataset.k)});

// ---------- darslar ----------
let curL="s";
function renderLessons(){
  const S=stats(st);
  $("#lessonList").innerHTML=TK.map((k,n)=>{const t=S.T[k],read=st.read&&st.read[k];
    return `<button class="tp" data-l="${k}" aria-pressed="${k===curL}"><span>${n+1}. ${esc(TOP[k])}</span><small>${read?"✓ o'qildi":(L[k]?L[k].m+" daq":"")}</small><span class="meter"><span style="width:${t.cor/t.total*100}%"></span></span></button>`}).join("");
}
function openLesson(k){
  curL=k;const l=L[k],n=TK.indexOf(k);
  $("#lesson").innerHTML=`<div class="ltop"><h2>${n+1}. ${esc(TOP[k])}</h2><span class="mut nw">${l?l.m+" daqiqa · ":""}${byTopic(k).length} ta savol</span></div>${l?l.h:"<p>Dars topilmadi.</p>"}
  <div class="acts"><button class="btn pri" id="lPractice">Shu mavzudan mashq qilish</button>${n<TK.length-1?`<button class="btn" id="lNext">Keyingi dars</button>`:""}</div>`;
  $("#lesson").querySelectorAll("table").forEach(t=>{if(!t.parentElement.classList.contains("scroll")){const w=document.createElement("div");w.className="scroll";t.before(w);w.append(t)}});
  $("#lPractice").onclick=()=>{readMark(k);startPractice(k);location.hash="mashq"};
  const nx=$("#lNext");if(nx)nx.onclick=()=>{readMark(k);openLesson(TK[n+1]);$("#lesson").scrollIntoView()};
  renderLessons();
}
function readMark(k){st.read=st.read||{};st.read[k]=1;save()}
$("#lessonList").addEventListener("click",e=>{const b=e.target.closest(".tp");if(b){openLesson(b.dataset.l);if(innerWidth<860)$("#lesson").scrollIntoView()}});
document.addEventListener("click",e=>{const p=e.target.closest("[data-prac]");if(p){startPractice(p.dataset.prac);location.hash="mashq";return}const l=e.target.closest("[data-lesson]");if(l){openLesson(l.dataset.lesson);location.hash="darslar"}});

// ---------- reja ----------
const PLAN=[["Sanoq sistemalari, axborot o'lchovi",1,2,"","Avval darslarni o'qing, so'ng har kuni 15–20 ta masala yeching."],["Mantiq algebrasi, algoritmlar",3,4,"","Rostlik jadvalini qo'lda tuzing, blok-sxemalarni kuzatib chiqing."],["Python",5,7,"","Har bir kodni avval qog'ozda «ijro eting», keyin kompyuterda tekshiring: kesma, range, ro'yxatlar, funksiyalar."],
  ["Excel, HTML, MB, tarmoqlar, ofis",8,9,"","Havolalar ($) va SQL so'rovlariga alohida e'tibor."],["Pedagogika, me'yoriy hujjatlar",10,10,"p","Rasmiy matnlarni lex.uz da o'qing."],["Haftalik 40 savollik sinov",3,10,"x","Har hafta oxirida bitta sinov — grafikdagi o'sishni kuzating."],["Har kuni to'liq sinov",11,12,"x","«Xatolar» bo'limini nolga tushiring. Imtihondan oldingi kun — faqat konspekt va xatolar."]];
$("#gantt").innerHTML=`<span></span>`+Array.from({length:12},(_,i)=>`<span class="wk">${i+1}</span>`).join("")+PLAN.map(([t,a,b,c],r)=>`<span style="grid-row:${r+2};grid-column:1">${esc(t)}</span><span class="bar ${c}" style="grid-row:${r+2};grid-column:${a+1}/${b+2}" title="${a}–${b}-hafta">${a===b?a:a+"–"+b}-hafta</span>`).join("");
$("#planList").innerHTML=PLAN.map(([t,a,b,,d])=>`<li><b>${a===b?a:a+"–"+b}-hafta · ${esc(t)}.</b> ${esc(d)}</li>`).join("");

// ---------- klaviatura ----------
document.addEventListener("keydown",e=>{
  if(e.target.closest("input,select,textarea")||e.ctrlKey||e.metaKey||e.altKey)return;
  const v=location.hash.slice(1)||"bosh",k="abcd1234".indexOf(e.key.toLowerCase());
  if(k>=0){const n=k%4;if(v==="mashq"&&n<pOpts.length)pickP(n);else if(v==="xatolar"&&n<eOpts.length)pickE(n);else if(v==="sinov"&&ex&&n<4){ex.ans[ex.pos]=n;drawExam()}else return;e.preventDefault()}
  else if(e.key==="Enter"&&!e.target.closest("button,a")){const b=v==="mashq"?$("#pNext"):v==="xatolar"?$("#eNext"):v==="sinov"&&ex?$("#exNext"):null;if(b&&!b.disabled){b.click();e.preventDefault()}}
});

// ---------- marshrut ----------
const VIEWS=["bosh","darslar","mashq","sinov","tahlil","xatolar","konspekt","reja"];
function show(){let v=location.hash.slice(1);if(!VIEWS.includes(v))v="bosh";
  document.querySelectorAll(".view").forEach(s=>s.classList.toggle("on",s.id==="v-"+v));
  document.querySelectorAll("#nav a").forEach(a=>{const on=a.getAttribute("href")==="#"+v;a.classList.toggle("on",on);if(on)a.setAttribute("aria-current","page");else a.removeAttribute("aria-current")});
  if(v==="xatolar"&&ePick==null)renderErrs();if(v==="tahlil")renderTahlil();if(v==="bosh")renderHome();scrollTo(0,0)}
addEventListener("hashchange",show);
function refreshLite(){renderErrs();renderLessons();const v=location.hash.slice(1);$("#xp").textContent=(st.log.reduce((a,l)=>a+l[2],0)*10).toLocaleString("ru-RU")+" XP";if(v==="tahlil")renderTahlil()}
function refresh(){renderHome();renderTahlil();renderTopics();renderLessons();renderErrs()}

if(!Q.length)$("#practice").textContent="Savollar fayli yuklanmadi. Sahifani yangilang.";
if("serviceWorker" in navigator&&location.protocol==="https:")navigator.serviceWorker.register("sw.js").catch(()=>{});
startPractice("all");examIntro();openLesson("s");refresh();show();
}
