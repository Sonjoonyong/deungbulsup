/* 그림 비교용: 시계를 멈추고 정해진 장면만 찍어요. node look.js 저장폴더 [장면 이름 일부] [phone|wide]
   같은 장면을 고치기 전과 뒤에 찍어서 나란히 봐요. */
const fs=require('fs'),dir=process.argv[2]||'/tmp/look',only=process.argv[3]||'',phone=process.argv[4]!=='wide';fs.mkdirSync(dir,{recursive:true});
const JOB=['guard','stone','hunter','shade','herb','bard'];
const L=[];const add=(n,f,a)=>L.push([n,f,a]);
/* 지역: 싸우기 전 풍경 */
for(const at of[.2,.42,.5,.72])add(`moon-${at*100}`,({at})=>{__room(6,'hunt');mobs.length=0;__put(W*at);__run(1)},{at});
for(const d of[1,5,9])for(const at of[.32,.62])add(`zone${(d+3)/4}-${at*100}`,({d,at})=>{__room(d,'hunt');mobs.length=0;__put(W*at);__run(1)},{d,at});
add('camp',()=>{S.others.clear();mobs.length=0;enterRoom([R.ep+1,0,0,'camp',1,0,0],true);__put(1700);__run(1)});
/* 오늘의 숲: 야영지의 문(날마다 다른 기운), 방에서 보이는 밤의 기운 */
for(const i of[0,1,2,3])add(`day-door-${i}`,({i})=>{window.__D??=Date.now;Date.now=()=>__D.call(Date)+i*864e5;S.others.clear();tale&&stopTale();mobs.length=0;enterRoom([R.ep+1,0,0,'camp',1,0,0],true);__put(i%2?DAYX:DAYX-190);__run(1)},{i});
for(const d of[1,5,9])for(const k of['moon','wind','dewy','gold','rush','seed','storm'])add(`omen-${k}-${d}`,({d,k})=>{__room(d,'hunt');mobs.length=0;R.seed=[...Array(500).keys()].find(s=>s>0&&omenOf(s).k===k);__put(W*.4);__run(1)},{d,k});
add('omen-day-crowd',()=>{__room(3,'wave');mobs.length=0;R.seed=[...Array(3000).keys()].map(i=>DAY0+i+1).find(s=>['rush','gold'].every(k=>omensOf(s).some(o=>o.k===k)));__put(W*.4);['moss','thorn','wisp','moss','thorn','wisp'].forEach((k,i)=>{const q=__mob(k,W*.4-230+i*100+(i>2?60:0));mobDo(q,MOBS[k].acts[0],me.x,me.y,1)});__run(.6)});
/* 적: 지역마다 셋씩, 가만히 / 예고 / 공격 */
for(const[z,ks]of[[1,['moss','thorn','wisp']],[2,['shroom','bat','bloom']],[3,['wolf','guardian','ember']]])for(const[n,s]of[['idle',0],['warn',.3],['act',.75]])
  add(`mob${z}-${n}`,({z,ks,s})=>{__room(z*4-3,'hunt');mobs.length=0;__put(1000);ks.forEach((k,i)=>{const q=__mob(k,1120+i*130);if(k==='bat')q.y+=90});__run(.3);if(s){for(const q of mobs)mobDo(q,MOBS[q.k].acts[0],me.x,me.y,1);__run(s)}},{z,ks,s});
/* 새 지역의 적: 지역마다 셋씩 */
for(const[d,ks]of[[17,['frog','lily','eel']],[25,['hedge','vine','page']],[33,['shard','mole','prism']],[41,['hare','snowolf','icicle']],[49,['star','scarab','shadow']]])for(const[n,s]of[['idle',0],['warn',.8],['act',1.12]])
  add(`wild${(d-1)/8+2}-${n}`,({d,ks,s})=>{__room(d,'hunt');mobs.length=0;__put(1000);ks.forEach((k,i)=>{const q=__mob(k,1110+i*150);if(MOBS[k].fly>100)q.y+=70});__run(.3);for(const q of mobs)if(s){const a=MOBS[q.k].acts[0];mobDo(q,a,me.x,me.y,1);q.act.t0=now()+.9-ACT[a].w*s}__run(s?.9:.1)},{d,ks,s});
/* 새 방: 불씨의 네 표정, 둥지 */
for(const[n,u]of[['wait',0],['go',1],['fear',2],['home',3]])add(`walk-${n}`,({u})=>{__room(5,'walk');mobs.length=0;R.next=1e9;R.wx=u===3?walkEnd()-60:900;__put(R.wx-(u?90:300));if(u===2)R.lamp=R.lampMax*.3;if(u===3){R.wx=walkEnd();R.clear=1;mobs.length=0}__run(.9)},{u});
for(const[n,u]of[['idle',6],['pang',1.1]])add(`nest-${n}`,({u})=>{__room(5,'nest');const q=nests()[0];__put(q.x-170);for(const z of nests()){z.awake=true;z.next=now()+u}for(const z of mobs)if(z.k!=='nest')z.dead=z.gone=1;__run(.8)},{u});
/* 보스: 공격마다 예고와 터질 때 */
for(const[d,ks]of[[4,['oldroot','turtle']],[8,['queen','king']],[12,['stag','owl']]])for(const k of ks){
  add(`boss-${k}`,({d,k})=>{__room(d,'boss');mobs.length=0;__put(W/2-190);__mob(k,W/2+90);__run(.4)},{d,k});
  add(`boss-${k}-down`,({d,k})=>{__room(d,'boss');mobs.length=0;__put(W/2-190);const q=__mob(k,W/2+90);__run(.2);q.act=null;q.stun=now()+4;__run(.8)},{d,k});
  for(let i=0;i<4;i++)for(const[n,u]of[['warn',.75],['hit',1.12]])add(`boss-${k}-${i}-${n}`,({d,k,i,u})=>{const a=MOBS[k].acts[i];if(!a)return 1;__room(d,'boss');mobs.length=0;__put(W/2-190);const q=__mob(k,W/2+90);__run(.2);mobDo(q,a,me.x,me.y,1);__run(ACT[a].w*u+(u>1?.12:0))},{d,k,i,u})}
/* 마지막 보스가 단계마다 배우는 공격과 좁아지는 땅 */
for(const[k,a,L]of[['stag','gallop',[.5,1.2,1.85,2.95]],['stag','gulp',[1.2,2.1,2.4]],['owl','curtain',[.9,1.3,2.1,3.3]],['owl','moonwalk',[1,2.3,4.4]]])for(const t of L)add(`last-${k}-${a}-${t}`,({k,a,t})=>{__room(12,'boss');mobs.length=0;__put(W/2-190);const q=__mob(k,W/2+90);__run(.2);mobDo(q,a,me.x,me.y,3);__run(t)},{k,a,t});
for(const k of['stag','owl'])for(const at of[.5,.77])add(`last-${k}-rim-${at*100}`,({k,at})=>{__room(12,'boss');mobs.length=0;__put(W*at);const q=__mob(k,W*at+170);q.stage=1;q.mine=q.max*.72;__run(.2);brandAt=now()+3.6;__run(4.1)},{k,at});
/* 정예 성질 여덟 */
for(const[z,ks]of[[1,['moss','thorn','wisp','moss']],[3,['wolf','guardian','ember','wolf']]])for(const h of[0,1])add(`elite${z}-${h}`,({z,ks,h})=>{__room(z*4-1,'hunt');mobs.length=0;__put(W/2-230);ks.forEach((k,i)=>{const q=__mob(k,W/2-110+i*125);q.id=(h*4+i-R.seed%8+16)%8+16;q.el=1;q.s=1.35;q.next=1e9});__run(.3)},{z,ks,h});
/* 직업 여섯이 나란히: 서 있기, 달리기 */
for(const[n,v]of[['stand',0],['run',1]])add(`team-${n}`,({v})=>{__room(1,'hunt');mobs.length=0;me.r='shade';__put(W/2+190);__pals();for(const o of S.others.values()){o.vx=v*260;o.walk=o.c*1.3+1}__run(.05);for(const o of S.others.values()){o.vx=v*260;o.walk=o.c*1.3+1}},{v});
/* 직업: 서 있기, 달리기, 기술 넷 */
for(const d of[1,5,9])add(`blows-${d}`,({d})=>{__room(d,'hunt');mobs.length=0;__put(900);['moss','thorn','puff','bat','shroom'].map((k,i)=>MOBS[k]&&__mob(k,760+i*120)).filter(Boolean);__run(.1);const t=now();mobs.forEach((q,i)=>{q.jolt=[t-.08,1,1];q.blow=[t-.08,['guard','stone','hunter','shade','herb','bard'][(i+d)%6],i,0]});me.r='stone';me.an={id:0,t0:t-.31,d:.62};__run(.02)},{d});
/* 함께: 자국, 이어짐 여섯 가지, 합동 궁극기 */
add('link-mark',()=>{__room(5,'hunt');mobs.length=0;__put(900);const L=['shroom','bloom','moss'].map((k,i)=>__mob(k,1000+i*110));L.forEach((q,i)=>q.link={u:'x',t:['tank','dealer','healer'][i],till:now()+3});__run(.3)});
for(let k=0;k<6;k++)for(const t of[.12,.4])add(`link-${k}-${t}`,({k,t})=>{__room(5,'hunt');mobs.length=0;__put(900);const L=['shroom','bloom'].map((n,i)=>__mob(n,1010+i*120));for(const q of L){q.max=9999;q.link={u:'x',t:'tank',till:now()+3}}__run(.2);burstLink(k,L,me);__run(t)},{k,t});
for(const t of[.25,.5])add(`tell-${t}`,({t})=>{__room(9,'hunt');mobs.length=0;__put(900);const L=['ember','guardian','shroom'].map((k,i)=>__mob(k,960+i*120));for(const q of L){q.max=9999;q.link={u:'x',t:'tank',till:now()+3}}__run(.2);burstLink(3,L.slice(0,3),me);duet(980,me,true);L.forEach(q=>{q.stun=0;mobDo(q,MOBS[q.k].acts[0],me.x,me.y,1)});__run(t)},{t});
for(const t of[.15,.6,1.2])add(`duet-${t}`,({t})=>{__room(9,'hunt');mobs.length=0;__put(900);__mob('wolf',1100).max=9999;__run(.2);duet(980,me,true);__run(t)},{t});
for(const r of JOB){for(const[id,t]of[[0,.12],[0,.2],[0,.3],[0,.38],[1,.3],[1,.6],[2,.3],[2,.6],[4,.5],[4,1.1],[4,1.7]])add(`job-${r}-${id}-${t}`,({r,id,t})=>{__room(1,'hunt');mobs.length=0;me.r=r;__put(900);const q=__mob('thorn',980);q.max=9999;__mob('moss',1090).max=9999;__run(.2);me.armor=0;me.ult=100;me.cd=[0,0,0];cast(me,id);__run(t)},{r,id,t})}
/* 기술 변형: 직업마다 액티브 1, 2의 변형 둘씩 */
for(const r of JOB)for(const id of[1,2])for(const v of[1,2])for(const t of[.35,.9])add(`form-${r}-${id}${v}-${t}`,({r,id,v,t})=>{__room(1,'hunt');mobs.length=0;me.r=r;__put(900);__mob('thorn',1010).max=9999;__mob('moss',1120).max=9999;__run(.2);me.vr={1:0,2:0};me.vr[id]=v;me.cd=[0,0,0];cast(me,id);__run(t);me.vr={}},{r,id,v,t});
/* 보통 적의 두 번째 공격 */
for(const[z,ks]of[[1,['moss','thorn','shroom']],[3,['bat','guardian','wolf']]])for(const[n,u]of[['warn',.85],['hit',1.25]])add(`more${z}-${n}`,({z,ks,u})=>{__room(z*4-3,'hunt');mobs.length=0;__put(W/2-260);ks.forEach((k,i)=>{const q=__mob(k,W/2-80+i*160);if(k==='bat')q.y+=90});__run(.3);for(const q of mobs){mobDo(q,MORE[q.k][0],me.x,me.y,1);q.act.t0=now()+.62-ACT[q.act.k].w}__run(.62*u)},{z,ks,u});
/* 쉬는 방과 특별한 방 */
for(const[k,d]of[['rest',3],['spring',2],['trade',6],['guard',6],['glow',2],['twin',10]])add(`room-${k}`,({k,d})=>{__room(d,k);mobs.length=0;if(k==='twin')R.lit=R.lit.map((v,i)=>i?.6:1);__put(W/2-90);__run(1.2)},{k,d});
add('room-twin1',()=>{__room(10,'twin');mobs.length=0;R.lit=R.lit.map((v,i)=>i?.5:1);__put(twinX()[0]+90);__run(.5)});
add('room-guard-low',()=>{__room(2,'guard');mobs.length=0;R.lamp=R.lampMax*.25;__put(W/2-120);__run(.6)});
/* 야영지 이곳저곳과 문 열 가지 */
for(const at of[500,1200,2300,3000])add(`camp-${at}`,({at})=>{S.others.clear();tale&&stopTale();if(!camp()){mobs.length=0;enterRoom([R.ep+1,0,0,'camp',1,0,0],true)}__put(Math.min(at,W-120));__run(1)},{at});
for(const at of[1330,2100,2960])add(`home-${at}`,({at})=>{S.others.clear();tale&&stopTale();if(!camp()){mobs.length=0;enterRoom([R.ep+1,0,0,'camp',1,0,0],true)}for(const k in LORE)save.n['b_'+k]=1;__put(at);__run(1)},{at});
for(const[z,ks]of[[1,['hunt','wave','guard','twin','glow']],[5,['elite','trade','spring','rest','boss']],[9,['walk','nest','hunt','elite','boss']]])add(`gate-${z}`,({z,ks})=>{__room(z,'hunt');mobs.length=0;R.clear=1;R.clearAt=now();R.gates=ks.map((k,i)=>({k,x:W/2-330+i*165}));__put(W/2);__run(1)},{z,ks});
/* 같은 지역의 첫째, 둘째, 셋째 방 빛깔 */
for(const d of[1,2,3,5,6,7,9,10,11])add(`light-${String(d).padStart(2,'0')}`,({d})=>{__room(d,'hunt');mobs.length=0;__put(W*.4);__run(.5)},{d});
/* 보스가 나타날 때와 쓰러질 때 */
for(const[d,k]of[[4,'oldroot'],[8,'queen'],[12,'stag']]){for(const t of[.25,.5,.9,1.5])add(`enter-${k}-${t}`,({d,k,t})=>{__room(d,'boss');mobs.length=0;__put(W/2-190);const q=__mob(k,W/2+90);R.at=now();__run(t)},{d,k,t});
  for(const t of[.3,.8,1.2,1.9])add(`end-${k}-${t}`,({d,k,t})=>{__room(d,'boss');mobs.length=0;__put(W/2-190);const q=__mob(k,W/2+90);__run(.2);wound(foes().find(z=>z.d===q),999999,me,1);__run(t)},{d,k,t})}
/* 여섯이 붐빌 때 */
for(const d of[4,8,12])for(const t of[.45,1])add(`crowd${d}-${t}`,({d,t})=>{__room(d,'boss');mobs.length=0;me.r='shade';__put(W/2-60);__pals();const k=bossOf(d),b=__mob(k,W/2+120);b.max=9e4;const K=POOL[zoneOf(d)];for(let i=0;i<5;i++)__mob(K[i%3][0],W/2-260+i*130);__run(.2);mobDo(b,MOBS[k].acts[0],me.x,me.y,1);for(const q of mobs)if(q!==b)mobDo(q,MOBS[q.k].acts[0],me.x,me.y,1);for(const o of S.others.values())perform(o,1+(o.c%2),o.x,o.y,o.f,false,'0*0');cast(me,2);__run(t)},{d,t});
const setup=()=>{let T=performance.now();performance.now=()=>T;window.requestAnimationFrame=()=>0;window.__solo=1;let s=7;Math.random=()=>{s=(s*16807)%2147483647;return s/2147483647};
  window.leader=()=>"x";window.teach=()=>{};
  window.__run=sec=>{for(let i=Math.max(1,Math.round(sec*60));i--;){T+=1000/60;me.hp=maxHp(me);me.down=0;tick(T)}};
  window.__room=(d,k)=>{S.others.clear();bot=null;me.an=null;R.seed=77;enterRoom([R.ep+1,77,d,k,1,0,0],true);R.at=now()-5;me.picks=0};
  window.__put=x=>{me.x=x;me.y=ground(x);me.vx=me.vy=0;me.g=true;me.f=1;me.on=null;cam.x=x;cam.y=me.y-70};
  window.__mob=(k,x)=>{const q=addMob(mobs.length+1,k,x);q.f=-1;return q};
  window.__pals=()=>['guard','stone','hunter','herb','bard'].forEach((r,i)=>{const x=W/2-220+i*85,o=body(x,{u:'z'+i,r,c:[0,2,3,4,5][i],name:'친구'+(i+1)});Object.assign(o,{at:Infinity,ex:0,ey:0,keys:{},ep:R.ep,g:true,cheer:0});S.others.set(o.u,o)});
  document.querySelector('#bless').hidden=true};
require('./page.js')(async p=>{await p.waitForTimeout(400);await p.evaluate(setup);
  for(const[n,f,a]of L){if(only&&!n.match(only))continue;try{if(await p.evaluate(f,a))continue;fs.writeFileSync(`${dir}/${n}.jpg`,Buffer.from((await p.evaluate(()=>cv.toDataURL('image/jpeg',.9))).split(',')[1],'base64'))}catch(e){console.log(n,e.message.split('\n')[0])}}
},{vp:phone?{width:844,height:390}:{width:1280,height:720},touch:phone});
