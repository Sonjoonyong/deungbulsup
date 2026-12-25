/* ===== 보스 무너뜨리기와 정예의 성질 =====
   보스는 기절로 바로 멈추지 않아요. 기절, 속박, 연계, 피해가 '틈'을 벌리고, 다 벌어지면 5초쯤 무너져요.
   보스가 공격을 준비할 때 기절을 걸면 두 배로 벌어져요. 셈은 길잡이만 하고 S.en에 실어 알려요. */
const GRIT={max:100,sec:18,bind:9,link:13,duet:40,hp:165,drop:3,down:4.6,more:1.3};
const gritMax=q=>GRIT.max*(1+.5*more())*GRIT.more**(q.broke|0),winding=q=>q.act&&now()-q.act.t0<ACT[q.act.k].w;
/* 무력화 글자는 한 보스에 하나만 보여요. 새로 뜨면 앞의 것을 지워요 */
const gritSay=(q,x,y,s,c)=>{for(let i=nums.length;i--;)if(nums[i].grit===q)nums.splice(i,1);pop(x,y,s,c,1);nums.at(-1).grit=q};
function wedge(q,n,big){ // 틈 벌리기
  if(!MOBS[q.k]?.boss||q.dead||now()<q.stun+1.5||sceneWard(q)<1)return;const two=big&&winding(q)?2:1;
  if(big&&now()-(q.sayAt||-9)>.6){q.sayAt=now();gritSay(q,q.x-40,q.y-Math.min(q.h,130),two>1?'무력화 2배!':'무력화 +','#ffe2a0');if(two>1){chime(4,.7);ring(q.x,q.y-q.h*.5,q.w+60,'#ffe2a0',.35,7)}}
  if(!leads())return;q.grit=(q.grit||0)+(big&&choked(q)?gritMax(q):n*two);q.gritAt=now();if(q.grit>=gritMax(q)){crumble(q,GRIT.down);me.acted=1}}
function crumble(q,s,no=(q.broke|0)+1){ // 무너짐. 모두의 화면에서 똑같이
  mad2(q,0);q.broke=no;q.grit=0;q.act=null;q.stun=now()+s;q.next=Math.max(q.next,q.stun+.7);gain('broke');
  for(let i=0;i<3;i++)soon(i*.09,()=>ring(q.x,q.y-q.h*.4,130+i*80,'#ffe2a0',.6,9));burst(q.x,q.y-q.h*.6,'#ffe2a0',22);gritSay(q,q.x,q.y-Math.min(q.h,130)-34,'무력화!','#ffd569');
  if(Math.abs(me.x-q.x)<1200){sfx('boom',.9);quake=Math.max(quake,.5);[0,2,4].forEach((n,i)=>soon(i*.07,()=>chime(n)))}
  if(!save.n.brokeSay){save.n.brokeSay=1;keep();toast('보스 무력화! 받는 피해 30% 증가')}}
function gritTick(q,t,dt){ // 길잡이만: 받은 피해만큼 조금씩 벌어지고, 가만히 두면 다시 아물어요
  const h=mobHp(q),was=q.hpWas??h;q.hpWas=h;if(h<was)wedge(q,(was-h)/q.max*GRIT.hp);
  if(q.grit&&t-(q.gritAt||0)>4)q.grit=Math.max(0,q.grit-GRIT.drop*dt)}
/* 중간 보스의 내성: 셋째 지역부터, 이어서 기절시키면 점점 짧아져요. 기절한 만큼 쌓이고 1초에 fade씩 빠져요. 거의 다 차면 공격도 안 끊겨요 */
function numb(q,s){if(!q.chief||partOf(R.d)<NUMB.from)return s;const t=now(),was=Math.max(0,(q.numb||0)-(t-(q.numbAt||t))*NUMB.fade),k=1-was/NUMB.full;q.numbAt=t;q.numb=was;
  if(s*k<NUMB.least){if(!(t-(q.numbSay||-9)<2)){q.numbSay=t;pop(q.x,q.y-q.h-40,'저항','#c3dcd6',1)}return 0}q.numb=was+s*k;return s*k}
/* 체력이 20% 남으면 마지막 힘을 짜내요. 세 공격을 잇달아 쓴 뒤 크게 지쳐요. 알림은 각자 화면에서 */
function lastStand(q){if(q.finSay||mobHp(q)>q.max*.2)return;q.finSay=1;if(!me.in||Math.abs(me.x-q.x)>1500)return;toast(`${MOBS[q.k].n}: 최후의 발악!`);sfx('roar',1.4);quake=Math.max(quake,.4);ring(q.x,q.y-q.h*.5,220,'#ff9477',.7,9)}
/* 소식: [번호, 벌어진 정도 %, 무너진 횟수, 남은 시간, 그리고 전멸기(wipe.js): 몇 번째, 지금, 필요] */
const gritNews=()=>{const L=mobs.filter(q=>!q.dead&&MOBS[q.k].boss);return L.length?L.map(q=>[q.id,Math.round((q.grit||0)/gritMax(q)*100),q.broke|0,Math.max(0,Math.round((q.stun-now())*10)),...newsW(q)]):undefined};
function hearGrit(L,lag){for(const r of L.slice(0,4)){if(!Array.isArray(r)||!r.every(Number.isFinite))continue;const q=mobs.find(z=>z.id===r[0]&&!z.dead);if(!q||!MOBS[q.k].boss)continue;
  const n=num(r[2],0,99)|0;if(n>(q.broke|0)){const s=num(r[3],0,60)/10-lag;if(s>.2)crumble(q,s,n);else q.broke=n}
  q.grit=num(r[1],0,100)/100*gritMax(q)}}
/* 체력 막대 아래 가는 막대 */
let gritE=null;
function gritHud(b){if(!gritE){const w=document.createElement('div');w.id='grit';gritE=document.createElement('i');w.append(gritE);$('bossF').parentNode.after(w)}
  gritE.parentNode.hidden=!b;if(!b)return;const down=b.stun>now(),v=down?(b.stun-now())/GRIT.down:(b.grit||0)/gritMax(b);gritE.style.transform=`scaleX(${clamp(v,0,1)})`;gritE.parentNode.style.opacity=down?.75+.25*Math.sin(now()*14):1;gritE.parentNode.classList.toggle('down',down)}

/* ----- 정예의 성질: 모두의 화면에서 같은 값으로 각자 셈해요 ----- */
const guardR=250,coldR=190;
/* 지키는 정예 곁의 다른 적은 피해를 절반만 받아요 */
const warded=m=>!isT(m,5)&&!MOBS[m.k].boss&&mobs.some(q=>!q.dead&&isT(q,5)&&q.stun<now()&&Math.hypot(q.x-m.x,q.y-m.y)<guardR);
/* 서늘한 정예 곁에서는 걸음이 느려져요 */
const chilled=e=>mobs.some(q=>!q.dead&&isT(q,8)&&q.stun<now()&&Math.hypot(q.x-e.x,q.y-e.y)<coldR);
function eliteFall(q){ // 쓰러질 때
  if(isT(q,7))for(const i of[-1,0,1])coals.push({x:clamp(q.x+i*105,90,W-90),y:ground(q.x+i*105),t:now()-(i?0:.35),ep:R.ep});
  if(isT(q,6)&&leads()&&!R.clear)for(const s of[-1,1]){const z=spawn(q.k,q.x+s*46,2);z.vx=s*220;z.awake=true}}
/* 정예를 처음 볼 때 성질을 알려 줘요 */
let traitAt=-99;
function eliteTick(t){if(R.clear||t-R.at<4||t-traitAt<8)return;for(const q of mobs){if(q.dead||!q.el||Math.abs(q.x-me.x)>520)continue;const T=traitOf(q),k='tr_'+TRAITS.indexOf(T);if(cnt(k)>=2||q.told)continue;q.told=1;traitAt=t;save.n[k]=cnt(k)+1;keep();toast(`${T.n} 정예: ${T.d}`);return}}
function drawTraits(n){for(const q of mobs){if(q.dead||q.stun>n)continue;const r=isT(q,5)?guardR:isT(q,8)?coldR:0;if(!r)continue;const c=traitOf(q).c,p=calm?0:Math.sin(n*2)*4;g.save();g.globalAlpha=.09;oval(g,q.x,q.y-q.h/2,r,r*.62,c);g.globalAlpha=.5;g.strokeStyle=c;g.lineWidth=2;g.setLineDash([12,10]);g.lineDashOffset=calm?0:-n*18;g.beginPath();g.ellipse(q.x,q.y-q.h/2,r+p,r*.62+p*.6,0,0,TAU);g.stroke();g.restore()}}
