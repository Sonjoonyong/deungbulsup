// 구르기: 무적, 딱 맞게 피하기의 보상과 쿨타임, 약한 공격과 미리 구른 것은 셈하지 않기, 키와 버튼
let bad=0;const ok=(n,v,x='')=>{if(!v)bad++;console.log(v?'OK  ':'FAIL',n,x===''?'':JSON.stringify(x))};
require('./page')(async p=>{await p.evaluate(()=>{window.__solo=1;tipped=TIPS.map(q=>q.k);save.n.t_pro=1;try{stopTale()}catch{};bot=null;enterRoom([R.ep+1,77,2,'hunt',1,0,0],true);mobs.length=0;R.clear=0;const q=addMob(1,'moss',me.x+900);q.next=1e9;q.max=9e5;me.inv=0;me.hp=maxHp(me)});await p.waitForTimeout(300);
  const run=(wait,n=30)=>p.evaluate(async([wait,n])=>{const q=mobs[0],w=ms=>new Promise(r=>setTimeout(r,ms));me.rollT=0;me.inv=0;me.dash=0;me.ult=0;q.prey=0;me.cd=[0,now()+9,now()+9];me.x=1000;me.y=ground(1000);me.hp=maxHp(me);const h=me.hp,j=tally.just|0,x=me.x,c=me.cd[1];K.r=1;const did=roll();await w(wait);const gone=now()-me.rollAt;hurt(me,n,q);hurt(me,n,q);const out={did,lost:h-me.hp,just:(tally.just|0)-j,ult:Math.round(me.ult),prey:q.prey>now(),cd:Math.round((c-me.cd[1])*10)/10,left:rollLeft(),gone};K.r=0;await w(400);out.far=Math.round(me.x-x);return out},[wait,n]);
  let r=await run(60);ok('닿는 순간에 구르면 안 다치고 보상 한 번',r.did&&r.lost===0&&r.just===1,r);ok('궁극기, 약해진 적, 쿨타임 줄기',r.ult>=7&&r.prey&&r.cd===.6,r);ok('구르기가 곧 돌아옴',r.left<=.36,r.left);ok('200걸음 넘게 움직임',r.far>180&&r.far<520,r.far);
  r=await run(420);ok('너무 일찍 구르면 다침',r.lost>0&&r.just===0,r);ok('쿨타임이 그대로 남음',r.left>.8,r.left);
  r=await run(60,2);ok('약한 공격은 셈하지 않음',r.just===0,r);
  r=await p.evaluate(()=>{me.rollT=0;me.dash=0;const a=roll(),b=roll();me.dash=0;me.rollT=0;me.down=3;const c=roll();me.down=0;return[a,b,c]});ok('쿨타임 동안과 쓰러졌을 때는 못 구름',r[0]&&!r[1]&&!r[2],r);
  await p.evaluate(()=>{me.rollT=0;me.dash=0;tally.rolls=0});await p.keyboard.press('Shift');r=await p.evaluate(()=>tally.rolls);ok('Shift로 구름',r===1,r);
  await p.waitForTimeout(400);await p.evaluate(()=>{me.rollT=0;me.dash=0});const b=await p.locator('#a3').boundingBox();await p.mouse.move(b.x+b.width/2,b.y+b.height/2);await p.mouse.down();await p.mouse.up();r=await p.evaluate(()=>tally.rolls);ok('버튼으로 구름',r===2,r);
  r=await p.evaluate(()=>{const q=addMob(2,'oldroot',me.x+500);q.next=1e9;const g=q.grit||0;me.rollT=0;me.dash=0;me.inv=0;roll();hurt(me,30,q);return[g,q.grit]});ok('보스는 틈이 벌어짐',r[1]>r[0],r);
  console.log(bad?bad+'개 실패':'모두 OK')},{r:'guard'}).then(()=>process.exit(bad?1:0));
