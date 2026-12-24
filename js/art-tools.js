/* ===== 그림 도구 ===== */
const mk=(w,h)=>{const c=document.createElement('canvas');c.width=Math.ceil(w);c.height=Math.ceil(h);return c};
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const mix=(a,b,t)=>{a=hex(a);b=hex(b);return`rgb(${a.map((v,i)=>Math.round(lerp(v,b[i],t)))})`};
const glowCache={};
const glow=col=>glowCache[col]??=(()=>{const c=mk(128,128),g=c.getContext('2d'),[r,gg,b]=hex(col),d=g.createRadialGradient(64,64,0,64,64,64);
  [[0,.95],[.12,.6],[.35,.2],[.7,.045],[1,0]].forEach(([s,a])=>d.addColorStop(s,`rgba(${r},${gg},${b},${a})`));g.fillStyle=d;g.fillRect(0,0,128,128);return c})();
const shine=(g,col,x,y,r,a=1)=>{g.globalAlpha=a;g.drawImage(glow(col),x-r,y-r,r*2,r*2);g.globalAlpha=1};

function trunk(g,x,base,top,w,r,fill,rim){ // 뿌리가 퍼진 굽은 나무
  const lean=(r()-.5)*150,h=base-top,c=x+lean*.5;
  const p=new Path2D();
  p.moveTo(x-w*1.9,base+20);p.bezierCurveTo(x-w*.7,base-h*.05,x-w*.62,base-h*.2,c-w*.42,base-h*.5);
  p.bezierCurveTo(c-w*.36,base-h*.75,x+lean-w*.4,top+h*.1,x+lean-w*.34,top);p.lineTo(x+lean+w*.34,top);
  p.bezierCurveTo(x+lean+w*.4,top+h*.1,c+w*.4,base-h*.75,c+w*.46,base-h*.5);
  p.bezierCurveTo(x+w*.6,base-h*.2,x+w*.8,base-h*.05,x+w*2.1,base+20);p.closePath();
  g.fillStyle=fill;g.fill(p);
  if(rim){g.save();g.clip(p);g.strokeStyle=rim;g.lineWidth=w*.22;g.stroke(new Path2D(`M${x-w*.95} ${base} C${x-w*.68} ${base-h*.12},${x-w*.6} ${base-h*.24},${c-w*.4} ${base-h*.5} S${x+lean-w*.38} ${top+h*.1},${x+lean-w*.34} ${top}`));g.restore()}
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
function layer(seed,n,w0,w1,fill,rim,hill,hillTop){const c=mk(LW,LH),g=c.getContext('2d'),r=rngOf(seed);
  for(let i=0;i<n;i++){const x=(i+.2+r()*.6)*LW/n,w=lerp(w0,w1,r()),s=r()*1e9|0;for(const o of[-LW,0,LW])trunk(g,x+o,BASE+30,-40,w,rngOf(s),fill,rim)}
  g.fillStyle=hill;g.beginPath();g.moveTo(0,LH);for(let x=0;x<=LW;x+=20)g.lineTo(x,BASE-hillTop-Math.sin(x/LW*TAU*2+seed)*hillTop*.35-Math.sin(x/LW*TAU*5)*hillTop*.14);g.lineTo(LW,LH);g.fill();
  return c}

const backs=[
  [layer(3,11,13,26,'#7dcfc3',null,'#83d3c4',150),.12],
  [layer(8,8,24,44,'#3f9d9c','#7fd6c6','#4aa7a2',105),.28],
  [layer(21,6,42,72,'#1d6c77','#4fb3aa','#226f78',62),.5],
  [layer(34,3,50,78,'#0e4754','#2f8f90','#0f4a57',26),.74]];

const SKY=(()=>{const c=mk(8,512),g=c.getContext('2d'),d=g.createLinearGradient(0,0,0,512);
  [[0,'#0f5366'],[.35,'#2a8a93'],[.68,'#86d8c6'],[.82,'#d3f7dc'],[1,'#7accbd']].forEach(([s,k])=>d.addColorStop(s,k));g.fillStyle=d;g.fillRect(0,0,8,512);return c})();

