/* ===== 함께: 직업 연계, 합동 궁극기, 떨어진 등불 =====
   액티브를 쓰면 가까운 적에게 4초 동안 빛 자국이 남아요. 다른 사람이 그 적 곁에서 액티브를 쓰면 자국이 터져요.
   무엇이 터지는지는 두 사람의 역할로 정해요. 쓴 사람의 화면에서 정하고 S.lk로 알려요. */
const LINKS={
  dealertank:{n:'깨뜨리기',c:'#ffd569',d:'표식이 있던 적에게 48, 주변 적에게 24의 피해를 줍니다.'},
  healertank:{n:'지키는 빛',c:'#7fdcff',d:'주변 아군 모두가 피해를 22까지 막는 보호막을 얻습니다.'},
  dealerhealer:{n:'번지는 빛',c:'#b9f29a',d:'빛이 적 넷에게 번져 24씩 피해를 주고, 아군은 10 회복합니다.'},
  tanktank:{n:'겹친 바위',c:'#c3dcd6',d:'적을 1.2초 기절시키고 22의 피해를 줍니다.'},
  dealerdealer:{n:'엇갈린 빛',c:'#ffc46b',d:'표식이 있던 적에게 42의 피해를 줍니다.'},
  healerhealer:{n:'겹친 노래',c:'#d9c2ff',d:'주변 아군이 모두 18 회복합니다.'}},LINK_KEYS=Object.keys(LINKS),LHUE={tank:'#7fdcff',dealer:'#ffc46b',healer:'#b9f29a'};
S.lk=[];S.lkN=0;
const tellLink=(...a)=>{S.lk=[...S.lk,[++S.lkN,...a]].slice(-6);me.acted=1};
/* 액티브가 닿는 곳: 사냥꾼은 앞으로 길게, 나머지는 둘레 */
const inReach=(e,q)=>e.r==='hunter'?(q.x-e.x)*e.f>-90&&Math.abs(q.x-e.x)<640+q.w&&Math.abs(q.y-e.y)<230:Math.hypot(q.x-e.x,q.y-e.y)<(JOBS[e.r].t==='dealer'?270:310)+q.w;
const linkOf=(q,u)=>q.link&&q.link.till>now()&&q.link.u!==u&&now()-(q.linkAt||-9)>3.4+.8*more()?q.link:null;
function linkCast(e){if(camp()||R.clear)return;soon(.3,()=>{if(e.down)return;
  const L=alive().filter(q=>inReach(e,q)).sort((a,b)=>Math.abs(a.x-e.x)-Math.abs(b.x-e.x)),f=L.find(q=>linkOf(q,e.u)),t=f&&linkOf(f,e.u).t;let hit=[];
  if(f){hit=L.filter(q=>linkOf(q,e.u)?.t===t).slice(0,3);const k=LINK_KEYS.indexOf([JOBS[e.r].t,t].sort().join(''));tellLink(2,k,hit.map(q=>q.id));burstLink(k,hit,e)}
  const rest=L.filter(q=>!hit.includes(q)&&!linkOf(q,e.u)).slice(0,12);if(rest.length){tellLink(1,0,rest.map(q=>q.id));setLink(rest,e)}})}
const setLink=(L,e)=>{for(const q of L)q.link={u:e.u,t:JOBS[e.r].t,till:now()+4}};
const cared=(x,r,fn)=>{for(const a of mineL())if(!a.down&&Math.abs(a.x-x)<r)fn(a)};
function burstLink(k,L,e,own=true){const q0=L[0],w=LINKS[LINK_KEYS[k]];if(!q0||!w)return;const by=q0.link?.u,x=q0.x,y=q0.y-q0.h/2,hit=(q,n)=>{const z=own&&foes().find(z=>z.d===q);if(z)wound(z,n,e,1,1,x)};
  for(const q of L){q.link=null;q.linkAt=now();wedge(q,GRIT.link);ring(q.x,q.y-q.h/2,86,w.c,.45,8);burst(q.x,q.y-q.h/2,w.c,12)}
  if(k===0)for(const q of L){hit(q,48);for(const z of alive())if(!L.includes(z)&&Math.hypot(z.x-q.x,z.y-q.y)<130+z.w)hit(z,24)}
  if(k===1)cared(x,620,a=>{a.sh=Math.max(a.shT>now()?a.sh:0,22);a.shT=now()+5;ring(a.x,a.y-36,60,w.c,.4)});
  if(k===2){for(const z of alive().filter(z=>Math.hypot(z.x-x,z.y-y)<420).sort((a,b)=>Math.abs(a.x-x)-Math.abs(b.x-x)).slice(0,4)){if(z!==q0)fx.push({k:'bolt',x,y,X:z.x,Y:z.y-z.h/2,d:.3,t0:now()});hit(z,24)}cared(x,620,a=>heal(a,10))}
  if(k===3)for(const q of L){stun(q,1.2);hit(q,22)}
  if(k===4)for(const q of L)hit(q,42);
  if(k===5)cared(x,620,a=>heal(a,18));teamLink(x);
  nums.push({x,y:q0.y-q0.h-74,s:w.n,c:w.c,big:1,t0:now()});
  const mineIn=own||by===uid||by===bot?.u;if(mineIn){tally.links=(tally.links|0)+1;gain('link');charge(own?e:by===uid?me:bot,5);if(own&&by===uid)charge(me,5);const kn=own?bl(e,'knot'):0;if(kn){for(const i of[1,2])e.cd[i]-=1.2*kn;heal(e,6*kn)}}
  if(own)relLink(L,e);
  if(Math.abs(me.x-x)<900){const v=mineIn?.8:.35;sfx('link'+k,v);if(mineIn)quake=Math.max(quake,.18)}}
/* 합동 궁극기. 같은 방의 길잡이만 둘을 짝지어요. 동시에 둘이 응답해도
   개인 궁극기는 그대로 나가고, 합동 피해는 선택된 두 번째 사람만 계산해요. */
let lastUlt=null,duetAt=-99,duetPending=null;
// 11.0과 함께할 때도 합동 판정만큼은 이 규칙을 아는 한 명이 맡아요. 방 길잡이는 그대로예요.
const duetLeader=()=>leader(Math.min(1,MYPATCH));
const duetFree=t=>!camp()&&!R.clear&&duetPending?.ep!==R.ep&&t-duetAt>duetGap();
function duetLeft(t){
  const p=lastUlt;
  if(!p||p.ep!==R.ep||p.u===uid||!me.in||me.down||(me.ult||0)<100||!duetFree(t)||miniPlay()||sceneOn())return 0;
  return Math.max(0,p.t+duetSpan()-t)
}
function linkUlt(e,x){
  const p=lastUlt,t=now();
  if(camp()||R.clear||duetPending?.ep===R.ep)return;
  if(p&&p.ep===R.ep&&p.u!==e.u&&t-p.t<duetSpan()&&duetFree(t)&&me.in&&duetLeader()===uid){
    // 첫 칸은 기존의 발동 위치. 방 번호와 시전자, 두 빛이 출발할 곳을 덧붙여요.
    const pair=[x,R.ep,e.u,p.u,p.x];
    tellLink(3,0,pair);queueDuet(pair,.7)
  }else lastUlt={u:e.u,t,ep:R.ep,x}
}
function queueDuet([x,ep,second,first,from],delay){
  if(ep!==R.ep||!duetFree(now())||!Number.isFinite(x))return;
  const who=u=>u===uid?me:(bot&&u===bot.u?bot:S.others.get(u));
  const one=who(first),two=who(second),X=clamp(x,0,W),start=one?.x??num(from,0,W,X);
  const q=duetPending={ep};lastUlt=null;
  fx.push({k:'duetIn',x:X,y:ground(X),from:start,ay:one?.y??ground(start),bx:two?.x??X,by:two?.y??ground(X),d:delay,t0:now()});
  soon(delay,()=>{
    if(duetPending!==q)return;
    duetPending=null;
    if(ep===R.ep&&duetFree(now()))duet(X,two,!!two&&(two===me||two===bot))
  })
}
function duet(x,e,own){
  duetAt=now();lastUlt=null;
  if($('toast').textContent.startsWith('궁극기'))$('toast').classList.remove('on');
  const y=ground(x);
  fx.push({k:'dawn',x,y,d:2.2,t0:duetAt});
  if(!calm)quake=Math.max(quake,.32);
  sfx('duet');
  if(own)for(const z of foes())if('by'in z.d&&z.d!==G&&Math.abs(z.x-x)<900)wound(z,85,e,1,1,x);
  cared(x,1200,a=>{heal(a,25);a.sh=Math.max(a.shT>now()?a.sh:0,30);a.shT=now()+6});for(const q of alive())if(Math.abs(q.x-x)<900)wedge(q,GRIT.duet);gain('duet');teamDuet(x)}
function hearLinks(o,L){if(!Array.isArray(L))return;let top=o.lkN??-1;for(const s of L.slice(-6)){if(!Array.isArray(s)||!(s[0]>top)||!Array.isArray(s[3]))continue;top=num(s[0],0,1e9);if(!o.heard)continue;
  if(s[1]===3){
    const a=s[3];
    if(a.length===1)queueDuet([a[0],R.ep,o.u,lastUlt?.u,lastUlt?.x],.6);
    else if(o.u===duetLeader())queueDuet(a,.6);
    continue
  }
  const ms=s[3].slice(0,12).map(id=>alive().find(q=>q.id===id)).filter(Boolean);
  if(s[1]===1)setLink(ms,o);else if(s[1]===2)burstLink(num(s[2],0,5)|0,ms,o,false)}o.lkN=top}

/* 게이지가 찬 본인에게만. 버튼 안의 숫자와 테두리가 실제 판정과 같은 시계를 써요. */
function duetButton(t){
  const b=$('a4'),left=duetLeft(t);
  if(!left){
    if(b.hasAttribute('data-duet')){
      b.removeAttribute('data-duet');b.style.removeProperty('--duet');
      b.setAttribute('aria-label',b.dataset.n)
    }
    return
  }
  const label='합동 '+Math.ceil(left);
  if(!b.hasAttribute('data-duet'))b.setAttribute('aria-label',b.dataset.n+' · 합동 궁극기');
  if(b.getAttribute('data-duet')!==label)b.setAttribute('data-duet',label);
  b.style.setProperty('--duet',(left/duetSpan()).toFixed(3))
}
/* 구해 주면 둘 다 잠깐 단단해져요 */
function saved(a,by){relSaved(a,by);if(flameLv(1)&&(a===me||a===bot))lampSay(1,a.x);relSaved(a,by);for(const e of[a,by])if(e===me||e===bot){e.sh=Math.max(e.shT>now()?e.sh:0,30);e.shT=now()+6;charge(e,10)}fx.push({k:'vine',e:by,z:a,d:.7,t0:now()});ring(a.x,a.y-34,120,'#ffe2a0',.6,8);if(by===me){pop(a.x,a.y-170,'구출!','#ffe2a0',1);chime(3);soon(.09,()=>chime(5))}}

/* 떨어진 등불: 등불마다 누가 서 있어야 밝아져요. 다 밝힌 등불은 꺼지지 않아요 */
const twinX=()=>(R.n>=4?[.24,.5,.76]:[.32,.68]).map(k=>Math.round(W*k)),atLamp=(e,x)=>!e.down&&Math.abs(e.x-x)<125&&e.y>ground(x)-210;
function twinGoal(dt,t){const X=twinX(),F=fighters(),c=X.map(x=>F.filter(e=>atLamp(e,x)).length),open=X.map((x,i)=>i).filter(i=>R.lit[i]<1),all=open.length>1&&open.every(i=>c[i]);
  for(const i of open)R.lit[i]=clamp(R.lit[i]+dt*(c[i]?(1+.3*(c[i]-1))*(all?1.4:1)/17:-1/50),0,1);R.both=all;
  const n=alive().length,big=more();if(!R.next)R.next=t+1.2;if(t>R.next&&n<5+big*1.3){R.next=t+Math.max(2,4-rank()*.1-big*.4);const i=open[Math.random()*open.length|0]??0;spawn(dice(Math.random,POOL[zoneOf(R.d)].filter(q=>(MOBS[q[0]].as||q[0])!=='bloom')),X[i]+(Math.random()<.5?-1:1)*(300+Math.random()*120))}
  if(R.lit.every(v=>v>=1))actDone(t)}
function drawTwin(n,lights){twinX().forEach((x,i)=>{if(R.turn&&R.tk==='carry'&&Math.abs(x-W/2)<90)return;const y=ground(x),k=R.lit[i]||0,on=k>=1,t=calm?0:n,here=fighters().some(e=>atLamp(e,x));
  if(!on&&!R.clear){g.save();g.strokeStyle=here?'#ffe2a0':'#ffe2a066';g.lineWidth=3;g.setLineDash([10,9]);g.lineDashOffset=here?-t*40:0;g.beginPath();g.ellipse(x,y-2,125,15,0,0,TAU);g.stroke();g.restore()}
  lampPost(x,y+4,k,n,!k);lights.push([x,y-110,70+230*k,on?'#ffe2a0':'#ffc270',.35+.6*k]);
  if(on)for(let j=0;j<4;j++)glint(g,x+Math.cos(t*1.4+j*1.6)*44,y-112+Math.sin(t*1.4+j*1.6)*30,8);else if(!R.clear){g.fillStyle='#04222bd0';g.fillRect(x-55,y-200,110,9);g.fillStyle=here?'#ffd569':'#a98f52';g.fillRect(x-54,y-199,108*k,7)}})}
/* 자국: 역할 색의 빛 셋이 적 둘레를 돌아요. 내가 터뜨릴 수 있으면 더 밝아요 */
function drawLink(q,n){if(!(q.link?.till>n)||swarm()&&q.link.u===uid)return;const c=LHUE[q.link.t],me2=q.link.u!==uid&&now()-(q.linkAt||-9)>3.4+.8*more(),a=clamp((q.link.till-n)*2,0,1)*(me2?1:.45),y=q.y-q.h*.5,t=calm?0:n;for(let i=0,k=swarm()?1:3;i<k;i++){const b=t*2.4+i*TAU/3,rx=q.w+16,ry=q.h*.22+6,X=q.x+Math.cos(b)*rx,Y=y+Math.sin(b)*ry,z=me2?1:.7,v=Math.atan2(Math.cos(b)*ry,-Math.sin(b)*rx);fxDraw('comet',c,0,X-Math.cos(v)*20*z,Y-Math.sin(v)*20*z,58*z,13*z,a,v,1);halo(c,X,Y,15*z,.75*a);oval(g,X,Y,2.1*z,2.1*z,'#fffdf4')}
  const X=q.x,Y=q.y-q.h-30+(calm?0:Math.sin(n*3)*2.5),s=me2?1.15:.8;halo(c,X,Y,25*s,a*.6);g.save();fxA(a);g.translate(X,Y);g.scale(s*(calm?1:.55+.45*Math.abs(Math.cos(t*1.7))),s);put2(splinter(c));g.restore();if(me2)hoop(X,Y,17,c,1.1,.7*a);g.globalAlpha=1}
/* 지금 액티브를 쓰면 이어지는지: 버튼이 빛나요 */
const linkReady=()=>me.in&&!camp()&&!R.clear&&!me.down&&alive().some(q=>linkOf(q,uid)&&inReach(me,q));
