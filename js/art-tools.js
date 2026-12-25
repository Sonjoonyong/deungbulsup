/* ===== 그림 도구 ===== */
const mk=(w,h)=>{const c=document.createElement('canvas');c.width=Math.ceil(w);c.height=Math.ceil(h);return c};
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const mix=(a,b,t)=>{a=hex(a);b=hex(b);return`rgb(${a.map((v,i)=>Math.round(lerp(v,b[i],t)))})`};
/* 다 쓴 그림은 크기를 0으로. 휴대폰 사파리는 버린 그림의 메모리를 한참 뒤에야 치워요 */
const freeArt=c=>{if(c)c.width=c.height=0};
/* 빛 덩어리는 색마다 한 장. 지역이 바뀔 때마다 지난 지역에서 한 번도 안 쓴 색은 버려요(freshGlow) */
let glowCache={},glowOld={};
const glow=col=>glowCache[col]??=glowOld[col]??(()=>{const c=mk(128,128),g=c.getContext('2d'),[r,gg,b]=hex(col),d=g.createRadialGradient(64,64,0,64,64,64);
  [[0,.95],[.12,.6],[.35,.2],[.7,.045],[1,0]].forEach(([s,a])=>d.addColorStop(s,`rgba(${r},${gg},${b},${a})`));g.fillStyle=d;g.fillRect(0,0,128,128);return c})();
const freshGlow=()=>{for(const k in glowOld)if(!glowCache[k])freeArt(glowOld[k]);glowOld=glowCache;glowCache={}};
const shine=(g,col,x,y,r,a=1)=>{g.globalAlpha=a;g.drawImage(glow(col),x-r,y-r,r*2,r*2);g.globalAlpha=1};

/* ----- 입체감: 납작한 칠 위에 빛과 그늘, 붓 자국을 한 번만 입혀요. 빛은 늘 왼쪽 위에서 와요 ----- */
/* 붓 자국. 이어 붙일 수 있는 무늬예요 */
let grain=null;const GRAIN=()=>grain??=(()=>{const c=mk(256,256),q=c.getContext('2d'),r=rngOf(4);q.lineCap='round';for(let i=0;i<1500;i++){const x=r()*256,y=r()*256,l=2+r()*9,a=(r()<.6?-.5:1.1)+(r()-.5)*1.2;q.strokeStyle=r()<.5?`rgba(0,4,14,${.03+r()*.1})`:`rgba(255,250,232,${.02+r()*.06})`;q.lineWidth=2+r()*7;for(const X of[-256,0,256])for(const Y of[-256,0,256]){if(x+X<-30||x+X>286||y+Y<-30||y+Y>286)continue;q.beginPath();q.moveTo(x+X,y+Y);q.lineTo(x+X+Math.cos(a)*l,y+Y+Math.sin(a)*l);q.stroke()}}return c})();
const brush=(q,w,h,a,s=1)=>{q.save();q.setTransform(s,0,0,s,0,0);q.globalCompositeOperation='source-atop';q.globalAlpha=a;q.fillStyle=q.createPattern(GRAIN(),'repeat');q.fillRect(0,0,w/s,h/s);q.restore()};
const reliefPad=[mk(1,1),mk(1,1)];
/* k=그림 1칸의 점 수, o.lit=빛 받는 가장자리, o.dark=그늘, o.gray=빼는 채도, o.brush=붓 자국 */
function relief(c,k,o={}){
  const w=c.width,h=c.height,q=c.getContext('2d'),[A,B]=reliefPad;
  /* 밑판은 가장 큰 그림만 하니, 쓰는 만큼만 잘라서 칠해요 */
  const clean=p=>{if(p.width<w||p.height<h){p.width=Math.max(p.width,w);p.height=Math.max(p.height,h)}const z=p.getContext('2d');z.save();z.beginPath();z.rect(0,0,w,h);z.clip();z.clearRect(0,0,w,h);return z};
  const a=clean(A);a.drawImage(c,0,0);a.restore();
  const edge=(dx,dy,col)=>{const b=clean(B);b.drawImage(A,0,0,w,h,0,0,w,h);b.globalCompositeOperation='destination-out';b.drawImage(A,0,0,w,h,dx*k,dy*k,w,h);b.globalCompositeOperation='source-in';b.fillStyle=col;b.fillRect(0,0,w,h);b.restore()};
  q.save();q.setTransform(1,0,0,1,0,0);
  /* 채도를 조금 빼고 아래로 갈수록 어둡게 */
  q.globalCompositeOperation='saturation';q.globalAlpha=o.gray??.26;q.fillStyle='#808080';q.fillRect(0,0,w,h);
  q.globalAlpha=1;q.globalCompositeOperation='multiply';const d=q.createLinearGradient(0,0,w*.12,h);d.addColorStop(0,'#fff6e6');d.addColorStop(.45,'#cfd0dc');d.addColorStop(1,o.dark||'#5f6684');q.fillStyle=d;q.fillRect(0,0,w,h);
  q.globalCompositeOperation='destination-in';q.drawImage(A,0,0,w,h,0,0,w,h);
  q.globalCompositeOperation='source-atop';
  const S=(n,al,col)=>{edge(-n,-n*1.25,col);q.globalAlpha=al;q.drawImage(B,0,0,w,h,0,0,w,h)};S(7,.2,'#050a1c');S(3,.3,'#050a1c');
  edge(1.5,1.9,o.lit||'#fff1cf');q.globalAlpha=.5;q.drawImage(B,0,0,w,h,0,0,w,h);
  q.restore();brush(q,w,h,o.brush??.8,k*.42);return c}

/* 배경과 장식은 기존 캔버스에 구워 두고, 움직이는 부분은 조각 그림으로 합성한다. */
function tile(w,h,paint,scale=1){
  return tileOn(mk(w*scale,h*scale),paint,scale)
}
function tileOn(img,paint,scale=1){
  const q=img.getContext('2d');
  q.scale(scale,scale);q.lineCap='round';q.lineJoin='round';paint(q);return img
}
/* 숲에 들어간 뒤에야 쓰는 그림: 자리만 만들어 두고 인트로 동안 그려요(js/bake.js). o가 있으면 입체감도 입혀요 */
function tileSoon(w,h,paint,scale=1,o,k=2){
  const c=mk(w*scale,h*scale);bakeSoon(k,()=>{tileOn(c,paint,scale);if(o)relief(c,scale,o)});return c
}
function oval(q,x,y,rx,ry,c,a=0){
  q.fillStyle=c;q.beginPath();q.ellipse(x,y,rx,ry,a,0,TAU);q.fill()
}
/* 테두리: 칠이 있는 모양의 바깥선은 가늘게. 굵은 검은 선은 만화처럼 보여요 */
const THIN=.34;
/* 화면에 매번 똑같이 그리는 선은 한 번만 읽어 둬요. 두 번째로 볼 때부터 담아서, 움직이느라 매번 다른 선은 쌓이지 않아요 */
const LINES2D=new Map(),seenPath=new Set();
function pathOfD(d){let p=LINES2D.get(d);if(p)return p;p=new Path2D(d);if(seenPath.has(d)){if(LINES2D.size>=600)LINES2D.clear();LINES2D.set(d,p)}else{if(seenPath.size>=500)seenPath.clear();seenPath.add(d)}return p}
function ink(q,d,fill,line,w=1){
  const p=pathOfD(d);
  if(fill){q.fillStyle=fill;q.fill(p)}
  if(line){q.strokeStyle=line;q.lineWidth=fill&&w>1?1+(w-1)*THIN:w;q.stroke(p)}
}
function sprig(q,x,y,h,a,col,lit){
  q.save();q.translate(x,y);q.rotate(a);q.scale(h/42,h/42);
  ink(q,'M0 0Q-7 -25 5 -42',null,col,1.7);
  for(let j=0;j<5;j++){
    const u=j/5,X=6*u*u-4,Y=-6-j*7;
    for(const s of [-1,1])oval(q,X+s*(6-3*u),Y,9-u*5,2.6-u,s<0?col:lit,-s*.62)
  }
  oval(q,5,-41,2,6,lit,.51);q.restore()
}
const lanternArt=tile(40,58,q=>{
  q.translate(20,29);
  ink(q,'M-5 -15Q-6 -26 0 -26Q6 -26 5 -15M0 13V24',null,'#503b34',2);
  ink(q,'M-9 -12Q-16 -2 -8 12L0 16 8 12Q16 -2 9 -12Z','#ffad59','#844729',1.5);
  oval(q,0,0,7.5,14,'#ffdf82');oval(q,0,0,4.2,12,'#fff9cf');
  ink(q,'M-13 -11L-6 -17H6L13 -11Z M-9 12H9L5 17H-5Z','#704631','#ffc973',1.3);
  ink(q,'M0 17L3 21 0 27-3 21Z','#ffcd72')
},2);
function paintUndergrowth(q,seed,col,rim,h){
  const r=rngOf(200+seed);
  for(let k=0;k<76;k++){
    const x=r()*LW,y=BASE-h*(1+.35*Math.sin(x/LW*TAU*2+seed)+.14*Math.sin(x/LW*TAU*5));
    const s=9+r()*33;
    oval(q,x,y+4,s,s*.4,col);
    if(k%3===0)sprig(q,x,y+6,s*1.32,r()-.5,col,rim||col)
  }
  if(seed!==34)return;
  // 수관 아래로 늘어진 덩굴과 멀리 보이는 작은 등불
  for(let i=0;i<9;i++){
    const x=i*200+30+r()*90,y=BASE-555-r()*78;
    for(let j=0;j<17;j++)oval(q,x+r()*180-90,y+r()*59,25+r()*62,32+r()*50,'#0b424b',r()-.5);
    for(let j=0;j<5;j++){
      const X=x+100*r()-50,len=80+r()*177;
      q.strokeStyle='#0c444ade';q.lineWidth=1.9;q.beginPath();q.moveTo(X,y);
      q.quadraticCurveTo(X-15,y+len*.6,X,y+len);q.stroke();
      for(let n=46;n<len-4;n+=12){
        const s=n%24<12?1:-1;
        oval(q,X-30*(n/len)*(1-n/len)+s*4,y+n,7,3.2,'#125a59',s*.88)
      }
      if(!j){shine(q,'#ffcf82',X,y+len+8,50,.53);q.drawImage(lanternArt,X-7,y+len-2,14,20)}
    }
  }
}
function moss(q,x,y,w,r){
  for(let i=0;i<w*.46;i++){
    const X=x+(r()-.5)*w,Y=y+r()*5;
    oval(q,X,Y,2+r()*6,2+r()*3,r()>.42?'#258678':'#1b625f');
    if(i%3===0)oval(q,X,Y-3,3+r()*4,1.8,'#92d69e',r()-.5)
  }
}

function trunk(g,x,base,top,w,r,fill,rim){ // 뿌리가 퍼진 굽은 나무
  const lean=(r()-.5)*150,h=base-top,c=x+lean*.5;
  const p=new Path2D();
  p.moveTo(x-w*1.9,base+20);p.bezierCurveTo(x-w*.7,base-h*.05,x-w*.62,base-h*.2,c-w*.42,base-h*.5);
  p.bezierCurveTo(c-w*.36,base-h*.75,x+lean-w*.4,top+h*.1,x+lean-w*.34,top);p.lineTo(x+lean+w*.34,top);
  p.bezierCurveTo(x+lean+w*.4,top+h*.1,c+w*.4,base-h*.75,c+w*.46,base-h*.5);
  p.bezierCurveTo(x+w*.6,base-h*.2,x+w*.8,base-h*.05,x+w*2.1,base+20);p.closePath();
  g.fillStyle=fill;g.fill(p);
  if(rim){g.save();g.clip(p);g.strokeStyle=rim;g.lineWidth=w*.22;g.stroke(new Path2D(`M${x-w*.95} ${base} C${x-w*.68} ${base-h*.12},${x-w*.6} ${base-h*.24},${c-w*.4} ${base-h*.5} S${x+lean-w*.38} ${top+h*.1},${x+lean-w*.34} ${top}`));g.restore()}
  if(rim&&w>34){
    g.save();g.clip(p);g.globalAlpha=.32;
    for(let i=-2;i<=2;i++){
      g.strokeStyle=i%2?rim:'#062d38';g.lineWidth=i%2?1:4;
      g.beginPath();g.moveTo(x+i*w*.24,base);
      g.bezierCurveTo(x+w*(i*.19-.38),base-194,c+w*(i*.13+.45),base-361,c+i*w*.13,base-h*.54);g.stroke()
    }
    g.restore()
  }
  const n=2+(r()*3|0);
  for(let i=0;i<n;i++){const s=r()<.5?-1:1,by=base-h*(.3+r()*.45),bx=c+(by-(base-h*.5))/h*-lean*.6,L=w*(2.4+r()*3.4);
    g.beginPath();g.moveTo(bx,by+w*.34);g.quadraticCurveTo(bx+s*L*.5,by-L*.02,bx+s*L,by-L*(.25+r()*.3));g.quadraticCurveTo(bx+s*L*.45,by-L*.2,bx,by-w*.3);g.fillStyle=fill;g.fill();
    leaves(g,bx+s*L,by-L*.32,Math.min(62,w*(1.2+r())),r,fill)}
}
function leaves(g,x,y,R,r,fill){g.fillStyle=fill;
  for(let i=0;i<26;i++){const a=r()*TAU,d=Math.sqrt(r())*R,lx=x+Math.cos(a)*d*1.6,ly=y+Math.sin(a)*d*.7,s=R*(.16+r()*.2);
    g.beginPath();g.ellipse(lx,ly,s*1.7,s*.7,(r()-.5)*1.6,0,TAU);g.fill()}
  for(let i=0;i<3;i++){const vx=x+(r()-.5)*R*2.4,L=R*(.8+r()*2);g.beginPath();g.moveTo(vx,y);g.quadraticCurveTo(vx+8,y+L*.5,vx+(r()-.5)*12,y+L);g.lineWidth=Math.min(2.6,Math.max(1.4,R*.035));g.strokeStyle=fill;g.stroke();
    for(let k=.2;k<1;k+=.1){g.beginPath();g.ellipse(vx+5,y+L*k,Math.min(7,R*.09),Math.min(3.2,R*.04),.6,0,TAU);g.fill()}}
}
const LH=1700,LW=1800,BASE=1400; // 배경 한 칸의 크기, 땅 높이
function* layer(c,scale,seed,n,w0,w1,fill,rim,hill,hillTop){const g=c.getContext('2d'),r=rngOf(seed);
  g.scale(scale,scale); // 휴대폰에서는 배경 버퍼만 줄이고 숲의 좌표는 그대로 둔다.
  for(let i=0;i<n;i++){const x=(i+.2+r()*.6)*LW/n,w=lerp(w0,w1,r()),s=r()*1e9|0;for(const o of[-LW,0,LW])trunk(g,x+o,BASE+30,-40,w,rngOf(s),fill,rim);yield}
  g.fillStyle=hill;g.beginPath();g.moveTo(0,LH);for(let x=0;x<=LW;x+=20)g.lineTo(x,BASE-hillTop-Math.sin(x/LW*TAU*2+seed)*hillTop*.35-Math.sin(x/LW*TAU*5)*hillTop*.14);g.lineTo(LW,LH);g.fill();
  paintUndergrowth(g,seed,hill,rim,hillTop)}
/* 먼 곳은 안개에 잠기고 가까울수록 어두운 그림자가 돼요. [위쪽 색, 땅 가까운 색, 세기] */
const WASH={1:[['#2a6670','#8fc9b8',.75],['#15444f','#3f8a88',.74],['#0b2c38','#1a5560',.72],['#051720','#0a2832',.76]],
  2:[['#5a3f86','#c88ab0',.7],['#37266e','#7a4f98',.7],['#1f174e','#43307e',.68],['#0e0a2b','#1d164a',.74]],
  3:[['#6e2c2c','#d0683e',.6],['#451c28','#7c3434',.68],['#25121e','#48202a',.7],['#0e070e','#1e0f18',.74]]};
function wash(c,z,i){const q=c.getContext('2d'),k=c.width/LW,[a,b,s]=WASH[z][i];q.save();q.setTransform(k,0,0,k,0,0);const d=q.createLinearGradient(0,BASE-760,0,BASE-20);d.addColorStop(0,a);d.addColorStop(.45,a);d.addColorStop(1,b);q.globalCompositeOperation='source-atop';q.globalAlpha=s;q.fillStyle=d;q.fillRect(0,0,LW,LH);q.restore();brush(q,c.width,c.height,.62-i*.06,k*(.9+i*.3));return c}

bakeSoon(0,GRAIN);
const backs=[
  [[3,11,13,26,'#7dcfc3',null,'#83d3c4',150],.12],
  [[8,8,24,44,'#3f9d9c','#7fd6c6','#4aa7a2',105],.28],
  [[21,6,42,72,'#1d6c77','#4fb3aa','#226f78',62],.5],
  [[34,3,50,78,'#103c4b','#307d81','#0d424d',26],.74]].map(([a,f],i)=>{const k=touch?.7:1,c=mk(LW*k,LH*k);
    bakeSoon(0,function*(){yield* layer(c,k,...a);yield;wash(c,1,i)});return[c,f]});

/* 발판은 같은 그림에 지역 색만 입혀요. [색, 세기, 어둡게] 배경과 땅은 art-zones.js */
const TINTS=[null,null,['#7a55e0',.6,'#d9c9ff'],['#8a5a60',.86,'#a8959c']];
function dye(c,zone,out){
  const z=TINTS[zone];if(!z)return c;const o=out||mk(c.width,c.height),q=o.getContext('2d');q.globalCompositeOperation='copy';q.globalAlpha=1;q.drawImage(c,0,0,o.width,o.height);
  q.globalCompositeOperation='color';q.globalAlpha=z[1];q.fillStyle=z[0];q.fillRect(0,0,o.width,o.height);
  q.globalCompositeOperation='multiply';q.globalAlpha=1;q.fillStyle=z[2];q.fillRect(0,0,o.width,o.height);
  q.globalCompositeOperation='destination-in';q.drawImage(c,0,0,o.width,o.height);return o}
const SKY=(()=>{const c=mk(8,512),g=c.getContext('2d'),d=g.createLinearGradient(0,0,0,512);
  [[0,'#061a2a'],[.35,'#0f4656'],[.66,'#4c9a92'],[.82,'#b4d8ba'],[1,'#5f9c94']].forEach(([s,k])=>d.addColorStop(s,k));g.fillStyle=d;g.fillRect(0,0,8,512);return c})();
/* 기준점이 있는 그림(art2)과 그리기(put2), 위아래로 번지는 색(grad) */
/* art2의 그림(.c)은 처음 쓸 때 그려요. 만나지 않은 보스와 적의 그림은 메모리를 쓰지 않아요 */
/* artWait가 배열이면 그리지 않고 무엇이 필요한지만 적어 둬요 (js/warm.js) */
let artWait=null;const BLANK=mk(1,1);
/* 구운 그림은 ARTS에 모이고, 쓸 때마다 몇 번째 방인지(artAge) 적어 둬요. 너무 많아지면 오래 안 쓴 것부터 비우고, 다시 쓸 때 똑같이 구워요 (js/warm.js의 trimArt) */
let artAge=0;const ARTS=new Set(),KIN_ART=['rim','lit','far','twin']; // 그림 하나에서 만든 테두리 빛, 하얀 그림, 어두운 그림, 뒤집은 그림
const art2=(w,h,ax,ay,paint,o)=>{let v=null;return{w,h,ax,ay,used:0,
  get c(){if(v){this.used=artAge;return v}if(artWait){artWait.push(()=>this.c);return BLANK}const t=tile(w,h,q=>{q.translate(ax,ay);paint(q)},1.7);v=o===0?t:relief(t,1.7,o);this.used=artAge;ARTS.add(this);return v},
  size(){let n=v?v.width*v.height:0;for(const k of KIN_ART){const c=this[k]?.c||this[k];if(c)n+=c.width*c.height}return n*4},
  drop(){freeArt(v);v=null;for(const k of KIN_ART)if(this[k]){freeArt(this[k].c||this[k]);this[k]=null}ARTS.delete(this)}}};
/* fxArt는 빛과 이펙트용. 입체감을 입히지 않아요 */
const fxArt=(w,h,ax,ay,paint)=>art2(w,h,ax,ay,paint,0);
const put2=a=>g.drawImage(a.c,-a.ax,-a.ay,a.w,a.h);
const grad=(q,y0,y1,...L)=>{const d=q.createLinearGradient(0,y0,0,y1);L.forEach((c,i)=>d.addColorStop(i/(L.length-1),c));return d};
