/* ===== 도전 과제와 꾸미기: 판이 끝나도 남아서 다음 판의 목표가 되는 것 =====
   셈은 save.n에 쌓이고, 다 채우면 빛조각과 함께 머리 장식(hat)이나 새 축복이 열려요. 모두 내 브라우저에만 남아요. */
const HATS=[{n:'새싹 등'},{n:'들꽃'},{n:'별 조각'},{n:'초승달'},{n:'잎사귀 뿔'},{n:'나비'},{n:'부엉이 깃'},{n:'여섯 빛 고리'},{n:'숲의 왕관'},{n:'검은 불꽃'}];
const cnt=k=>+save.n[k]||0,formCount=()=>Object.keys(save.n).filter(k=>k.startsWith('v_')).length,jobCount=k=>Object.keys(JOBS).filter(r=>save.job[r]?.[k]).length,bossCount=()=>Object.values(BOSSES).flat().filter(k=>cnt('b_'+k)).length;
/* c=채울 수, at=지금까지 채운 수, l=받는 빛조각, hat=열리는 장식. 축복은 bless.js의 lock에 적혀 있어요 */
const FEATS={
  first:{n:'첫 번째 등불',d:'보스를 하나 쓰러뜨려요',c:1,at:bossCount,l:20,hat:1},
  kill1:{n:'숲지기',d:'적을 200마리 쓰러뜨려요',c:200,at:()=>cnt('kill'),l:30,hat:4},
  gold:{n:'반짝이는 것',d:'금빛 통통이를 3번 잡아요',c:3,at:()=>cnt('gold'),l:30},
  altar:{n:'겁 없는 손',d:'그림자 제단을 3번 깨워 이겨요',c:3,at:()=>cnt('altar'),l:30},
  help:{n:'곁에 있을게',d:'쓰러진 아군을 10번 일으켜요',c:10,at:()=>cnt('help'),l:30,hat:5},
  reso:{n:'두 겹의 울림',d:'한 판에서 공명을 2가지 켜요',c:2,at:()=>cnt('reso'),l:30},
  clean:{n:'스치지도 않게',d:'보스 방에서 한 번도 맞지 않고 이겨요',c:1,at:()=>cnt('clean'),l:50,hat:3},
  win:{n:'돌아온 불',d:'끝까지 깨요',c:1,at:()=>save.wins,l:50,hat:8},
  boss6:{n:'숲의 주인들',d:'서로 다른 보스를 여덟 쓰러뜨려요',c:8,at:bossCount,l:60,hat:6},
  jobs:{n:'여섯 빛',d:'여섯 직업으로 한 번씩 보스를 쓰러뜨려요',c:6,at:()=>jobCount('boss'),l:60,hat:7},
  party:{n:'함께라면',d:'친구와 함께 끝까지 깨요',c:1,at:()=>cnt('party'),l:60},
  just:{n:'한 뼘 차이',d:'공격을 딱 맞게 50번 피해요',c:50,at:()=>cnt('just'),l:60},
  safe:{n:'꺼지지 않는 불',d:'한 번도 쓰러지지 않고 끝까지 깨요',c:1,at:()=>cnt('safe'),l:60,hat:2},
  fast:{n:'달리는 등불',d:'70분 안에 긴 숲을 끝까지 깨요',c:1,at:()=>cnt('fast'),l:60},
  link1:{n:'손발이 척척',d:'다른 사람과 기술을 50번 이어요',c:50,at:()=>cnt('link'),l:40},
  duet:{n:'하나 된 빛',d:'합동 궁극기를 3번 터뜨려요',c:3,at:()=>cnt('duet'),l:50},
  pair:{n:'둘이 만나면',d:'짝 축복을 5번 받아요',c:5,at:()=>cnt('pair'),l:50},
  broke:{n:'틈을 노리는 눈',d:'보스를 20번 무너뜨려요',c:20,at:()=>cnt('broke'),l:50},
  bet:{n:'도깨비 친구',d:'내기에서 10번 이겨요',c:10,at:()=>cnt('bet'),l:40},
  bet3:{n:'세 번의 배짱',d:'멈추지 않고 걸어 축복 셋을 쌓아요',c:1,at:()=>cnt('bet3'),l:80},
  dare:{n:'솜씨로 이기기',d:'솜씨 내기에서 3번 이겨요',c:3,at:()=>cnt('dare'),l:50},
  oath:{n:'가벼운 목숨',d:'맹세를 5단계 넘게 지닌 채 끝까지 깨요',c:1,at:()=>cnt('oath'),l:120},
  forms1:{n:'다른 길로',d:'기술 변형 6가지를 써 봐요',c:6,at:formCount,l:40},
  forms2:{n:'모든 길로',d:'기술 변형 24가지를 모두 써 봐요',c:24,at:formCount,l:150},
  kill2:{n:'숲의 전설',d:'적을 1500마리 쓰러뜨려요',c:1500,at:()=>cnt('kill'),l:100},
  jobwin:{n:'모두의 등불',d:'여섯 직업으로 한 번씩 끝까지 깨요',c:6,at:()=>jobCount('win'),l:150},
  deep3:{n:'더 깊은 곳',d:'숲의 깊이 3을 깨요',c:3,at:()=>cnt('deep'),l:100,hat:9},
  day3:{n:'아침마다 숲으로',d:'서로 다른 날 오늘의 숲을 세 번 떠나요',c:3,at:()=>save.day.n,l:60},
  day10:{n:'숲의 달력',d:'서로 다른 날 오늘의 숲을 열 번 떠나요',c:10,at:()=>save.day.n,l:200},
  deep6:{n:'가장 깊은 곳',d:'숲의 깊이 6을 깨요',c:6,at:()=>cnt('deep'),l:300}};
const featLocks=k=>Object.values(BLESS).filter(q=>q.lock===k);
const prize=k=>[`빛조각 ${FEATS[k].l}`,...(FEATS[k].hat?[`장식 '${HATS[FEATS[k].hat].n}'`]:[]),...featLocks(k).map(q=>`새 축복 '${q.n}'`)].join(', ');
const hatOpen=i=>!i||Object.entries(FEATS).some(([k,q])=>q.hat===i&&save.feats[k]);
let news=[]; // 이번 판에서 새로 이룬 것
function gain(k,n=1){save.n[k]=cnt(k)+n;checkFeats()}
function gainMax(k,v){if(v>cnt(k)){save.n[k]=v;checkFeats()}}
function checkFeats(){for(const k in FEATS){const q=FEATS[k];if(save.feats[k]||q.at()<q.c)continue;save.feats[k]=1;save.light+=q.l;news.push(k);const i=news.length;soon((R.k==='boss'?3.4:.2)+(i%4)*.5,()=>{toast(`도전 과제 달성: ${q.n} · ${prize(k)}`);if(me.in){[0,2,4,5].forEach((n,j)=>soon(j*.08,()=>chime(n,.8)));ring(me.x,me.y-36,150,'#ffd569',.8,7)}})}keep()}
/* 판이 끝날 때 한꺼번에 셈해요 */
function runFeats(end,d,sec,len=lastOf(tally.seed)){
  const j=save.job[me.r]??={};j.run=(j.run|0)+1;j.best=Math.max(j.best|0,end===2?len:d);cntAdd('run');
  if(end===2){j.win=(j.win|0)+1;j.fast=Math.min(j.fast||1e9,Math.round(sec));if(tally.pals)cntAdd('party');if(!tally.downs)cntAdd('safe');if(tally.oath>=5)cntAdd('oath');if(sec<4200&&!dayOf(tally.seed))cntAdd('fast');save.n.deep=Math.max(cnt('deep'),R.t0)}
  checkFeats()}
const cntAdd=k=>{save.n[k]=cnt(k)+1};
function bossFeats(){const b=bossOf(R.d),j=save.job[me.r]??={};j.boss=(j.boss|0)+1;cntAdd('b_'+b);if(!tally.hitHere&&me.in)cntAdd('clean');if([...S.others.values()].some(o=>o.r&&o.ep===R.ep))tally.pals=1;checkFeats()}
/* 아직 못 이룬 것 가운데 가장 가까운 것 */
const nextFeats=n=>Object.keys(FEATS).filter(k=>!save.feats[k]).sort((a,b)=>FEATS[b].at()/FEATS[b].c-FEATS[a].at()/FEATS[a].c).slice(0,n);
const featRow=k=>{const q=FEATS[k],v=Math.min(q.c,q.at()),ok=save.feats[k];return`<div class="${ok?'ok':''}"><b>${q.n}</b><u>${ok?'이뤘어요':q.c>1?`${v}/${q.c}`:''}</u><span>${q.d}</span><i>${prize(k)}</i>${q.c>1&&!ok?`<s style="--p:${v/q.c}"></s>`:''}</div>`};
function endFeats(){const A=news.map(featRow),B=nextFeats(2).map(featRow);$('endF').innerHTML=(A.length?`<h3>새로 이룬 도전 과제</h3><div class="feats">${A.join('')}</div>`:'')+(B.length?`<h3>다음 목표</h3><div class="feats">${B.join('')}</div>`:'');news=[]}
/* 수첩: 나무의 선물 창의 다섯 쪽 */
let page='gift';
function showPage(k=page){page=k;for(const b of $('tabs').children){b.setAttribute('aria-pressed',b.dataset.k===k);$('p_'+b.dataset.k).hidden=b.dataset.k!==k}
  if(k==='gift')showGifts();
  if(k==='feat')$('p_feat').innerHTML=`<p>${Object.keys(FEATS).filter(k=>save.feats[k]).length}/${Object.keys(FEATS).length}개를 이뤘어요.</p><div class="feats">${Object.keys(FEATS).sort((a,b)=>(save.feats[a]|0)-(save.feats[b]|0)).map(featRow).join('')}</div>`;
  if(k==='hat'){const box=document.createElement('div');box.className='hats';HATS.forEach((h,i)=>{const open=hatOpen(i),b=document.createElement('button'),c=mk(180,200),q=c.getContext('2d');b.type='button';b.disabled=!open;b.setAttribute('aria-pressed',(save.hat|0)===i);q.translate(86,186);q.scale(1.5,1.5);hero(q,{r:me.r,c:me.c,vx:0,vy:0,f:1,g:true,seed:1,hat:i},.5);
      const f=Object.values(FEATS).find(q=>q.hat===i);b.append(c,Object.assign(document.createElement('b'),{textContent:h.n}),Object.assign(document.createElement('span'),{textContent:open?(save.hat|0)===i?'달고 있어요':'누르면 달아요':f.d}));b.onclick=()=>{save.hat=me.hat=i;keep();me.acted=1;chime(4);showPage()};box.append(b)});
    $('p_hat').replaceChildren(Object.assign(document.createElement('p'),{textContent:'도전 과제를 이루면 머리 장식이 열려요. 친구 화면에도 보여요.'}),box)}
  if(k==='tale')talePage();
  if(k==='log')$('p_log').innerHTML=`<p>지금까지 ${cnt('run')}번 떠나 ${save.wins}번 끝까지 깼어요.</p><div class="logs"><div><b>직업</b><i>떠난 판</i><i>깬 판</i><i>가장 멀리</i><i>가장 빨리</i></div>${Object.keys(JOBS).map(r=>{const j=save.job[r]||{};return`<div><b>${JOBS[r].n}</b><span>${j.run|0}</span><span>${j.win|0}</span><span>${j.best?`${partOf(j.best)}-${stepOf(j.best)}`:'-'}</span><span>${j.fast?`${j.fast/60|0}분 ${j.fast%60}초`:'-'}</span></div>`}).join('')}</div><h3>쓰러뜨린 보스</h3><p>${Object.values(BOSSES).flat().map(b=>cnt('b_'+b)?`${MOBS[b].n} ${cnt('b_'+b)}번`:'아직 못 만난 보스').join(' · ')}</p>`;if(k==='log')$('p_log').append(carryBox())}
for(const b of $('tabs').children)b.onclick=()=>showPage(b.dataset.k);
me.hat=hatOpen(save.hat|0)?save.hat|0:0;
/* 머리 장식: (x, y)는 새싹 끝, 머리는 (4, -64) 근처 */
function drawHat(g,k,x,y,c,t){
  const star=(r,r2,n=5)=>{let s='';for(let i=0;i<n*2;i++){const a=i*Math.PI/n-1.57,v=i%2?r2:r;s+=(i?'L':'M')+(Math.cos(a)*v).toFixed(1)+' '+(Math.sin(a)*v).toFixed(1)}return s+'Z'};
  g.save();
  if(k===1){g.translate(x,y);for(let i=0;i<6;i++){g.save();g.rotate(i*TAU/6+.2);oval(g,0,-8,4.6,6.4,i%2?'#ffb7c5':'#ffd9e2');g.restore()}oval(g,0,0,4.6,4.6,'#ffe08a')}
  if(k===2){g.translate(x,y);g.rotate(Math.sin(t*1.4)*.15);path(g,star(14,6),'#ffe98a','#fffbe0',1.8);path(g,star(6,2.6),'#ffffff')}
  if(k===3){g.translate(x,y-3);g.rotate(-.35);path(g,'M5 -14A14 14 0 1 0 12 7A11 11 0 1 1 5 -14Z','#fff2c4','#ffffff',1.4);oval(g,11,-5,2,2,'#ffffff')}
  if(k===4)for(const s of[-1,1]){g.save();g.translate(3+s*9,-63);g.scale(s,1);path(g,'M0 2Q4 -14 16 -20M7 -9Q14 -8 19 -11M11 -15Q10 -22 14 -27',null,'#8a623a',3.4);for(const[a,b,r]of[[18,-22,.5],[21,-11,1.1],[14,-29,-.2]]){g.save();g.translate(a,b);g.rotate(r);oval(g,0,-3,3.4,6,'#9cf0a0');g.restore()}g.restore()}
  if(k===5){g.translate(x,y-2);const w=.55+.45*Math.abs(Math.sin(t*5));for(const s of[-1,1]){g.save();g.scale(s*w,1);path(g,'M1 0C6 -16 20 -16 18 -4C17 2 8 4 1 1C10 4 13 11 8 13C4 14 1 8 1 2Z','#8fd8ff','#e6faff',1.3);oval(g,12,-7,2.6,2.6,'#ffffff');g.restore()}oval(g,0,1,1.8,7,'#26425c')}
  if(k===6)for(const[a,h,c1]of[[-.75,27,'#6d5aa0'],[-.35,33,'#a48fd6'],[.05,26,'#6d5aa0']]){g.save();g.translate(-3,-62);g.rotate(a);path(g,`M0 0C-7 ${-h*.4} -6 ${-h*.8} 0 ${-h}C6 ${-h*.8} 7 ${-h*.4} 0 0Z`,c1,'#e4d8ff',1.3);path(g,`M0 0V${-h*.85}`,null,'#2c2146',1.2);g.restore()}
  if(k===7){g.translate(4,-82);for(let i=0;i<6;i++){const a=t*1.2+i*TAU/6;oval(g,Math.cos(a)*21,Math.sin(a)*6,4+Math.sin(a),4+Math.sin(a),COLORS[i])}}
  if(k===8){g.translate(4,-62);path(g,'M-15 2L-18 -16L-8 -8L0 -22L8 -8L18 -16L15 2Q0 7 -15 2Z','#ffd569','#7d5418',1.6);for(const[a,b,v]of[[-18,-17,'#97fadf'],[0,-23,'#ff9477'],[18,-17,'#d0acff']])oval(g,a,b,2.8,2.8,v);path(g,'M-14 0Q0 5 14 0',null,'#fff6cf',1.4)}
  if(k===9){g.translate(3,-62);const w=Math.sin(t*9)*2;path(g,`M-13 2C-20 -12 -10 -16 ${-9+w} -30C-2 -24 -2 -20 0 -16C3 -24 4 -28 ${5+w} -38C14 -26 20 -12 13 2Q0 6 -13 2Z`,'#2a1240','#c98bff',1.8);path(g,`M-6 2C-9 -8 -3 -10 ${w*.6} -20C8 -10 9 -6 6 2Z`,'#b56bff')}
  g.restore()}
