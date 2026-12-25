// 브라우저 없이 그리는 시간을 재요: node test/frames.js [장면 정규식] [js|skia|ops] [장 수]
Error.stackTraceLimit=14;
// 여섯 명이 자동 플레이로 진짜 싸우는 동안 한 사람(휴대폰 844x390, 화소 1.5배)의 화면만 그려요. 난수와 시계가 정해져 있어서 고치기 전과 뒤가 같은 장면이에요.
//   js   붓을 비워 두고 게임 코드가 쓰는 시간만. 휴대폰의 CPU가 하는 일에 가장 가까워요
//   skia 실제로 칠하기까지(@napi-rs/canvas, CPU로 칠해서 휴대폰의 그래픽 칩과는 달라요)
//   ops  한 장에 몇 번 칠하고 화면의 몇 배를 덮는지. WHO=1이면 어느 그림인지도 나와요
// SHOT=폴더 이면 장면마다 그림 한 장, WHO=1이면 그리는 함수마다의 몫, ROOT_=다른 폴더 이면 그 폴더의 게임을 재요
const path=require('path'),fs=require('fs'),E=process.env,{performance:real}=require('perf_hooks');
const only=new RegExp(process.argv[2]||'.'),mode=process.argv[3]||'js',N=+(process.argv[4]||240),base=E.ROOT_?path.resolve(E.ROOT_,'test'):__dirname;
const stage=require(path.join(base,'stage')),{SETUP,PILOT,rngOf}=require('./fast');
const TEAM=(process.env.TEAM||'guard,stone,hunter,shade,herb,bard').split(',');
/* [이름, 방, 종류, 몇 초 뒤부터] */
const SCENES=[['큰 나무',0,'camp',2],['사냥 3',3,'hunt',5],['버섯 14',14,'wave',7],['안개 22',22,'hunt',6],['가시 30',30,'wave',7],['수정 38',38,'hunt',6],['서리 46',46,'wave',7],['별 54',54,'hunt',6],['마지막 숲 62',62,'wave',8],['무리 22',22,'horde',30],['무리 30',30,'horde',30],['무리 54',54,'horde',30],['무리 62',62,'horde',30],['보스 8',8,'boss',6],['보스 32',32,'boss',6],['보스 48',48,'boss',6],['보스 56',56,'boss',6],['마지막 보스 64',64,'boss',8],['놀이 바위 5',5,'mini',30],['놀이 오르기 13',13,'mini',30],['놀이 헤엄 21',21,'mini',45.5],['놀이 가시벽 29',29,'mini',30],['놀이 등불 61',61,'mini',30],['놀이 거울 37',37,'mini',30],['놀이 썰매 45',45,'mini',44],['놀이 별 53',53,'mini',48]];
const q=(L,p)=>L.slice().sort((a,b)=>a-b)[Math.min(L.length-1,L.length*p|0)],f1=v=>v.toFixed(v<10?2:1);
const ops={};let OP=null;
function count(real){{const P=real.Path2D;real.Path2D=class extends P{constructor(...a){super(...a);if(OP)OP['새 길']=(OP['새 길']||0)+1}}}const P=Object.getPrototypeOf(real.createCanvas(1,1).getContext('2d')),bump=(k,n=1)=>{if(!OP)return;OP[k]=(OP[k]||0)+n;if(OP.who&&k!=='save'){const w=new Error().stack.split('\n').slice(2).map(l=>/at (?:Object\.)?(?:new )?([\w$.]+)/.exec(l)?.[1]).filter(f=>f&&!/^(P\.|bump|eval|window|proto|CanvasRendering|Array\.|Map\.|Path)/.test(f)).slice(0,4).join('<');const z=OP.who[k]??={};z[w]=(z[w]||0)+n}};
  for(const k of['fill','stroke','fillText','strokeText','save','clip','createLinearGradient','createRadialGradient','createPattern','drawImage','fillRect']){const f=P[k];P[k]=function(...a){bump(k);if(OP&&this.canvas===OP.cv){if(k==='drawImage'){const m=this.getTransform(),c=a.length>5?[a[5],a[6],a[7],a[8]]:a.length>3?a.slice(1):[a[1],a[2],a[0].width,a[0].height];const x=[],y=[];for(const[u,v]of[[0,0],[1,0],[0,1],[1,1]]){const X=c[0]+u*c[2],Y=c[1]+v*c[3];x.push(m.a*X+m.c*Y+m.e);y.push(m.b*X+m.d*Y+m.f)}const w=Math.min(OP.w,Math.max(...x))-Math.max(0,Math.min(...x)),h=Math.min(OP.h,Math.max(...y))-Math.max(0,Math.min(...y));if(w>0&&h>0)bump('덮음',w*h/OP.w/OP.h);else bump('화면밖')}if(this.shadowBlur)bump('shadow')}return f.apply(this,a)}}}
async function run([name,d,k,wait]){
  const random=rngOf(4242),art=mode!=='js'||!!E.SHOT,Q=[];let now=5000;
  const W=TEAM.map((r,i)=>{const w=stage({random,art:art&&!i?1:0,...(i?{}:{w:844,h:390,dpr:3,touch:1})});w.join({r,name:'친구'+i,c:i});return w});
  const pilot=PILOT(),F=W.map((w,i)=>w.run(SETUP)({r:TEAM[i],i,o:{CREW:6,TIER:0},skill:.8,pilot,send:(i,s)=>Q.push([now+40,i,s])}));
  const A=W[0];A.run('draw=window.__draw0;0');
  A.win.__acc={};A.win.__hr=()=>real.now();
  const step=()=>{now+=1000/60;while(Q.length&&Q[0][0]<=now){const[,i,s]=Q.shift();for(let j=0;j<6;j++)if(j!==i)F[j].hear(s)}for(let j=0;j<6;j++){F[j].pilot();W[j].step(1000/60)}};
  const sec=s=>{for(let i=0;i<s*60;i++)step()};
  A.win.__off=1;sec(2);if(d){const L=W.findIndex(w=>w.run('leads()'));for(const w of W)w.run('me.picks=0');W[L].run(`{R.d=${d}-1;enterRoom([R.ep+1,4242,${d},'${k==='mini'?'hunt':k}',6,0,0,0],true);if('${k}'==='mini'){for(const q of mobs)q.dead=now();R.turn=turnsOf().length;setTurn();me.acted=1}}`)}for(let i=0;i<wait;i++){if(k==='horde')for(const w of W)w.run('me.inv=1e9');sec(Math.min(1,wait-i))} // 끝없는 무리는 30초 뒤를 재서, 그동안 쓰러지지 않게 해요
  for(const w of W)w.run("if(!miniPlay())me.inv=1e9;me.picks=0;me.offer=null;document.getElementById('bless').hidden=true");
  /* 여기부터 재요 */
  A.win.__off=0;for(let i=0;i<20;i++)step();
  const cv=A.doc.getElementById('view'),L=[],who={};A.win.__acc=who;let mobs=0;
  if(mode==='ops')OP={cv:cv.real,w:cv.width,h:cv.height,who:E.WHO?{}:null};
  for(let i=0;i<N;i++){A.win.__ms=0;step();L.push(A.win.__ms);mobs+=A.run('alive().length')}
  const o=OP;OP=null;if(E.SHOT){fs.mkdirSync(E.SHOT,{recursive:true});fs.writeFileSync(`${E.SHOT}/${name.replace(/ /g,'_')}.png`,cv.real.toBuffer('image/png'))}
  console.log(`${name.padEnd(9)} 적 ${(mobs/N).toFixed(1)} · `+(mode==='ops'?Object.entries(o).filter(q=>typeof q[1]==='number'&&q[0].length>1).map(([k,v])=>`${k} ${f1(v/N)}`).join(' '):`가운데 ${f1(q(L,.5))}ms · 느린 1% ${f1(q(L,.99))}ms · 가장 느린 ${f1(Math.max(...L))}ms`));
  if(o?.who)for(const k of['덮음','화면밖','drawImage','fill','stroke','createLinearGradient','createRadialGradient'])console.log('   '+k+': '+Object.entries(o.who[k]||{}).sort((a,b)=>b[1]-a[1]).slice(0,12).map(([f,v])=>`${f} ${f1(v/N)}`).join(' · '));
  else if(E.WHO)console.log('   '+Object.entries(who).sort((a,b)=>b[1]-a[1]).slice(0,+E.WHO>1?+E.WHO:14).map(([k,v])=>`${k} ${f1(v/N)}`).join(' · '));
  for(const w of W)for(const e of w.errs.slice(0,2))console.log('ERR',e.message||e)}
/* 그리는 함수를 감싸 시간을 재요. 이름은 게임 안의 것 그대로 */
const NAMES='drawFar drawScenery drawGates drawForm drawBed drawHomes drawDoll drawTerrain drawLands drawSurprise drawTurn drawBlues drawChoice drawTask drawFolks drawQuiz drawSecret drawMobs drawRelics drawPaths drawGolem drawFx hero drawAura drawOrbs drawDome drawShots drawTraits drawTells drawFront labelHome labelLamp labelMobs labelSurprise labelChoice labelFolk labelQuiz drawSecretTop drawFrontWall drawBlow drawGuides drawMob bar'.split(' ');
stage.CODE??=null;
{const S=require(path.join(base,'stage.js')),HTML=fs.readFileSync(path.join(base,'../index.html'),'utf8'),FILES=[...HTML.matchAll(/<script src="([^"?]+)/g)].map(m=>m[1]);
  const flush=mode==='skia'?"cv.getContext('2d').getImageData(0,0,1,1);":'';
  S.code=FILES.map(f=>fs.readFileSync(path.join(base,'..',f),'utf8')).join('\n;')+`\n;{const D=draw;window.__draw0=(t,x)=>{if(window.__off)return;const a=window.__hr();D(t,x);${flush}window.__ms=(window.__ms||0)+window.__hr()-a}}`+(E.WHO?NAMES.map(n=>`\n;if(typeof ${n}==='function')try{const f=${n};${n}=function(...a){if(!window.__acc)return f.apply(this,a);const t=window.__hr(),r=f.apply(this,a);${flush}window.__acc['${n}']=(window.__acc['${n}']||0)+window.__hr()-t;return r}}catch{}`).join(''):'')}
if(mode==='ops')count(require(require('./need').path('@napi-rs/canvas')));
/* 진짜 붓은 옮겨 그린 캔버스의 사본을 오래 붙잡아요(시험 도구의 버릇). 장면마다 따로 띄워서 메모리를 비워요 */
const L0=SCENES.filter(s=>E.ONE?s[0]===E.ONE:only.test(s[0]));
if(mode==='js'&&!E.SHOT||E.ONE)(async()=>{for(const s of L0)await run(s);process.exit()})();
else for(const s of L0)require('child_process').spawnSync(process.execPath,[__filename,...process.argv.slice(2)],{env:{...E,ONE:s[0]},stdio:'inherit'});
