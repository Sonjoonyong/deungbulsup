// 축복이 모두 오류 없이 돌아가는지, 짝 축복이 나오고 효과가 나는지: node pairs.js
const pg=require('./page.js');(async()=>{let bad=0;const ok=(n,v,x='')=>{if(!v)bad++;console.log(v?'OK  ':'FAIL',n,x)};await pg(async p=>{p.on('pageerror',e=>ok('오류 없음',false,e.message));
  const o=await p.evaluate(()=>{save.n.run=5;const out={};for(const k in BLESS)if(BLESS[k].two){me.bl={edge:1,ring:1,fox:1};for(const z of BLESS[k].two)me.bl[z]=1;let n=0;for(let i=0;i<60;i++)if(offer().includes(k))n++;me.bl={edge:1};let m=0;for(let i=0;i<60;i++)if(offer().includes(k))m++;out[k]=[n,m]}me.bl={};return out});
  ok('짝 축복은 둘을 가졌을 때만, 자주 나옴',Object.values(o).every(([n,m])=>n>10&&!m),JSON.stringify(o));
  await p.evaluate(()=>{R.d=5;goRoom('hunt')});await p.waitForTimeout(1500);
  const f=await p.evaluate(()=>{const r={},T=()=>alive()[0],F=()=>foes().find(z=>z.d===T()),q=T();q.max=1e6;me.x=q.x-40;me.y=ground(me.x);const hit=(n=10,ult)=>{const m=q.mine;for(let i=0;i<300;i++)wound(F(),n,me,0,ult);return(q.mine-m)/300};
    me.vx=0;me.bl={};const a=hit();me.bl={xRun:1};me.vx=200;r.run=hit()/a;me.vx=0;q.stun=now()+9;me.bl={};const d=hit();me.bl={gap:2};r.gap=hit()/d;q.stun=0;
    me.bl={xRoot:1};me.sh=0;me.hp=maxHp(me)-5;heal(me,35);r.root=me.sh;me.bl={};me.sh=0;
    me.bl={thorn:1,bark:1,xThorn:1};q.bindAt=-9;q.root=0;me.inv=0;const m=q.mine;hurt(me,10,q);r.thorn=[q.mine-m,q.root>now()];me.hp=maxHp(me);
    me.bl={haste:1,wick:1,xWick:1};me.ult=0;wound(F(),10,me);r.wick=me.ult;me.bl={hearth:2};bot.x=me.x;bot.y=me.y;me.inv=0;me.hp=100;me.sh=0;hurt(me,20);r.hearth=100-me.hp;me.bl={};return r});
  ok('달리는 칼날',f.run>1.18&&f.run<1.32,f.run);ok('틈새의 눈',f.gap>1.2&&f.gap<1.36,f.gap);ok('깊은 뿌리',f.root===30,f.root);ok('가시 갑옷',f.thorn[0]===36&&f.thorn[1],f.thorn);ok('꺼지지 않는 심지',f.wick>.8,f.wick);ok('모닥불 곁',f.hearth>13&&f.hearth<18,f.hearth);
  await p.evaluate(()=>{for(const k in BLESS)me.bl[k]=BLESS[k].m;me.mh=extraHp();me.inv=1e9;window.__h=setInterval(()=>{me.x=(alive()[0]||me).x-30;me.y=ground(me.x);for(const i of[0,1,2])cast(me,i)},120)});await p.waitForTimeout(6000);const s=await p.evaluate(()=>[me.sh>0,alive().length,Number.isFinite(tally.dmg)]);ok('모든 축복을 함께 써도 멀쩡함',s[0]&&s[2],s.join())},{vp:{width:844,height:390}});
  console.log(bad?`실패 ${bad}개`:'모두 OK');process.exit(bad?1:0)})()
