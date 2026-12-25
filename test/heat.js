// 1분 동안 쉬지 않고 쓰는 양(발열, 배터리)을 재요: node test/heat.js [장면 정규식] [px|js|skia] [초]
//   px   그린 장 수와, 모든 캔버스에 칠한 화소를 더한 값(그림 붙이기와 네모 칠하기). 화면 몇 장어치인지로도 보여요
//   js   붓을 비워 두고 게임 코드가 쓴 시간의 합(그리기와 나머지를 따로)
//   skia 진짜로 칠한 시간의 합(CPU로 칠해서 휴대폰의 그래픽 칩과는 달라요. 앞뒤를 견주는 데만 써요)
// 여섯 명이 함께 있는 방에서 한 사람(휴대폰 844x390, 화소 1.5배)만 재요. ROOT_=폴더 이면 그 폴더의 게임, SAVER=1 절전, WORN=1 오래 해서 뜨거운 휴대폰, HZ=120 화면, WHO=1 어디에 칠했는지. 진짜 휴대폰 값은 아니에요
const path=require('path'),fs=require('fs'),E=process.env,{performance:real}=require('perf_hooks');
const only=new RegExp(process.argv[2]||'.'),mode=process.argv[3]||'px',SEC=+(process.argv[4]||60),HZ=+(E.HZ||60),base=E.ROOT_?path.resolve(E.ROOT_,'test'):__dirname;
const stage=require(path.join(base,'stage')),{SETUP,PILOT,rngOf}=require('./fast'),TEAM=['guard','stone','hunter','shade','herb','bard'];
/* [이름, 방 번호, 종류, 하는 일] */
const SCENES=[['싸움 3번 방',3,'hunt','fight'],['싸움 46번 방',46,'wave','fight'],['보스 32번 방',32,'boss','fight'],['큰 나무에서 기다리기',0,'camp','idle'],['큰 나무에서 걷기',0,'camp','walk'],['쉼터에 서 있기',11,'rest','idle'],['축복 고르기',4,'hunt','bless'],['메뉴 열어 두기',0,'camp','menu'],['모두 쓰러짐',14,'wave','down'],['시작 화면',0,'','title']];
const px={n:0,by:{}};let W0=844*1.5,H0=390*1.5;
/* 칠하지 않고 자리만 셈하는 붓. 넓이는 그 캔버스 안에 든 만큼만 세요(돌린 그림은 감싸는 네모로) */
function meter(e){let m=[1,0,0,1,0,0],L=[],x=null;const get=e.getContext;const mul=(a,b,c,d,p,q)=>{m=[m[0]*a+m[2]*b,m[1]*a+m[3]*b,m[0]*c+m[2]*d,m[1]*c+m[3]*d,m[0]*p+m[2]*q+m[4],m[1]*p+m[3]*q+m[5]]};
  const add=(X,Y,w,h)=>{if(!px.on)return;const a=[X,X+w].flatMap(u=>[Y,Y+h].map(v=>[m[0]*u+m[2]*v+m[4],m[1]*u+m[3]*v+m[5]])),x=a.map(q=>q[0]),y=a.map(q=>q[1]),W=Math.min(e.width,Math.max(...x))-Math.max(0,Math.min(...x)),H=Math.min(e.height,Math.max(...y))-Math.max(0,Math.min(...y));if(!(W>0&&H>0))return;px.n+=W*H;
    if(E.WHO){const s=new Error().stack.split('\n').slice(3).map(l=>/at (?:Object\.)?(?:new )?([\w$.]+)/.exec(l)?.[1]).filter(f=>f&&!/^(eval|window)/.test(f)).slice(0,2).join('<');px.by[s]=(px.by[s]||0)+W*H}};
  e.getContext=()=>{if(x)return x;x=get();return Object.assign(x,{save(){L.push(m)},restore(){m=L.pop()||m},translate(p,q){mul(1,0,0,1,p,q)},scale(a,d){mul(a,0,0,d,0,0)},rotate(r){const c=Math.cos(r),s=Math.sin(r);mul(c,s,-s,c,0,0)},transform:mul,setTransform(a,b,c,d,p,q){m=typeof a==='object'?[a.a,a.b,a.c,a.d,a.e,a.f]:[a,b,c,d,p,q]},resetTransform(){m=[1,0,0,1,0,0]},getTransform:()=>({a:m[0],b:m[1],c:m[2],d:m[3],e:m[4],f:m[5]}),
    fillRect:add,drawImage(c,...a){if(a.length>5)add(a[4],a[5],a[6],a[7]);else if(a.length>3)add(...a);else add(a[0],a[1],c.width,c.height)}})}}
async function run([name,d,k,doing]){
  const random=rngOf(4242),art=mode==='skia',Q=[];let now=5000;const solo=doing==='title';
  const W=(solo?TEAM.slice(0,1):TEAM).map((r,i)=>{const w=stage({random,art:art&&!i?1:0,store:i||!E.SAVER?{}:{dbs_eco:'1'},...(i?{}:{w:844,h:390,dpr:3,touch:1,...(mode==='px'?{canvas:meter}:{})})});if(!solo)w.join({r,name:'친구'+i,c:i});return w}),A=W[0];
  if(solo){A.run('clearIntro();showTitle(false)')}
  const pilot=PILOT(),F=solo?[]:W.map((w,i)=>w.run(SETUP)({r:TEAM[i],i,o:{CREW:6,TIER:0},skill:.8,pilot,send:(i,s)=>Q.push([now+40,i,s])}));
  if(!solo)A.run('draw=window.__draw0;0');const cost={draw:0,all:0},cv=A.doc.getElementById('view');A.win.__hr=()=>real.now();A.win.__n=0;A.win.__ms=0;let half=0;
  const auto=doing==='fight',tick=auto||solo?null:doing==='walk'?i=>A.run(`letGo();K.${(i/300|0)%2?'l':'r'}=1`):()=>A.run('letGo()');
  /* 재는 사람의 화면만 HZ로, 친구들은 60으로 돌려요 */
  let nf=0;const step=i=>{now+=1000/HZ;while(Q.length&&Q[0][0]<=now){const[,i,s]=Q.shift();for(let j=0;j<W.length;j++)if(j!==i)F[j].hear(s)}const others=(half+=60/HZ)>=1;if(others)half-=1;
    for(let j=0;j<W.length;j++){if(j&&!others)continue;if(auto&&F.length&&(j||others))F[j].pilot();if(!j&&tick)tick(i);const t=real.now();W[j].step(j?1000/60:1000/HZ);if(!j)cost.all+=real.now()-t}};
  A.win.__off=1;for(let i=0;i<2*HZ;i++)step(i);
  if(d){const L=W.findIndex(w=>w.run('leads()'));W[L].run(`{R.d=${d}-1;enterRoom([R.ep+1,4242,${d},'${k}',6,0,0,0],true)}`)}
  for(let i=0;i<(solo?6:auto?5:4)*HZ;i++)step(i);
  for(const w of W)if(!solo)w.run(`me.picks=0;me.offer=null;document.getElementById('bless').hidden=true;${auto?'me.inv=1e9':''}`);
  if(doing==='bless')W.find(w=>w.run('leads()')).run('win(now(),1)');if(doing==='menu')A.run('menu(true)');if(doing==='down')for(const w of W)w.run('me.inv=0;me.down=1e6;me.hp=0');
  for(let i=0;i<4*HZ;i++){if(doing==='down')for(const w of W)w.run('R.wipe=0');step(i)}
  if(doing==='bless')A.run("me.picks=1;me.offer=null;askBless(true)");if(E.WORN)A.run('pace1.hot=1e9;wear(1)');if(E.LOG)console.log(name,A.run(E.LOG));
  A.win.__off=0;A.win.__n=A.win.__ms=0;cost.all=0;px.on=1;px.n=0;px.by={};
  for(let i=0;i<SEC*HZ;i++){if(auto&&i%HZ===0)for(const w of W)w.run('me.inv=1e9;me.hp=maxHp(me);if(me.down)me.down=0;for(const q of mobs)if(!q.dead)q.hp=Math.max(q.hp,q.max*.6)');if(doing==='down'&&i%HZ===0)for(const w of W)w.run('me.down=1e6;me.hp=0');if(doing==='down')for(const w of W)w.run('R.wipe=0');step(i)}
  px.on=0;const n=A.win.__n,S=60/SEC;
  console.log(`${name.padEnd(12)} 1분에 ${Math.round(n*S)}장 · `+(mode==='px'?`칠한 화소 ${(px.n*S/1e9).toFixed(2)}십억(화면 ${Math.round(px.n*S/W0/H0)}장어치) · 한 장에 화면 ${(px.n/n/W0/H0).toFixed(2)}장`:`그리기 ${(A.win.__ms*S/1000).toFixed(2)}초 · 나머지 ${((cost.all-A.win.__ms)*S/1000).toFixed(2)}초`));
  if(E.WHO)for(const[k,v]of Object.entries(px.by).sort((a,b)=>b[1]-a[1]).slice(0,+E.WHO>1?+E.WHO:16))console.log('   ',(v/n/W0/H0).toFixed(3),k);
  for(const w of W)for(const e of w.errs.slice(0,2))console.log('ERR',e.message||e,(e.stack||'').split('\n')[1])}
{const S=require(path.join(base,'stage.js')),HTML=fs.readFileSync(path.join(base,'../index.html'),'utf8'),FILES=[...HTML.matchAll(/<script src="([^"?]+)/g)].map(m=>m[1]),flush=mode==='skia'?"cv.getContext('2d').getImageData(0,0,1,1);":'';
  const wrap=f=>`\n;{const D=${f};const N=(...a)=>{if(window.__off)return;const s=window.__hr();D(...a);${flush}window.__n++;window.__ms+=window.__hr()-s};${f==='draw'?'window.__draw0=N':f+'=N'}}`;
  S.code=FILES.map(f=>fs.readFileSync(path.join(base,'..',f),'utf8')).join('\n;')+wrap('draw')+wrap('drawTitle')}
const L0=SCENES.filter(s=>E.ONE?s[0]===E.ONE:only.test(s[0]));
if(E.ONE)run(L0[0]).then(()=>process.exit());else for(const s of L0)require('child_process').spawnSync(process.execPath,[__filename,...process.argv.slice(2)],{env:{...E,ONE:s[0]},stdio:'inherit'});
