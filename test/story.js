// 이야기 흐름: 첫 장면, 건너뛰기, 떠나면 닫힘, 처음 깬 뒤 마지막 장면과 결과, 돌아온 등불지기. node story.js [캡처 폴더]
const out=process.argv[2];let bad=0;const ok=(n,v,x='')=>{if(!v)bad++;console.log(v?'OK':'FAIL',n,v?'':x)};
require('./page')(async p=>{const st=()=>p.evaluate(()=>({t:tale?.k,i:tale?.i,hid:$('tale').hidden,hud:getComputedStyle($('hud')).visibility,end:$('end').hidden})),w=ms=>p.waitForTimeout(ms),shot=n=>out&&p.screenshot({path:`${out}/${n}.png`});
  let s=await st();ok('처음 들어오면 첫 이야기',s.t==='pro'&&!s.hid&&s.hud==='hidden',JSON.stringify(s));
  for(let i=0;i<4;i++){await w(450);if((await st()).t)await p.click('#tale',{position:{x:300,y:200},timeout:2000}).catch(()=>{})}s=await st();ok('누르면 넘어가고 끝남',!s.t&&s.hid&&s.hud==='visible',JSON.stringify(s));
  await p.evaluate(()=>firstTale());s=await st();ok('두 번째부터는 안 나옴',!s.t);
  await p.evaluate(()=>playTale('pro'));await w(100);await p.click('#taleX');s=await st();ok('건너뛰기',!s.t&&s.hid);
  await p.evaluate(()=>playTale('pro'));await w(400);await p.keyboard.press('Space');s=await st();ok('자판으로 넘기기',s.i===1);await p.evaluate(()=>goRoom('hunt'));await w(300);s=await st();ok('판이 시작되면 닫힘',!s.t&&s.hid);
  for(const d of[7,15,63]){await p.evaluate(d=>{me.inv=1e9;R.d=d;me.picks=0;goRoom('boss')},d);await w(1000);await shot('boss'+d);for(let i=0;i<3;i++){await p.evaluate(()=>{for(const q of mobs)q.mine=1e7});await w(1000)}await shot('free'+d)}
  for(let i=0;i<40&&(await st()).t!=='end';i++)await w(500);s=await st();ok('처음 끝까지 깨면 마지막 이야기, 결과는 그다음',s.t==='end'&&s.end,JSON.stringify(s));await p.click('#taleX');for(let i=0;i<20&&!(await p.evaluate(()=>gala?.on&&gala.step>=0));i++)await w(250);ok('이야기가 끝나면 시상식',await p.evaluate(()=>!tale&&gala?.on&&$('end').hidden));await p.click('#galaX');await w(500);s=await st();ok('시상식을 건너뛰면 결과',!s.end&&!s.t);await shot('end');
  const h=await p.evaluate(()=>[homes().length,save.wins,new Set(homes().map(q=>q.at)).size]);ok('이긴 보스 셋이 큰 나무에 삶',h[0]===3&&h[1]===1&&h[2]===3,h.join());
  const n=await p.evaluate(()=>{$('end').hidden=true;$('giftB').click();showPage('tale');return[document.querySelectorAll('.lore > div').length,document.querySelectorAll('.replay')[0].children.length,Object.keys(LORE).length+bookOrder().length]});ok('수첩의 이야기 쪽',n[0]===n[2]&&n[1]===2,n.join());
  console.log(bad?`실패 ${bad}`:'모두 OK')},{vp:{width:844,height:390}});
