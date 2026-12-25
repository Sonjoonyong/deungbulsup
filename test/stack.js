// 힘을 겹쳤을 때 몇 배가 되는지: 브라우저 없이 node stack.js [폴더=다른 판] → JSON 한 줄. 아무것도 없을 때를 1로 놓고 보스 하나를 때린 평균이에요
const path=require('path'),root=process.argv[2]||path.join(__dirname,'..');let s=7;const w=require(path.join(root,'test/stage.js'))({random:()=>(s=s*16807%2147483647)/2147483647});
w.go(.2);w.join({r:'hunter',name:'a'});w.go(.3);w.run('window.__solo=1;draw=drawTitle=warmTick=()=>{}');
const out=w.run(`(()=>{const res={};enterRoom([R.ep+1,777,40,'boss',5,0,0],true);
 const reset=()=>{me.bl={};me.rel={};me.pw={};me.mix={};quizLive=()=>window.__qz||[];window.__qz=[];me.fury=0;me.cheer=0;me.starT=0;me.star=0;me.brink=0;me.stompT=0;me.hp=maxHp(me);me.vx=0;me.focus=null;me.hits=0;me.sevens=0;tally.lost=0;TL.p=[0,0,0,0];S.others.clear();mobs.length=0;pwLeft.flowers.length=pwLeft.shades.length=0;
   const q=addMob(1,'oldroot',1400,0);q.max=1e9;q.awake=true;q.next=1e9;R.at=now()-6;for(const u of['t','h'])S.others.set(u,{...body(900,{u,r:u==='t'?'guard':'herb',c:1,name:u}),at:Infinity,ep:R.ep,keys:{}});return q};
 const N=2000,avg=(set,ult)=>{const q=reset();set?.(q);const a=tally.dmg;for(let i=0;i<N;i++){me.hp=me.__low?maxHp(me)*.4:maxHp(me);wound({d:q,x:q.x,y:q.y,w:q.w,h:q.h},100,me,0,ult)}me.__low=0;return(tally.dmg-a)/N};
 const base=avg(),T={};const put=(n,f)=>{try{T[n]=+(avg(f)/base).toFixed(2)}catch(e){T[n]='오류 '+e.message}};
 const far=1e12,stun=q=>{q.stun=far},cheer=()=>{me.cheer=far},prey=q=>{q.prey=far},duo=q=>{q.who={t:far};q.duoAt=far},lamp=()=>{TL.p=[120,0,0,0];R.at=now()-17},atk=()=>{me.bl.edge=3;me.bl.crit=3},gap=()=>{me.bl.gap=3};
 const mix=(...L)=>{for(const k of L)me.bl[k]=1};
 const qz=(...K)=>{window.__qz=K.map(k=>QFX.findIndex(q=>q.k===k))};
 put('퀴즈 공격력만',()=>qz('pow'));put('퀴즈 공격력 벌만',()=>qz('weak'));put('공격 축복+퀴즈 공격력',()=>{atk();qz('pow')});put('공격 축복+퀴즈 공격력 벌',()=>{atk();qz('weak')});put('기절+틈새+공격 축복+응원+표식+함께+큰 등불+노래+퀴즈 공격력',q=>{stun(q);gap();atk();cheer();prey(q);duo(q);lamp();me.star=far;qz('pow')});
 put('융합(겹친 칼날, 피로 벼린 날)+공격 축복',()=>{atk();mix('mix00','mix03')});
 put('기절만',stun);put('공격 축복 셋(공명)',atk);put('기절+틈새의 눈',q=>{stun(q);gap()});
 put('융합+공격 축복+응원+표식+기절',q=>{atk();mix('mix00','mix03');cheer();prey(q);stun(q)});
 put('기절+틈새+응원+표식+함께',q=>{stun(q);gap();cheer();prey(q);duo(q)});
 put('기절+틈새+응원+표식+함께+큰 등불',q=>{stun(q);gap();cheer();prey(q);duo(q);lamp()});
 put('위 전부+공격 축복+주인공의 노래',q=>{stun(q);gap();atk();cheer();prey(q);duo(q);lamp();me.star=far});
 put('응원+표식+별빛+함께+큰 등불',q=>{cheer();prey(q);duo(q);lamp();me.starT=far});
 put('맹세 셋(유리 심장, 한 줄기 숨, 벼랑 끝)',()=>{me.bl.oGlass=3;me.bl.oBreath=1;me.brink=far});
 put('맹세 셋+유물 셋',q=>{me.bl.oGlass=3;me.bl.oBreath=1;me.brink=far;me.rel={step:1,alone:1,dusk:1};me.stompT=far;q.f=1;q.x=1400;me.x=800;});
 put('금빛(재, 외줄, 네잎, 주사위, 일곱)',()=>{Object.assign(me.bl,{yAsh:3,yRope:3,yClover:3,yDie:3,ySeven:3});tally.lost=20;me.__low=1});
 put('금빛+공격 축복+기절+응원',q=>{Object.assign(me.bl,{yAsh:3,yRope:3,yClover:3,yDie:3,ySeven:3});tally.lost=20;me.__low=1;atk();stun(q);cheer()});
 put('달리는 칼날+공격 축복+응원',()=>{atk();me.bl.xRun=1;me.vx=300;cheer()});
 res.dmg=T;
 /* 폭발: 1초 안에 보스 하나에게 들어간 덤 피해 */
 const boom=L=>{const q=reset();me.pw={a:1,b:1,c:1,d:1,e:1,f:1,g:1};const a=tally.dmg;for(const n of L)harm(q,n,'#fff');return tally.dmg-a};
 res.boom={'불씨 여덟 개 한꺼번에':boom([pwN(20*8*1.5)]),'불씨+얼음 깨기+칼끝 폭발+벼락':boom([600,pwN(95),pwN(75),pwN(130)])};
 const chain=()=>{reset();mobs.length=0;me.bl.blast=3;TL.p=[55,0,0,0];for(let i=0;i<8;i++){const q=addMob(10+i,'shroom',1200+i*90,0);q.max=60;q.awake=true;q.next=1e9;q.stun=1e9}const a=tally.dmg;wound({d:mobs[0],x:mobs[0].x,y:mobs[0].y,w:20,h:40},100,me,0);return a};
 window.__c0=chain();
 /* 막기, 쿨타임, 궁극기 */
 window.__res=res;return 1})()`);w.go(3);
const res=w.run(`(()=>{const res=window.__res;res.boom['터지는 꽃가루: 하나를 쓰러뜨려 여덟 마리']=Math.round(tally.dmg-window.__c0)+' 피해, '+alive().length+'마리 남음';
 const qz=(...K)=>{window.__qz=K.map(k=>QFX.findIndex(q=>q.k===k))};const take=f=>{qz();me.bl={};me.armor=me.giant=me.star=me.bond=0;TL.p=[0,0,0,0];f?.();me.down=0;me.inv=0;me.sh=0;me.hp=1e6;const m=maxHp;const a=me.hp;const c=cap2;hurt(me,40,null);return a-me.hp};
 const b=take(),far=1e12,g=(n,f)=>res.guard[n]=+(take(f)/b).toFixed(2);res.guard={};
 g('돌갑옷',()=>{me.armor=far});g('돌갑옷+나무껍질+무거운 갑옷+등불',()=>{me.armor=far;me.bl.bark=3;me.bl.oHeavy=2;TL.p=[0,0,120,0]});g('위 전부+거인+잇는 노래',()=>{me.armor=far;me.bl.bark=3;me.bl.oHeavy=2;TL.p=[0,0,120,0];me.giant=me.bond=far});g('퀴즈 받는 피해',()=>qz('guard'));g('돌갑옷+나무껍질+무거운 갑옷+등불+퀴즈',()=>{me.armor=far;me.bl.bark=3;me.bl.oHeavy=2;TL.p=[0,0,120,0];qz('guard')});
 const cd=f=>{qz();me.bl={};f?.();me.cd[2]=0;me.vr={1:1,2:1};me.down=0;const t=now();cast(me,2);return me.cd[2]-t};me.armor=me.giant=me.star=me.bond=0;const c0=cd();res.cool={'맑은 샘 셋+성급한 손 셋':+(cd(()=>{me.bl.clear=3;me.bl.oHurry=3})/c0).toFixed(2),'퀴즈 쿨타임':+(cd(()=>qz('quick'))/c0).toFixed(2),'셋 다':+(cd(()=>{me.bl.clear=3;me.bl.oHurry=3;qz('quick')})/c0).toFixed(2)};
 const ul=f=>{qz();me.bl={};TL.p=[0,0,0,0];f?.();me.ult=0;charge(me,1);return me.ult};const u0=ul();res.ult={'심지 셋+마른 샘 둘+등불 다섯':+(ul(()=>{me.bl.wick=3;me.bl.oDry=2;TL.p=[0,0,0,120]})/u0).toFixed(2),'퀴즈 궁극기':+(ul(()=>qz('flame'))/u0).toFixed(2),'모두':+(ul(()=>{me.bl.wick=3;me.bl.oDry=2;TL.p=[0,0,0,120];qz('flame')})/u0).toFixed(2)};return JSON.stringify(res)})()`);
console.log(res);if(w.errs.length)console.log('오류',w.errs[0]?.stack||w.errs[0]);
