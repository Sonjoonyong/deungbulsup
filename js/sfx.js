/* ===== 효과음: 언제 무엇을 낼지 =====
   소리의 모양은 clay.js에 있어요. */
/* 함께하는 직업의 기술, 궁극기, 변형만 만들어 둬요. 새 직업이 오면 다른 것보다 먼저 */
const jobsBaked=new Set(),shapesOf=k=>[...Array(SFX[k].n||1).keys()].map(i=>k+'/'+i+'/0');
function bakeJobs(){const kiln=mix1().kiln,add=(name,L)=>{if(!jobsBaked.has(name)){jobsBaked.add(name);kiln.want(L().flatMap(shapesOf),1)}};
  for(const e of fighters())if(SKILLS[e.r]){if(R.d>=2)add(e.r+'+',()=>Object.keys(SFX).filter(k=>k.startsWith('form_'+e.r)));add(e.r,()=>[0,1,2].map(i=>e.r+i).concat('ult_'+e.r))}add('tip'+me.r,()=>['tip_'+me.r])}
/* 보스 방 바로 앞에서 등장 소리를, 보스 방에서 퇴장 소리를 만들어 둬요. 지난 것은 비워요 */
const moved=(k,up=0)=>shiftOf(SONGS[k].root+up);
function bakeShow(){const boss=R.k==='boss'&&!R.clear,k=boss?mobs.find(q=>MOBS[q.k].boss)?.k:!camp()&&stepOf(R.d)===PER-1?bossOf(R.d+1):null,at=k&&(boss?'fall_':'enter_')+k;if(!k||bakeShow.at===at)return;bakeShow.at=at;const m=mix1();
  for(const q of m.bufs.keys())if(/^(enter|fall)_/.test(q)&&!q.includes('_'+k+'/'))m.bufs.delete(q);m.kiln.want((boss?[0,2]:[0]).map(u=>at+'/'+moved(k,u)+'/0'),1)}


/* 지금 음악의 으뜸음. 조가 있는 효과음은 라(62)에서 이만큼 옮겨요 */
const keyNow=()=>typeof tune!=='undefined'&&tune?.key||{root:62,mode:'maj'};
const shiftOf=root=>((root-62+5)%12+12)%12-5;
/* sound(이름, {v 크기, x 자리, w 예고 시간, off 이미 지난 시간}) */
function sound(k,{v=1,x=null,w=0,off=0,rate=1,t,n}={}){
  if(!soundOn())return false;if(R.k==='boss'){const o=SWAP[fightNow]?.[k];k=(typeof o==='function'?o():o)||k}const S=SFX[k];if(!S)return false;
  let pan=0;if(x!==null){const d=x-me.x,far=Math.abs(d);v*=clamp(1.25-far/1150,0,1);pan=clamp(d/780,-.75,.75)}
  let i=n??(S.n?Math.random()*S.n|0:0);const W=Math.round(w*20)/20;if(S.cue)i=shiftOf(keyNow().root);else if(S.move)i=k[0]==='f'?shiftOf(keyNow().root):moved(k.split('_')[1]); // 퇴장은 지금 울리는 곡의 조로else if(S.key)rate*=2**(shiftOf(keyNow().root)/12);else if(S.n)rate*=.95+Math.random()*.1;
  return mix1().play(k+'/'+i+'/'+W,S,{v,pan,rate,off,t})}
const sfx=(k,v=1)=>sound(k,{v:Math.min(1.25,v)});
const rung=[]; // 같은 음이 연달아 울리면(회복이 이어질 때) 한 번만
function chime(i,v=1){if(!soundOn()||ac.currentTime-(rung[i]??-9)<.4)return;rung[i]=ac.currentTime;const{root,mode}=keyNow();sound('chime',{v,rate:2**((2+shiftOf(root)+FIVE[mode][clamp(i,0,5)])/12)})}
const hopSound=up=>sound(up?'up':'land');
/* 기본 공격의 소리는 연속기의 차례를 따라가요. 노래꾼은 올라가는 세 음이 두 가지이고, 첫 음에서 고른 것을 셋째까지 이어요 */
const tuneOf=(e,s)=>(s|0)>1?e.tune3||0:e.tune3=Math.random()<.5?3:0;
/* 기술 소리. 친구 것은 작게, 있는 쪽에서 들려요 */
function voice(e,id,v=0,arg=0){const L=e.late,own=e===me,x=own?null:e.x;e.late=null;
  if(L&&L.eta>L.hit+.03){soon(L.eta-L.hit,()=>{if(!e.down)voice(e,id,v,arg)});return}const off=L?Math.max(0,L.hit-L.eta):0; // 내리꽂는 스킬은 닿는 때에 소리를 맞춰요
  if(id===4)sound(SFX['evo_'+e.r+4+v]?'evo_'+e.r+4+v:'ult_'+e.r,{v:own?1:.7,x});else{const k=SFX['evo_'+e.r+id+v]?'evo_'+e.r+id+v:'form_'+e.r+id+(v>2?v-3:v);sound(v&&SFX[k]?k:e.r+id,{v:own?1:.45,x,off,n:id?undefined:e.r==='stone'&&e.rage?2:clamp((arg|0)-1,0,e.r==='sword'?4:2)+(e.r==='bard'?tuneOf(e,arg):0),rate:id||e.r==='bard'||e.r==='herb'?1:.97+Math.random()*.06})}}

/* 처음 들어오면 틈틈이 하나씩 미리 만들어 둬요. 한꺼번에 만들면 화면이 멈칫해요. 악기 음은 readySongs가 뒤에 이어 넣어요 */
let bakedAll=false;
function bakeAll(){if(bakedAll)return;bakedAll=true;mix1().kiln.want(Object.keys(SFX).filter(k=>SFX[k].len&&!SFX[k].late).flatMap(shapesOf))}

/* 보스 방과 우두머리 방에 들어서면 큰 공격의 예고를 지금 조와 막판 조(온음 위)로 만들어 둬요. 앞 보스의 것은 비워요 */
function bakeBoss(){const m=mix1(),B=mobs.filter(q=>MOBS[q.k].boss||q.chief);if(!B.length)return;for(const k of m.bufs.keys())if(/^(jump|move|gather|stay|freeze)\//.test(k))m.bufs.delete(k);
  const S0=SONGS[songNow()],root=S0.root+(S0.shift||0),L=new Set([...B.some(finale)?['move/'+CURTAIN_W]:[],...B.flatMap(q=>[...MOBS[q.k].acts,q.extra,q.extra2,...(finale(q)?LASTB[q.k].sig:[])]).filter(k=>ACT[k]&&!OWNCUE.has(k)&&!(FOE_SMALL[k]&&!B.some(q=>MOBS[q.k].boss))).map(k=>warnOf(k)+'/'+Math.round(ACT[k].w*20)/20)]);
  for(const q of B)for(const v of(CUES2[q.k]||'').split(' '))if(v)L.add(v);
  m.kiln.want([0,2].flatMap(u=>[...L].map(v=>{const[k,w]=v.split('/');return k+'/'+shiftOf(root+u)+'/'+w})),1)}

/* ===== 적의 공격 소리 =====
   보스의 예고는 방 전체에 닿는 공격이 있어서 멀어도 들려요. mobs를 지켜보다가 예고가 시작될 때와 공격이 터질 때 소리를 내요. 멀티에서 늦게 들은 예고는 지난 만큼 건너뛰어요 */
const FOE_WARN={jump:['roots','spikes','charge','roll','swoop'],gather:['nova','eclipse']},
  FOE_HIT={dash:'whoosh',orb:'orb',puff:'gas',dive:'whoosh',lob:'lob',bite:'bite',cleave:'cleave',slam:'thump',roots:'creak',acorn:'lob',call:'call',dust:'spray',swoop:'whoosh',pillar:'beam',charge:'hooves',spikes:'shards',rain:'ash',nova:'nova',roll:'roll',leap:'leap',bounce:'leap',burst:'lob',clouds:'gas',ringshot:'spray',sweep:'sweep',eclipse:'nova'};
/* 큰 공격 앞의 울음: 보스마다 높이가 달라요 */
const FOE_ROAR=['call','nova','charge','roll','eclipse'],ROAR={oldroot:.86,turtle:.76,queen:1.6,king:1.15,stag:1,owl:1.4,angler:.7,knight:.94,spider:1.75,bear:.62,moth:1.5};
/* 맞는 쪽의 몸 */
const BODY={frog:'soft',lily:'soft',eel:'dark',hedge:'fur',vine:'wood',page:'rock',shard:'glass',mole:'fur',prism:'glass',hare:'fur',snowolf:'fur',icicle:'glass',star:'glass',scarab:'rock',shadow:'dark',angler:'soft',knight:'rock',spider:'glass',bear:'fur',moth:'fur',thorn:'rock',turtle:'rock',oldroot:'wood',nest:'wood',bat:'fur',wolf:'fur',owl:'fur',wisp:'dark',guardian:'dark',ember:'dark',stag:'dark'},bodyOf=m=>'hit_'+(m===G?'rock':m.k?BODY[m.k]||'soft':'wood');
/* 때린 순간: 내 것은 또렷하게, 아군 것은 작게 그쪽에서. 센 한 방에는 묵직한 소리를 얹어요 */
function struck(m,own,big,block){if(!own)return sound(bodyOf(m),{v:.35,x:m.x});if(block)return sound('block');sound(bodyOf(m),{v:big?.8:1});sound('tip_'+me.r);if(big)sound('big')}
/* 작은 적의 예고는 적이 아니라 공격을 따라가요. 같은 소리면 같은 공격이에요 */
const FOE_SMALL={hop:'moss',dash:'thorn',orb:'wisp',puff:'shroom',dive:'bat',lob:'bloom',bite:'wolf',cleave:'guardian',boom:'ember'};
/* 새 지역 적의 공격은 이름이 그대로 소리 이름이에요: 예고 w_이름, 공격 a_이름 */
for(const k in SFX)if(/^w_/.test(k)&&ACT[k.slice(2)]&&!FOE_SMALL[k.slice(2)]){const n=k.slice(2);FOE_SMALL[n]=n;if(SFX['a_'+n])FOE_HIT[n]='a_'+n}
/* 방마다 필요한 소리만 들고 있어요: 그 지역의 적과 보스가 쓰는 공격, 그 방에서만 나는 소리. 나머지는 비웠다가 방에 들어설 때 다시 만들어요.
   지역이 바뀌기 두 방 전부터 다음 지역 것도 만들어요. 새 방만의 소리가 생기면 ROOM_ONLY에 한 줄을 더해요 */
const ROOM_ONLY={wave:['wave'],horde:['wave'],guard:['alarm','dim'],twin:['alarm','lit'],walk:['alarm','dim','ember_go','ember_stop'],nest:['hatch','nestfall'],trade:['coin'],spring:['sip'],altar:['altar','pray'],runner:['jingle','goldcatch','goldaway'],
  elite:['fuse','again','split','chill','ward','trophy'],vents:['ventup','ventfire'],stars:['starfall','starhit'],
  boss:['beam','hooves','thump','cleave','shards','hopcue','lampnote']}; // 여러 번 이어지는 보스 공격이 따로 불러요
const foeActs=z=>[...POOL[z],...SWARM[z]].flatMap(([k])=>[...MOBS[k].acts,MORE[k]?.[0]]),hitSfx=k=>SFX['a_'+k]?'a_'+k:FOE_HIT[k],idOf=k=>k.split('/')[0];
let foeOnly=null;
function bakeFoes(){if(bakeFoes.at===R.ep)return;bakeFoes.at=R.ep;const m=mix1(),d=Math.max(1,R.d);
  foeOnly??=new Set([...Object.keys(SFX).filter(k=>/^[aw]_/.test(k)),...Object.keys(ACT).map(hitSfx),...Object.values(ROOM_ONLY).flat()].filter(k=>SFX[k]));
  const A=[...mobs.flatMap(q=>[...MOBS[q.k].acts,q.extra,q.extra2,...(finale(q)?LASTB[q.k].sig:[]),...(MOBS[q.k].boss?['call',...KIN[q.k]||[]]:[])]),...foeActs(zoneOf(d)),...stepOf(d)>=PER-1&&d<lastOf()?foeActs(zoneOf(d+1)):[]].filter(Boolean);
  const L=[...new Set([...A.flatMap(k=>['w_'+(FOE_SMALL[k]||k),hitSfx(k)]),...(ROOM_ONLY[R.k]||[]),...ROOM_ONLY[R.ev]||[],...R.k!=='boss'?ROOM_ONLY.elite:[],...vents.length?ROOM_ONLY.vents:[],...starry()?ROOM_ONLY.stars:[]])].filter(k=>SFX[k]&&!(R.k==='boss'&&SWAP[mobs.find(q=>MOBS[q.k].boss)?.k]?.[k])),out=k=>foeOnly.has(idOf(k))&&!L.includes(idOf(k));
  /* 보스를 이기고 나오면 그 보스의 예고와 등장, 퇴장도 비워요. 예고는 들어설 때 bakeBoss가 다시 구워요 */
  const past=k=>R.k!=='boss'&&(R.k!=='chief'&&SFX[idOf(k)]?.cue||/^(enter|fall)_/.test(k)&&stepOf(R.d)!==PER-1);
  for(const k of m.bufs.keys())if(out(k)||k.includes('/')&&past(k))m.bufs.delete(k);if(R.k!=='boss')bakeShow.at='';m.kiln.drop(k=>k.includes('/')&&out(k));m.kiln.want(L.flatMap(shapesOf),1)}
const warnOf=k=>FOE_WARN.jump.includes(k)?'jump':FOE_WARN.gather.includes(k)?'gather':'move';
function foeSounds(){
  if(!me.in||!soundOn())return;const t=now();
  otherSounds(t);spotSounds(t);
  for(const q of mobs){if((q.broke|0)>(q.rang|0)){q.rang=q.broke;sound('crumble',{x:q.x})}const a=q.act;const boss=MOBS[q.k].boss;if(q.dead||!a||!boss&&Math.abs(q.x-me.x)>1150)continue;const A=ACT[a.k];if(!A||A.quiet)continue;
    if(!a.told){a.told=1;const late=Math.max(0,t-a.t0);if(late<A.w){if(boss&&FOE_ROAR.includes(a.k))sound('roar',{x:q.x,rate:ROAR[q.k]||1});const small=!boss&&FOE_SMALL[a.k];if(small)sound('w_'+small,{x:q.x,v:q.el?1.2:1});else if(a.k!=='call'&&!OWNCUE.has(a.k)&&(boss||q.chief)){const k=warnOf(a.k);sound(k,{x:k==='gather'?null:clamp(lerp(me.x,q.x,.6),me.x-400,me.x+400),w:A.w,off:late})}}}
    if(a.on&&!a.rang){a.rang=1;const k=hitSfx(a.k);if(k)sound(k,{x:boss?clamp(q.x,me.x-620,me.x+620):q.x,v:boss?1:.6})}}}
/* ===== 새 보스: 여러 번 이어지는 공격은 번마다 예고를 따로 내요 =====
   때와 자리는 모두 bosses2.js와 bosses3.js의 값을 그대로 읽어요. 거기를 바꾸면 소리도 따라가요(CUES2의 길이만 여기서 맞춰요).
   TOLL[공격]=(보스,공격)=>[위험한 때, 예고, 몇 초 앞에서, 크기] 목록. OWNCUE는 처음 예고도 여기서 내는 공격 */
const OWNCUE=new Set(['lamps','whip','drops','floaty','stare','guardup','plunge','dusk','gobble']);
const failBeat=q=>[ACT[q.act.k].d,'gather',FAIL2],thickBeats=(q,a,from,every,warn)=>{const k=Math.max(0,Math.floor((now()-a.t0-from)/every)),T=from+k*every+warn;return T<ACT[a.k].d-FAIL2?[[T,'move',warn,.55]]:[]};
const TOLL={
  breach:()=>[[ACT.breach.w+BREACH.T,'move',.95]],lances:q=>LANCE.T.slice(1,half2(q)?3:2).map(T=>[T,'move',.95]),
  whip:(q,a)=>WHIP.T.slice(0,half2(q)?4:3).map((T,i)=>[T,whipHi(a,i)?'stay':'jump',.75]),guardup:()=>[[GUARD.off,'move',.95]],joust:(q,a)=>!a.run&&a.no>0&&a.at?[[a.at+.62,'jump',.6]]:[],
  deep:q=>[failBeat(q)],bramble:(q,a)=>[...propsOf('rose').length?thickBeats(q,a,THICK.from,THICK.every,THICK.warn):[],failBeat(q)],
  zig:q=>ZIG.T.slice(1,zigN(q)).map(T=>[T,'move',.7]),web:()=>[[WEB.land,'move',1.05]],drops:(q,a)=>PLUNGE.T.map((T,i)=>[T,'move',.8,1,plungeX(a,i)]),
  hall:(q,a)=>[...propsOf('gem').length?thickBeats(q,a,HALL.from,HALL.every,HALL.warn):[],failBeat(q)],
  maul:q=>MAUL.T.slice(1,half2(q)?4:3).map(T=>[T,'move',.7]),belly:(q,a)=>(a.ice||[]).map(T=>[T+.8,'move',.8]),breath:(q,a)=>a.two?[[2.45,'move',.7]]:[],den:q=>[failBeat(q)],
  seed:()=>[[SEED.burst,'move',1.2]],floaty:()=>FLOAT.T.map(T=>[T,'jump',.85]),stare:q=>STARE.open.slice(0,stareN(q)).map(z=>[z[0],'freeze',.8]),feast:q=>[failBeat(q)],
  /* 별 놀이(moth.js): 내리꽂기는 매번, 별 없는 밤은 모이라고 한 번, 더 작아지는 두 번째 밤에 한 번 더 */
  plunge:q=>PLUMB.T.slice(0,plumbN({two:half2(q)})).map(T=>[T,'move',1.2]),dusk:q=>[[DUSK.T[0],'gather',1.7],...half2(q)?[[DUSK.T[1],'move',1.2]]:[]],gobble:()=>[[GOB.ring[0],'move',1.2]]};
const CUES2={angler:'move/0.95 gather/1.7',knight:'move/0.95 jump/0.75 stay/0.75 move/0.65 jump/0.6 move/1.05 gather/1.7',spider:'move/0.7 move/1.05 move/0.8 move/1.2 gather/1.7',bear:'move/0.7 move/0.8 gather/1.7',moth:'move/1.2 jump/0.85 freeze/0 gather/1.7'};
/* 그 보스가 쓰지만 acts에는 없는 공격: 장면과 장면의 작은 것 */
const KIN={angler:['deep','gnaw'],knight:['bramble'],spider:['hall','plunge'],bear:['den','icefall'],moth:['feast','swallow','plumb']};
/* 보스 파일이 옛 이름으로 부르는 소리를 그 보스의 것으로 바꿔요 */
const SWAP={angler:{thump:'a_lamps'},knight:{cleave:'a_whip',shards:'a_lances'},spider:{thump:'a_plunge',beam:'a_zig'},bear:{cleave:'a_maul',shards:'a_icefall'},moth:{shards:'a_seed',nova:()=>fightAct==='dusk'?'a_dusk':'a_floaty',sweep:'a_gale',thump:'a_plumb',a_plunge:'a_plumb',gas:'a_swallow',spray:'a_seed'}};
/* 다가오는 것이 내게 닿기까지 몇 초: [이름표, 초] */
const COMING={tide:(q,a,p)=>[0,1].slice(0,a.two?2:1).map(i=>{const x=tideX(a,i,p);return[i,x===null?9:(me.x-x)*((a.n+i)%2?1:-1)/TIDE.v]}),
  snow:(q,a,p)=>[0,1,2,3].slice(0,half2(q)?4:3).map(i=>{const z=rollAt(a,i,p);return[i,z?(me.x-z[0])*z[1]/ROLLS.v:9]}),den:(q,a,p)=>denBall(p).map(([j,x,s])=>[j,(me.x-x)*s/DEN.v]),gale:(q,a,p)=>GALE.T.map((T,i)=>[i,T+Math.abs(me.x-galeC(a))/470-p])};
let fightNow='',fightAct='';
function bossBeats(t){
  fightNow='';if(R.k!=='boss'||R.clear)return;
  for(const q of mobs){if(!MOBS[q.k].boss||q.dead)continue;fightNow=q.k;const a=q.act;fightAct=a?.k||'';if(!a||q.stun>t||!TOLL[a.k]&&!COMING[a.k]&&a.k!=='lamps')continue;const p=t-a.t0,S=a.cues??=new Set(),once=(id,T,len,f)=>{if(p>=T-len&&p<T-.1&&!S.has(id)){S.add(id);f(p-(T-len))}};
    for(const[T,k,len,v=1,x]of TOLL[a.k]?.(q,a)||[])once('b'+T.toFixed(2),T,len,off=>sound(k,{v,x:k==='gather'||k==='freeze'?null:clamp(x??lerp(me.x,q.x,.6),me.x-400,me.x+400),w:k==='freeze'?0:len,off}));
    for(const[id,eta]of COMING[a.k]?.(q,a,p)||[])if(eta<=.42&&eta>.1&&!S.has('h'+id)){S.add('h'+id);sound('hopcue',{off:.42-eta,v:a.k==='den'?.7:1})}
    /* 초롱의 차례: 켜질 때 한 번, 물 때 한 번. 소리는 나와 가장 가까운 그 차례의 초롱에서 */
    if(a.k==='lamps')for(let k=0;k<4;k++){let x=me.x,best=1e9;for(let i=0;i<=lanes2(LAMP.gap);i++){const X=laneOf(a,i,LAMP.gap),D=Math.abs(X-me.x);if(lampNo(a,i)===k&&X<W&&D<best){best=D;x=X}}
      for(const[id,T]of[['s',.3+k*LAMP.show],['e',LAMP.bite+k*LAMP.step-.12]])if(p>=T&&p<T+.2&&!S.has(id+k)){S.add(id+k);sound('lampnote',{x:me.x+clamp((x-me.x)*1.6,-500,500),v:id==='s'?1.6:1.2,rate:2**([0,2,5,7][k]/12),off:0})}}}}
/* 보스의 틈, 불씨, 둥지, 정예처럼 따로 부르는 곳이 없는 소리 */
const ears={};
function otherSounds(t){
  const s=ears,same=s.ep===R.ep&&!R.clear,go=R.k==='walk'&&!!R.go,cold=!me.down&&chilled(me);
  if(same&&R.k==='walk'&&!R.turn&&go!==s.go)sound(go?'ember_go':'ember_stop',{x:R.wx});if(same&&cold&&!s.cold)sound('chill');
  bakeJobs();bakeFoes();bakeShow();bossBeats(t);
  for(const q of coals)if(!q.rang){q.rang=1;if(t-q.t<.6&&Math.abs(q.x-me.x)<600)sound('fuse',{x:q.x,off:Math.max(0,t-q.t)})}
  for(const q of mobs){const boss=MOBS[q.k].boss,x=q.x,near=Math.abs(x-me.x)<1000;
    if(boss){if(q.sayAt&&q.sayAt!==q.sayRang){q.sayRang=q.sayAt;if(near)sound('crack',{x})}
      const low=!q.dead&&q.stun>t&&q.broke>0;if(q.lowWas&&!low&&!q.dead&&near)sound('roar',{x,v:.8,rate:(ROAR[q.k]||1)*1.12});q.lowWas=low}
    if(q.k==='nest'){if(q.anRang===undefined)q.anRang=q.an;if(q.an>q.anRang){q.anRang=q.an;sound('hatch',{x})}if(q.dead&&!q.fell){q.fell=1;if(!R.clear||t-q.dead<.3)sound('nestfall',{x})}}
    if(q.el){if(q.again&&!q.againRang){q.againRang=1;sound('again',{x})}if(q.dead&&!q.fell){q.fell=1;if(isT(q,6)&&!R.clear)sound('split',{x})}}
    if(!q.dead&&q.hit!==q.hitRang){q.hitRang=q.hit;if(t-q.hit<.2&&near&&warded(q))sound('ward',{x})}}
  for(const q of mobs)if(q.dead&&!q.heardDead){q.heardDead=1;const boss=MOBS[q.k].boss,v=t-q.dead<.4&&q.gone;if(v&&boss)sound('fall_'+q.k,{off:Math.max(0,t-q.dead)});else if(v&&q.k==='goldy')sound(t-q.at>24.9?'goldaway':'goldcatch',{x:q.x});else if(v&&q.el&&!R.clear)sound('trophy',{x:q.x});else if(v&&q.k!=='nest')sound(bodyOf(q),{x:q.x,v:.7,rate:.72})}
  if(R.k==='boss'&&s.enter!==R.ep){s.enter=R.ep;const b=mobs.find(q=>MOBS[q.k].boss),late=Math.max(0,t-R.at);if(b&&!R.clear&&late<1){sound('enter_'+b.k,{off:late});soon(1.3-late,()=>{if(!b.dead&&R.k==='boss')sound('roar',{v:1.2,rate:ROAR[b.k]})})}}
  /* 아군이 쓰러지고 일어남. 방을 옮길 때 한꺼번에 일어나는 것은 조용히 */
  for(const e of fighters())if(e!==me){const d=e.down?1:0;if(e.downWas!==undefined&&d!==e.downWas&&!camp()&&s.ep===R.ep&&!R.clear&&t-R.at>1)sound(d?'fallen':'risen',{x:clamp(e.x,me.x-500,me.x+500)});e.downWas=d}
  /* 보호막이 다 막아 줌, 기술이 다시 준비됨 */
  const sh=me.shT>t?me.sh:0;if(sh<s.sh-.5&&me.shT>t&&me.hp>=s.hp)sound('soak');
  for(const i of[1,2]){const c=me.cd[i]>t;if(!c&&s['c'+i]&&!me.down&&!camp())sound('again'+i);s['c'+i]=c}
  Object.assign(s,{ep:R.ep,go,cold,sh,hp:me.hp})}
/* 오늘의 숲(daily.js): 문 곁, 떠나는 순간, 결과 화면의 새 기록. 졌을 때는 진 가락이 지나간 뒤에 울려요 */
const dayEar={};
function daySounds(t){
  const s=dayEar,L=['daynear','daytick','dayleave'],near=camp()&&Math.abs(me.x-DAYX)<260&&$('end').hidden&&!tale;
  if(near&&!s.near)mix1().kiln.want(L.flatMap(shapesOf));s.near=near;
  if(near&&t>(s.next||0)){s.next=t+2.6+Math.random()*1.6;sound('daynear',{x:DAYX})}
  if(s.camp&&!camp()&&dayOf(R.seed)&&R.d===1)sound('dayleave');s.camp=camp();
  if(s.ep!==R.ep){s.ep=R.ep;s.due=0;if(R.d>1)for(const k of mix1().bufs.keys())if(k.startsWith('day'))mix1().bufs.delete(k)}
  if(!camp())dayNew=0;else if(dayNew&&!$('end').hidden){if(!s.due){s.due=t+(R.end===1?2.6:.6);mix1().kiln.want(shapesOf('dayfresh'))}else if(t>s.due){dayNew=0;sound('dayfresh')}}else if(s.due)dayNew=s.due=0}
/* 마지막 보스와 다시 켜기. 예고 소리는 모두 위험한 순간에 끝나요(last.js의 LEGS, DROP, QUILL, BRAND) */
const lastEar={};
function lastSounds(t){
  const s=lastEar,go=(k,q,T,p,len,x=q.x)=>{ // T에 위험해지는 공격의 예고를 len초 앞에서 한 번
    const id=k+T;if(p>=T-len&&p<T-.1&&!q.act.cues.has(id)){q.act.cues.add(id);sound(k,{x,off:p-(T-len)})}};
  if(s.ep!==R.ep){ // 같은 판의 같은 방이 다시 열렸거나(다시 켜기) 판의 가운데로 들어왔을 때(이어하기)
    if(!camp()&&(s.seed===R.seed&&s.d===R.d||!s.d&&(R.d>1||s.ep===undefined)))sound('relit');Object.assign(s,{ep:R.ep,seed:R.seed,d:R.d});
    if(R.k==='boss'&&R.d>=lastOf())mix1().kiln.want(['turnhoof','inhale','feather','brand','surge'].flatMap(shapesOf))}
  if(R.k!=='boss'||R.d<lastOf()||R.clear)return;
  for(const q of lastBosses()){const a=q.act,st=q.stage|0;if(st>(q.stageRang|0))sound('surge',{x:q.x});q.stageRang=st;if(!a||q.stun>t)continue;a.cues??=new Set();const p=t-a.t0;
    if(a.k==='gulp')go('inhale',q,ACT.gulp.w,p,2.3);
    if(a.k==='gallop')for(let i=1;i<LEGS.length;i++)go('turnhoof',q,LEGS[i][0],p,.4);
    if(a.k==='curtain')DROP.forEach((T,i)=>{if(i&&p>=DROP[i-1]&&p<T-.4&&!a.cues.has(T)){a.cues.add(T);sound('move',{w:CURTAIN_W,off:p-DROP[i-1]})}});
    if(a.k==='moonwalk')QUILL.forEach((T,i)=>go('feather',q,T,p,.8,quillX(a,i)))}
  for(const b of brands)if(!b.rang){b.rang=1;if(b.e===me)sound('brand',{off:Math.max(0,t-b.t)})}}
const CURTAIN_W=1.15; // 깃털 장막의 둘째, 셋째 물결 사이
/* 땅과 뜻밖의 일: 별똥별, 불구멍, 금빛 통통이, 제단, 이슬꽃, 떨어진 등불, 출발 */
const spots={};
function spotSounds(t){
  const s=spots,age=t-R.at,x=me.x,nearest=L=>L.reduce((a,b)=>Math.abs(b-x)<Math.abs(a-x)?b:a);if(s.ep!==R.ep)Object.assign(s,{ep:R.ep,star:-1,vol:R.volley,lit:[],altar:R.altar,pray:0,step:0,hold:0});
  if(!R.clear&&!camp()){
    if(starry()&&age>3){const k=Math.floor((age-3)/STAR.every),p=(age-3)%STAR.every;const at=()=>nearest(Array.from({length:Math.ceil((W-90)/420)},(_,i)=>starX(k,i)));if(k!==s.star){s.star=k;if(p<.6)sound('starfall',{x:at(),off:p})}if(R.volley!==s.vol){s.vol=R.volley;sound('starhit',{x:at()})}}
    for(const q of vents){const p=ventAt(q),up=p>=0&&p<VENT.warn;if(up&&!q.up&&Math.abs(q.x-x)<650)sound('ventup',{x:q.x,off:p});q.up=up}
    for(const q of mobs)if(q.k==='goldy'&&!q.dead&&t>(q.bell||0)){q.bell=t+(Math.abs(q.vx)>60?.42:1.1);sound('jingle',{x:q.x})}
    if(R.ev==='altar'){const on=!R.altar&&fighters().some(e=>!e.down&&Math.abs(e.x-altarX())<58&&e.y>ground(altarX())-70);s.pray=on?s.pray+Math.min(.1,t-(s.t||t)):0;const n=on?1+(s.pray/.36|0):0;if(n>s.step&&n<6)sound('pray',{x:altarX(),rate:2**([0,2,5,7,12][n-1]/12)});s.step=n;if(R.altar&&!s.altar)sound('altar',{x:altarX()});s.altar=R.altar}
    if(R.k==='twin')R.lit.forEach((v,i)=>{if(v>=1&&s.lit[i]<1)sound('lit',{x:twinX()[i]});s.lit[i]=v})}
  for(const q of dews){if(q.got&&!q.rang)sound('dew',{x:q.x});q.rang=q.got}
  const left=R.hold>0?Math.max(0,Math.ceil(R.want-R.hold)):0;if(left&&left!==s.hold&&left<4)sound(R.gates[me.gate]?.k==='day'?'daytick':'leave',{rate:2**([7,5,0][left-1]/12)});s.hold=left;
  daySounds(t);lastSounds(t);s.t=t}
/* 버튼. 싸울 때 누르는 다섯 개는 기술 소리가 따로 있어요 */
document.addEventListener('click',e=>{const b=e.target.closest?.('button');if(b&&!/^(pJ|a\d)$/.test(b.id)&&!b.closest('#cards'))sound('tap')});
new MutationObserver(()=>{if(!$('bless').hidden)sound('cards')}).observe($('bless'),{attributes:true,attributeFilter:['hidden']});
setInterval(foeSounds,30);

/* ===== 숲의 배경 소리 =====
   재료는 clay.js의 AIR와 BITS. 음악이 꺼져 있어도 들리고, 싸울 때는 물러나요. */
class Air{
  constructor(mix){this.m=mix;this.out=mix.c.createGain();this.out.gain.value=0;this.out.connect(mix.low);this.name=''}
  go(name,t){if(this.name===name)return;this.name=name;const old=this.bed;if(old){old.g.gain.cancelScheduledValues(t);old.g.gain.setTargetAtTime(0,t,.5);old.s.stop(t+4)}this.bed=null;if(!name)return;
    for(const k of this.m.bufs.keys())if(k.startsWith('air/')&&k!=='air/'+name&&!AIR[name].bits.some(b=>k==='air/'+b[0]))this.m.bufs.delete(k); // 지난 곳의 소리는 비워요
    this.next=AIR[name].bits.map(([,s])=>t+Math.random()*s);const key='air/'+name;
    this.m.when([key],()=>{if(this.name!==name||this.bed)return;const t0=Math.max(t,this.m.c.currentTime);this.bed=this.m.start(this.m.buf(key),t0,{v:0,to:this.out,loop:true});this.bed.g.gain.setTargetAtTime(AIR[name].bed[2],t0,.8)})}
  tick(t,level){this.out.gain.setTargetAtTime(level,t,.6);if(!this.name)return;AIR[this.name].bits.forEach(([k,s],i)=>{if(t<this.next[i])return;this.next[i]=t+s*(.4+Math.random()*1.2);const b=this.m.part('air/'+k);if(b)this.m.start(b,t+.02,{v:.45+Math.random()*.55,rate:.93+Math.random()*.14,pan:Math.random()*1.6-.8,to:this.out,send:this.m.hallS,wet:.3})})}}
const airOf=z=>AIR['z'+z]?'z'+z:'z'+soundLike(z);
let air=null;
function airTick(t){const on=me.in&&soundOn();if(!on){if(air?.name)air.go('',t);return}air??=new Air(mix1());air.go(camp()||calmRoom()?'camp':airOf(zoneOf(R.d)),t);air.tick(t,camp()||calmRoom()||R.clear?1:mood.heat?.35:.8)}
