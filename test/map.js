// 모험 지도: 자리 셈, 여닫기, 새 지역과 체크포인트의 띠. 브라우저 없이 10초쯤: node map.js
const stage=require('./stage');let bad=0;const ok=(n,v,x='')=>{if(!v)bad++;console.log(v?'OK  ':'FAIL',n,x)};
const w=stage({w:844,h:390,touch:0});w.join({r:'hunter'});w.go(1);const r=w.run,enter=(d,k='hunt',more='')=>{r(`enterRoom([R.ep+1,77,${d},'${k}',1,0,0,1${more}],true);me.inv=1e9;mobs.length=0;0`)};
/* 휴대폰부터 큰 화면까지 점 64개가 화면 안에 있고 서로 겹치지 않는지 */
for(const[W,H]of[[568,320],[667,331],[844,390],[1280,720],[1920,1080]]){const P=r(`atlasPlan(${W},${H},77)`),S=P.spots;let gap=1e9;S.forEach((p,i)=>{if(i&&Math.abs(S[i-1].y-p.y)<40)gap=Math.min(gap,Math.hypot(p.x-S[i-1].x,p.y-S[i-1].y))});
  ok(`${W}x${H} 점 자리`,S.length===64&&S.every((p,i)=>p.d===i+1&&p.x>8&&p.x<W-8&&p.y>P.head&&p.y<H-P.foot)&&gap>P.u*4.1*2+3,`가장 좁은 사이 ${gap.toFixed(1)}`)}
ok('오늘의 숲은 한 줄 24개',r('(()=>{const P=atlasPlan(844,390,DAY0+today());return P.rows===1&&P.spots.length===24})()'));
ok('돌아갈 방은 늘 같은 지역의 앞',r('Array.from({length:64},(_,i)=>i+1).every(d=>{const b=mapBack(d);return b>=1&&b<=d&&partOf(b)===partOf(d)})'));
w.key('KeyM');ok('야영지에서는 안 열려요',!r('atlasOn')&&r('mapB.hidden'));
enter(1);w.go(.3);ok('첫 방: 버튼과 지역 띠',!r('mapB.hidden')&&r("trip.kind==='zone'&&trek.classList.contains('on')"));enter(2);w.go(.3);ok('띠가 뜬 채 다음 방으로 가면 바로 사라져요',!r("trek.classList.contains('on')"));enter(9);w.go(5);ok('띠는 저절로 사라져요',!r("trek.classList.contains('on')"));
enter(10);w.go(.3);ok('같은 지역의 다음 방은 조용히',!r("trek.classList.contains('on')"));
w.key('KeyM');w.go(.2);ok('M으로 열려요',r("atlasOn&&!atlas.hidden"));const x0=r('me.x');w.key('ArrowRight');w.go(.5);w.key('ArrowRight','keyup');ok('열어 둔 채 움직일 수 있어요',r('me.x')>x0+20);
w.key('Escape');ok('Esc로 닫혀요',!r('atlasOn')); // 메뉴가 함께 뜨지 않는 것은 진짜 브라우저에서만 볼 수 있어요
w.key('KeyM');w.go(.2);r('me.hurtT=now()+.01;0');w.go(.2);ok('맞으면 닫혀요',!r('atlasOn'));
w.key('KeyM');w.go(.1);enter(17);w.go(.3);ok('방이 바뀌면 닫히고 새 지역의 띠',!r('atlasOn')&&r("trip.kind==='zone'&&trip.b===17"));w.go(5);
enter(23);w.go(.3);r('me.inv=1e9;relight();mobs.length=0;0');w.go(.3);const back=r('R.d');ok('모두 쓰러지면 돌아가는 띠',r("trip.kind==='back'&&trip.a===23")&&back===r('trip.b')&&(r("typeof checkOf==='function'")?back===21:back===23),`23 → ${back}`);w.go(5);
enter(back);w.go(.3);ok('번호가 그대로인 방(숨은 방)은 조용히',!r("trek.classList.contains('on')"));
r("goRoom('camp',1);0");w.go(.3);ok('큰 나무로 돌아오면 버튼이 숨어요',r('mapB.hidden&&!atlasOn'));
w.go(12);ok('조용할 때 지역 그림을 모두 그려 둬요',r('Object.keys(views).length')===8);ok('오류 없음',!w.errs.length,w.errs[0]?.message||'');
process.exit(bad?1:0);
