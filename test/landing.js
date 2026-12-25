// 땅에 닿는 스킬이 닿은 순간, 닿은 자리에서 터지는지: node landing.js (브라우저 없이 1분쯤)
// 셋을 이어서 땅에서, 뛰어올라서, 발판 위에서, 발판 위로 뛰어서 써 보고 그림이 나온 때와 높이, 쓴 사람의 발 높이, 친구 화면과의 차이를 재요.
// ROOT_=다른 폴더 면 그 폴더의 게임으로 재서 견줘요(그때는 맞고 틀림을 따지지 않아요). ONLY=stone1 처럼 하나만, SHOW=1이면 모두 보여 줘요. LAG=ms, JIT=ms
const path=require('path'),E=process.env,ROOT=path.resolve(E.ROOT_||path.join(__dirname,'..')),OLD=!!E.ROOT_,stage=require(ROOT+'/test/stage.js');let bad=0,now=5000;
const ok=(n,v,...a)=>{if(!v)bad++;if(!v||E.SHOW)console.log(v?'  OK  ':'  FAIL',n,...a)};
const LAG=+(E.LAG||50),JIT=+(E.JIT||40),Q=[];let mute=0;
const W=['stone','hunter','herb'].map((r,i)=>{const w=stage({random:(s=>()=>(s=s*16807%2147483647)/2147483647)(i+5)});w.go(.2);w.join({r,name:'P'+i,c:i});return w});
W.forEach((w,i)=>{w.win.__send=s=>{if(!(mute&&i===0))Q.push([now+LAG+now*7919%JIT,i,s])};w.run(`draw=drawTitle=warmTick=()=>{};NET.kind='test';NET.put=()=>window.__send(JSON.stringify(mine(true)));window.__hear=s=>hear(JSON.parse(s));window.__ev=[];save.n.run=1;save.n.t_pro=1;
  for(const L of[fx,fields]){const p=L.push;L.push=(...a)=>{for(const s of a){const e=window.__me();window.__ev.push([now(),s.form||s.k||(s.dome?'dome':'bed'),s.x??0,s.y??0,e?.x,e?.y])}return p.apply(L,a)}};
  window.__me=()=>[...fighters()].find(e=>e.name==='P0');0`)});
const go=(s,each)=>{for(let k=Math.round(s*60);k>0;k--){now+=1000/60;for(let i=Q.length;i--;)if(Q[i][0]<=now){const[,j,m]=Q.splice(i,1)[0];W.forEach((w,q)=>q!==j&&w.win.__hear(m))}each?.();for(const w of W){w.run('tale&&stopTale();0');w.step(1000/60)}}};
const all=s=>W.map(w=>w.run(s));go(1);
/* 발판 하나(1200, 땅에서 170 위, 너비 180)만 남기고, 그 앞뒤와 위에 적을 둬요 */
const PH=170;
function set(r,id,v){const ep=Math.max(...all('R.ep'))+1;W.forEach((w,i)=>w.run(`enterRoom([${ep},777,41,'hunt',3,0,0,1],${i===0});me.picks=0;$('bless').hidden=true;me.bl={};me.rel={};me.vr={1:0,2:0};0`));go(.4);Q.length=0; // 가던 소식에 실린 앞의 적이 되살아나지 않게
  all(`plats.splice(0,99,{x:1200,y:ground(1200)-${PH},w:180,k:'b',sq:0});brambles=[];vents=[];tasks.length=shots.length=fields.length=fx.length=0;mobs.length=0;R.at=now()-5;for(const[k,x]of[1130,1270,1500].entries()){const q=addMob(k+1,'thorn',x,0);q.max=90000;q.next=1e9;q.awake=true}me.down=0;me.hp=maxHp(me);me.cd=[0,0,0];me.ult=100;me.re={};me.combo=0;0`);
  W[0].run(`me.r='${r}';me.vr={1:0,2:0};me.vr[${id}]=${v};skillButtons();0`);W.slice(1).forEach((w,i)=>w.run(`me.x=${600+i*90};me.y=ground(me.x);0`))}
const still=()=>all('mobs.forEach((q,k)=>{q.next=1e9;q.act=null;q.vx=0;q.x=[1130,1270,1500][k];q.y=ground(q.x);q.vy=0});0');
const POSE={땅:'me.x=1000;me.y=ground(1000);me.g=true;me.on=null',뛰어서:'me.x=1000;me.y=ground(1000)-130;me.g=false;me.on=null;me.vy=-60',발판:'me.x=1200;me.on=plats[0];me.y=plats[0].y;me.g=true','발판 위로 뛰어서':'me.x=1200;me.y=plats[0].y-120;me.g=false;me.on=null;me.vy=-60'};
/* 돌려주는 것: 화면마다 첫 그림 [쓴 뒤 몇 초, x, y, 그때 발의 높이], 준 피해, 기절한 적 */
function use(r,id,v,pose,kinds,{cut=0,sec=3}={}){set(r,id,v);W[0].run(`${POSE[pose]};me.f=1;me.vx=0;me.inv=1e9;0`);go(pose==='땅'||pose==='발판'?.35:.02,()=>{still();if(pose!=='땅'&&pose!=='발판')W[0].run(POSE[pose])});
  all('window.__ev.length=0;tally.dmg=0;0');const T=W.map(w=>w.run('now()'));const n0=W.flatMap(w=>w.errs).length;let st=[0,0,0],t=0;W[0].run(`cast(me,${id});0`);
  go(sec,()=>{still();t+=1/60;mute=cut&&t>.1&&t<.1+cut?1:0;W.forEach((w,i)=>st[i]=Math.max(st[i],w.run('mobs.filter(q=>q.stun>now()).length')))});mute=0;
  const L=W.map((w,i)=>{const E=JSON.parse(w.run('JSON.stringify(window.__ev)')).filter(q=>kinds.includes(q[1]));const q=E[0];return q?{t:q[0]-T[i],x:q[2],y:q[3],foot:q[5],px:q[4],n:E.length}:null}),er=W.flatMap(w=>w.errs).slice(n0);
  if(er.length)ok('오류 없음',false,String(er[0]?.stack||er[0]).slice(0,300));
  return{L,dmg:W[0].run('mobs.reduce((a,q)=>a+Math.round(q.max-mobHp(q)),0)'),st}}
const G=x=>W[0].run(`ground(${x})`),P=()=>W[0].run('plats[0].y');
/* 직업, 번호, 변형, 이름, 그림, 뜻: slam=내리꽂기, deep=발판을 지나 땅까지, put=발밑에 놓기 */
const LIST=[['stone',1,0,'땅 울리기',['crack'],'slam'],['stone',4,0,'산사태',['crack'],'deep'],['stone',1,3,'하늘에서 내려치기',['crack'],'deep'],['stone',1,1,'달리는 균열',['crack'],'slam'],['stone',1,2,'흔들리는 땅',['quake'],'slam'],['stone',1,4,'돌아오는 균열',['crack'],'slam'],['stone',1,5,'함께 울리는 땅',['quake'],'slam'],['stone',4,3,'무너지는 산',['pillars'],'deep'],
  ['guard',1,2,'빛의 벽',['wall'],'wall'],['guard',1,5,'나아가는 성벽',['wall'],'wall'],['guard',4,0,'성벽',['dome'],'put'],['guard',4,4,'함께 걷는 성벽',['dome'],'put'],['hunter',2,1,'덩굴 덫',['trap'],'put'],['hunter',2,4,'이어진 덫',['trap'],'put'],
  ['herb',1,0,'꽃밭',['bed'],'put'],['herb',1,2,'터지는 꽃',['bud'],'put'],['herb',1,3,'만개하는 꽃밭',['full'],'put'],['herb',4,0,'세계수',['tree'],'put'],['herb',4,4,'가시 세계수',['thorns'],'put'],['bard',2,2,'작은 무대',['stage'],'put']];
module.exports={W,go,all,use,set,still,LIST,POSE,G,P};
if(require.main===module){
  console.log(`${'이름'.padEnd(10)}  자세: 나온 때 / 높이 차이(그림과 바닥) / 그때 발과 그림의 차이 / 친구 화면과의 차이(초, 자리) / 피해, 기절`);
  for(const[r,id,v,name,kinds,how]of LIST){if(E.ONLY&&!(r+id+v).startsWith(E.ONLY))continue;for(const pose in POSE){const q=use(r,id,v,pose,kinds),[a,b,c]=q.L,X=a?.x??0,up=how==='wall'&&pose.startsWith('발판')?X<=1296:pose.startsWith('발판'),floor=up&&how!=='deep'?P():G(X);
    if(!a){ok(`${name} ${pose}`,false,'그림이 없음');continue}
    const dy=Math.abs(a.y-floor),df=Math.abs(a.y-a.foot),sl=how==='slam'||how==='deep';const far=[b,c].map(z=>z?[z.t-a.t,Math.hypot(z.x-a.x,z.y-a.y)]:[9,999]);
    const line=`${name.padEnd(10)} ${pose.padEnd(9)} ${a.t.toFixed(2)}초  바닥과 ${dy.toFixed(0)}  발과 ${df.toFixed(0)}  친구 ${far.map(f=>f[0].toFixed(2)+'초 '+f[1].toFixed(0)).join(', ')}  피해 ${q.dmg} 기절 ${q.st[0]}`;
    if(OLD||E.SHOW)console.log(line);if(OLD)continue;
    ok(`${name} ${pose}: 바닥에서`,dy<9,line);if(sl)ok(`${name} ${pose}: 발이 닿은 때`,df<9,line);ok(`${name} ${pose}: 친구 화면 같은 자리`,far.every(f=>f[1]<14&&f[0]<.2&&f[0]>-.12),line);
    ok(`${name} ${pose}: 모두에게 같은 기절`,q.st.every(s=>s===q.st[0]),q.st.join())}}
  if(!OLD&&!E.ONLY)for(const cut of[.3,.8])for(const pose of['뛰어서','발판 위로 뛰어서']){const q=use('stone',1,0,pose,['crack'],{cut}),[a,b,c]=q.L,far=[b,c].map(z=>z?[z.t-a.t,Math.hypot(z.x-a.x,z.y-a.y)]:[9,999]);ok(`소식이 ${cut}초 끊겨도 ${pose}`,far.every(f=>f[0]<.25&&f[1]<30),far.map(f=>f.map(x=>x.toFixed(2)).join('초 ')).join(', '))}
  if(!OLD&&!E.ONLY){for(const k of['K.d=1','K.s=1'])for(const pose of['발판','발판 위로 뛰어서']){W[0].run(k);const q=use('stone',1,0,pose,['crack']);W[0].run('K.d=K.s=0');const[a,b,c]=q.L;ok(`아래를 누르고 쓰면 땅까지 ${pose}`,Math.abs(a.y-G(a.x))<9&&a.foot-a.y<9&&[b,c].every(z=>Math.abs(z.y-a.y)<14&&z.t-a.t<.2),a.t.toFixed(2),a.y,b.y,c.y)}
    /* 떨어지는 별 신발: 내리꽂아도 그냥 떨어진 것보다 세지 않아요 */
    set('stone',1,0);W[0].run(`me.rel={boots:1};${POSE['뛰어서']};me.bootT=0;tally.dmg=0;0`);W[0].run('cast(me,1);0');go(1,still);const n=W[0].run('mobs.reduce((a,q)=>a+Math.round(q.max-mobHp(q)),0)');ok('별 신발이 덤으로 세지지 않음',n<40,n)}
  console.log(bad?`틀린 것 ${bad}`:'모두 맞음');process.exit(bad?1:0)}
