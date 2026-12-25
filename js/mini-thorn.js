/* ===== 가시덤불 성의 미니게임: 가시벽 =====
   가시벽이 양쪽에서 밀려와요. 벽마다 한 층만 비어 있어서, 그 층에 올라서거나 뛰어서 지나가요. 밤송이쥐도 바닥과 층을 굴러다녀요 */
const THN={floor:420,w:30};
/* 층: 0 바닥, 1 양옆의 낮은 단, 2 가운데 높은 단. 빈 곳의 위와 아래 */
const THL=[[322,440],[204,330],[84,214]],THP=[[-262,302,270],[262,302,270],[0,188,270]];
const thX=(o,D)=>o.dir*(o.s-D)*(o.v||1),thFeet=[420,302,188];
function thornCourse(r){const O=[],P=[];let s=640,lv=0,last=-1;
  const wall=(s,k,dir)=>O.push({k:'w',s,o:k,dir,seed:r()*99|0}),low=(s,dir)=>O.push({k:'l',s,dir,seed:r()*99|0}),rat=(s,l,dir)=>O.push({k:'r',s,l,dir,v:1.35}),patch=(s,x)=>O.push({k:'t',s,x}),gem=(s,x,y)=>P.push([s,x,y]);
  const next=(far)=>{let k;do k=r()*3|0;while(k===last||!far&&Math.abs(k-Math.max(0,last))>1);return last=k};
  const put=(k,hard)=>{const dir=r()<.5?1:-1;if(k==='w'){const o=next(1);wall(s,o,dir);gem(s-170,o===1?dir*230:o===2?0:dir*140,thFeet[o]-46);s+=hard?430:470}
    else if(k==='l'){low(s,dir);gem(s-40,(r()-.5)*300,300);s+=390;last=last<0?0:last}else if(k==='r'){rat(s,0,dir);if(hard)rat(s+130,2,-dir);gem(s,(r()<.5?-1:1)*230,256);s+=300}
    else if(k==='ww'){const o=next(0);wall(s,o,1);wall(s+40,o,-1);s+=hard?500:540}else if(k==='t'){patch(s,(r()-.5)*420);patch(s+60,(r()-.5)*420);wall(s+150,last=r()<.5?1:2,dir);s+=520}};
  const sh=(...b)=>{for(let i=b.length;--i>0;){const j=r()*(i+1)|0;[b[i],b[j]]=[b[j],b[i]]}return b};
  wall(s,0,1);gem(s-150,150,374);last=0;s+=500;wall(s,1,-1);gem(s-150,-230,256);last=1;s+=500;for(const k of sh('l','w','r'))if(s<2250)put(k);s=3280;last=0;for(const k of['w',...sh('ww','l','w','r','w')])if(s<5450)put(k);s=6560;for(const k of['ww',...sh('t','w','ww','l','w','r','w')])if(s<9450)put(k,1);
  return{O,P:P.slice(0,28)}}
MINIS[5]={k:'thorn',n:'가시벽이 다가옵니다!',d:'벽의 빈 곳에 올라서서 지나가세요',c:'#e6e0a0',go:'버티기',gem:'들장미 등',win:'가시벽을 모두 지나왔습니다',laps:[0,2650,5900,9900],v:[205,232,262],wide:22,tall:.34,
  set:thornCourse,start(e,i){e.x=W/2+[-60,60,-150,150,-230,230][i%6];e.y=THN.floor-500;e.g=true;e.pf=0},
  solid:()=>THSOLID,
  bad(m,D,x,y,r){for(const o of m.O){if(o.k==='t'){const u=(D-o.s)/200;if(u>.45&&u<1.2&&Math.abs(x-o.x)<78+r*.5&&y>THN.floor-34)return'patch';continue}const X=thX(o,D);if(Math.abs(X)>600)continue;
      if(o.k==='r'){if(Math.hypot(X-x,thFeet[o.l]-20-y)<20+r&&(o.l!==2||Math.abs(X)<150))return'rat';continue}if(Math.abs(X-x)>THN.w+r)continue;if(o.k==='l'){if(y+r>352)return'low';continue}const[a,b]=THL[o.o];if(y-r+6<a||y+r-6>b)return'wall'}return''},
  /* 다음 벽의 빈 층으로 */
  goal(m,D,x,y){let best=null;for(const o of m.O){if(o.k!=='w')continue;const d=(o.s-D)*1-o.dir*x*-1*-1;const left=o.dir>0?o.s-D-x:o.s-D+x;if(left>-60&&(!best||left<best[0]))best=[left,o]}const p=m.P.find(([s],i)=>!(m.bits>>i&1)&&s-D<60&&s-D>-150);
    if(!best||best[0]>560)return p?[p[1],p[2]+40]:[clamp(x,-300,300),THN.floor];const k=best[1].o;return[k===2?0:k===1?(x<0?-250:250):clamp(x,-330,330),thFeet[k]]},
  need(m,X,Y,s){return s.g?0:14},
  pearls:m=>m.P.map(([s,x,y])=>[m.D>s-260&&m.D<s+250?W/2+x:-9e4,y-500]),
  tick(m,dt,t){for(const o of m.O)if((o.k==='w'||o.k==='l')&&!o.cry&&m.D>o.s-620){o.cry=1;sound('creak',{v:.45,x:W/2+o.dir*400})}else if(o.k==='t'&&!o.cry&&m.D>o.s+86){o.cry=1;sound('a_bramble',{v:.5,x:W/2+o.x})}},
  draw:(t,dt)=>drawThorn(t,dt),flood:(n,L,T)=>drawDust(n,L,T,'#8f8a5a'),free:()=>miniFree()};
const THSOLID=[[0,THN.floor,1200,'f'],...THP.map(([x,y,w])=>[x,y,w,'b'])];
/* ----- 그림 ----- */
/* 가시벽 한 장: 굵은 덩굴이 서로 감고 올라가요. 들장미와 가시는 성의 덤불과 같은 그림이에요 */
const wallArt=v=>miniPic('wall'+v,S=>{const w=130,h=560,c=mk(w*S,h*S),q=c.getContext('2d'),r=rngOf(400+v);q.scale(S,S);q.translate(w/2,0);q.lineCap=q.lineJoin='round';
  for(const[wd,c0,lit,n]of[[13,'#161c14','#4c5238',2],[10,'#232c1f','#8a8f5c',3]])for(let i=0;i<n;i++){const P=[],ph=r()*TAU,am=20+r()*13,k=.011+r()*.006;for(let y=-20;y<=h+20;y+=36)P.push([Math.sin(y*k+ph)*am+(r()-.5)*9,y]);stem(q,P,wd,wd*.8,c0,lit,thorns(q,c0,r,1.25),1.25)}
  for(let i=0;i<7;i++)oval(q,(r()-.5)*70,30+r()*(h-60),6+r()*6,3+r()*3,r()<.5?'#5f7440':'#3f4f30',r()*3);for(let i=0;i<4;i++)rose(q,(r()-.5)*58,50+i*140+r()*60,1.15+r()*.4,r());
  q.setTransform(1,0,0,1,0,0);return relief(c,S,{lit:'#efe6b4',dark:'#6a7066',gray:.12,brush:.9})});
/* 벽 끝의 말린 가시 줄기 */
const wallTip=art2(150,80,75,14,q=>{const r=rngOf(9);for(const s of[-1,1])stem(q,[[s*24,-10],[s*34,14],[s*20,34],[s*2,30],[s*6,18]],9,2.4,'#232c1f','#8a8f5c',thorns(q,'#232c1f',r,1.4),1.2);stem(q,[[-4,-12],[4,12],[-10,36],[6,56]],8,1.6,'#1b2318','#6f7548',thorns(q,'#1b2318',r,1.5),1.2);rose(q,-16,8,1.2,.4);rose(q,20,18,.95,1.2)},{lit:'#efe6b4',dark:'#6a7066',gray:.12});
function thornBar(X,a,b,v,tipA,tipB){if(b-a<8)return;const c=wallArt(v%2),x=W/2+X;const S=miniArt.S,h=Math.min(560,b-a),u=v*17%Math.max(1,560-h);
  g.save();g.translate(x,a-500);if(v%4>1)g.scale(-1,1);g.drawImage(c,0,u*S,130*S,h*S,-65,0,130,h);g.restore()
  if(tipB){g.save();g.translate(x,b-506);put2(wallTip);g.restore()}if(tipA){g.save();g.translate(x,a-494);g.scale(1,-1);put2(wallTip);g.restore()}}
function drawThorn(t,dt){const m=mini,D=m.D,F=THN.floor,way=700+D*.05;miniRoom(t,dt,{way,gy:F,veil:'#0d120c',
  back(n,lights){miniScenery(F,way,lights,2);miniGround(F,700);for(const[x,y,w]of THP){for(const s of w>200?[-1,1]:[0])miniPlat(x+s*w*.25,y,w*.5+10,'b',s>0?1:0);lights.push([W/2+x,y-510,150,'#ffe0a0',.34])}},
  body(n,lights){miniGems(m,lights);
    for(const o of m.O){if(o.k==='t'){const u=(D-o.s)/200;if(u<.3||u>1.4)continue;const k=u<.45?ease((u-.3)/.15):u<1.2?1:1-ease((u-1.2)/.2);g.save();g.beginPath();g.rect(W/2+o.x-110,F-620,220,120);g.clip();g.translate(W/2+o.x,F-496+(1-k)*80);g.scale(1.15,1.1);put2(thornyArt);g.restore();continue}
      const X=thX(o,D);if(Math.abs(X)>MV.x1+90)continue;if(o.k==='r'){if(o.l===2&&Math.abs(X)>135)continue;miniMob('hedge'+Math.round(o.s),'hedge',X,thFeet[o.l],-o.dir,{act:null});lights.push([W/2+X,thFeet[o.l]-530,110,'#e6d08a',.55]);continue}
      if(o.k==='l')thornBar(X,362,F+5,o.seed,1,0);else{const[a,b]=THL[o.o];thornBar(X,Math.max(-130,MV.y0-20),a-14,o.seed,0,1);if(o.o)thornBar(X,b+14,F+5,o.seed+1,1,0);lights.push([W/2+X,(a+b)/2-500,150,'#ffe6a0',.5])}lights.push([W/2+X,-300,170,'#d8d09a',.4],[W/2+X,-110,150,'#d8d09a',.35])}},
  over(n){for(const o of m.O){if(o.k==='t'){const u=(D-o.s)/200;if(u>0&&u<1.2)miniEdgeRed(()=>g.ellipse(W/2+o.x,F-499,84,6,0,0,TAU),u<.45?.35+u:.75,1.7);continue}const X=thX(o,D),x=W/2+X;if(Math.abs(X)<MV.x1+40){if(o.k==='r')continue;
        const e=(y,s)=>miniEdgeRed(()=>{g.moveTo(x-34,y-500-s*10);g.quadraticCurveTo(x,y-500+s*5,x+34,y-500-s*10)},.55,1.4);if(o.k==='l')e(352,-1);else{const[a,b]=THL[o.o];e(a,1);if(o.o)e(b,-1)}}
      else if(X*o.dir>0&&Math.abs(X)<MV.x1+520){const u=1-(Math.abs(X)-MV.x1)/520;if(o.k==='r')climbWarn(-o.dir,thFeet[o.l]-20,u,t);else thornSign(o,u,t)}}}})}
/* 다가오는 벽의 모양: 화면 끝에 가는 선으로 막힌 곳을 먼저 보여 줘요. 비어 있는 데가 지나갈 층이에요 */
function thornSign(o,u,t){const x=W/2+o.dir*(MV.x1-12),a=(.3+.55*u)*(calm?1:.8+.2*Math.sin(t*9)),L=o.k==='l'?[[356,F0]]:(([a,b])=>[[70,a],[b,F0]])(THL[o.o]);miniEdgeRed(()=>{for(const[y0,y1]of L)if(y1-y0>12){g.moveTo(x,y0-500);g.lineTo(x,y1-500);for(let y=y0+12;y<y1-6;y+=24){g.moveTo(x,y-500);g.lineTo(x-o.dir*8,y-494)}}},a,1.8)}
const F0=THN.floor;
