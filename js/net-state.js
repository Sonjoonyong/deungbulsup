/* ===== 멀티: 내 상태를 알리고, 남의 상태를 받아요 =====
   put(상태)만 부르면 되고, 어떤 길로 가는지는 게임이 몰라도 돼요. */
const NET={kind:'solo',put(){},msg:''};
const LOB={on:0,ph:'',own:null,g:null,tell:null,ppl:new Map(),ban:new Map(),gone:new Map()}; // 대기방(lobby.js)
const keysOf=()=>me.down&&!relWalks()?0:K.l|K.r<<1|K.j<<2|dropping()<<3;let seqN=0;
const core=()=>{if(LOB.on)return lobCore();const t=now(),R=Math.round;return{u:uid,name:me.name,r:me.r,c:me.c,x:R(me.x),y:R(me.y),vx:R(me.vx),vy:R(me.vy),f:me.f,g:me.g?1:0,k:keysOf(),hq:me.hop?1:0,dj:me.dj|0,ds:me.dash>0&&!me.df?R(me.dash*1000):0,
  nk:secretNews(),mn:miniNews(),
  say:S.say,lf:R(me.hp),sh:R(me.sh),bf:(cheerOn(me)?1:0)|((me.armor||0)>t?2:0)|((me.inv||0)>t?4:0)|((me.mark||0)>t?8:0)|((me.chorus||0)>t?16:0)|((me.ult||0)>=100?32:0)|(bl(me,'orbit')?64:0)|((me.hide||0)>t?128:0),ko:me.down?me.spare?2:1:0,cs:S.cs,gd:[G.life,G.mine,Object.fromEntries([...G.by].filter(q=>!S.others.has(q[0])).slice(-8))],ga:G.ga,
  rn:tellRoom(),en:mobNews(),dm:camp()?undefined:hitNews(),ff:ROOM.k==='glow'?[ROOM.ep,ROOM.fire]:undefined,fg:loadNews(),st:S.st.length?S.st:undefined,lk:S.lk.length?S.lk:undefined,ld:me.in?readyLead()?2:1:0,pk:choosing()?1:0,gb:S.gb,tr:clamp(save.tier|0,0,save.deep),ty:camp()?undefined:[Math.round(tally.dmg),tally.kills,Math.round(tally.heal),tally.downs],mh:me.mh||0,sp:10*(me.bl.fox||0)-10*(me.bl.oHeavy||0),ht:me.hat|0,dy:myDay()?[save.day.d,save.day.s]:undefined,...relicNews(),...pathNews(),...lampNews(),...meNews(),aw:me.in?0:1,az:S.az,nw:S.ask?S.ask.fresh?1:2:undefined,mq:NET.mq,pd:me.in&&!camp()&&!S.ask?.fresh?me.pid:undefined,by:S.wish&&S.wish===ROOM.seed?1:undefined,ra:anewNews(),qt:S.quit&&S.quit===ROOM.seed?1:undefined,sv:me.in&&!camp()&&savedNow()?1:undefined,ch:camp()?undefined:packFates(),sc:sceneNews(),sn:skipNews(),sk:seenBits(),qz:camp()?undefined:quizNews(),lb:lobNews()}};
/* q: 순번(늦게 온 옛 소식은 버려요), t와 e: 내 시각과 되돌려 준 상대 시각(오가는 데 걸린 시간을 재요) */
let lastE=0,coreNow=null; // coreNow: share가 막 만든 것을 다시 써요
const mine=light=>{const T=performance.now(),m={...(coreNow||core()),q:++seqN,t:Math.round(T),...matePart(light)};if(light&&T-lastE<250)return m;if(light)lastE=T;
  m.e={};for(const o of S.others.values())if(o.pt!=null&&T-o.at<3000)m.e[o.u]=[o.pt,Math.round(T-o.ptAt)];return m};
/* 이름, 체력처럼 가끔 바뀌는 것(SLOW)은 바뀐 것만 보내고 1초마다 모두 다시 보내요. 모두 보낸 소식에만 r이 있어요 */
const SLOW=['name','r','c','say','lf','sh','bf','ko','cs','gd','ga','rn','dm','ff','fg','st','lk','ld','pk','tr','ty','mh','sp','ht','dy','tl','te','aw','gb','nw','pd','by','ra','qt','sv','sn','ch','sc','sk','qz','jt','id','pv','mq','lb'],packed=new Map();
let slowSet=null;const isSlow=k=>(slowSet?.size===SLOW.length?slowSet:slowSet=new Set(SLOW)).has(k); // 다른 파일도 SLOW에 더 넣어요
const sentEn=new Map(),AGAIN=40; // 연결은 차례를 지키지 않아서 늦게 온 소식은 버려져요. 바뀐 값은 다음 소식에도 한 번 더 실어요
/* 매번 가는 것은 이름 없이 한 줄로: [x,y,vx,vy,누른 것과 방향,q,t,dj,ds]. 끝의 0은 빼요 */
const MOVE=['x','y','vx','vy','f','g','k','hq','dj','ds','q','t'];
const slim=p=>{const m=[p.x,p.y,p.vx,p.vy,(p.k&15)|(p.g?16:0)|(p.hq?32:0)|(p.f<0?64:0),p.q,p.t,p.dj|0,p.ds|0],z={u:p.u,m};while(m.length&&!m.at(-1))m.pop();for(const k in p)if(k!=='u'&&!MOVE.includes(k))z[k]=p[k];return z};
const fat=p=>{if(!Array.isArray(p?.m))return p;const{m:[x,y,vx,vy,b=0,q,t,dj=0,ds=0],...z}=p;return{...z,x,y,vx,vy,f:b&64?-1:1,g:b>>4&1,k:b&15,hq:b>>5&1,dj,ds,q,t}};
function pack(p){const T=performance.now();let was=packed.get(p.u),all=!was||T-was.t>1000,z={u:p.u};if(!was)packed.set(p.u,was={t:T,v:new Map,fresh:1});const V=was.v;
  if(p.en){const k=p.en[0]+'/'+p.en[1];if(sentEn.get(p.u)===k)p={...p,en:undefined};else sentEn.set(p.u,k)} // 적 소식은 새것만 보내요
  p=thinMate(p);
  for(const k in p){const x=p[k];if(x===undefined)continue;if(!isSlow(k)){z[k]=x;continue}
    let o=V.get(k);if(!o||o.x!==x||p.u===uid){const j=x&&typeof x==='object'?JSON.stringify(x):x,log=k==='cs'&&Array.isArray(x);
      if(o&&o.j===j)o.x=x;else{V.set(k,o={x,j,at:was.fresh?-1e9:T,from:o?.top??-1,top:log?x.at(-1)?.[0]:-1});if(k==='r')all=true}}
    if(T-o.at<AGAIN&&k!=='r')z[k]=k==='cs'&&Array.isArray(x)?x.filter(q=>q?.[0]>o.from-2):x} // 쓴 기술은 새것과 바로 앞의 둘만. 여섯 개 모두는 1초마다
  for(const k of V.keys())if(p[k]===undefined){V.delete(k);all=true} // 없어진 값은 모두 보내야 알 수 있어요
  was.fresh=0;if(all)was.t=T;return slim(all?p:z)}
function hear(p,via='p2p'){p=fat(p); // 받은 값은 믿지 않고 범위를 확인해요. via: p2p=직접, relay=우회로
  if(!p||typeof p.u!=='string'||!/^u[a-z0-9]{1,9}$/.test(p.u)||p.u===uid)return null;
  const news=p,some=p.r===undefined;if(some){const w=S.others.get(p.u)?.raw;if(!w)return null;p={...w,...p}} // 바뀐 것만 왔으면 아는 것과 합쳐요
  if(!Object.hasOwn(JOBS,p.r)||lobBanned(p.lb))return null;
  const id=p.u,T=performance.now(),t=T/1000;let o=S.others.get(id);
  if(o&&via==='relay'){o.relay=T;if(T-(o.p2p??-1e9)<1500)return id}
  if(o&&Number.isFinite(p.q)&&p.q<=o.q&&o.q-p.q<500){o[via]=T;if(news.rk||news.cr)takeMate(o,p);return id} // 늦게 온 소식이라도 친구의 모습은 한 번만 오니 챙겨요
  const x=num(p.x,0,W,TX),y=num(p.y,-3000,200,0);
  if(!o){if(S.others.size>=24)return null;o=body(x,{y,u:p.u,r:p.r});S.others.set(id,o)}
  if(!some)o.raw={};for(const k in news)if(isSlow(k))o.raw[k]=news[k];o[via]=T;Object.assign(o,{name:String(p.name||'누군가').slice(0,10),r:p.r,c:num(p.c,0,5)|0,q:num(p.q,0,1e9),at:T});if(!o.hi&&!LOB.on&&!(p.lb&&!p.lb.i)){o.hi=1;toast(`${o.name}님이 입장했습니다`);chime(4)}
  if(Number.isFinite(p.t)){o.pt=p.t;o.ptAt=T}
  const ec=p.e?.[uid];if(Array.isArray(ec)){const rt=T-num(ec[0],0,1e12)-num(ec[1],0,5000);if(rt>=0&&rt<3000)o.rtt=o.rtt==null||Math.abs(rt-o.rtt)>250?rt:lerp(o.rtt,rt,.12)}
  /* 체력과 상태 */
  if(o.down&&!p.ko&&o.heard&&me.in&&!me.down&&!camp()&&Math.hypot(me.x-o.x,me.y-o.y)<130){gain('help');saved(o,me)}
  const bf=num(p.bf,0,255)|0;o.mh=num(p.mh,-400,400);o.sp=num(p.sp,-20,60);o.ld=num(p.ld,0,2)|0;o.pk=p.pk?1:0;o.away=!!p.aw&&!o.ld;if(p.ch!==o.chRaw){o.chRaw=p.ch;o.ch=p.ch}if(p.sc!==o.scRaw){o.scRaw=p.sc;o.sc=p.sc}if(p.qz!==o.qzRaw){o.qzRaw=p.qz;o.qz=p.qz}o.sn=Array.isArray(p.sn)?p.sn:null;o.sk=Number.isFinite(p.sk)?num(p.sk,0,2**30):undefined;o.tr=num(p.tr,0,TIERS)|0;if(Array.isArray(p.ty))o.ty=[0,1,2,3].map(i=>num(p.ty[i],0,1e7));o.hp=num(p.lf,0,maxHp(o),maxHp(o));o.sh=num(p.sh,0,200);o.shT=t+2;o.down=p.ko?1:0;o.spare=p.ko===2;o.cheer=bf&1?t+1.6:0;o.armor=bf&2?t+1.6:0;o.inv=bf&4?t+.5:0;o.mark=bf&8?t+1.6:0;o.chorus=bf&16?t+1.6:0;o.ult=bf&32?100:0;o.orb=bf&64?t+1.6:0;o.hide=bf&128?t+.6:0;o.dy=Array.isArray(p.dy)?[num(p.dy[0],0,1e6)|0,num(p.dy[1],0,99999)|0]:null;o.hat=num(p.ht,0,HATS.length-1)|0;
  /* 상대가 보낸 순간부터 지금까지 흐른 만큼 앞당겨 계산해 두고, 화면 속 위치와의 차이는 조금씩 메워요 */
  const h=o.sd??={ghost:true},sp0=(h.sp=o.sp),kb=num(p.k,0,15)|0;Object.assign(h,{x,y,vx:num(p.vx,-1300,1300),vy:num(p.vy,-1300,1300),f:p.f<0?-1:1,g:!!p.g,r:o.r,c:o.c,cheer:o.cheer,hop:p.hq?1:0,dj:num(p.dj,0,5),dash:num(p.ds,0,300)/1000,load:o.load,coy:0,buf:0,walk:0,on:p.g&&y<ground(x)-3?plats.find(q=>Math.abs(q.y-y)<3&&Math.abs(q.x-x)<q.w/2+8)||null:null});
  o.keys={l:kb&1,r:kb>>1&1,j:kb>>2&1,d:kb>>3&1};
  let ahead=clamp((o.rtt??60)/2000,0,.22);while(ahead>0){const d=Math.min(ahead,.016);step(h,o.keys,d);ahead-=d}
  o.ex=o.x-h.x;o.ey=o.y-h.y;if(Math.hypot(o.ex,o.ey)>420)o.ex=o.ey=0;
  o.mq=p.mq===0||p.mq===1?p.mq:undefined;if(!p.en&&o.full?.en)p.en=o.full.en;o.full=p;
  hearWho(o,p);if(hearLob(o,p))return id;
  hearRoom(o,p);hearLamp(o,p);
  hearRelic(o,p);hearPath(o,p);
  /* 상대가 쓴 공격과 스킬: 번호가 새로운 것만 한 번씩. 다른 방에 있는 사람의 것은 안 보여요(보이는 사람은 allies와 같아요) */
  const here=!o.away&&(o.ep??ROOM.ep)===ROOM.ep;
  if(Array.isArray(p.cs)){let top=o.csN??-1;for(const q of p.cs.slice(-6)){if(!Array.isArray(q)||!(q[0]>top))continue;top=num(q[0],0,1e9);
    if(o.heard&&here)perform(o,num(q[1],0,59)|0,num(q[2],0,W,o.x),num(q[3],-3000,200,o.y),q[4]<0?-1:1,false,typeof q[5]==='string'?q[5].slice(0,14):num(q[5],0,W))}o.csN=Math.max(o.csN??-1,top)}
  /* 골렘: 각자 준 피해를 더해서 체력을 셈하니 모두 같은 숫자가 나와요 */
  if(Array.isArray(p.gd)){const L=num(p.gd[0],1,99999,1)|0;if(L>G.life)rise(L);if(L===G.life){const put=(k,v)=>G.by.set(k,Math.max(G.by.get(k)||0,num(v,0,5000)));put(id,p.gd[1]);if(p.gd[2]&&typeof p.gd[2]==='object')for(const[k,v]of Object.entries(p.gd[2]).slice(0,8))if(/^u[a-z0-9]{1,9}$/.test(k)&&k!==uid&&!S.others.has(k))put(k,v)}} // 나간 사람이 준 피해도 이어서 셈해요
  if(Array.isArray(p.ga)&&p.ga[0]>G.n){G.n=num(p.ga[0],0,1e9);if(o.heard&&!G.dead&&camp())golemDo(p.ga[1]?1:0,num(p.ga[2],0,W,G.x),num(p.ga[3],-3000,200,0))}
  if(Array.isArray(p.say)&&p.say[1]!==o.sayN){o.sayN=p.say[1];if(SAYS[p.say[0]]&&o.heard)o.saying=[SAYS[p.say[0]],t+2.6]}hearBet(o,p.gb,t);o.heard=true;return id;
}
function gone(id,via){const o=S.others.get(id);if(o&&!(via==='p2p'&&performance.now()-(o.relay??-1e9)<5000)){S.others.delete(id);if(!LOB.on&&o.hi)toast(`${o.name}님이 퇴장했습니다`)}}

