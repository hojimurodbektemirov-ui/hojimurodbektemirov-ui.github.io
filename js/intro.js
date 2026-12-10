/* =====================================================================
   INTRO.JS — kirish animatsiyasi (bir sessiyada bir marta)
   Portret 3D nuqtalar haykaliga aylanadi va sichqonchaga qarab buriladi.
   Bosilganda nuqtalar erib, haqiqiy suratga aylanadi, keyin sayt ochiladi.
   ===================================================================== */
(function(){
  const el=document.getElementById('preload');if(!el)return;
  const H=document.documentElement;
  try{sessionStorage.setItem('xb_seen','1')}catch(_){}
  const rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(rm||!H.classList.contains('pl')){el.remove();H.classList.remove('loading');return}
  el.style.animation='none'; // JS ishlayapti: 3 soniyalik zaxira taymer kerak emas

  const cv=el.querySelector('canvas'),ctx=cv.getContext('2d');
  const hint=el.querySelector('.in-hint'),skip=el.querySelector('.in-skip');
  const fine=matchMedia('(pointer:fine)').matches;
  if(!fine&&hint)hint.textContent='ekranga teging';

  /* suratdagi odam siluyeti (asl 800×1200 surat koordinatalarida) */
  const POLY=[[322,200],[330,165],[370,150],[420,152],[452,180],[455,240],[445,300],[430,330],[440,345],[530,375],[575,400],[600,470],[610,540],[660,560],[665,610],[600,625],[150,625],[140,600],[160,560],[175,500],[200,420],[230,375],[330,345],[340,320],[325,290],[318,260]];
  const BX=130,BY=145,BW=545,BH=485; // siluyet chegarasi
  const inPoly=(x,y)=>{let c=false;for(let i=0,j=POLY.length-1;i<POLY.length;j=i++){const[xi,yi]=POLY[i],[xj,yj]=POLY[j];if((yi>y)!==(yj>y)&&x<(xj-xi)*(y-yi)/(yj-yi)+xi)c=!c}return c};

  let soft=null,pts=[],W=0,Hh=0,dpr=1,scale=1,cx=0,cy=0,img=null;
  const PAL=[[255,45,138],[255,176,0],[0,200,150],[61,107,255]]; // pushti, zafar, yalpiz, ko'k
  const pal=t=>{t=Math.max(0,Math.min(.999,t))*(PAL.length-1);const i=t|0,f=t-i,a=PAL[i],b=PAL[i+1];return[a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f,a[2]+(b[2]-a[2])*f]};

  function build(im){
    const oc=document.createElement('canvas');oc.width=800;oc.height=1200;
    const o=oc.getContext('2d');o.drawImage(im,0,0,800,1200);
    const d=o.getImageData(0,0,800,1200).data;
    const step=innerWidth<700?6:5;
    // har qator uchun siluyet kengligi — chuqurlik (z) shu bo'yicha egiladi
    for(let y=BY;y<BY+BH;y+=step){
      let mn=1e9,mx=-1e9;
      for(let x=BX;x<BX+BW;x+=2)if(inPoly(x,y)){mn=Math.min(mn,x);mx=Math.max(mx,x)}
      if(mx<mn)continue;
      const mid=(mn+mx)/2,half=Math.max(20,(mx-mn)/2);
      for(let x=BX;x<BX+BW;x+=step){
        const jx=x+(Math.random()-.5)*step*.6,jy=y+(Math.random()-.5)*step*.6;
        if(!inPoly(jx,jy))continue;
        const k=((jy|0)*800+(jx|0))*4,r=d[k],g=d[k+1],b=d[k+2];
        const lum=(r*.299+g*.587+b*.114)/255;
        const nx=(jx-mid)/half,bulge=Math.sqrt(Math.max(0,1-nx*nx));
        const z=bulge*half*.9+lum*28;
        const c=pal((jy-BY)/BH*.85+nx*.12);
        const ang=Math.random()*Math.PI*2,rad=600+Math.random()*900;
        pts.push({x:jx-(BX+BW/2),y:jy-(BY+BH/2),z:z-half*.45,lum,r,g,b,cr:c[0],cg:c[1],cb:c[2],
          sx:Math.cos(ang)*rad,sy:Math.sin(ang)*rad,sz:(Math.random()-.5)*900,d:Math.random()*.35,
          ex:(Math.random()-.5)*2,ey:(Math.random()-.5)*2});
      }
    }
  }

  /* surat chetlari yumshoq eriydi (to'rtburchak ko'rinmasin) */
  function makeSoft(im){
    soft=document.createElement('canvas');soft.width=BW;soft.height=BH;const s=soft.getContext('2d');
    s.drawImage(im,BX,BY,BW,BH,0,0,BW,BH);
    s.globalCompositeOperation='destination-in';
    s.translate(BW/2,BH*.5);s.scale(1,BH/BW);
    const g=s.createRadialGradient(0,0,BW*.12,0,0,BW*.5);g.addColorStop(0,'#000');g.addColorStop(.55,'rgba(0,0,0,.9)');g.addColorStop(1,'rgba(0,0,0,0)');
    s.fillStyle=g;s.fillRect(-BW,-BW,BW*2,BW*2);
  }

  function resize(){
    dpr=Math.min(2,devicePixelRatio||1);W=innerWidth;Hh=innerHeight;
    cv.width=W*dpr;cv.height=Hh*dpr;cv.style.width=W+'px';cv.style.height=Hh+'px';
    scale=Math.min(Hh*.72/BH,W*.86/BW);cx=W/2;cy=Hh*.52;
  }

  /* holat */
  let mx=0,my=0,ry=0,rx=0,t0=0,phase='in',pt0=0,done=false,auto=null;
  const ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
  const onMove=e=>{const p=e.touches?e.touches[0]:e;mx=p.clientX/W*2-1;my=p.clientY/Hh*2-1};
  addEventListener('pointermove',onMove,{passive:true});
  addEventListener('touchmove',onMove,{passive:true});

  function reveal(){if(phase==='reveal'||phase==='out'||!pts.length)return;phase='reveal';pt0=performance.now();clearTimeout(auto);el.classList.add('rev')}
  function finish(){if(done)return;done=true;clearTimeout(auto);el.classList.add('go');H.classList.remove('loading');
    removeEventListener('resize',resize);setTimeout(()=>{el.remove()},1000)}
  el.addEventListener('click',e=>{if(e.target===skip)return;reveal()});
  skip&&skip.addEventListener('click',e=>{e.stopPropagation();finish()});
  addEventListener('keydown',e=>{if(done)return;if(e.key==='Escape')finish();else if(e.key==='Enter'||e.key===' ')reveal()});
  addEventListener('wheel',()=>{if(!done)reveal()},{passive:true});

  function frame(now){
    if(done&&!el.isConnected)return;
    t0||(t0=now);const t=(now-t0)/1000;
    // aylanish: sichqonchaga qarab, tinch turganda sekin chayqaladi
    const idle=Math.sin(t*.7)*.28;
    let tY=(fine?mx*.75:mx*.5)+idle*(fine?.35:1),tX=-my*.3;
    let rp=0;
    if(phase==='reveal'){rp=Math.min(1,(now-pt0)/1500);tY=0;tX=0;if(rp>=1){phase='out';setTimeout(finish,650)}}
    if(phase==='out'){rp=1;tY=0;tX=0}
    ry+=(tY-ry)*(phase==='in'||phase==='idle'?.06:.12);rx+=(tX-rx)*.06;
    const er=ease(rp);
    const cY=Math.cos(ry*(1-er)),sY=Math.sin(ry*(1-er)),cX=Math.cos(rx*(1-er)),sX=Math.sin(rx*(1-er));
    const fin=Math.min(1,t/1.8);if(phase==='in'&&fin>=1)phase='idle';
    ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,W,Hh);

    // haqiqiy surat paydo bo'ladi
    if(rp>.35&&img){
      ctx.globalAlpha=Math.min(1,(rp-.35)/.55);
      ctx.drawImage(soft,cx-BW/2*scale,cy-BH/2*scale,BW*scale,BH*scale);
      ctx.globalAlpha=1;
    }
    ctx.globalCompositeOperation='lighter';
    const persp=900,dAlpha=1-Math.max(0,(rp-.55)/.45);
    for(let i=0;i<pts.length;i++){
      const p=pts[i];
      let f=phase==='in'?ease(Math.max(0,Math.min(1,(fin-p.d)/(1-p.d)))):1;
      let x=p.sx+(p.x-p.sx)*f,y=p.sy+(p.y-p.sy)*f,z=(p.sz+(p.z-p.sz)*f)*(1-er);
      // erish: nuqtalar yengil titraydi va tekislanadi
      const w=Math.sin(er*Math.PI)*6;x+=p.ex*w;y+=p.ey*w;
      const x1=x*cY+z*sY,z1=-x*sY+z*cY,y1=y*cX-z1*sX,z2=y*sX+z1*cX;
      const k=persp/(persp-z2*(1-er)*.9);
      const X=cx+x1*k*scale,Y=cy+y1*k*scale;
      const r=p.cr+(p.r-p.cr)*er,g=p.cg+(p.g-p.cg)*er,b=p.cb+(p.b-p.cb)*er;
      const s=(.95+p.lum*2.1)*k*Math.max(.8,scale)*(1-er*.3);
      const a=(.5+p.lum*.5)*dAlpha*(phase==='in'?.25+.75*f:1);
      if(a<=.01)continue;
      ctx.fillStyle=`rgba(${r|0},${g|0},${b|0},${a})`;
      ctx.fillRect(X-s/2,Y-s/2,s,s);
    }
    ctx.globalCompositeOperation='source-over';
    requestAnimationFrame(frame);
  }

  img=new Image();img.decoding='async';
  img.onload=()=>{try{build(img);makeSoft(img)}catch(_){finish();return}resize();addEventListener('resize',resize);el.classList.add('ready');requestAnimationFrame(frame);
    auto=setTimeout(reveal,9000)}; // hech kim bosmasa ham 9 soniyada o'zi ochiladi
  img.onerror=finish;
  img.src='img/xojimurod.jpg';
  setTimeout(()=>{if(!pts.length)finish()},4000); // surat yuklanmasa sayt baribir ochiladi
})();
