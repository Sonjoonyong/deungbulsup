/* ===== 오늘의 숲: 날마다 하나, 모두에게 같은 숲 =====
   야영지의 두 번째 문으로 떠나요. 한국 시각의 날짜로 숲을 정해서, 따로 떠난 친구도 같은 방과 같은 보스를 만나요.
   그날은 밤의 기운 두 개가 겹쳐요. 기록은 내 브라우저에 남고, 가장 좋은 점수만 친구에게 보여요 */
const DAY0=5e6,DAYX=830,DAYGIFT=40; // 보통 숲의 번호는 백만까지라서 겹치지 않아요
const today=()=>Math.floor((Date.now()+9*36e5)/864e5),dayOf=s=>s>=DAY0?s-DAY0:0,dayText=d=>{const t=new Date(d*864e5);return`${t.getUTCMonth()+1}월 ${t.getUTCDate()}일`};
const omen2Of=s=>dayOf(s)?OMENS[(OMENS.indexOf(omenOf(s))+1+dayOf(s)*7919%(OMENS.length-1))%OMENS.length]:null,omensOf=s=>[omenOf(s),omen2Of(s)].filter(Boolean);
const omenSay=s=>{const L=omensOf(s);return dayOf(s)?`오늘의 기운: ${L.map(o=>o.n).join(' · ')}`:`${L[0].n} · ${L[0].d}`};
{const q=save.day,ok=q&&typeof q==='object'&&['d','s','r','t','n','last','row'].every(k=>Number.isFinite(q[k]));if(!ok)save.day={d:0,s:0,r:0,t:0,n:0,last:0,row:0}} // d=기록의 날, s=점수, r=깬 방, t=깊이, n=떠난 날 수, last=마지막 날, row=이어진 날
const myDay=()=>save.day.d===today()?save.day.s:0;
/* 점수: 깬 방마다 50, 끝까지 깨면 500에 60분에서 남은 초를 더하고, 다시 켤 때마다 200을 빼고, 깊이마다 25%씩 더해요. 중간에 들어왔으면 시간 점수는 없어요 */
const dayScore=(end,rooms,sec,deep,late,relit=0)=>Math.round(Math.max(0,rooms*50+(end===2?500+(late?0:Math.max(0,3600-Math.floor(sec))):0)-200*relit)*(1+.25*deep));
/* 판이 끝날 때. 결과 화면에 보여 줄 말을 돌려줘요 */
function dayEnd(end,d,sec,seed,deep,len=lastOf(seed)){
  const D=dayOf(seed),q=save.day;if(!D||!d)return null;
  const rooms=end===2?len:d-1,s=dayScore(end,rooms,sec,deep,tally.late,tally.relit),first=q.last!==D,best=q.d!==D||s>q.s;let got=0;
  if(first&&D>q.last){q.row=q.last===D-1?q.row+1:1;q.last=D;q.n++;got=DAYGIFT;save.light+=got}
  if(best&&D>=q.d)Object.assign(q,{d:D,s,r:rooms,t:deep});
  keep();return{D,s,best:q.d===D?q.s:s,fresh:best,rooms,got,row:q.row,deep,win:end===2,sec}}
const dayBrag=z=>`등불숲 오늘의 숲 ${dayText(z.D)}\n${JOBS[me.r].n} · 깊이 ${z.deep} · ${z.win?`클리어 ${z.sec/60|0}분 ${z.sec%60|0}초`:`${z.rooms}번째 방 도달`}\n${z.s}점`;
let dayNew=0; // 새 기록의 가락을 기다리는 중(sfx.js)
function dayPanel(z){dayNew=z?.fresh&&z.s>0?1:0;const e=$('endD');e.hidden=!z;if(!z)return;
  e.innerHTML=`<b>오늘의 숲 ${dayText(z.D)}</b><strong>${z.s}점</strong><span>${z.fresh?'오늘의 최고 기록 달성!':`오늘의 최고 기록 ${z.best}점`}${z.row>1?` · ${z.row}일 연속 도전`:''}${z.got?` · 오늘의 첫 모험 보상 빛조각 ${z.got}`:''}</span><button type="button">기록 복사</button>`;
  e.lastChild.onclick=async ev=>{const b=ev.currentTarget;try{await navigator.clipboard.writeText(dayBrag(z));b.textContent='복사 완료'}catch{b.textContent='복사할 수 없습니다'}}}
/* 문 아래에 보이는 한 줄: 오늘 나와 친구의 가장 좋은 점수 */
const dayLine=()=>{const D=today(),L=[...S.others.values()].filter(o=>o.r&&o.dy?.[0]===D&&o.dy[1]>0).map(o=>[o.name,o.dy[1]]);if(myDay())L.push(['나',myDay()]);L.sort((a,b)=>b[1]-a[1]);return L.length?L.slice(0,3).map(q=>`${q[0]} ${q[1]}`).join(' · '):omensOf(DAY0+D).map(o=>o.n).join(' + ')};
GLYPH.day='M0 -8A8 8 0 1 0 0 8A8 8 0 1 0 0 -8M0 -19v5M0 14v5M-19 0h5M14 0h5M-13 -13l3 3M10 10l3 3M13 -13l-3 3M-10 10l-3 3';GHUE.day='#ffd98a';
R.gates=campGates();
