// 화면 없이 빠르게 돌리는 자동 플레이. 난이도 확인용. VR=12면 액티브 1은 첫째, 2는 둘째 변형으로 고정. NEW=1이면 처음 하는 사람의 첫 판
const {chromium}=require('./need')('playwright');
const roles=(process.argv[2]||'guard,stone,hunter,shade,herb,bard').split(','),N=+(process.argv[3]||2),skill=+(process.argv[4]||.75),solo=process.argv[5]==='solo';
(async()=>{const b=await chromium.launch();
const one=async(r,n)=>{const p=await b.newPage({viewport:{width:900,height:500}});p.on('pageerror',e=>console.log('ERR',r,e.message,(e.stack||'').split('\n').slice(1,3).join('|')));
await p.addInitScript(()=>{window.PEER_OPTS={};let T=5000;performance.now=()=>T;window.__adv=d=>{T+=d};let q=[];window.requestAnimationFrame=f=>{q.push(f);return 1};window.__frame=()=>{const L=q;q=[];for(const f of L)f(T)}});
await p.route(/^https:/,r=>r.abort());await p.goto('file://'+require('path').join(__dirname,'../index.html'));
await p.evaluate(({r,skill,TIER,GIFTS,VR,NEW,RE})=>{if(RE){RELIT.from=0;RELIT.start=RELIT.max=+RE-1}document.querySelector('#opening').hidden=true;document.querySelector('#start').hidden=false;document.querySelector(`[data-r=${r}]`).click();document.querySelector('#name').value='시험';document.querySelector('#card').requestSubmit();window.__VR=VR;save.n.run=+!NEW;draw=()=>{};save.deep=save.tier=+(TIER);if(GIFTS)for(const k in GIFT)save.up[k]=GIFT[k].m;me.mh=extraHp();drawTitle=()=>{};
 window.__log=[];window.__die=[];{const h=hurt;hurt=(e,n,q)=>{const d=e.down,b0=e.hp;if(e===me&&b0>=maxHp(me)*.7)window.__full=[now(),0];h(e,n,q);if(e===me&&e.hp<b0&&window.__full)__full[1]++;if(e===me&&!d&&e.down)__die.push(`<${(now()-__full[0]).toFixed(1)}초${__full[1]}대>`+R.d+(q?q.k+'/'+(q.act?.k||'-'):'땅/shot')+Math.round(n))}}let ep=-1,hp0=0,react=new Map();const near0=__t;const G=()=>__t.alive();
 window.__pilot=()=>{const {me,K,R,alive,cast,JOBS,takeBless}=__t,t=__t.now();K.l=K.r=K.j=K.d=K.a=0;if(sceneOn()){skipScene();return}
  if(R.ep!==ep){__log.push({d:R.d,k:R.k,b:R.k==='boss'?'b-'+bossOf(R.d)+'-':'',t,hp:Math.round(me.hp),end:R.end,downs:__t.tally.downs});ep=R.ep;react.clear()}
  if(__VR&&!R.clear)me.vr={1:__VR[0],2:__VR[1]};if(me.down)return;if(!document.querySelector('#bless').hidden&&Math.random()<.02)takeBless(Math.random()*3|0);
  const range={hunter:330,herb:230,bard:150,guard:62,stone:78,shade:62}[me.r],L=alive().filter(q=>!PROP2[q.k]?.calm);let go=null,jump=0,drop=0;
  if(R.clear||R.k==='camp'){const q=R.k==='camp'?R.gates[window.__day?1:0]:R.gates[R.gates.length-1-((R.seed+R.d)%R.gates.length)];if(q)go=q.x}
  else if(R.k==='twin'&&R.lit.some(v=>v<1)&&(()=>{const L=twinX().map((x,i)=>[x,fighters().filter(e=>e!==me&&atLamp(e,x)).length*900+Math.abs(x-me.x),i]).filter(q=>R.lit[q[2]]<1).sort((a,b)=>a[1]-b[1]);window.__lx=L[0][0];return Math.abs(__lx-me.x)>100||!L.length})()){go=__lx;if(alive().some(q=>Math.abs(q.x-me.x)<range+q.w))K.a=1}
  else if(R.k==='walk'&&!L.some(q=>Math.abs(q.x-me.x)<range+q.w+90&&Math.abs(q.x-R.wx)<520)){if(Math.abs(R.wx-me.x)>110)go=R.wx+(me.x<R.wx?-60:60)}
  else if(R.k==='glow'&&R.flies.some((q,i)=>!(R.fire>>i&1))&&!alive().some(q=>Math.abs(q.x-me.x)<range*.8)){const q=R.flies.filter((q,i)=>!(R.fire>>i&1)).map(q=>[q[0],flyLow(q)]).sort((a,b)=>Math.abs(a[0]-me.x)-Math.abs(b[0]-me.x)||b[1]-a[1])[0];let X=q[0];if(q[1]<me.y-190){const p=plats.filter(p=>p.y<me.y-20&&p.y>me.y-135&&p.y>q[1]+60).sort((a,b)=>Math.abs(a.x-q[0])-Math.abs(b.x-q[0]))[0];if(p)X=p.x}go=X;if(q[1]<me.y-70&&Math.abs(X-me.x)<120)jump=1;if(q[1]>me.y+10&&Math.random()<.1)K.d=1}
  else{const N=R.k==='nest'&&!L.some(q=>q.k!=='nest'&&Math.abs(q.x-me.x)<150)?L.filter(q=>q.k==='nest'):[],T=(N.length?N:prey2(L)).sort((a,b)=>Math.abs(a.x-me.x)-Math.abs(b.x-me.x))[0];
   if(T){const s=me.x<T.x?-1:1,want=T.x+s*(range+T.w*.6);go=Math.abs(want-me.x)>24?want:null;if(want<100||want>__t.W-100)go=T.x-s*(range+T.w*.6);if(go===null)me.f=T.x>me.x?1:-1;if(Math.abs(T.x-me.x)<range+T.w+70){K.a=1;if(go!==null&&Math.sign(go-me.x)!==Math.sign(T.x-me.x)&&Math.random()<.5){go=null;me.f=T.x>me.x?1:-1}
     if(Math.random()<.1){const hurtA=me.hp/__t.maxHp(me)<.75;if(JOBS[me.r].t!=='healer'||hurtA||me.r==='bard')cast(me,1+(Math.random()*2|0));if((me.ult||0)>=100)cast(me,4)}}}
   if(T&&T.y<me.y-90&&T.k==='bat'&&range<100){}
   for(const q of L){const a=q.act;if(!a)continue;const key=q.id+'/'+a.t0;if(!react.has(key))react.set(key,Math.random()<skill?.2+Math.random()*.25:99);const p=t-a.t0;if(p<react.get(key))continue;const A=__t.ACT[a.k],dx=me.x-q.x,D=Math.abs(dx),away=dx>0?1:-1;
     if(a.k==='slam'&&D<270||a.k==='puff'&&D<150||a.k==='boom'&&D<160||a.k==='cleave'&&D<150){if(p<A.w+.15)go=me.x+away*200}
     if(a.k==='roots'||a.k==='spikes'){const w=a.k==='roots'?430:620,front=(p-A.w)*w+55;if(D-front<w*.28&&D-front>-20)jump=1}
     if((a.k==='dash'||a.k==='bite'||a.k==='charge'||a.k==='swoop'||a.k==='roll')&&p>A.w-.1&&(q.x-me.x)*q.f<0&&D<230)jump=1;
     if(a.k==='hop'&&p>A.w&&D<110)go=me.x+away*150;
     if((a.k==='leap'||a.k==='bounce')&&Math.abs(me.x-a.tx)<(a.k==='leap'?250:330)&&p<A.d-.6)go=a.tx+(me.x>a.tx?1:-1)*(a.k==='leap'?290:360);
     if(a.k==='eclipse'){const[u,v]=[moonX(a,0),moonX(a,1)];go=Math.abs(u-me.x)<Math.abs(v-me.x)?u:v}
     if(a.k==='clouds')for(let i=0;i<4;i++)if(Math.abs(cloudX(a,i)-me.x)<100)go=cloudX(a,i)+(me.x<cloudX(a,i)?-104:104);
     if(a.k==='sweep'||a.k==='burst')for(let i=0;i<11;i++){const x=a.k==='sweep'?sweepX(a,i):q.x+(i-4)*132+a.n%2*66;if(Math.abs(me.x-x)<40&&p<A.w+(a.k==='sweep'?i*.16:1.1))go=me.x+(me.x>x?1:-1)*50}
     if(a.k==='nova'){const pl=[...plats].sort((u,v)=>Math.abs(u.x-me.x)-Math.abs(v.x-me.x))[0];go=pl.x;if(Math.abs(pl.x-me.x)<pl.w/2)jump=1}
     if(a.k==='pillar'||a.k==='acorn'||a.k==='lob'||a.k==='dive'){for(let i=-2;i<=2;i++){const g=a.k==='pillar'?185:a.k==='lob'?95:118,x=a.tx+i*g;if(Math.abs(me.x-x)<44&&p<A.w+.7)go=me.x+(me.x>x?1:-1)*80}}}
   {const a=L.find(q=>q.act&&(finale(q)||B2[q.k]))?.act,key='last'+(a?.t0||(now()/4|0));if(!react.has(key))react.set(key,Math.random()<skill?.2+Math.random()*.25:99);const z=lastDodge(me,react.get(key));if(z.go!==null)go=z.go;if(z.jump)jump=1;if(z.duck)jump=0;if(z.still){go=null;jump=0;K.jp=false;window.__still=1}else window.__still=0;if(z.hold)K.a=0}
   for(const s of __t.shots)if(s.foe&&Math.hypot(s.x-me.x,s.y-me.y+30)<120&&Math.random()<skill*.12)jump=1}
  if(go!==null&&Math.abs(go-me.x)>12){if(go>me.x)K.r=1;else K.l=1}
  if(jump&&me.g){K.jp=true;K.j=1}if(!me.g&&me.vy<0)K.j=1;if(me.on&&!jump&&Math.random()<.02)K.d=1}},{r,skill,TIER:process.env.TIER||0,GIFTS:process.env.GIFTS,NEW:!!process.env.NEW,RE:process.env.RELIT?+process.env.RELIT+1:0,VR:process.env.VR?.split('').map(Number)});
 if(solo)await p.evaluate(()=>{window.__nobot=1});
 let out=null;for(let i=0;i<120&&!out;i++){out=await p.evaluate(()=>{for(let i=0;i<600;i++){if(__log.length>1&&__log.at(-1).k==='camp')break;__pilot();if(window.__nobot&&__t.bot){}__adv(1000/60);__frame()}const L=__log;return L.length>1&&L.at(-1).k==='camp'?L:null})}
 const L=out||await p.evaluate(()=>__log);const s=L.slice(1).map((q,i)=>`${q.d}${q.b||(q.k==='camp'?q.end===2?'W':'L':q.k[0])}${i+2<L.length?Math.round(L[i+2].t-q.t):''}(${q.hp}${L[i+2]?.downs?'x'+L[i+2].downs:''})`).join(' ');console.log('DIE',r,(await p.evaluate(()=>__die)).join(' '));if(!out)console.log('멈춤',await p.evaluate(()=>JSON.stringify({me:[me.x|0,me.y|0,me.hp,me.down],d:R.d,k:R.k,clear:R.clear,wave:R.wave,quiet:R.quiet,picks:me.picks,form:!document.querySelector('#bless').hidden,gate:me.gate,hold:R.hold,W,mobs:alive().map(q=>[q.k,q.x|0,q.y|0,mobHp(q),q.max,q.act?.k])})));console.log(r,out?(L.at(-1).end===2?'WIN':'LOSE'):'TIMEOUT',Math.round((L.at(-1).t-L[1]?.t)/6)/10+'m',s);await p.close()};
const jobs=[];for(const r of roles)for(let n=0;n<N;n++)jobs.push([r,n]);const w=async()=>{while(jobs.length)await one(...jobs.shift())};await Promise.all([w(),w(),w()]);await b.close()})()
