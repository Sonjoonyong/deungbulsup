/* ===== 거울로 빛 잇기의 그림 =====
   수정 동굴 방의 배경과 땅, 발판을 그대로 두고(js/art-mini.js) 거울, 빛줄기, 문만 더해요. 수정은 모두 그 방의 붓(prism, cluster)이에요 */
const ICO={gray:.08,dark:'#6a78b0',lit:'#e6ffff'},ICL='#0a1034';
/* 거울 받침: 옛 광부들이 세운 청동 고리. 원점은 고리 가운데, 아래로 받침이 ICE.up만큼 */
const mirrorStand=art2(150,216,75,64,q=>{const m=grad(q,-54,140,'#c9b48a','#7a6a5c','#2f3254');
  for(const s of[-1,1])prism(q,s*24,ICE.up+4,30,6,s*.5,ICEC.mid);prism(q,-38,ICE.up+4,18,4,-.7,ICEC.pink);
  ink(q,`M-30 ${ICE.up+2}L-22 ${ICE.up-14}H22L30 ${ICE.up+2}Z`,m,ICL,2.4);ink(q,`M-9 ${ICE.up-13}L-6 58H6L9 ${ICE.up-13}Z`,m,ICL,2.2);ink(q,`M-16 60H16L12 70H-12Z`,m,ICL,2);ink(q,`M-5 62V${ICE.up-16}`,null,'#f0e2b8aa',1.6);
  q.lineWidth=11;q.strokeStyle=ICL;q.beginPath();q.arc(0,0,54,0,TAU);q.stroke();q.lineWidth=8;q.strokeStyle=m;q.stroke();q.lineWidth=1.6;q.strokeStyle='#f0e2b8bb';q.beginPath();q.arc(0,0,57,Math.PI*1.05,Math.PI*1.75);q.stroke();
  for(let i=0;i<8;i++){const a=i*TAU/8;oval(q,Math.cos(a)*54,Math.sin(a)*54,2.6,2.6,'#3a3452');oval(q,Math.cos(a)*54-.6,Math.sin(a)*54-.8,1.3,1.2,'#e6d4a4')}},{gray:.16,dark:'#5f6a98',lit:'#fff0cc'});
/* 거울: 갈아 낸 수정판. 가로로 누운 것이 0도 */
const mirrorGlass=art2(116,40,58,20,q=>{ink(q,'M-47 -6L-36 -11H36L47 -6 47 6 36 11H-36L-47 6Z',grad(q,-11,11,'#effeff','#8fdcf0','#3a72bc'),ICL,2.2);ink(q,'M-44 -5L-34 -9H34L44 -5L30 0H-30Z','#ffffffaa');ink(q,'M-20 -9L-28 0M-10 -9L-18 0M22 -9L14 0',null,'#ffffff',1.6);ink(q,'M-47 6L-36 2H36L47 6',null,'#1d3a80aa',1.6);for(const s of[-1,1])ink(q,`M${s*40} -8L${s*51} -4V4L${s*40} 8Z`,'#a08a68',ICL,1.6)},ICO);
/* 빛이 나오는 수정과, 빛이 닿을 문 */
const lightWell=art2(180,220,70,110,q=>{const r=rngOf(14);for(const[x,y,h,w,a,c]of[[-46,64,110,18,.9,ICEC.near],[-50,-40,120,17,2.1,ICEC.near],[-40,30,96,15,1.35,ICEC.mid],[-44,-8,104,20,1.62,ICEC.mid],[-46,84,60,11,.6,ICEC.pink]])prism(q,x,y,h,w,a,c);for(const[x,y,h,w,a]of[[-60,96,78,17,.5],[-62,-66,74,16,2.5],[-62,52,64,15,1.1],[-62,-16,66,15,1.9]])prism(q,x,y,h,w,a,ICEC.dark)},ICO);
const iceGate=art2(330,370,165,318,q=>{const r=rngOf(27);
  ink(q,'M-70 8V-150Q-66 -236 0 -252Q66 -236 70 -150V8Z','#060a24');ink(q,'M-60 8V-148Q-56 -224 0 -238Q56 -224 60 -148V8Z',grad(q,-238,8,'#0c1540','#070b26'));
  for(let i=0;i<17;i++){const u=i/16,a=Math.PI*(1.06+u*.88),low=u<.16||u>.84,x=low?(u<.5?-1:1)*72:Math.cos(a)*72,y=low?-(u<.5?u:1-u)/.16*140-6:-158+Math.sin(a)*92;q.save();q.translate(x,y);q.rotate(low?(u<.5?-1.2:1.2)+(r()-.5)*.5:a+Math.PI/2+(r()-.5)*.4);const h=34+r()*30;prism(q,0,8,h,h*.2+2,0,i%5===2?ICEC.pink:i%2?ICEC.near:ICEC.mid);q.restore()}
  for(const s of[-1,1])cluster(q,s*78,8,92,rngOf(50+s),ICEC.near,5);
  /* 문 가운데의 잠긴 별 */
  q.lineWidth=5;q.strokeStyle='#2c4a94';q.beginPath();q.arc(0,-108,26,0,TAU);q.stroke();ink(q,'M0 -126L6 -114 18 -108 6 -102 0 -90 -6 -102 -18 -108 -6 -114Z','#1d3a80','#4f86d0',2)},ICO);
const gateGlow=fxArt(180,280,90,268,q=>{const d=q.createLinearGradient(0,-240,0,8);d.addColorStop(0,'#bff6ff');d.addColorStop(.5,'#8fe6ff');d.addColorStop(1,'#e6ffff');q.globalAlpha=.8;ink(q,'M-60 8V-148Q-56 -224 0 -238Q56 -224 60 -148V8Z',d);q.globalAlpha=1;shine(q,'#ffffff',0,-108,86,1);for(let i=-2;i<=2;i++)ink(q,`M${i*20-4} -${190-Math.abs(i)*20}L${i*22-8} 4H${i*22+8}L${i*20+4} -${190-Math.abs(i)*20}Z`,'#ffffff44')});
/* 떨어지는 천장 수정 */
const icFang=[0,1].map(v=>art2(64,120,32,104,q=>{prism(q,v?5:-5,-92,74,9,v?.12:-.12,ICEC.near,1);prism(q,0,-96,92,13,0,v?ICEC.dark:ICEC.near,1);prism(q,9,-94,46,7,.16,ICEC.pink,1)},ICO));
const ICEBAKE=()=>[mirrorStand,mirrorGlass,lightWell,iceGate,gateGlow,...icFang,trapArt,beadArt];
/* 땅에서 볼 때: 둘레에서 어둠이 좁혀 와요 */
function floodIce(n,L,T){const m=mini,u=bdFlood(m);if(m.ph===0){if(!miniArt?.strip||miniArt.ep!==R.ep)miniStrip();else ICEBAKE().find(a=>!a.used&&a.c)}if(u<=0)return;g.save();icDark(L+vw/2,T+vh*.55,Math.hypot(vw,vh)*.62*(1-u),Math.hypot(vw,vh),Math.min(1,u*3),L,T,vw,vh);g.restore()}
/* 둥글게 좁혀 오는 어둠. r=밝은 곳의 반지름 */
function icDark(x,y,r,R1,a,L,T,w,h){const d=g.createRadialGradient(x,y,Math.max(0,r*.7),x,y,Math.max(30,r+R1*.24));d.addColorStop(0,'#02030f00');d.addColorStop(.5,'#02030f88');d.addColorStop(1,'#02030ff4');g.globalAlpha=a;g.fillStyle=d;g.fillRect(L-10,T-10,w+20,h+20);g.globalAlpha=1}
/* 빛줄기 한 토막 */
function icBeam(x0,y0,x1,y1,a,t,lit){g.save();g.globalCompositeOperation='lighter';g.lineCap='round';for(const[w,c,k]of[[26,'#4fc8f0',.1],[13,'#7fe6ff',.2],[6,'#bff6ff',.5],[2.2,'#ffffff',.95]]){g.globalAlpha=a*k*(calm?1:.93+.07*Math.sin(t*9+w));g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(x0,y0);g.lineTo(x1,y1);g.stroke()}g.restore();
  const l=Math.hypot(x1-x0,y1-y0),n=Math.max(1,Math.round(l/130));for(let i=0;i<=n;i++)lit(lerp(x0,x1,i/n),lerp(y0,y1,i/n),92,'#8ff2ff',.62*a);
  if(!calm&&trim<2)for(let i=0;i<Math.round(l/70);i++){const u=(t*.5+i*.37)%1;shine(g,'#dffcff',lerp(x0,x1,u)+Math.sin(i*7+t*2)*5,lerp(y0,y1,u)+Math.cos(i*5+t*2)*5,5,.8*a)}}
const icNear=X=>clamp(1-(Math.abs(X)-350)/300,0,1);
function drawIce(t,dt){const m=mini,v=icView(m),n=now(),kA=icK(m),tc=icTc(m),done=icDone(m),lim=icLimit(m,kA),left=m.ph===1&&!done?clamp(1-tc/lim,0,1):1,rooms=[Math.floor(v),Math.ceil(v)].filter((k,i,A)=>!i||k!==A[0]);t=calm?0:t;const way=v*1000;
  const solved=k=>m.ph===3||icBase(m)+m.sol.length>k||k<icBase(m);
  miniRoom(t,dt,{way:way*.8,gy:ICE.floor,veil:'#03051a',dim:lerp(.62,1,Math.min(1,left*1.6)),
    back:(n,lights)=>{for(const[i,x]of[-250,330,760,1290,1700,2310].entries()){const X=x-way;if(!onView(X,140))continue;const a=PROPS[6][i%2];g.save();g.translate(W/2+X,ICE.floor-496);g.scale(.8,.8);g.globalAlpha=.75;put2(a);g.globalAlpha=1;PROPGLOW[6]({x:X,a},n,a===PROPS[6][0]);g.restore();lights.push([W/2+X,ICE.floor-590,130,'#8ff6ff',.35])}
      /* 문은 땅보다 먼저 그려서 밑동이 땅에 묻혀요. 옆 굴의 수정은 가까워질 때 나타나요 */
      onBoard(lights,lit=>{for(const k of rooms){const o=m.rooms[k],X=(k-v)*1000,ok=solved(k),al=icNear(X);if(al>0){g.globalAlpha=al;putAt(lightWell,ICE.src+X,o.src[1]);g.globalAlpha=1;shine(g,'#dffcff',ICE.src+X+34,o.src[1],60,.8*al);lit(ICE.src+X+30,o.src[1],190,'#9ff6ff',.9*al)}
          const gx=ICE.door[0]+X,go=ok?1:k===kA?clamp(m.go/ICE.open[k],0,1)*.8:0;putAt(iceGate,gx,ICE.floor+4);if(go){g.globalAlpha=go;putAt(gateGlow,gx,ICE.floor+4);g.globalAlpha=1;lit(gx,ICE.door[1],300*go,'#bff6ff',go)}if(go<1){const u=go/.8;g.save();g.lineCap='round';g.globalCompositeOperation='lighter';for(const[w,a]of[[9,.25],[3,1]]){g.globalAlpha=a;g.lineWidth=w;g.strokeStyle='#dffcff';g.beginPath();g.arc(gx,ICE.floor-104,26,-Math.PI/2,-Math.PI/2+TAU*u);if(u>.01)g.stroke()}g.restore()}if(!go){shine(g,'#4f86d0',gx,ICE.door[1],34,.5);lit(gx,ICE.door[1],110,'#6f9ff0',.5)}}});miniGround(ICE.floor,way);for(const k of rooms)m.rooms[k].A.forEach(([x,y,w],i)=>miniPlat(x+(k-v)*1000,y,w,'b',i%3))},
    body(n,lights){onBoard(lights,lit=>{for(const k of rooms){const o=m.rooms[k],X=(k-v)*1000,ok=solved(k),N=ok?o.N:icLit(m,k);
          o.M.forEach((q,i)=>{const[px,py]=q.p,rot=ok?0:icRot(m,k,i,k===kA?tc:-1),since=k===kA&&m.turnAt?n-m.turnAt[i]:9,ez=since<.22&&!calm?(1-since/.22)**2:0;putAt(mirrorStand,px+X,py);
            /* 고리의 금빛 홈: 거울이 여기에 맞으면 돼요 */
            g.save();g.translate(px+X,py);g.rotate(q.ok);for(const s of[-1,1]){g.fillStyle=rot?'#ffd98a':'#fff6d0';g.beginPath();g.moveTo(s*62,0);g.lineTo(s*50,-6);g.lineTo(s*50,6);g.fill();shine(g,'#ffcf7a',s*56,0,rot?14:24,rot?.6+.2*Math.sin(t*3+i):1)}
            g.rotate((rot-ez*(rot?1:1))*Math.PI/4);put2(mirrorGlass);if(!rot)shine(g,'#dffcff',0,0,46,i<N?.9:.45);g.restore();lit(px+X,py,rot?120:165,rot?'#8fb8ff':'#bff6ff',rot?.55:.85);
            /* 밟는 자리 */
            const Y=q.y,near=fighters().some(e=>!e.bub&&Math.abs(mnX(e)-px)<46&&Math.abs(mnY(e)-Y)<60);if(rot&&!ok){g.strokeStyle='#ffe2a0';g.lineWidth=near?2.4:1.5;g.globalAlpha=near?.95:.5;g.beginPath();g.ellipse(px+X,Y-1,40,5,0,0,TAU);g.stroke();g.globalAlpha=1}});
          /* 빛: 맞은 거울까지 꺾여 가고, 어긋난 거울에서는 엉뚱한 곳으로 */
          if(icNear(X)<.5)continue;let a=[o.src[0]+34+X,o.src[1]];for(let i=0;i<=N&&i<o.N;i++){const b=[o.M[i].p[0]+X,o.M[i].p[1]];icBeam(...a,...b,1,t,lit);a=b}
          if(N===o.N)icBeam(...a,ICE.door[0]+X,ICE.door[1],1,t,lit);else{const q=o.M[N],th=q.ok+icRot(m,k,N,k===kA?tc:-1)*Math.PI/4,out=2*th-q.in,c=Math.cos(out),s=Math.sin(out),l=Math.min(c>0?(490-q.p[0])/c:c<0?(-490-q.p[0])/c:1e9,s>0?(ICE.floor-q.p[1])/s:s<0?(-10-q.p[1])/s:1e9,520);icBeam(...a,a[0]+c*l,a[1]+s*l,.55,t,lit);shine(g,'#bff6ff',a[0]+c*l,a[1]+s*l,34,.7)}
          if(k!==kA||ok||tc<0)continue;
          /* 떨어지는 수정 */
          o.K.forEach(([T,x],i)=>{const top=MV.y0+88,u=(tc-T+ICE.fall)/ICE.fall,Y=icLand(o,x);if(tc<T-ICE.warn||tc>T+.5)return;if(u<0){const j=Math.sin(t*60)*1.6;putAt(icFang[i%2],x+j,top-Math.max(0,-u-.9)*60);for(let z=0;z<4;z++){const w=(t*1.7+z*.25)%1;oval(g,x+(z-1.5)*9,top-10+w*w*260,1.8,2.6,'#a9d8f4')}}else if(u<1)putAt(icFang[i%2],x,lerp(top,Y+4,u*u));
            else{const w=(tc-T)/.5;for(let z=0;z<7;z++){const an=-.4-z*.4,d=20+w*70;g.globalAlpha=1-w;g.save();g.translate(x+Math.cos(an)*d,Y-8+Math.sin(an)*d*.6+w*w*50);g.rotate(z+w*6);ink(g,'M-6 3L-2 -8 6 -3 3 6Z',z%2?'#8fdcec':'#5f86c4');g.restore()}g.globalAlpha=1}})}});
      miniGems(m,lights)},
    /* 어둠: 남은 시간만큼 좁아지고, 끝에는 무언가의 눈이 비쳐요 */
    wash(n){if(m.ph!==1&&m.ph!==2)return;const x=W/2+20,y=-230,R1=640,r=m.ph===2?0:lerp(120,620,left**.8);icDark(x,y,r,R1,m.ph===2?.9:clamp((1-left)*2.4,0,1),MV.L,MV.T,vw,vh);
      if(left<.5&&m.ph===1&&!done){const a=clamp((.5-left)*3,0,1);for(const[i,[X,Y]]of[[-452,120],[455,150],[-420,330],[-250,40],[300,36]].entries()){const b=Math.sin(n*.9+i*2.1)>-.75?1:.1;for(const s of[-1,1])for(const z of[0,1]){shine(g,'#8ff6ff',W/2+X+s*(7+z*7),Y-500-z*5,8-z*2,a*b*.9);oval(g,W/2+X+s*(7+z*7),Y-500-z*5,2.4-z*.7,1.7*b,'#dffcff')}}}},
    over:(n,lights)=>onBoard(lights,()=>{if(m.ph!==1||done||tc<0)return;const o=m.rooms[kA];for(const[T,x]of o.K){if(tc<T-ICE.warn||tc>T)continue;const u=clamp((tc-T+ICE.warn)/ICE.warn,0,1),Y=icLand(o,x),a=.4+.55*u;g.save();g.setLineDash([9,9]);hazLine(x,MV.y0+112,x,Y-14,a*.7,1.4);g.restore();miniEdgeRed(()=>g.ellipse(x,Y-1,30,5,0,0,TAU),a,1.6);miniEdgeRed(()=>g.ellipse(x,Y-1,30*(1-u)+4,5*(1-u)+1,0,0,TAU),a,1.2)}})})}
