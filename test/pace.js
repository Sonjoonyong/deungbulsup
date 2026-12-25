// 쉬지 않고 쓰는 양 줄이기(js/pace.js): 언제 60장이고 언제 30장인지, 절전, 오래 했을 때. 브라우저 없이 5초: node test/pace.js
const stage=require('./stage'),{rngOf}=require('./fast');let bad=0;const ok=(n,v)=>{if(!v)bad++;console.log(v?'OK':'FAIL',n)};
const make=(o={})=>{const w=stage({w:844,h:390,dpr:3,touch:1,random:rngOf(7),...o});w.run('{const D=draw,T=drawTitle;window.__n=0;draw=(...a)=>{window.__n++;D(...a)};drawTitle=(...a)=>{window.__n++;T(...a)}}');return w};
/* sec초 동안 초당 몇 장 그렸는지 */
const fps=(w,sec=2,ms=1000/60)=>{const a=w.win.__n;w.go(sec,ms);return Math.round((w.win.__n-a)/sec)};
const near=(v,x)=>Math.abs(v-x)<=1.5;
{const w=make();w.doc.getElementById('skip').click();w.go(2);const v=fps(w);ok(`시작 화면은 초당 30장 (${v})`,near(v,30))}
{const w=make();w.join({});w.run('me.x=300');w.go(5);let v=fps(w);ok(`가만히 서 있으면 30장 (${v})`,near(v,30));
  w.run('K.r=1');const a=w.win.__n;w.step(1000/60);w.step(1000/60);ok('움직이면 바로 그림',w.win.__n-a===2);v=fps(w,1);ok(`걷는 동안 60장 (${v})`,near(v,60));w.run('letGo()');w.go(3);
  w.run('use(1)');v=fps(w,.4);ok(`기술을 쓰면 60장 (${v})`,v>=55);w.go(4);v=fps(w,1);ok(`다시 쉬면 30장 (${v})`,near(v,30));
  w.run("R.d=2;goRoom('hunt');me.picks=0;me.offer=null");w.go(3);w.run("me.inv=1e9;me.picks=0;me.offer=null;document.getElementById('bless').hidden=true");v=fps(w);ok(`적이 있으면 가만히 있어도 60장 (${v}, 적 ${w.run('alive().length')})`,near(v,60));
  v=fps(w,2,1000/120);ok(`120장 휴대폰에서 60장 (${v})`,near(v,60));
  /* 사파리는 시각을 1000분의 1초로 잘라서 줘요 */
  {const a=w.win.__n;let e=0;for(let i=0;i<240;i++){e+=1000/120;const s=Math.floor(e);e-=s;w.step(s)}v=(w.win.__n-a)/2;ok(`시각이 거칠어도 60장 (${v})`,near(v,60))}
  v=fps(w,2,1000/30);ok(`휴대폰의 절전 모드에서 30장 (${v})`,near(v,30))}
{const w=make();w.join({});w.run('me.x=300');w.go(5);w.run('menu(true)');let v=fps(w,1);ok(`메뉴에서 30장 (${v})`,near(v,30));
  const q=()=>w.run('[quality,trim,saver]').join();w.doc.getElementById('ecoB').click();ok('절전을 켜면 옅게, 한 단계 작게: '+q(),q()==='0.82,2,true'&&w.store.dbs_eco==='1');w.run('menu(false);K.r=1');v=fps(w,2);ok(`절전이면 걸어도 30장 (${v})`,near(v,30));w.go(40);ok('절전은 저절로 풀리지 않음',q()==='0.82,2,true');
  w.doc.getElementById('ecoB').click();ok('끄면 처음처럼: '+q(),q()==='1,0,false');
  const z=make({store:{dbs_eco:'1'}});ok('다음에 열어도 절전',z.run('saver&&trim===2'))}
{const w=make();w.join({});w.run('pace1.hot=PACE.hot+1');w.go(1);const q=()=>w.run('[quality,trim]').join();ok('오래 하면 한 단계 가볍게: '+q(),q()==='0.82,1');w.go(30);ok('바로 되돌리지 않음',q()==='0.82,1');w.run('pace1.hot=PACE.cool-1');w.go(1);ok('식으면 처음처럼: '+q(),q()==='1,0')}
{const w=make({touch:0});w.join({});w.go(5);const v=fps(w);ok(`컴퓨터는 그대로 60장 (${v})`,near(v,60))}
/* 그리는 횟수를 줄여도 셈은 같아야 해요 */
{const walk=store=>{const w=make({store,random:()=>.5});w.join({});w.run('me.x=600');w.go(2);for(let i=0;i<600;i++){w.run(`K.r=${+(i%240<120)};K.l=${+(i%240>=120)};if(${i}%50===9)K.jp=true;if(${i}%70===3)use(1)`);w.step(1000/60)}if(w.errs[0])console.log(w.errs[0]);return w.run('[me.x,me.y,me.vx,golemHp()].map(v=>v.toFixed(3)).join()')};const a=walk({}),b=walk({dbs_eco:'1'});ok(`절전이어도 움직임은 같음 (${a})`,a===b)}
process.exit(bad?1:0);
