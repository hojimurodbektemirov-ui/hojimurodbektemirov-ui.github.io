/* =====================================================================
   INTRO.JS — kirish animatsiyasi (bir sessiyada bir marta)
   Orqada ulkan "DEVELOPER" yozuvi, oldida portret 3D nuqtalar haykali.
   Haykal sichqonchaga qarab buriladi. "Ko'rsatish" bosilganda nuqtalar
   erib ketadi va haqiqiy surat paydo bo'ladi, keyin sayt ochiladi.
   Surat: img/intro-cut.webp (fon olib tashlangan, 600×480)
   ===================================================================== */
(function(){
  const el=document.getElementById('preload');if(!el)return;
  const H=document.documentElement;
  try{sessionStorage.setItem('xb_seen','1')}catch(_){}
  const rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(rm||!H.classList.contains('pl')){el.remove();H.classList.remove('loading');return}
  el.style.animation='none'; // JS ishlayapti: zaxira taymer kerak emas

  const cv=el.querySelector('canvas'),ctx=cv.getContext('2d');
  const skip=el.querySelector('.in-skip');
  const fine=matchMedia('(pointer:fine)').matches;
  const IW=600,IH=480,SW=Math.ceil(IW*1.09);
  // yelkalar biroz kengroq (nuqtalarda ham, haqiqiy suratda ham bir xil)
  const WX=y=>{const w=Math.max(0,Math.min(1,(y-IH*.36)/(IH*.14)));return 1+.08*w*w*(3-2*w)};

  let pts=[],soft=null,W=0,Hh=0,dpr=1,scale=1,cx=0,cy=0;
  // nuqta rangi: qorong'i joy — to'q qizil, yorug' joy — och to'q sariq
  const C0=[196,40,14],C1=[255,92,32],C2=[255,214,160];
  const col=t=>{const a=t<.6?C0:C1,b=t<.6?C1:C2,f=t<.6?t/.6:(t-.6)/.4;return[a[0]+(b[0]-a[0])*f|0,a[1]+(b[1]-a[1])*f|0,a[2]+(b[2]-a[2])*f|0]};
  const LV=12,FILL=[];for(let i=0;i<LV;i++){const c=col(i/(LV-1));FILL.push(`rgb(${c[0]},${c[1]},${c[2]})`)}

  function build(im){
    const oc=document.createElement('canvas');oc.width=IW;oc.height=IH;
    const o=oc.getContext('2d');o.drawImage(im,0,0);
    const d=o.getImageData(0,0,IW,IH).data;
    const A=(x,y)=>(x<0||y<0||x>=IW||y>=IH)?0:d[((y|0)*IW+(x|0))*4+3];
    // yorug'likni kuchaytirish uchun siluyet ichidagi min/max
    // bosh va tana uchun alohida (yuz tafsilotlari yaxshi ko'rinsin)
    const HY=IH*.4,rng=(y0,y1)=>{let lo=1,hi=0;for(let y=y0;y<y1;y+=2)for(let x=0;x<IW;x+=2){const k=(y*IW+x)*4;if(d[k+3]>200){const l=(d[k]*.299+d[k+1]*.587+d[k+2]*.114)/255;lo=Math.min(lo,l);hi=Math.max(hi,l)}}return[lo,hi]};
    const RH=rng(0,HY|0),RB=rng(HY|0,IH);
    const step=innerWidth<700?3.2:2.3;
    for(let y=0;y<IH;y+=(y<IH*.4?step*.75:step)){
      // qatordagi siluyet bo'laklari — har biri alohida "silindr" kabi egiladi
      const runs=[];let s=-1;
      for(let x=0;x<=IW;x++){const a=x<IW&&A(x,y)>110;if(a&&s<0)s=x;else if(!a&&s>=0){runs.push([s,x]);s=-1}}
      for(const[r0,r1]of runs){
        const mid=(r0+r1)/2,half=Math.max(8,(r1-r0)/2);
        const st=y<IH*.4?step*.75:step;
        for(let x=r0;x<r1;x+=st){
          const jx=x+Math.random()*st,jy=y+Math.random()*st;
          if(A(jx,jy)<110)continue;
          const k=((jy|0)*IW+(jx|0))*4;
          let l=(d[k]*.299+d[k+1]*.587+d[k+2]*.114)/255;
          const[lo,hi]=jy<HY?RH:RB;
          l=Math.pow(Math.max(0,Math.min(1,(l-lo)/(hi-lo||1))),jy<HY?.8:.95);
          // chetlar yonib turadi (kontur nuri)
          const e=6,rim=(A(jx-e,jy)<60||A(jx+e,jy)<60||A(jx,jy-e)<60||A(jx,jy+e)<60)?1:0;
          const nx=(jx-mid)/half,bulge=Math.sqrt(Math.max(0,1-nx*nx));
          const z=bulge*Math.min(half,140)*.8+l*22;
          const fade=Math.min(1,(IH-jy)/(IH*.28)); // pastga qarab eriydi
          const t=Math.min(1,l*.85+rim*.45);
          const ang=Math.random()*Math.PI*2,rad=500+Math.random()*700;
          // asl rang: biroz yorqinroq, qorong'i joylar ham ko'rinsin
          const lift=v=>Math.min(255,34+v*1.4+rim*40)>>4<<4;
          const ck=(lift(d[k])<<16)|(lift(d[k+1])<<8)|lift(d[k+2]);
          // yelkalar biroz kengroq
          const wx=WX(jy);
          pts.push({ck,fd:fade,x:(jx-IW/2)*wx,y:jy-IH/2,z:z-60,lv:Math.round(t*(LV-1)),a:fade*(.55+t*.45),s:1+t*1.1+rim*.3,
            sx:Math.cos(ang)*rad,sy:Math.sin(ang)*rad-200,sz:(Math.random()-.5)*800,dl:Math.random()*.4+(jy/IH)*.25,
            vx:(Math.random()-.5),vy:-.2-Math.random()*.8});
        }
      }
    }
    pts.sort((a,b)=>a.ck-b.ck);
  }

  // haqiqiy surat: pasti yumshoq eriydi
  function makeSoft(im){
    soft=document.createElement('canvas');soft.width=SW;soft.height=IH;const s=soft.getContext('2d');
    for(let y=0;y<IH;y++){const w=IW*WX(y);s.drawImage(im,0,y,IW,1,(SW-w)/2,y,w,1)}s.globalCompositeOperation='destination-in';
    const g=s.createLinearGradient(0,0,0,IH);g.addColorStop(0,'#000');g.addColorStop(.72,'#000');g.addColorStop(1,'rgba(0,0,0,0)');
    s.fillStyle=g;s.fillRect(0,0,SW,IH);
  }

  function resize(){
    dpr=Math.min(2,devicePixelRatio||1);W=innerWidth;Hh=innerHeight;
    cv.width=W*dpr;cv.height=Hh*dpr;
    scale=Math.min(Hh*(W<700?.66:.85)/IH,W*(W<700?1.45:1.1)/IW);cx=W/2;cy=Hh-IH/2*scale-(W<700?Hh*.1:0); // haykal pastga tiralgan
  }

  let buf=null,bi=null,bk=null,bx=null,mx=0,my=0,ry=0,rx=0,t0=0,phase='in',pt0=0,done=false,auto=null;
  const ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
  const onMove=e=>{const p=e.touches?e.touches[0]:e;mx=p.clientX/W*2-1;my=p.clientY/Hh*2-1};
  addEventListener('pointermove',onMove,{passive:true});
  addEventListener('touchmove',onMove,{passive:true});

  function reveal(){if(phase==='reveal'||phase==='out'||!pts.length)return;phase='reveal';pt0=performance.now();clearTimeout(auto);el.classList.add('rev')}
  function finish(){if(done)return;done=true;clearTimeout(auto);el.classList.add('go');H.classList.remove('loading');
    removeEventListener('resize',resize);setTimeout(()=>el.remove(),1000)}
  el.addEventListener('click',e=>{if(e.target.closest('.in-skip'))return;reveal()});
  skip&&skip.addEventListener('click',e=>{e.stopPropagation();finish()});
  addEventListener('keydown',e=>{if(done)return;if(e.key==='Escape')finish();else if(e.key==='Enter'||e.key===' '){e.preventDefault();reveal()}});
  addEventListener('wheel',()=>{if(!done)reveal()},{passive:true});

  function frame(now){
    if(done&&!el.isConnected)return;
    t0||(t0=now);const t=(now-t0)/1000;
    const fin=Math.min(1,t/2.2);if(phase==='in'&&fin>=1){phase='idle';el.classList.add('live')}
    let rp=0;
    if(phase==='reveal'){rp=Math.min(1,(now-pt0)/1700);if(rp>=1){phase='out';setTimeout(finish,900)}}
    if(phase==='out')rp=1;
    const idle=Math.sin(t*.6)*.22;
    const tY=rp?0:(fine?mx*.7+idle*.3:idle*1.6),tX=rp?0:(fine?my*.18:0);
    ry+=(tY-ry)*.07;rx+=(tX-rx)*.07;
    const cY=Math.cos(ry),sY=Math.sin(ry),cX=Math.cos(rx),sX=Math.sin(rx);
    ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,W,Hh);

    // haqiqiy surat paydo bo'ladi
    if(rp>.25&&soft){
      const k=Math.min(1,(rp-.25)/.6);
      ctx.globalAlpha=k;
      const sc=scale*(1.04-.04*ease(k));
      ctx.drawImage(soft,cx-SW/2*sc,cy-IH/2*sc+(1-k)*10,SW*sc,IH*sc);
      ctx.globalAlpha=1;
    }
    const persp=1100,n=pts.length;let cur=-1,m=0;
    if(!buf||buf.length<n*4)buf=new Float32Array(n*4),bi=new Uint32Array(n);
    for(let i=0;i<n;i++){
      const p=pts[i];
      const f=phase==='in'?ease(Math.max(0,Math.min(1,(fin-p.dl)/(1-p.dl*.9)))):1;
      let x=p.sx+(p.x-p.sx)*f,y=p.sy+(p.y-p.sy)*f,z=p.sz+(p.z-p.sz)*f;
      let a=p.a*(phase==='in'?f:1);
      if(rp){ // erish: nuqtalar yuqoriga uchib, so'nadi
        const q=Math.max(0,Math.min(1,(rp-(1-(p.y+IH/2)/IH)*.35)/.65));
        const qe=q*q;x+=p.vx*qe*160;y+=p.vy*qe*220;z+=qe*120;a*=1-q;
      }
      if(a<.02)continue;
      const x1=x*cY+z*sY,z1=-x*sY+z*cY,y1=y*cX-z1*sX,z2=y*sX+z1*cX;
      const k=persp/(persp-z2),j=m*4;
      buf[j]=cx+x1*k*scale;buf[j+1]=cy+y1*k*scale;buf[j+2]=p.s*k;buf[j+3]=a;bi[m++]=i;
    }
    // 1) qorong'i asos (kichik o'lchamda chizilib, yumshoq kattalashtiriladi):
    //    haykal orqasidagi yozuvni to'sadi, yuz aniq ko'rinadi
    const R=4,bw=Math.ceil(W/R),bh=Math.ceil(Hh/R);
    if(!bk){bk=document.createElement('canvas');bx=bk.getContext('2d')}
    if(bk.width!==bw||bk.height!==bh){bk.width=bw;bk.height=bh}
    bx.clearRect(0,0,bw,bh);bx.fillStyle='#050407';const bs=Math.max(1.2,1.25*scale);
    for(let i=0;i<m;i+=2){const j=i*4,q=pts[bi[i]],a=buf[j+3]/q.a*q.fd*q.fd;if(a<.05)continue;bx.globalAlpha=Math.min(1,a*1.2);bx.fillRect(buf[j]/R-bs/2,buf[j+1]/R-bs/2,bs,bs)}
    ctx.globalAlpha=.92;ctx.imageSmoothingEnabled=true;ctx.drawImage(bk,0,0,bw*R,bh*R);ctx.globalAlpha=1;
    // 2) yorug' nuqtalar
    for(let i=0;i<m;i++){
      const j=i*4,p=pts[bi[i]],s=buf[j+2];
      if(p.ck!==cur){cur=p.ck;ctx.fillStyle='#'+(0x1000000+cur).toString(16).slice(1)}
      ctx.globalAlpha=buf[j+3];ctx.fillRect(buf[j]-s/2,buf[j+1]-s/2,s,s);
    }
    ctx.globalAlpha=1;
    requestAnimationFrame(frame);
  }

  const img=new Image();img.decoding='async';
  img.onload=()=>{try{build(img);makeSoft(img)}catch(_){finish();return}
    resize();addEventListener('resize',resize);el.classList.add('ready');requestAnimationFrame(frame);
    auto=setTimeout(reveal,10000)}; // hech kim bosmasa ham 10 soniyada o'zi ochiladi
  img.onerror=finish;
  img.src='img/intro-cut.webp';
  setTimeout(()=>{if(!pts.length)finish()},4000); // surat yuklanmasa sayt baribir ochiladi
})();
