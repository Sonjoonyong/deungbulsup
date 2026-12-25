module.exports=skill=>{
 /* 축복을 고르는 버릇(STYLE): 없으면 카드만, bet은 내기만, oath는 맹세가 나오면 맹세, mix는 섞어서 */
 /* 전멸기를 알아채고 지키는 몫: window.__wipe(없으면 .98). 0이면 늘 못 지켜요 */
 window.__choose=()=>{const s=window.__style,r=Math.random();if(window.__good&&!formDue()&&!me.deals&&!me.pot&&me.offer)return window.__good();if(formDue()||me.deals&&me.picks<=0&&!me.pot)return r*3|0;if(me.pot)return r<.5?0:1;
  if((s==='oath'||s==='mix'&&r<.33)&&me.oath)return 4;if((s==='bet'||s==='mix'&&r>.66)&&me.bet)return 3;return Math.random()*3|0};
 /* crew.js용: 어디까지 갔는지 적어 두기 */
 let lastD='',t0=0,over=0,endK=0,keepT={},line='',at=0;window.__note=()=>{if(over)return;const k=R.d+(R.k==='boss'?bossOf(R.d):R.k[0]);if(!camp()){if(k!==lastD){if(!lastD)t0=now();else line+=Math.round(now()-at)+' ';line+=k;at=now();lastD=k}keepT={downs:tally.downs|0,dmg:tally.dmg|0,links:tally.links|0,broke:save.n.broke|0}}else if(lastD&&!over){over=1;endK=R.end;keepT.min=(now()-t0)/60}};
 window.__sum=()=>({over,end:endK,last:lastD,line,...keepT});
window.__log=[];let ep=-1,hp0=0,react=new Map();const near0=__t;const G=()=>__t.alive();
 window.__pilot=()=>{const {me,K,R,alive,cast,JOBS,takeBless}=__t,t=__t.now();K.l=K.r=K.j=K.d=K.a=0;
  if(R.ep!==ep){__log.push({d:R.d,k:R.k,t,hp:Math.round(me.hp),end:R.end,downs:__t.tally.downs});ep=R.ep;react.clear()}
  if(sceneOn()){skipScene();return}if(miniPlay()){if(!document.querySelector('#bless').hidden&&me.picks>0)takeBless(__choose());miniPress(me,K,skill,.05);return}if(me.down)return;if(!document.querySelector('#bless').hidden&&Math.random()<.02)takeBless(typeof voteOpen==='function'&&voteOpen()?window.__vote??Math.random()*4|0:__choose());if(R.clear&&Math.random()<.01)meltAny();
  const range={hunter:330,herb:230,bard:150,guard:62,stone:78,shade:62,sword:84}[me.r],L=alive().filter(q=>q.k!=='bell'&&!veiled(q)&&!(q.k==='stake'&&shut(q))&&!PROP2[q.k]?.calm);let go=null,jump=0,drop=0;
  /* 숨은 문의 흔적을 풀어요(SECRET=1). 25초 안에 못 풀면 그냥 가요 */
  const Q=window.__seek&&traceReady()&&t-trace.t<25&&me.picks<=0&&!formDue()?trace:null;
  if(Q){const near=L=>L.sort((a,b)=>Math.abs(a[0]-me.x)-Math.abs(b[0]-me.x))[0],F=fighters().filter(e=>e!==bot).sort((a,b)=>a.u<b.u?-1:1),no=F.indexOf(me);let q=[Q.x,0];
   if(Q.k==='fly')q=Q.pts[traceSum(Q)]||q;if(Q.k==='lamps')q=near(Q.pts.filter((_,i)=>!(traceSum(Q)>>i&1)))||q;
   if(Q.k==='steps')q=F.length<Q.pts.length?Q.pts[Q.on.indexOf(Math.min(...Q.on))]:Q.pts[no%Q.pts.length];
   if(Q.k==='crack'){q=[Q.x+(no%2?70:-70),0];if(Math.abs(me.x-q[0])<30){me.f=Q.x>me.x?1:-1;K.a=1}}
   if(Q.k==='drum'){q=[Q.x+(no-(F.length-1)/2)*30,0];if(Math.abs(me.x-q[0])<30&&t%1.4<.08)jump=1}
   if(Q.k==='hush')q=[Q.x+(no-(F.length-1)/2)*40,0];
   go=Math.abs(q[0]-me.x)>16?q[0]:null;if(q[1]<me.y-90){const p=plats.filter(p=>p.y<me.y-20&&p.k==='b'&&p.y>me.y-136&&p.y>=q[1]-4&&Math.abs(p.x-q[0])<p.w+90).sort((a,b)=>Math.abs(a.x-q[0])-Math.abs(b.x-q[0]))[0];if(p){go=p.x;if(Math.abs(p.x-me.x)<p.w/2+40)jump=1}else if(Math.abs(q[0]-me.x)<50)jump=1}else if(q[1]>me.y+40&&me.on)K.d=1}
  else if(R.clear||R.k==='camp'){const q=R.k==='camp'?R.gates[window.__day?1:0]:window.__seek&&R.gates.find(q=>q.k==='nook')||R.gates[R.gates.length-1-((R.seed+R.d)%R.gates.length)];if(q)go=q.x}
  else if(R.k==='twin'&&!R.turn&&R.lit.some(v=>v<1)&&(()=>{const L=twinX().map((x,i)=>[x,fighters().filter(e=>e!==me&&atLamp(e,x)).length*900+Math.abs(x-me.x),i]).filter(q=>R.lit[q[2]]<1).sort((a,b)=>a[1]-b[1]);window.__lx=L[0][0];return Math.abs(__lx-me.x)>100||!L.length})()){go=__lx;if(alive().some(q=>Math.abs(q.x-me.x)<range+q.w))K.a=1}
  else if(R.k==='glow'&&!R.turn&&R.flies.some((q,i)=>!(R.fire>>i&1))&&!alive().some(q=>Math.abs(q.x-me.x)<range*.8)){const q=R.flies.filter((q,i)=>!(R.fire>>i&1)).map(q=>[q[0],flyLow(q)]).sort((a,b)=>Math.abs(a[0]-me.x)-Math.abs(b[0]-me.x)||b[1]-a[1])[0];let X=q[0];if(q[1]<me.y-190){const p=plats.filter(p=>p.y<me.y-20&&p.y>me.y-135&&p.y>q[1]+60).sort((a,b)=>Math.abs(a.x-q[0])-Math.abs(b.x-q[0]))[0];if(p)X=p.x}go=X;if(q[1]<me.y-70&&Math.abs(X-me.x)<120)jump=1;if(q[1]>me.y+10&&Math.random()<.1)K.d=1}
  else if(R.k==='walk'&&!R.turn&&!L.some(q=>Math.abs(q.x-me.x)<range+q.w+90&&Math.abs(q.x-R.wx)<520)){if(Math.abs(R.wx-me.x)>110)go=R.wx+(me.x<R.wx?-60:60)}
  else{const N=R.k==='nest'&&!L.some(q=>q.k!=='nest'&&Math.abs(q.x-me.x)<150)?L.filter(q=>q.k==='nest'):[],T=(N.length?N:prey2(L)).sort((a,b)=>Math.abs(a.x-me.x)-Math.abs(b.x-me.x))[0];
   if(T){const s=me.x<T.x?-1:1,want=T.x+s*(range+T.w*.6);go=Math.abs(want-me.x)>24?want:null;if(want<100||want>__t.W-100)go=T.x-s*(range+T.w*.6);if(go===null)me.f=T.x>me.x?1:-1;if(Math.abs(T.x-me.x)<range+T.w+70){K.a=1;if(go!==null&&Math.sign(go-me.x)!==Math.sign(T.x-me.x)&&Math.random()<.5){go=null;me.f=T.x>me.x?1:-1}
     if(Math.random()<.1){const hurtA=me.hp/__t.maxHp(me)<.75;if(JOBS[me.r].t!=='healer'||hurtA||me.r==='bard'){const i=1+(Math.random()*2|0);if(!(me.r==='sword'&&i===2&&(vr(me,2)===0||vr(me,2)===3))&&!evoHold(me,i)&&!(me.r==='stone'&&i===1&&vr(me,1)===3&&me.g&&Math.random()<skill))cast(me,i)}if((me.ult||0)>=100)cast(me,4)}}}
   if(T&&T.y<me.y-90&&T.k==='bat'&&range<100){}
   {const z=turnWish(me);if(z&&(z.now||!L.some(q=>!rooted(q)&&Math.abs(q.x-me.x)<range*.8))){go=z.go;if(z.jump)jump=1}if(z?.hit&&Math.abs(z.hit.x-me.x)<Math.min(range,140)+50){me.f=z.hit.x>me.x?1:-1;K.a=1;if(Math.abs(z.hit.x-me.x)>40)go=null}}
   if(typeof blueWish==='function'){const x=blueWish(me,skill*600);if(x!==null&&!(R.turn&&R.tk==='chase'))go=x} // 떨어진 불씨를 주우러 가요. 아래의 피하기가 먼저예요
   for(const q of alive()){const a=q.act;if(!a)continue;const key=q.id+'/'+a.t0;if(!react.has(key))react.set(key,Math.random()<skill?.2+Math.random()*.25:99);const p=t-a.t0;if(p<react.get(key))continue;const A=__t.ACT[a.k],dx=me.x-q.x,D=Math.abs(dx),away=dx>0?1:-1;
     if(a.k==='pulse'&&D<190||a.k==='slam'&&D<270||a.k==='puff'&&D<150||a.k==='boom'&&D<160||a.k==='cleave'&&D<150){if(p<A.w+.15)go=me.x+away*200}
     if(a.k==='roots'||a.k==='spikes'){const w=a.k==='roots'?430:620,front=(p-A.w)*w+55;if(D-front<w*.28&&D-front>-20)jump=1}
     if((a.k==='dash'||a.k==='bite'||a.k==='charge'||a.k==='swoop'||a.k==='roll')&&p>A.w-.1&&(q.x-me.x)*q.f<0&&D<230)jump=1;
     if(a.k==='hop'&&p>A.w&&D<110)go=me.x+away*150;
     if((a.k==='leap'||a.k==='bounce')&&Math.abs(me.x-a.tx)<(a.k==='leap'?250:330)&&p<A.d-.6)go=a.tx+(me.x>a.tx?1:-1)*(a.k==='leap'?290:360);
     if(a.k==='eclipse'){const[u,v]=[moonX(a,0),moonX(a,1)];go=Math.abs(u-me.x)<Math.abs(v-me.x)?u:v}
     if(a.k==='clouds')for(let i=0;i<4;i++)if(Math.abs(cloudX(a,i)-me.x)<100)go=cloudX(a,i)+(me.x<cloudX(a,i)?-104:104);
     if(a.k==='sweep'||a.k==='burst')for(let i=0;i<11;i++){const x=a.k==='sweep'?sweepX(a,i):q.x+(i-4)*132+a.n%2*66;if(Math.abs(me.x-x)<40&&p<A.w+(a.k==='sweep'?i*.16:1.1))go=me.x+(me.x>x?1:-1)*50}
     if(a.k==='nova'){const pl=[...plats].sort((u,v)=>Math.abs(u.x-me.x)-Math.abs(v.x-me.x))[0];go=pl.x;if(Math.abs(pl.x-me.x)<pl.w/2)jump=1}
     if(a.k==='pillar'||a.k==='acorn'||a.k==='lob'||a.k==='dive'){for(let i=-2;i<=2;i++){const g=a.k==='pillar'?185:a.k==='lob'?95:118,x=a.tx+i*g;if(Math.abs(me.x-x)<44&&p<A.w+.7)go=me.x+(me.x>x?1:-1)*80}}}
   /* 닿기 직전에 구르기: 실력만큼 알아채요 */
   if(!window.__noroll)for(const q of L){const a=q.act;if(!a)continue;const A=__t.ACT[a.k],p=t-a.t0,D=Math.abs(me.x-q.x);if(D<260+q.w&&p>A.w-.1&&p<A.w+.05&&react.get(q.id+'/'+a.t0)<9&&rollLeft()<=0&&Math.random()<skill*.3){if(go!==null){K.r=go>me.x?1:0;K.l=go<me.x?1:0}roll();break}}
   {const a=L.find(q=>q.act&&(finale(q)||B2[q.k]))?.act,key='last'+(a?.t0||(now()/4|0));if(!react.has(key))react.set(key,Math.random()<(typeof WACT==='object'&&WACT[a?.k]?window.__wipe??.98:skill)?.2+Math.random()*.25:99);const z=lastDodge(me,react.get(key));if(z.go!==null)go=z.go;if(z.jump)jump=1;if(z.duck)jump=0;if(z.still){go=null;jump=0;K.jp=false;window.__still=1}else window.__still=0;if(z.hold)K.a=0}
   for(const s of __t.shots)if(s.foe&&Math.hypot(s.x-me.x,s.y-me.y+30)<120&&Math.random()<skill*.12)jump=1}
  {const c=coals.find(q=>q.ep===R.ep&&Math.abs(q.x-me.x)<108),key='c'+(c?Math.round(c.t*10):0);if(c&&!react.has(key))react.set(key,Math.random()<skill?.25+Math.random()*.3:99);const x=c?coalWish(me,react.get(key)):null;if(x!==null)go=x}
  /* 쓰러진 친구가 있으면 일으키러 가요 */
  if(!R.clear&&!camp()){const f=fighters().filter(e=>e!==me&&e.down).sort((a,b)=>Math.abs(a.x-me.x)-Math.abs(b.x-me.x))[0];if(f&&!(typeof wipeBoss==='function'&&wipeBoss())&&(go===null||Math.abs(f.x-me.x)>60)&&me.hp>maxHp(me)*.25)go=f.x}
  if(go!==null&&Math.abs(go-me.x)>12){if(go>me.x)K.r=1;else K.l=1}
  /* 진화한 기술: 다시 누를 때와 되받을 때를 실력만큼 맞춰요 */
  if(!window.__plain){const i=evoCue(me);if(i&&!R.clear&&!camp()&&Math.random()<skill*.45)cast(me,i);if(me.r==='stone'&&vr(me,1)===3&&me.g&&me.cd[1]<=now()&&!R.clear&&!camp()&&Math.random()<skill*.1&&alive().some(q=>Math.abs(q.x-me.x)<170))jump=1}
  /* RELIC=2: 유물을 알고 쓰는 사람처럼 */
  if(window.__use&&!camp()&&!R.clear){const E=alive().filter(q=>Math.abs(q.x-me.x)<430),calm0=!E.some(q=>q.act);if(me.rel.horn&&E.length&&now()>(me.hornT||0))speak(me.hp<maxHp(me)*.5?2:0);
    if(E.length&&calm0&&me.g&&(me.rel.blade&&now()>(me.bladeT||0)||me.rel.boots)&&Math.random()<.25)jump=1;
    if(me.rel.cinder&&rollLeft()<=0&&E.some(q=>Math.abs(q.x-me.x)<130)&&Math.random()<.05)roll();
    if(me.rel.breath&&E.some(q=>q.act&&MOBS[q.k].boss)&&now()-(me.restT||0)<1.5&&now()-(me.restT||0)>.3)K.a=0}
  /* 대검: 짧게 이어 누르다가, 적이 공격을 준비하거나 멈춰 있을 때는 길게 눌러 모아 베어요. 모으는 동안 예고에 걸리면 놓아요 */
  if(me.r==='sword'){const near=alive().some(q=>Math.abs(q.x-me.x)<190+q.w);if(!K.a&&!(near&&me.__hold>t))me.__hold=0;else{if(!(me.__hold>t)&&!me.hv?.on&&Math.random()<(alive().some(q=>q.stun>t+.6)?.12:.02))me.__hold=t+HEAVE.full+.45;K.a=me.__hold>t?1:t%.26<.11?1:0}}
  if(jump&&me.g){K.jp=true;K.j=1}if(!me.g&&me.vy<0)K.j=1;if(me.on&&!jump&&Math.random()<.02)K.d=1}}