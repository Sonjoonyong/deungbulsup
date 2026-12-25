// 기술 2차 진화 시험: 브라우저 없이 셋을 이어 놓고 마흔여덟 가지를 하나씩 써 봐요: node evolve.js [직업+번호, 예: hunter2]
// 오류가 없는지, 적의 체력과 바닥에 남는 것이 모두의 화면에서 같은지, 고르는 차례와 저장이 맞는지 봐요
const stage=require('./stage'),only=process.argv[2]||'';let now=5000,bad=0;
const ok=(n,v,x='')=>{if(!v)bad++;console.log(v?'OK  ':'FAIL',n,x)};
const team=['guard','hunter','herb'],Q=[];
const W=team.map((r,i)=>{const w=stage();w.join({r,name:'P'+i,c:i});return w});
W.forEach((w,i)=>{w.win.__send=s=>Q.push([now+50,i,s]);w.run(`draw=drawTitle=warmTick=()=>{};NET.kind='test';NET.put=()=>window.__send(JSON.stringify(mine(true)));save.n.run=1;save.n.t_pro=1;window.__hear=s=>hear(JSON.parse(s))`)});
const go=(s,each)=>{for(let k=s*50;k>0;k--){now+=20;while(Q.length&&Q[0][0]<=now){const[,i,s]=Q.shift();W.forEach((w,j)=>j!==i&&w.win.__hear(s))}each?.();for(const w of W){w.run('tale&&stopTale();0');w.step(20)}}};
const all=s=>W.map(w=>w.run(s)),on=(i,s)=>W[i].run(s);
const room=(k='hunt',d=41)=>{const ep=Math.max(...all('R.ep'))+1;all(`tally.got=0;me.picks=0;0`);W.forEach((w,i)=>{w.run(`enterRoom([${ep},777,${d},'${k}',3,0,0,1],${i===0});0`)});all(`me.picks=0;me.rel={};me.bl={};$('bless').hidden=true;0`)};
go(1);
/* 고르는 차례 */
if(!only){room('hunt',33);
  on(0,`me.vr={};me.rel={};0`);const L=on(0,`(()=>{const L=[];for(let i=0;i<9;i++){const k=formDue();if(!k)break;L.push(k);takeForm(k>9?0:0)}return JSON.stringify([L,me.vr])})()`);
  ok('네 번째 보스 뒤: 변형 둘과 진화 하나',L==='[[1,2,11],{"1":4,"2":1}]',L);
  const M=on(0,`(()=>{R.d=49;const k=formDue(),n=evoPicks();takeForm(1);return JSON.stringify([k,n,me.vr,formDue()])})()`);ok('여섯 번째 보스 뒤: 남은 기술이나 궁극기',M==='[12,[[2,4],[4,3],[4,4]],{"1":4,"2":1,"4":3},0]',M);
  ok('저장 값',on(0,`JSON.stringify(cleanRun({...snapRun(),vr:{1:5,2:3,4:4,7:1,__proto__x:2}},false)?.vr)`)==='{"1":5,"2":3,"4":4}');go(1.2);
  ok('친구가 새 기술 이름을 봄',on(1,`!!formOf('guard',4,3)`))}
/* 하나씩 써 보기 */
const E=on(0,`JSON.stringify(Object.fromEntries(Object.entries(EVO).map(([r,q])=>[r,[1,2,4].map(id=>q[id].map(z=>z.n))])))`),T=JSON.parse(E);let far=0;
for(const r in T){const row=[];for(const[a,id]of[1,2,4].entries())for(const[b,name]of T[r][a].entries()){const v=b+3;if(!(r+id+v).startsWith(only))continue;const n0=W.flatMap(w=>w.errs).length;
  room('hunt',41);all(`me.r='${r}';me.vr={1:0,2:0};0`);
  on(0,`me.vr={1:${id===1?v:0},2:${id===2?v:0}${id===4?`,4:${v}`:''}};0`);
  all(`me.re={};me.cd=[0,0,0];me.ult=100;me.down=0;me.hp=maxHp(me)*.6;me.inv=0;me.sh=0;for(const p of plats)p.y=-9999;tasks.length=shots.length=fields.length=0;mobs.length=0;for(let k=0;k<3;k++){const q=addMob(k+1,'thorn',1000+k*80,0);q.max=9000;q.next=1e9;q.awake=true}0`);
  W.forEach((w,i)=>w.run(`me.x=${[900,840,960][i]};me.y=ground(me.x);me.f=1;me.vx=me.vy=0;me.on=null;me.g=true;0`));const still=()=>all(`mobs.forEach((q,k)=>{q.next=1e9;q.x=1000+k*80;q.vx=0;if(q.act)q.act=null});0`);go(.3,still);
  const h0=all('me.hp');on(0,`cast(me,${id})`);let F=[0,0,0],n=0;go(9,()=>{still();if(++n%5===0&&id<3)on(0,`{const c=evoCue(me);if(c===${id}&&me.re?.[${id}])cast(me,${id})}0`);const z=all('fields.filter(q=>q.form||q.dome).length');z.forEach((x,i)=>F[i]=Math.max(F[i],x))});go(.5,still);
  const H=W.map(w=>w.run(`JSON.stringify(mobs.map(q=>Math.round(q.max-mobHp(q))))`)),same=H.every(h=>{const A=JSON.parse(H[0]),B=JSON.parse(h);return A.length===B.length&&A.every((x,i)=>Math.abs(x-B[i])<=2)}),er=W.flatMap(w=>w.errs).slice(n0);
  const f=F.every(x=>x===F[0]);if(!same||!f||er.length)far++;row.push(`${name} ${JSON.parse(H[0]).reduce((a,x)=>a+x,0)}`);if(!same||!f||er.length)ok(`${r} ${id} ${v} ${name}`,false,[H.join(' '),'자리 '+F.join(),er.slice(0,2).map(e=>(e.stack||e).split('\n').slice(0,3).join(' | '))].join('  '))}
  if(row.length)console.log(r,row.join(', '))}
ok('모두의 화면에서 같음',!far);const errs=W.flatMap(w=>w.errs);ok('오류 없음',!errs.length,errs.slice(0,2).map(e=>e.stack||e).join('\n'));console.log(bad?`틀린 것 ${bad}`:'모두 맞음');process.exit(bad?1:0);
