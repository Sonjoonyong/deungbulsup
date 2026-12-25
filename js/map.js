/* ===== 모험 지도 =====
   지역 여덟, 방 64개 가운데 어디까지 왔는지와 쓰러지면 돌아갈 체크포인트를 보여 줘요. 다른 파일은 고치지 않고 R만 읽어요.
   여는 법: 넓은 화면은 M, 휴대폰은 위쪽 '지도' 버튼. 내 화면에만 뜨고 게임은 계속돼요. 맞거나 방이 바뀌면 저절로 닫혀요.
   새 지역에 들어서거나 체크포인트로 돌아가면 화면 맨 위에 작은 띠(trek)가 4초쯤 떴다 사라져요.
   숨은 방은 여기 없어요. 들어가 있어도 지도에는 원래 방에 서 있는 것으로 보여요. */

/* 체크포인트는 run.js의 CHECK(지역의 몇 번째 방인지)와 checkOf(d)를 읽어요. 그쪽 값을 바꾸면 지도도 저절로 바뀌어요. 뒤의 값은 그 둘이 없을 때만 써요 */
const mapChecks=()=>typeof CHECK!=='undefined'?CHECK:[1,5,PER],mapBack=d=>typeof checkOf==='function'?checkOf(d):d-stepOf(d)+Math.max(1,...mapChecks().filter(c=>c<=stepOf(d)));
/* 모두 쓰러지면 어떻게 되는지. 횟수를 세는 깊이에서는 몇 번 남았는지도 */
const fallText=()=>{const n=relits(),few=typeof counted!=='function'||counted();return few&&n<1?'전멸하면 모험이 끝납니다':`전멸하면 ${partOf(R.d)}-${stepOf(mapBack(R.d))}부터 재시작${few?` · ${n}번 남음`:''}`};

/* ----- 지역 그림: 게임의 하늘과 배경 층을 작게 그려서 안개처럼 번지는 조각으로 잘라 둬요. 한 번에 한 층씩만 그려서 멈칫하지 않아요 ----- */
const VIEW={w:touch?320:430,h:touch?184:248,x:{1:640,2:300,3:560,4:960,5:330,6:420,7:300,8:620},g:{4:1.5,8:1.2}},VK=()=>VIEW.w/1060; // x=층에서 잘라 낼 왼쪽 끝, g=당겨 보는 배수
const views={},viewJob={z:0,i:0,pad:null,c:null};
let veilArt=null; // 가장자리가 붓으로 문지른 것처럼 번지는 모양
const veilOf=()=>veilArt??=tile(VIEW.w,VIEW.h,q=>{const r=rngOf(12),w=VIEW.w,h=VIEW.h;for(let i=0;i<150;i++){const a=r()*TAU,e=Math.sqrt(r()),s=h*(.13+r()*.16);shine(q,'#ffffff',w/2+Math.cos(a)*e*(w*.5-s*1.5),h/2+Math.sin(a)*e*(h*.5-s*1.35),s*1.5,.8)}});
function viewStep(z){ // 한 층을 그려요. 다 그렸으면 true
  if(views[z])return true;const J=viewJob,k=VK(),G=VIEW.g[z]||1,X=VIEW.x[z]||300,top=BASE-545/G;
  if(J.z!==z){J.z=z;J.i=0;J.c=mk(VIEW.w,VIEW.h);const q=J.c.getContext('2d'),d=q.createLinearGradient(0,-VIEW.h*.35,0,VIEW.h*1.25);(SKIES[z]||SKIES[1]).forEach(a=>d.addColorStop(...a));q.fillStyle=d;q.fillRect(0,0,VIEW.w,VIEW.h);const S=SCENE[z];shine(q,S.sun,VIEW.w*.56,VIEW.h*.5,VIEW.h*.8,.5);if(orbArt[z]){const o=orbArt[z],s=VIEW.h*.46;q.drawImage(o,VIEW.w*.6,VIEW.h*.02,s*o.width/o.height,s)}return false}
  const q=J.c.getContext('2d');
  if(J.i<3){const c=J.pad??=mk(LW*k,LH*k),p=c.getContext('2d');p.setTransform(1,0,0,1,0,0);p.globalAlpha=1;p.globalCompositeOperation='source-over';p.clearRect(0,0,c.width,c.height);p.setTransform(k,0,0,k,0,0);p.lineCap=p.lineJoin='round';late.length=0;
    (LAYERS[z]||LAYERS[1])(p,J.i);wash(c,WASH[z]?z:1,J.i);for(const a of late)typeof a==='function'?a(p):shine(p,...a);late.length=0;
    for(const o of[0,LW])q.drawImage(c,Math.round((o-X)*k*G),Math.round(-top*k*G),c.width*G,c.height*G);
    if(J.i<2){const S=SCENE[z],m=q.createLinearGradient(0,VIEW.h*.3,0,VIEW.h);m.addColorStop(0,S.fog+'00');m.addColorStop(1,S.fog);q.globalAlpha=[.34,.2][J.i]*S.fogA;q.fillStyle=m;q.fillRect(0,0,VIEW.w,VIEW.h);q.globalAlpha=1}
    J.i++;return false}
  /* 아래는 길이 지나가게 어둡게 가라앉히고, 가장자리를 번지게 */
  const d=q.createLinearGradient(0,VIEW.h*.5,0,VIEW.h);d.addColorStop(0,'#05070a00');d.addColorStop(.6,'#05070ab8');d.addColorStop(1,'#05070a');q.fillStyle=d;q.fillRect(0,0,VIEW.w,VIEW.h);
  views[z]=J.c;J.round=1;J.z=0;J.c=null;return true}
const viewsLeft=()=>LONG.find(z=>!views[z]);
/* 그림은 야영지나 방을 깬 뒤처럼 조용할 때 미리 그려 둬요 */
setInterval(()=>{if(!me.in||atlasOn||document.hidden||!(camp()||R.clear))return;const z=viewsLeft();if(z)viewStep(z);else if(viewJob.pad){viewJob.pad.width=0;viewJob.pad=null}},260);

/* ----- 지도 한 장의 셈: 넓으면 네 지역씩 두 줄로 굽이치고, 오늘의 숲처럼 짧으면 한 줄 ----- */
function atlasPlan(w,h,seed){
  const L=routeOf(seed),n=L.length,rows=n>4?2:1,cols=Math.ceil(n/rows),low=h<480,px=Math.max(low?12:26,w*.022),head=low?48:86,foot=low?42:78,cw=(w-px*2)/cols,ch=(h-head-foot)/rows,u=clamp(Math.min(cw/170,ch/138),.72,2);
  const cells=L.map((z,i)=>{const row=i/cols|0,k=i%cols,c=row%2?cols-1-k:k;return{z,i,back:row%2>0,x:px+cw*c,y:head+ch*row}}),spots=[];
  for(const q of cells)for(let s=1;s<=PER;s++){const t=(s-.5)/PER,x=q.x+cw*(q.back?1-t:t);spots.push({d:q.i*PER+s,s,x,y:q.y+ch*.645+Math.sin((x-px)/cw*TAU+(q.back?2.1:0))*ch*.055})}
  return{L,rows,cols,low,px,head,foot,cw,ch,u,w,h,cells,spots}}
/* 점들을 부드럽게 잇는 길. to번째 점까지만 */
function roadOf(P,to=P.length-1){const p=new Path2D();p.moveTo(P[0].x,P[0].y);for(let i=0;i<to;i++){const a=P[Math.max(0,i-1)],b=P[i],e=P[i+1],f=P[Math.min(P.length-1,i+2)],turn=Math.abs(e.y-b.y)>60,m=turn?26:0;
    if(turn){const s=b.x>P[0].x+1?1:-1;p.bezierCurveTo(b.x+s*m,b.y+6,e.x+s*m,e.y-6,e.x,e.y)}else{const A=Math.abs(b.y-a.y)>60?{x:2*b.x-e.x,y:b.y}:a,F=Math.abs(f.y-e.y)>60?{x:2*e.x-b.x,y:e.y}:f;p.bezierCurveTo(b.x+(e.x-A.x)/6,b.y+(e.y-A.y)/6,e.x-(F.x-b.x)/6,e.y-(F.y-b.y)/6,e.x,e.y)}}return p}
const doneRooms=()=>R.d-(R.clear&&R.k!=='halt'?0:1); // 지금까지 깬 방
/* 체크포인트의 작은 모닥불. k: 0 아직, 1 지나옴, 2 쓰러지면 여기로 */
function campMark(q,x,y,s,k){q.save();q.translate(x,y);q.scale(s,s);if(k)shine(q,'#ff9a4a',0,-4,k>1?17:11,k>1?.95:.6);
  q.lineCap='round';ink(q,'M-5 3.400L5 .6M5 3.400L-5 .6',null,'#05070a',3.4);ink(q,'M-5 3.400L5 .6M5 3.400L-5 .6',null,k?'#a8764e':'#6f6a5c',1.7);
  if(k){ink(q,'M0 1C-5.600 0 -5 -5 -2.600 -7.200C-2.400 -5.600 -1.500 -5.200 -1 -5.600C-1.600 -8.600 .4 -11 2 -12C1.700 -9.400 5.200 -7 4.400 -3C4 -.6 2.400 .8 0 1Z','#ff9a3f');ink(q,'M.2 .6C-2.500 .2 -2.400 -2.800 -.8 -4.200C-.2 -3 .8 -3.600 1 -5.400C2.800 -3.600 3 .2 .2 .6Z','#ffe9a8')}
  else ink(q,'M0 -1C-4.600 -1.800 -4 -6 -2 -7.600C-1.800 -6.400 -1 -6 -.6 -6.400C-1 -8.800 .6 -10.600 1.800 -11.400C1.600 -9.200 4.400 -7.200 3.700 -4C3.300 -2.200 2 -1.200 0 -1Z','#05070ab0','#9c9682',1.5);
  q.restore()}
/* 두 문 가운데 하나가 끝없는 무리인 방: 어둠에 모인 눈 세 쌍 */
function herdMark(q,x,y,u){oval(q,x,y+.4*u,8.6*u,4.6*u,'#05070ad0');for(const[a,b]of[[-4.6,1.2],[0,-1.2],[4.6,1.2]])for(const s of[-1,1])oval(q,x+(a+s*1.15)*u,y+b*u,.8*u,.95*u,'#dfe6f5')}
/* 방 하나. st: 0 아직, 1 깬 방, 2 지금 있는 방 */
function roomMark(q,p,u,st,z){const r=4.1*u,gold='#e6cb8f';
  if(p.s===PER){const s=u*.62;shine(q,st===1?'#ffc270':'#e0604a',p.x,p.y-5*u,(st===1?25:22)*u,st===1?.95:.75);q.save();q.translate(p.x,p.y-5*u);q.scale(s,s);if(st!==1){ink(q,'M-5 -15Q-6 -26 0 -26Q6 -26 5 -15M-13 -11L-6 -17H6L13 -11Q16 -2 9 12L5 17 0 27 -5 17 -9 12Q-16 -2 -13 -11Z',null,'#05070a',7);q.drawImage(deadLamp,-20,-29,40,58);ink(q,'M-5 -15Q-6 -26 0 -26Q6 -26 5 -15M-13 -11L-6 -17H6L13 -11ZM-9 -12Q-16 -2 -8 12L-5 17H5L8 12Q16 -2 9 -12M0 17V23',null,st===2?'#ffe2a0':'#e58a6c',2)}else q.drawImage(lanternArt,-20,-29,40,58);q.restore();return}
  if(p.s===4){const s=r*1.75;ink(q,`M${p.x} ${p.y-s}L${p.x+s} ${p.y} ${p.x} ${p.y+s} ${p.x-s} ${p.y}Z`,st===1?gold:'#0b0a0de6',st===1?'#05070a':'#d9785c',1.5*u*1.6);if(st!==1)ink(q,`M${p.x} ${p.y-s*.42}L${p.x+s*.42} ${p.y} ${p.x} ${p.y+s*.42} ${p.x-s*.42} ${p.y}Z`,'#d9785c');return}
  oval(q,p.x,p.y,r+1.6*u,r+1.6*u,'#05070ac0');if(st===1)oval(q,p.x,p.y,r,r,gold);else{oval(q,p.x,p.y,r,r,'#12141a');q.strokeStyle=st===2?gold:'#b3a88a';q.lineWidth=1.25*u;q.beginPath();q.arc(p.x,p.y,r-.4*u,0,TAU);q.stroke()}}
const serif=s=>`700 ${s}px "Gowun Batang",serif`,sans=s=>`${s}px "Forest Sans",sans-serif`;
const roomName=d=>`${ZONES[zoneOf(d)].n} ${stepOf(d)}번째 방`;
/* 움직이지 않는 것을 한 장에 그려 둬요 */
function paintAtlas(q,P){
  const{u,cw,ch,low}=P,D=R.d,done=doneRooms(),part=partOf(D),back=mapBack(D),C=mapChecks();
  const bg=q.createRadialGradient(P.w*.5,P.h*.46,40,P.w*.5,P.h*.5,P.w*.62);bg.addColorStop(0,'#10151b');bg.addColorStop(1,'#040507');q.fillStyle=bg;q.fillRect(0,0,P.w,P.h);
  for(const c of P.cells){const v=views[c.z],st=c.i+1<part?1:c.i+1===part?2:0,W=cw*1.24,H=Math.min(ch*1.12,W*VIEW.h/VIEW.w*1.12),x=c.x+cw/2-W/2,y=c.y+ch*.43-H/2;
    if(st===2)shine(q,SCENE[c.z].fog,c.x+cw/2,c.y+ch*.42,cw*.72,.42);
    const t=mk(VIEW.w,VIEW.h),k=t.getContext('2d');if(v)k.drawImage(v,0,0);else{const d=k.createLinearGradient(0,0,0,VIEW.h);d.addColorStop(0,mix(SCENE[c.z].fog,'#05070a',.6));d.addColorStop(1,'#05070a');k.fillStyle=d;k.fillRect(0,0,VIEW.w,VIEW.h)}
    if(!st){k.globalCompositeOperation='saturation';k.globalAlpha=.72;k.fillStyle='#808080';k.fillRect(0,0,VIEW.w,VIEW.h);k.globalCompositeOperation='source-over';k.globalAlpha=.5;k.fillStyle='#070b12';k.fillRect(0,0,VIEW.w,VIEW.h)}else if(st===1){k.globalAlpha=.2;k.fillStyle='#070b12';k.fillRect(0,0,VIEW.w,VIEW.h)}
    k.globalAlpha=1;k.globalCompositeOperation='destination-in';k.drawImage(veilOf(),0,0);q.drawImage(t,x,y,W,H);t.width=0}
  const S=P.spots,all=roadOf(S),now0=S.findIndex(p=>p.d===D);q.lineCap=q.lineJoin='round';
  q.strokeStyle='#04050799';q.lineWidth=8*u;q.stroke(all);q.strokeStyle='#8f866c';q.lineWidth=1.5*u;q.setLineDash([.1,5.2*u]);q.stroke(all);q.setLineDash([]);
  if(now0>0){const p=roadOf(S,now0);q.strokeStyle='#e2a94a55';q.lineWidth=6.4*u;q.stroke(p);q.strokeStyle='#f0d08a';q.lineWidth=1.9*u;q.stroke(p)}
  for(const p of S){roomMark(q,p,u,p.d<=done?1:p.d===D?2:0);if(p.d>D&&hordeAt(R.seed,partOf(p.d))===p.s)herdMark(q,p.x,p.y-10.5*u,u);if(C.includes(p.s))campMark(q,p.x,p.y+(p.s===PER?19:15)*u,u*.92,p.d===back?2:p.d<=D?1:0)}
  /* 지역 이름 */
  q.textAlign='center';q.textBaseline='alphabetic';q.lineWidth=4;q.strokeStyle='#05070ae0';
  for(const c of P.cells){const st=c.i+1<part?1:c.i+1===part?2:0,f=low?Math.max(14,Math.min(17,cw*.082)):Math.min(24,cw*.078),x=c.x+cw/2,y=c.y+ch*(low?.955:.94),s=`${c.i+1}  ${ZONES[c.z].n}`;q.font=serif(st===2?f*1.1:f);q.strokeText(s,x,y);q.fillStyle=st===2?'#ffe9b4':st?'#d8bd84':'#8b9391';q.fillText(s,x,y)}
  /* 위: 제목과 지금 있는 곳 */
  const X=P.px+(low?4:6);q.textAlign='left';q.fillStyle='#f3ead4';q.font=serif(low?20:30);const T=dayOf(R.seed)?'오늘의 숲 지도':'모험 지도';q.fillText(T,X,low?31:52);const tw=q.measureText(T).width;
  q.font=sans(low?14.5:18);q.fillStyle='#e2d2a8';q.fillText(P.w<600?`${part}-${stepOf(D)}`:roomName(D),X+tw+(low?16:24),low?30:51);const t2=q.measureText(P.w<600?`${part}-${stepOf(D)}`:roomName(D)).width;
  q.fillStyle='#9aa8a6';q.fillText(`클리어 ${done} / ${lastOf()}`,X+tw+t2+(low?30:44),low?30:51);
  const ly=low?41:68,g2=q.createLinearGradient(P.px,0,P.w-P.px,0);g2.addColorStop(0,'#c9a96a');g2.addColorStop(.6,'#c9a96a55');g2.addColorStop(1,'#c9a96a00');q.fillStyle=g2;q.fillRect(P.px,ly,P.w-P.px*2,1);
  /* 아래: 쓰러지면 어디로 가는지, 그림의 뜻 */
  const y=P.h-(low?14:30),fs=low?14:17;q.font=sans(fs);campMark(q,X+9,y-3,low?1:1.25,2);q.fillStyle='#ece4cf';const s=fallText(),next=S.find(p=>p.d>D&&C.includes(p.s));q.fillText(s,X+(low?24:32),y);
  if(next&&P.w>=700){const w=q.measureText(s).width;q.fillStyle='#9aa8a6';q.fillText(`다음 체크포인트까지 방 ${next.d-D}개`,X+w+(low?42:62),y)}
  if(P.w>=760){q.textAlign='right';let x=P.w-P.px-4;const lab=(t,f)=>{q.fillStyle='#9aa8a6';q.fillText(t,x,y);x-=q.measureText(t).width+(low?12:16);f(x);x-=low?22:30};const m=low?.9:1.2;
    lab('보스',x=>roomMark(q,{x,y:y-2,s:PER},m*.86,0));lab('중간 보스',x=>roomMark(q,{x,y:y-5,s:4},m*.9,0));lab('체크포인트',x=>campMark(q,x,y-3,m,1));if(P.w>=820)lab('끝없는 무리',x=>herdMark(q,x-2,y-4,m*1.1))}}

/* ----- 여닫기 ----- */
const atlas=document.createElement('div'),atlasCv=document.createElement('canvas'),atlasX=document.createElement('button'),mapB=document.createElement('button'),trek=document.createElement('div'),trekCv=document.createElement('canvas');
atlas.id='atlas';atlas.hidden=true;atlas.setAttribute('role','dialog');atlasCv.setAttribute('role','img');atlasX.id='atlasX';atlasX.type='button';atlasX.textContent='닫기';atlas.append(atlasCv,atlasX);
mapB.id='mapB';mapB.type='button';mapB.innerHTML='지도<kbd>M</kbd>';mapB.title='모험 지도 (M)';mapB.hidden=true;trek.id='trek';trek.setAttribute('aria-hidden','true');trek.append(trekCv);$('giftB').after(mapB);$('hud').append(trek,atlas);
let atlasOn=false,atlasAt=0,atlasPic=null,atlasKey='';
const atlasSize=()=>[Math.round(vw*sc),Math.round(vh*sc)];
function openAtlas(on=!atlasOn){
  if(on&&(!me.in||camp()||tale))return;if(on===atlasOn)return;atlasOn=on;atlas.hidden=!on;mapB.setAttribute('aria-expanded',on);
  if(!on){freeArt(atlasPic);atlasPic=null;atlasKey='';atlasCv.width=atlasCv.height=1;return}
  trek.classList.remove('on');$('says').hidden=true;$('menu').hidden=true;letGo();atlasAt=now();chime(3,.4);atlasCv.setAttribute('aria-label',`${roomName(R.d)}. 방 ${lastOf()}개 중 ${doneRooms()}개 클리어. ${fallText()}.`);drawAtlas()}
/* 나와 친구들이 지금 방 위에 서 있어요 */
function partyAt(q,x,y,s,t){const T=performance.now(),F=[...S.others.values()].filter(o=>o.r&&T-o.at<4000).slice(0,5);if(bot&&!F.length)F.push(bot);
  const one=(e,dx,k,a)=>{q.save();q.globalAlpha=a;q.translate(x+dx,y);q.scale(s*k,s*k);hero(q,{r:e.r,c:e.c,hat:e.hat,vx:0,vy:0,f:1,g:true,seed:e.seed||1,walk:0},t);q.restore()};
  F.forEach((e,i)=>one(e,(i%2?1:-1)*(9+(i>>1)*8)*s*2.4,.8,.85));one(me,0,1,1)}
function drawAtlas(){
  if(!atlasOn)return;const[w,h]=atlasSize(),k=Math.min(2,devicePixelRatio||1),z=routeOf(R.seed).find(z=>!views[z]);if(z)viewStep(z); // 덜 그린 지역은 열린 동안 마저 그려요
  const key=[w,h,R.ep,R.clear,Object.keys(views).length].join();
  if(key!==atlasKey){atlasKey=key;atlasCv.width=w*k;atlasCv.height=h*k;freeArt(atlasPic);atlasPic=mk(w*k,h*k);atlasPic.plan=atlasPlan(w,h,R.seed);const q=atlasPic.getContext('2d');q.scale(k,k);paintAtlas(q,atlasPic.plan)}
  const q=atlasCv.getContext('2d'),P=atlasPic.plan,p=P.spots.find(p=>p.d===R.d),t=calm?0:now(),b=P.spots.find(p=>p.d===mapBack(R.d)),u=P.u;q.setTransform(1,0,0,1,0,0);q.globalAlpha=1;q.globalCompositeOperation='source-over';q.drawImage(atlasPic,0,0);q.setTransform(k,0,0,k,0,0);q.lineCap=q.lineJoin='round';
  if(b)shine(q,'#ff9a4a',b.x,b.y+12*u,(17+2*Math.sin(t*7))*u,.4);
  if(p){const a=(t*.7)%1;q.strokeStyle='#ffe2a0';q.lineWidth=1.6*u;q.globalAlpha=1-a;q.beginPath();q.arc(p.x,p.y,(5+a*11)*u,0,TAU);q.stroke();q.globalAlpha=1;shine(q,'#ffd98a',p.x,p.y-14*u,26*u,.55);partyAt(q,p.x,p.y-2*u,.4*u,t);
    const Y=p.y-(p.s===PER?50:47)*u+Math.sin(t*4)*1.6;ink(q,`M${p.x-5.500*u} ${Y-5*u}h${11*u}l${-5.500*u} ${8*u}Z`,'#f0cf8a','#04060a',2)}}

/* ----- 띠: 새 지역에 들어서면 지역 여덟, 체크포인트로 돌아가면 그 지역의 방 여덟 ----- */
const trip={kind:'',a:0,b:0,at:-99,for:4.2};
function showTrek(kind,a,b){if(!me.in||atlasOn||tale)return;Object.assign(trip,{kind,a,b,at:now()});trek.classList.add('on');drawTrek()}
function drawTrek(){
  const age=now()-trip.at;if(age>trip.for||camp()){trek.classList.remove('on');if(age>trip.for+.6)trip.kind='';return}
  const[W]=atlasSize(),low=vh*sc<=480,w=Math.round(low?clamp(W-424,160,470):600),h=low?50:74,k=Math.min(2,devicePixelRatio||1);if(trekCv.width!==w*k||trekCv.height!==h*k){trekCv.width=w*k;trekCv.height=h*k;trekCv.style.width=w+'px';trekCv.style.height=h+'px'}
  const q=trekCv.getContext('2d'),e=calm?1:clamp((age-.7)/1.1,0,1),s=e*e*(3-2*e),t=calm?0:now();q.setTransform(k,0,0,k,0,0);q.clearRect(0,0,w,h);q.lineCap=q.lineJoin='round';
  const L=routeOf(R.seed),zone=trip.kind==='zone',n=zone?L.length:PER,gap=Math.min(low?58:74,(w-40)/n),x=i=>w/2+(i-(n-1)/2)*gap,y=low?22:32,part=partOf(trip.b);
  q.strokeStyle='#05070acc';q.lineWidth=6;q.beginPath();q.moveTo(x(0),y);q.lineTo(x(n-1),y);q.stroke();q.strokeStyle='#8f866c';q.lineWidth=1.5;q.setLineDash([.1,5]);q.stroke();q.setLineDash([]);
  const from=zone?Math.max(0,partOf(trip.a||trip.b)-1):stepOf(trip.a)-1,to=zone?part-1:stepOf(trip.b)-1,at=lerp(from,to,s),X=x(at);
  q.strokeStyle='#f0d08a';q.lineWidth=2;q.beginPath();q.moveTo(x(0),y);q.lineTo(X,y);q.stroke();
  if(zone){const r=Math.min(gap*.4,low?17:26);L.forEach((z,i)=>{const on=i<=at+.02,cur=i===to,v=views[z],rr=cur?lerp(r*.86,r*1.08,s):r*.86;q.save();q.beginPath();q.arc(x(i),y,rr,0,TAU);q.fillStyle=mix(SCENE[z].fog,'#05070a',.6);q.fill();q.clip();if(v){const H=rr*2.5;q.drawImage(v,x(i)-H*VIEW.w/VIEW.h/2,y-rr*1.05,H*VIEW.w/VIEW.h,H)}if(!on){q.fillStyle='#070a10c8';q.fillRect(x(i)-rr,y-rr,rr*2,rr*2)}q.restore();
      if(cur)shine(q,'#ffd98a',x(i),y,rr*1.7,.35*s);q.strokeStyle='#05070a';q.lineWidth=3;q.beginPath();q.arc(x(i),y,rr,0,TAU);q.stroke();q.strokeStyle=cur?'#ffe2a0':on?'#c9a96a':'#6f6a5c';q.lineWidth=cur?2:1.2;q.stroke()});
    q.font=sans(low?12.5:15);q.textAlign='center';q.lineWidth=3;q.strokeStyle='#05070a';const s2=`${to+1} / ${n}`;q.strokeText(s2,x(to),h-2);q.fillStyle='#ffe9b4';q.fillText(s2,x(to),h-2)}
  else{const u=low?1.05:1.5;for(let i=0;i<n;i++)roomMark(q,{x:x(i),y,s:i+1},u,i<at-.02?1:0);mapChecks().forEach(c=>campMark(q,x(c-1),y+(c===PER?19:15)*u,u,c-1===to?2:c<=stepOf(trip.a)?1:0));
    shine(q,'#ffd98a',X,y,18*u,.9);oval(q,X,y,5*u,5*u,'#fff0c0');if(s>=1){const a=(t*.8)%1;q.globalAlpha=1-a;q.strokeStyle='#ffe2a0';q.lineWidth=1.8;q.beginPath();q.arc(X,y,(6+a*12)*u,0,TAU);q.stroke();q.globalAlpha=1}}}

/* 방이 바뀌는 것을 지켜봐요. 체크포인트로 돌아온 것은 R.bk가 늘어난 것으로 알아요. 숨은 방처럼 번호가 그대로인 방은 띠를 띄우지 않아요 */
const seenRoom={ep:-1,seed:0,d:0,k:'camp',in:false,bk:0,fl:0},fellBack=p=>R.bk===undefined?R.d===p.d&&(R.fl|0)<p.fl:R.bk>p.bk;
function watchRoom(){
  if(mapB.hidden!==camp())mapB.hidden=camp();if(!me.in){openAtlas(false);seenRoom.in=false;return}
  const p={...seenRoom};if(R.ep===p.ep&&R.seed===p.seed&&p.in)return;Object.assign(seenRoom,{ep:R.ep,seed:R.seed,d:R.d,k:R.k,in:true,bk:R.bk|0,fl:R.fl|0});openAtlas(false);trip.at=-99;if(camp()||!p.in&&R.ep===p.ep)return;
  const same=R.seed===p.seed&&p.d>0;if(!same)showTrek('zone',0,R.d);else if(R.k==='halt'||p.k==='halt')return;else if(fellBack(p))showTrek(partOf(R.d)===partOf(p.d)?'back':'zone',p.d,R.d);else if(partOf(R.d)>partOf(p.d))showTrek('zone',p.d,R.d)}
setInterval(watchRoom,100);
/* 열려 있는 동안만 초당 30장쯤 그려요. 맞으면 바로 닫아서 싸움을 가리지 않아요 */
setInterval(()=>{if(atlasOn){if((me.hurtT||-99)>atlasAt||tale)openAtlas(false);else drawAtlas()}else if(trip.kind)drawTrek()},33);
mapB.onclick=()=>{openAtlas();mapB.blur()};atlas.onclick=()=>openAtlas(false);
addEventListener('keydown',e=>{if(!me.in||/INPUT/.test(e.target.tagName)||e.ctrlKey||e.metaKey||e.altKey)return;if(e.code==='KeyM'&&!e.repeat){e.preventDefault();openAtlas()}else if(e.code==='Escape'&&atlasOn){e.stopImmediatePropagation();openAtlas(false)}},true);
/* 처음 한 번만 알려 줘요 */
TIPS.push({k:'map',at:()=>!camp()&&!!R.clear&&R.d>1&&me.picks<=0,s:touch?"위쪽의 '지도'를 누르면 진행 상황을 볼 수 있습니다":'M 키를 누르면 모험 지도가 열립니다',ok:()=>atlasOn,d:7});
