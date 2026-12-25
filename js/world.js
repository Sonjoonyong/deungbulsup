
/* ===== 숲의 모양 =====
   land가 지금 있는 맵이에요. 큰 나무(마을)는 정해진 모양이고, 숲길은 씨앗 숫자로 매번 다르게 만들어요. */
let W=3600;const TX=1800;
let land={camp:true,seed:0,w:3600,zone:0};
const flat=x=>{const t=clamp((Math.abs(x-TX)-170)/320,0,1);return t*t*(3-2*t)};
const ground=x=>{if(land.camp)return flat(x)*(30*Math.sin(x/270)+17*Math.sin(x/113+1));
  const t=clamp(Math.min(x-60,W-60-x)/320,0,1),q=land.q;return t*t*(3-2*t)*(q[0]*Math.sin(x/q[1]+q[2])+q[3]*Math.sin(x/q[4]+q[5]))};
const plats=[],herbs=[],moths=[]; // 발판[x, y, 너비, 종류(m=통통 튀는 버섯, b=가지)], 빛버섯, 나비
const mothAt=(m,t)=>({x:m.x+Math.sin(t*.7+m.id)*62,y:m.y+Math.sin(t*1.3+m.id*2)*26});
const fillLand=(P,H,M)=>{
  plats.splice(0,99,...P.map(([x,y,w,k])=>({x,y,w,k,sq:0})));
  herbs.splice(0,99,...H.map(([x,y],i)=>({id:i,x,y:y??ground(x),s:.8+(i*37%10)/22})));
  moths.splice(0,99,...M.map(([x,y],i)=>({id:100+i,x,y})))};
function shapeCamp(){
  land={camp:true,seed:0,w:3600,zone:0};W=3600;
  const P=[[330,-118,190,'b'],[560,-226,170,'b'],[300,-338,180,'b'],[850,-96,120,'m'],[1010,-262,200,'b'],[1270,-150,180,'b'],[1400,-330,170,'b'],
    [2180,-130,190,'b'],[2330,-300,180,'b'],[2560,-92,124,'m'],[2720,-270,190,'b'],[2960,-170,170,'b'],[3160,-292,190,'b'],[3330,-120,150,'b']];
  fillLand(P,[150,430,690,770,960,1130,1330,1500,2080,2260,2420,2660,2860,3050,3240,3450].map(x=>[x]).concat([[330,0],[560,1],[1010,4],[1270,5],[2180,7],[2720,10],[2960,11]].map(([x,i])=>[x+34,P[i][1]])),
    [[300,-430],[700,-300],[1010,-370],[1400,-440],[1190,-250],[2330,-405],[2180,-250],[2720,-380],[2960,-300],[3160,-400]]);
}
/* 숲길: w=너비, zone=지역(1~3), arena=보스 방처럼 가운데가 트인 곳 */
function shapePath(seed,w,zone,arena){
  const r=rngOf(seed*7919+13),span=(a,b)=>a+r()*(b-a),style=arena?0:(seed*40503>>>4)%4,k=arena?.45:style===1?1.75:1; // 1=언덕길 2=높은 나무길 3=버섯밭
  W=w;land={camp:false,seed,w,zone,arena,q:[span(16,30)*k,span(230,330),r()*TAU,span(8,17)*k,span(95,140),r()*TAU]};
  const P=[],H=[],M=[];
  if(arena){const m=w/2;P.push([m-430,-126,190,'b'],[m+430,-126,190,'b'],[m-170,-232,150,'b'],[m+170,-232,150,'b'])}
  else for(let x=span(430,560);x<w-560;x+=span(330,470)){const wd=span(150,205);
      if(r()<(style===3?.62:zone===2||zone===5||zone===6?.42:.2)){P.push([x,-94,122,'m']);P.push([x+span(120,170),-span(255,290),wd,'b'])}
      else{const y=-span(104,126);P.push([x,y,wd,'b']);if(r()<(style===2?.95:.62)){const s=r()<.5?-1:1,X=x+s*span(150,190),Y=y-span(100,118);P.push([X,Y,span(140,185),'b']);if(style===2&&r()<.7)P.push([X-s*span(130,170),Y-span(98,114),span(130,170),'b'])}}}
  for(const p of P)p[1]=Math.round(p[1]+ground(p[0])*.6);
  for(let x=140;x<w-100;x+=span(120,250))H.push([x]);
  for(const p of P)if(p[3]==='b'&&r()<.4)H.push([p[0]+p[2]*.2,p[1]]);
  if(zone<3||zone===4||zone===5)for(let x=300;x<w-200;x+=span(280,460))M.push([x,-span(250,430)]);
  if(arena==='nook')nookLand(P,H,M);
  fillLand(P,H,M);
}
shapeCamp();
