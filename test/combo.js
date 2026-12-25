// 기본 공격의 연속기: node combo.js (브라우저 없이 20초쯤)
// 직업마다 허수아비 같은 적 하나를 공격 버튼을 누른 채 때려서 초당 피해, 초당 적중 수, 닿는 거리를 재요.
// 먼저 셋을 이어서 다른 사람 화면에서도 같은 차례로 보이는지, 쉬면 처음부터인지, 소리가 찢어지지 않는지 봐요. SEEN=0이면 건너뛰어요.
// ROOT_=다른 폴더 면 그 폴더의 게임을 함께 재서 견줘요. JOB=hunter 처럼 한 직업만 볼 수도 있어요. 대검은 짧게 이어 누르고, HOLD=1이면 계속 눌러 모아 베기만 해요.
const path=require('path'),E=process.env,JOB=(E.JOB||'guard,stone,hunter,shade,herb,bard,sword').split(','),SEC=+(E.SEC||45);let bad=0;const ok=(n,v,...a)=>{if(!v)bad++;console.log(v?'  OK  ':'  FAIL',n,...a)};
const seedOf=s=>()=>{s=s*1664525+1013904223>>>0;return s/2**32};
/* [이름, 준비하는 코드] 어느 축복과 유물을 가지고 있어도 초당 피해가 그대로인지 */
const KITS=[['맨손',''],['빠른 손 3단계','me.bl.haste=3'],['빠른 손과 피 묻은 칼날','me.bl.haste=3;me.bl.oBlood=2'],['급소와 번개','me.bl.crit=3;me.bl.spark=3'],['다섯 번째 두 배','me.bl.edge=1;me.bl.gap=2'],
  ['서리와 불씨',"me.pw={fire0:1,ice0:1}"],['터지는 칼끝',"me.bl[Object.keys(BLESS).find(k=>BLESS[k].n==='터지는 칼끝')]=1"],['직업 축복',"for(const k in BLESS)if(BLESS[k].j===me.r)me.bl[k]=BLESS[k].m"]];
function room(root,r,o={}){const w=require(path.join(root,'test/stage.js'))({random:seedOf(7),w:900,h:420,...o});w.go(.2);w.join({r});w.go(.3);
  w.run(`window.__solo=1;bot=null;draw=warmTick=()=>{};enterRoom([R.ep+1,77,2,'hunt',1,0,0],true);R.at=now()-5;R.ev='';window.__put=(d,k)=>{mobs.length=0;shots.length=0;fx.length=0;tasks.length=0;me.x=W/2-d;me.y=ground(me.x);me.g=true;me.f=1;me.vx=0;const q=addMob(1,k||'moss',W/2);q.max=9e9;q.w=26;q.h=70;q.next=1e9;q.awake=true;q.stun=0;return q};0`);return w}
const near={guard:70,stone:76,hunter:260,shade:62,herb:250,bard:130,sword:84};
function dps(root,r,kit,sec=SEC){const w=room(root,r);w.run(`${kit};window.__q=window.__put(${near[r]});0`);
  w.run(`window.__n=window.__d=0;{const f=wound;wound=(...a)=>{const b=tally.dmg;if(a[0].d===window.__q)window.__n++;f(...a);window.__d+=tally.dmg-b}}`);
  for(let t=0;t<sec;t+=1/60){w.run((r==='sword'&&!E.HOLD?`K.a=${t%.2<.08?1:0};`:'K.a=1;')+'me.inv=1e9;me.hp=maxHp(me);window.__q.x=W/2;window.__q.vx=0;window.__q.y=ground(window.__q.x);window.__q.next=1e9;window.__q.act=null;window.__q.stun=0;window.__q.bind=0;me.x=Math.round(me.x);if(shots.length>99)shots.length=0');w.step(1000/60)}
  if(w.errs.length)ok('오류 없음',false,String(w.errs[0]?.stack||w.errs[0]).slice(0,400));return{dps:w.run('window.__d')/sec,hits:w.run('window.__n')/sec,ult:w.run('me.ult|0'),frost:w.run('window.__q.frost?.n|0')}}
/* 셋을 이어서: 0번이 때리고 나머지가 봐요. OLD_이면 마지막 사람은 그 폴더의 옛 버전이에요 */
function seen(root,r){const stage=x=>require(path.join(x,'test/stage.js')),Q=[];let T=0;const R3=[root,root,E.OLD_?path.resolve(E.OLD_):root],W=R3.map((x,i)=>{const w=stage(x)({random:seedOf(i+3),w:900,h:420});w.go(.2);w.join({r:i?['bard','guard'][i-1]:r,name:'P'+i,c:i});return w});
  W.forEach((w,i)=>{w.win.__send=s=>Q.push([T+40+(T*7919%60),i,s]);w.run(`draw=warmTick=()=>{};window.__solo=1;bot=null;NET.kind='test';NET.put=()=>window.__send(JSON.stringify(mine(true)));window.__hear=s=>hear(JSON.parse(s));window.__log=[];{const p=perform;perform=(e,id,x,y,f,own,arg)=>{p(e,id,x,y,f,own,arg);if(id===0&&e.name==='P0')window.__log.push(e.an?.s??0)}}`)});
  const step=s=>{for(let k=0;k<s*60;k++){T+=1000/60;for(let i=Q.length;i--;)if(Q[i][0]<=T){const[,j,m]=Q.splice(i,1)[0];W.forEach((w,q)=>q!==j&&w.win.__hear(m))}for(const w of W)w.step(1000/60)}};
  step(1);const n=W[0].run(`JOBS['${r}'].a.c.length`),A=W[0],hold=s=>{if(r!=='sword'){A.run('K.a=1');step(s);A.run('K.a=0');return}for(;s>0;s-=.2){A.run('K.a=1');step(.08);A.run('K.a=0');step(.12)}};A.run('window.__log.length=0');W[1].run('window.__log.length=0');W[2].run('window.__log.length=0');
  hold(4);const cyc=[...A.run('window.__log')];step(2);const at=cyc.length;hold(1.2);A.run('me.cd[1]=0;cast(me,1)');step(.15);hold(2.2);step(1);const a=[...A.run('window.__log')],b=[...W[1].run('window.__log')];
  ok(r+' 차례대로 이어져요',cyc.length>3&&cyc.every((s,i)=>s===i%n+1),cyc.join(''));ok(r+' 쉬었다 치면 처음부터',a[at]===1,a.slice(at).join(''));const g=a.slice(at);ok(r+' 스킬을 섞어도 차례가 이어져요',g.every((s,i)=>s===i%n+1));
  ok(r+' 친구 화면도 같은 차례',a.join()===b.join(),b.join(''));if(E.OLD_)ok(r+' 옛 버전 친구도 모두 봐요',W[2].run('window.__log.length')===a.length);
  for(const w of W)if(w.errs.length)ok('오류 없음',false,String(w.errs[0]?.stack||w.errs[0]).slice(0,300));return Q}
function noise(root){const w=room(root,'guard');for(const r of JOB){const L=w.run(`Array.from({length:SFX['${r}0'].n},(_,i)=>{const s=bake(SFX['${r}0'],0,i)(32000);let p=0,z=0;for(const v of s){if(!(Math.abs(v)<=1))z++;p=Math.max(p,Math.abs(v))}return[p,z,Math.abs(s.at(-1))]})`);ok(r+' 소리',L.every(q=>q[0]>.02&&q[0]<=.95&&!q[1]&&q[2]<.01),L.map(q=>q[0].toFixed(2)).join(' '))}}
module.exports={room,dps,near};
if(require.main===module){const here=path.join(__dirname,'..'),old=E.ROOT_&&path.resolve(E.ROOT_);
  if(E.SEEN!=='0'){for(const r of JOB)seen(here,r);noise(here)}
  const Q=E.SEC==='0'?[]:KITS.filter(k=>!E.KIT||new RegExp(E.KIT).test(k[0]));
  for(const r of Q.length?JOB:[]){console.log(r);for(const[n,kit]of Q){const b=dps(here,r,kit),a=old&&dps(old,r,kit);console.log('   ',n.padEnd(12),a?`초당 피해 ${a.dps.toFixed(1)} → ${b.dps.toFixed(1)} (${(b.dps/a.dps*100-100).toFixed(1)}%)  적중 ${a.hits.toFixed(2)} → ${b.hits.toFixed(2)}`:`초당 피해 ${b.dps.toFixed(1)}  적중 ${b.hits.toFixed(2)}`)}}
  process.exit(bad?1:0)}
