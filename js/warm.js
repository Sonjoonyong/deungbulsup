/* ===== 미리 그려 두기 =====
   큰 그림을 한꺼번에 그리면 휴대폰이 잠깐 멈춰요. 방이 조용할 때 다음 방에 나올 그림을 한 장에 하나씩 그려 둬요. */
const warm={key:'',jobs:[],wait:0,seen:new Set()};
/* 브라우저는 그림을 처음 쓸 때 몰아서 칠하기도 해요. 작은 점 하나에 써 봐서 지금 칠하게 해요 */
const settle=c=>{BLANK.getContext('2d').drawImage(c,0,0,1,1);return c};
/* 적 하나가 쓰는 그림 조각을 알아내요. 그리지 않고 이름만 적어요. */
function mobParts(k){
  const L=[],n=now(),q=addMob(-1,k,W/2,0);mobs.splice(mobs.indexOf(q),1);
  artWait=L;g.save();g.beginPath();g.rect(0,0,0,0);g.clip();
  try{for(const a of[null,...MOBS[k].acts])for(const p of a?[.5,1.15]:[0]){q.act=a&&{k:a,t0:n-ACT[a].w*p,x:q.x,y:q.y,f:1};q.hit=n;drawMob(q,n)}}catch{}
  finally{artWait=null;g.restore()}
  return L}
/* 이펙트 조각: 지금 함께하는 직업이 기본 기술과 궁극기에 쓰는 것들. 처음 쓸 때 멈칫하지 않게 한 장씩 구워 둬요 */
const FXWARM={
  '':'comet#ffd98a wave#ffd98a needle#ffd98a burst#ffd98a comet#a8ecff',
  guard:'comet#8fdcff shell#8fdcff rampart#8fdcff wave#8fdcff front#ffd98a smoke#cbb894 dome#ffd98a shaft#ffd98a',
  stone:'sweep#b9f29a comet#b9f29a needle#ffc46b burst#ffc46b smoke#cbb894 comet#ffc46b shell#ffc46b sweep#c3dcd6',
  hunter:'needle#a8ecff front#a8ecff burst#a8ecff comet#ffc46b front#ffd98a needle#fffdf4 shaft#bcd4ff shaft#ffd98a',
  shade:'sweep#b48cff sweep#5b45c4 needle#b48cff needle#5b45c4 burst#b48cff comet#b48cff wisp#5b45c4 comet#ffc46b',
  herb:'shaft#b9f29a sweep#a8ecff comet#b9f29a plume#b9f29a plume#ffd98a wave#b9f29a',
  bard:'comet#b9f29a shaft#ffd98a shaft#a8ecff shaft#b9f29a front#ffd98a front#a8ecff comet#ffc46b wave#a8ecff'};
const warmFx=()=>{const J=[],T=new Set(['',me.r]);for(const o of S.others.values())T.add(o.r);for(const r of T)for(const q of(FXWARM[r]||'').split(' ')){const[a,c]=q.split('#');if(c)for(let i=0;i<FXT[a][2];i++)J.push(()=>settle(fxTex(a,'#'+c,FXT[a][2]>1?(i+.5)/FXT[a][2]:0)))}return J};
const warmMob=(J,k)=>{if(!warm.seen.has(k))J.push(()=>{warm.seen.add(k);J.push(...mobParts(k))})};
function warmPlan(){
  const J=warmFx(),d=camp()?1:R.d+1,Z=zoneOf(d),z=likeOf(Z);if(d>lastOf())return J;
  /* 큰 나무에서는 지난 판의 지역 배경이 안 보이니 그 캔버스를 다시 써요 */
  if(zoneArt.zone!==z&&SKIES[z]){const s=zoneArt.soon?.zone===z?zoneArt.soon:zoneArt.soon={zone:z,backs:[]};for(let i=0;i<4;i++)if(!s.backs[i])J.push(()=>{if(zoneArt.soon!==s)return;let c;if(camp()){c=zoneArt.backs[i];zoneArt.backs[i]=null;zoneArt.zone=0}s.backs[i]=settle(zoneBack(z,i,c||undefined))})}
  if(R.gates?.some(q=>q.k==='boss'))J.push(...growParts(d)); // 보스를 이기면 바뀔 모습
  if(R.gates?.some(q=>q.k==='boss')){const k=bossOf(d);if(R.k!=='boss')J.push(()=>{setArena(k);settle(arena.c)},()=>bowlArt.c);warmMob(J,k)}
  /* 그 지역에 나오는 적과 맨 앞의 그림자 */
  J.push(()=>frontArt(z),...PROPS[z].map(a=>()=>settle(a.c)));for(const[k]of POOL[Z])warmMob(J,k);if(d>1)warmMob(J,'nest')
  return J}
/* 문 앞에서 떠나기를 기다리는 동안 그 문 너머의 땅을 한 장에 하나씩 그려요. 숲의 모양을 잠깐 바꿨다가 그대로 되돌려요 */
function warmAhead(){
  const q=R.gates?.[me.gate];if(!q||camp()||!R.hold)return false;
  const keep=[land,W,plats.slice(),herbs.slice(),moths.slice()];
  try{
    shapePath(...pathOf(q.k,R.d+(R.k==='halt'?0:1)));const key=landKey();
    if(ahead?.key!==key){if(ahead)for(const c of[...ahead.chunks,...ahead.plats])if(c)c.width=0;ahead={key,chunks:Array(Math.ceil(W/CH)).fill(null),plats:plats.map(()=>null)}}
    let i=ahead.chunks.indexOf(null);if(i>=0){ahead.chunks[i]=paintChunk(i);return true}
    i=ahead.plats.indexOf(null);if(i>=0){ahead.plats[i]=paintPlat(plats[i],i);return true}
    return false
  }finally{land=keep[0];W=keep[1];[plats,herbs,moths].forEach((L,i)=>L.splice(0,99,...keep[2+i]))}}
function warmTick(){
  /* 이 방의 땅에서 아직 안 보인 곳이 먼저예요 */
  let i=chunks.indexOf(null);if(i>=0)return void chunkAt(i);i=platArt.indexOf(null);if(i>=0)return void platAt(i);
  if(R.clear&&warmAhead())return;
  if(!(camp()||R.clear)||++warm.wait%3)return;
  const key=R.ep+'/'+R.d+'/'+R.k;if(warm.key!==key){warm.key=key;warm.jobs=warmPlan()}
  /* 이미 그린 조각은 금방 끝나니 이어서 해요 */
  const t=performance.now();while(warm.jobs.length&&performance.now()-t<2){try{warm.jobs.shift()()}catch{}}}

/* 아직 그림이 없는 적은 as에 적힌 적의 그림을 빌려 써요 */
for(const k in MOBS){const a=MOBS[k].as;if(a){MART[k]??=MART[a];SELF[k]??=SELF[a];if(!SELF[k])delete SELF[k]}}
