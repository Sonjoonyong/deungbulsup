/* ===== 대검 직업의 모습과 무기 =====
   그리는 법은 art-looks.js와 같아요(gwShape 하나, 테두리 없음). 색은 숯빛, 상아, 새벽 금빛.
   대표하는 모양은 뒤로 넘긴 두건 끝과 이마의 떠오르는 해, 그리고 제 키만 한 대검이에요 */
GWJOB.sword={
  coat:['M-15.500 -14C-14.500 -20.500 -11.800 -24 -11.300 -28C-15 -37 -13.500 -48 2 -48.500C17.500 -48 19.500 -37 15.800 -28C16.300 -24 18.800 -20.500 20 -14Q2.500 -8 -15.500 -14Z',['#f1ead8','#d9d0bf','#aea79f'],['#fdf6e6','#e2d6c1','#a99e95']],
  cape:['M-7 -49C-21 -43 -25 -30 -33 -18C-37 -12 -42 -8 -50 -6Q-26 0 -2 -8L12 -46Z',['#8c94a8','#727b93','#5b637c'],['#66718f','#444e6c','#2c3450']],
  hood:[['#c9cdd6','#a4abba','#7f879b'],['#aab3c6','#76809a','#4d5671']],
  capA:'M-22 -55C-26 -62 -31 -68 -38 -72C-28 -78 -12 -81.500 4 -80C18 -78.500 27 -70 27.500 -56C16 -61 -10 -60.500 -22 -55Z',
  cap:['M-18.500 -68C-24 -77 -34 -84 -47 -88C-33 -95 -12 -95 5 -92.500C18.500 -90.500 27 -83 27 -69C17 -74.500 -6 -74.500 -18.500 -68Z',['#98a0b3','#737c94','#555d77'],['#727e9e','#4a5576','#2d3654'],.4],
  collar:[['#e9dcc0','#c3b294'],['#59648a','#333c5c']],pad:['M-21 -35.500C-24 -45.500 -15 -51.500 -6 -49.500C-2.500 -45 -3 -37.500 -5.500 -32C-10.500 -34 -15.500 -35.500 -21 -35.500Z',['#cfd3da','#a0a7b6'],['#ffffff','#dfe4ec','#9aa5bd'],.9],
  boot:[['#6a6574','#47434f'],['#5d6783','#333b57'],.5],leg:['#5c5866','#3d4562'],sleeve:['#d9d0bf','#e9dfcd'],glove:['#6a6574','#4d5877'],seam:'#6b5f58',belt:'#6b4a34'};
GWARMS.sword=[[-17,-62,34,84],[-24,-104,48,132]];
GWBOX.head_sword=[[-43,-91,80,66],[-51,-102,94,57]];
GWBOX.tail_sword=[[-52,-72,40,40],[-66,-90,54,48]];
/* 가슴: 가운데로 모이는 두 줄의 옷깃과 옷자락의 해 */
GWCHEST.sword=(q,n,u)=>{gwShape(q,'M-3 -36L8 -36L8.500 -20L10 0L-5 0L-3.500 -20Z','M-2.500 -50L8 -50L8 -27L10.500 -4L-4.500 -4L-3 -27Z',[['#9aa2b4','#7a839a'],['#66718f','#3b4564']],{lit:.4,dim:.2});
  gwTrim(q,'M-3 -36L-3.500 -20L-5 0M8 -36L8.500 -20L10 0','M-2.500 -50L-3 -27L-4.500 -4M8 -50L8 -27L10.500 -4',1.1,GILD,gwIn(4,.7));
  swordSun(q,2.8,lerp(-8.500,-14.500,u),lerp(2.600,3,u))};
/* 떠오르는 해: 반원과 다섯 갈래의 빛 */
const swordSun=(q,x,y,r,k=1)=>{if(k<=0)return;q.save();q.translate(x,y);q.scale(k,k);gwFl(q,`M${-r} 0A${r} ${r} 0 0 1 ${r} 0Z`,'#ffe6a4');for(let i=0;i<5;i++){const a=Math.PI+i*Math.PI/4,c=Math.cos(a),s=Math.sin(a);gwLn(q,`M${(c*r*1.35).toFixed(2)} ${(s*r*1.35).toFixed(2)}L${(c*r*(i%2?1.75:2)).toFixed(2)} ${(s*r*(i%2?1.75:2)).toFixed(2)}`,'#ffe6a4',r*.3)}q.restore()};
GWHEADS.sword=(q,n,u,c)=>{
  gwTrim(q,'M-22 -56.500C-10 -61.500 16 -61.500 27 -57','M-18.800 -69.300C-6 -75.700 17 -75.700 26.900 -70',3.200,n>2?GILD:['#c9a777','#f0dcb4'],1);
  if(n>4){const y=lerp(-62,-76,u),k=gwIn(5,.8);q.save();q.translate(14,y);q.rotate(.1);q.scale(k,k);gwPart(q,z=>swordSun(z,0,0,4.600),[[.6,.7,'#fffbe6',.8,.4],[-.7,-.7,'#8a5a24',.4,.5]]);gwGem(q,0,-1.500,1.700,gwMix(c,'#ffffff',.1));q.restore()}};
/* 두건에 묶은 띠의 두 끝. 바람에 날려요 */
GWTAILS.sword=(q,n,u)=>{const L=[['M-19 -56C-26 -55 -33 -50 -41 -51C-37 -46 -30 -45 -25 -48C-22 -50 -20 -52 -18 -53Z','M-15.500 -68C-26 -68 -36 -62 -50 -65C-44 -57.500 -34 -55.500 -26 -59.500C-21 -62 -18 -64 -14.500 -64.500Z'],['M-19 -54C-24 -50 -28 -44 -35 -42C-30 -39 -24 -41 -21 -45C-19.500 -48 -18.500 -50 -17.500 -52Z','M-15.500 -65C-22 -60 -28 -51.500 -40 -49C-32.500 -44 -24 -47 -20 -53C-18 -57 -16 -60 -14 -62.500Z']];
  for(const[A,B]of L)gwShape(q,A,B,[['#f7e8c4','#d8bb84'],['#ffe9b4','#dcaa58','#a8763a']],{lit:.6,dim:.3})};
/* 대검. 처음은 둥근 나무칼, 자라면서 넓은 강철 칼날에 금빛 홈이 들어가요. 원점은 앞손이 쥐는 자리, 칼끝이 위 */
GWWEAPON.sword=(q,n,u,c)=>{
  gwRod(q,'M0 -9V0V12','M0 -14V0V19',lerp(4.200,4.400,u),['#a8794c','#4a4460']);
  for(const v of[.2,.45,.7])gwLn(q,`M-2 ${lerp(-7,-10,u)+v*lerp(18,27,u)}L2 ${lerp(-7,-10,u)+v*lerp(18,27,u)-1.600}`,gwMix('#7a5230','#d9b878',u),1.100);
  const W=[['#f3dcb2','#d9b27c','#b0834f'],['#ffffff','#dbe3ee','#93a2bf']];
  gwShape(q,'M-6.500 -10C-7.200 -24 -7.400 -36 -7 -47C-6.500 -53 -3.500 -56 0 -56C3.500 -56 6.500 -53 7 -47C7.400 -36 7.200 -24 6.500 -10Z','M-9 -15C-9.800 -38 -10 -60 -9.500 -80C-8.500 -88 -4.500 -94 0 -99.500C4.500 -94 8.500 -88 9.500 -80C10 -60 9.800 -38 9 -15Z',W,{metal:.8,more:z=>{
    /* 가운데 홈과 날의 밝은 선 */
    const k=gwIn(2,.6);if(k){z.globalAlpha=k;gwShape(z,'M-2 -8L-1.800 -42L0 -47L1.800 -42L2 -8Z','M-2.800 -12L-2.400 -76L0 -84L2.400 -76L2.800 -12Z',[['#c79a62','#a87a48'],['#7d8cb0','#46527a']],{lit:.3,dim:.2,flat:1});z.globalAlpha=1}
    if(n>3)gwLn(z,gwPath('M5.200 -12L5.600 -46','M7.600 -18C8.300 -40 8.300 -62 7.800 -80',u),'#ffffffb0',1.100);
    if(n>5){z.save();z.globalAlpha=gwIn(6,.7);gwLn(z,'M0 -22V-72',GILD[1],1);for(const y of[-30,-44,-58])gwStar(z,0,y,2.300,.8,'#fff3cc',4,1.500);z.restore()}}});
  /* 손잡이 위의 가로대: 펼친 해의 날개 */
  gwShape(q,'M-11 -11.500C-11 -13.500 -9 -14 -7 -13.500L7 -13.500C9 -14 11 -13.500 11 -11.500C11 -9 9 -8 7 -8L-7 -8C-9 -8 -11 -9 -11 -11.500Z','M-20 -21C-17.500 -20 -12 -19.500 -8 -18.500L8 -18.500C12 -19.500 17.500 -20 20 -21C19.500 -15 14 -11.500 7 -11L-7 -11C-14 -11.500 -19.500 -15 -20 -21Z',[['#c9925a','#9a6a40'],['#ffe9b0','#d9a650','#9c6c2c']],{metal:.5});
  gwPart(q,z=>oval(z,0,lerp(12.500,20.500,u),lerp(3,3.600,u),lerp(3,3.600,u),gwMix('#b98350',GOLDLINE,u)),[[.7,.8,'#fff0cc',.8,.4],[-.8,-.8,'#5a3a1c',.4,.5]]);
  if(n>2)gwGem(q,0,lerp(-11,-15,u),lerp(1.800,2.800,u),c)};
impactBeat.sword=[.24,.3,.3,0,.8];

/* ----- 자세: 시간마다 [x, y, 돌림]을 이어요. 돌림은 라디안이고 0이면 칼끝이 위, 커지면 앞으로 넘어가요.
   한 번의 끝 자세가 다음 번의 처음 자세와 이어져서, 이어 치면 칼이 멈추지 않고 돌아요 ----- */
const SWREST=a=>[lerp(17,21,a),lerp(-14,-30,a),-.98];
/* [시간(동작 길이의 비율), 앞으로, 위로, 돌림]. 첫 칸은 앞의 자세에서 이어받아요 */
const swordKeys=(id,s,hit,d,pose)=>{const h=hit/d;
  if(pose==='slam')return[[.3,-6,24,-.7],[.42,-4,26,-.5],[.52,11,-3,1.82],[.8,10,-4,1.86],[1,0,0,-.98]];
  if(pose==='wave')return[[.2,-6,8,-1.8],[.34,11,3,1.6],[.7,5,-5,2.7],[1,0,0,SWTURN]];
  if(pose==='spin'){const n=Math.max(1,Math.round((d-.3)/.19));return[[.08,4,4,1.57],...Array.from({length:n*2},(_,i)=>[.08+(i+1)/(n*2)*.8,i%2?9:-9,4,i%2?1.57:-1.57]),[1,0,0,-.98]]}
  if(!id)return s===1?[[h*.55,-5,8,-1.75],[h,9,2,1.75],[h*1.5,4,-6,2.75],[.74,2,-6,2.85],[1,0,0,SWTURN]]
    :s===2?[[h*.55,-3,-7,3.35],[h,9,3,1.3],[h*1.45,3,15,-.5],[.74,1,16,-.75],[1,0,0,-.98]]
    :s===3?[[h*.42,-6,17,-1.05],[h*.72,-3,24,-.55],[h,11,-3,1.82],[.7,10,-4,1.86],[1,0,0,-.98]]
    :s===4?[[h,9,2,1.85],[h*1.7,3,-6,2.8],[.72,2,-6,2.85],[1,0,0,SWTURN]]
    :[[h,10,2,1.95],[h*1.8,2,-5,3.5],[h*2.7,-4,8,5],[.78,-2,4,SWTURN],[1,0,0,SWTURN]];
  if(id===1)return[[h*.5,-8,2,-2],[h,14,2,1.6],[.66,12,0,1.75],[1,0,0,-.98]];
  if(id===2)return[[.12,5,14,.08],[.86,5,14,.08],[1,0,0,-.98]];
  return[[.2,-3,20,-.35],[h*.86,-2,30,-.1],[h,8,4,1.5],[.86,8,4,1.5],[1,0,0,-.98]]};
const SWTURN=-.98+Math.PI*2;
/* 지금 칼의 자세. 휘두른 뒤 칼이 등 뒤로 돌아 제자리로 와요 */
function swordPose(e){
  const a=LK.a,R0=SWREST(a),k=lerp(.72,1,a),T=now();
  if(!e.an){const c=e.chg||0;if(!c)return e.swp=[...R0];const u=Math.min(1,(T-c)/.16),v=ease(u),z=calm?0:Math.sin(T*46)*.012*Math.min(1,(T-c)/.6);return e.swp=[R0[0]-7*k*v,R0[1]+9*k*v,lerp(-.98,-1.95,v)+z]}
  const{t0,d,id,s}=e.an,u=clamp((T-t0)/d,0,1),K=swordKeys(id,s||1,hitOfAn('sword',e.an)||d*.4,d,e.an.pose);
  if(e.swt!==t0){e.swt=t0;const p=e.swp||[...R0];let r=p[2];while(r>Math.PI*1.35)r-=TAU;while(r<-Math.PI*1.35)r+=TAU;
    if(!id&&s===2&&r<0)r+=TAU;e.swf=[p[0],p[1],r]}
  const P=[[0,...e.swf],...K.map(([t,x,y,r])=>[t,R0[0]+x*k,R0[1]-y*k,r])];let i=1;while(i<P.length-1&&u>P[i][0])i++;
  const A=P[i-1],B=P[i],w=clamp((u-A[0])/Math.max(.001,B[0]-A[0]),0,1),v=B[0]===K[K.length-1][0]?ease(w):i===1?ease(w):1-(1-w)*(1-w);
  return e.swp=[lerp(A[1],B[1],v),lerp(A[2],B[2],v),lerp(A[3],B[3],v)]}
/* 칼이 몸 뒤에 있으면 몸보다 먼저, 앞에 있으면 나중에 그려요 */
function swordGear(g,e,S,back,sleeve,hand){
  if(back)e.sw_p=swordPose(e);const[x,y,r]=e.sw_p||SWREST(LK.a),q=((r%TAU)+TAU)%TAU,front=q<3.5||q>TAU-.12;
  if(back===(front?0:1)){g.save();g.translate(x,y);g.rotate(r);gwPut(g,S.arm);if(e.chg&&!e.an)swordGlow(g,e);g.restore()}
  if(back)return;
  const L=lerp(7,11,LK.a),x2=x-Math.sin(r)*L,y2=y+Math.cos(r)*L;
  if(e.an||e.chg){sleeve(x2,y2);hand(x2,y2)}sleeve(x,y);hand(x,y)}

/* 모으는 동안 칼날에 빛이 손잡이부터 끝까지 차올라요. 가득 차면 칼날 전체가 금빛으로 숨 쉬어요 */
function swordGlow(g,e){const t=now(),u=clamp((t-e.chg)/HEAVE.full,0,1),full=e.chgFull>0,L=lerp(46,82,LK.a),y0=lerp(-10,-15,LK.a),w=lerp(7,9.500,LK.a),y=y0-L*(full?1:u),b=full&&!calm?.85+.15*Math.sin(t*9):.75;
  g.save();g.globalCompositeOperation='lighter';g.lineCap='round';g.strokeStyle='#ffd98a';
  for(const[W,a]of[[w*1.9,.16],[w*1.1,.24],[w*.4,.7]]){g.globalAlpha=a*b;g.lineWidth=W;g.beginPath();g.moveTo(0,y0);g.lineTo(0,y);g.stroke()}
  g.globalAlpha=1;shine(g,'#ffe2a0',0,y,full?26:14+8*u,.8*b);if(full)shine(g,'#ffd98a',0,y0-L*.5,L*.8,.32*b);g.restore()}
