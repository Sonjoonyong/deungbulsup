/* ===== 미리 그려 두기 =====
   큰 그림을 한꺼번에 그리면 휴대폰이 잠깐 멈춰요. 방이 조용할 때 다음 방에 나올 그림을 한 장에 하나씩 그려 둬요. */
const warm={key:'',jobs:[],wait:0};
/* 보스가 쓰는 그림 조각을 알아내요. 그리지 않고 이름만 적어요. */
function bossParts(k){
  const L=[],n=now(),q=addMob(-1,k,W/2,0);mobs.splice(mobs.indexOf(q),1);
  artWait=L;g.save();g.beginPath();g.rect(0,0,0,0);g.clip();
  try{for(const a of[null,...MOBS[k].acts])for(const p of a?[.5,1.15]:[0]){q.act=a&&{k:a,t0:n-ACT[a].w*p,x:q.x,y:q.y,f:1};q.hit=n;drawMob(q,n)}}catch{}
  finally{artWait=null;g.restore()}
  return L}
function warmPlan(){
  const J=[],d=camp()?1:R.d+1,z=zoneOf(d);if(d>LAST)return J;
  /* 큰 나무에서는 지난 판의 지역 배경이 안 보이니 그 캔버스를 다시 써요 */
  if(zoneArt.zone!==z&&SKIES[z]){const s=zoneArt.soon?.zone===z?zoneArt.soon:zoneArt.soon={zone:z,backs:[]};for(let i=0;i<4;i++)if(!s.backs[i])J.push(()=>{if(zoneArt.soon!==s)return;let c;if(camp()){c=zoneArt.backs[i];zoneArt.backs[i]=null;zoneArt.zone=0}s.backs[i]=zoneBack(z,i,c||undefined)})}
  if(R.gates?.some(q=>q.k==='boss')){const k=bossOf(d);if(R.k!=='boss')J.push(()=>setArena(k));J.push(()=>J.push(...bossParts(k)))}
  return J}
/* 문 앞에서 떠나기를 기다리는 동안 그 문 너머의 땅을 한 장에 하나씩 그려요. 숲의 모양을 잠깐 바꿨다가 그대로 되돌려요 */
function warmAhead(){
  const q=R.gates?.[me.gate];if(!q||camp()||!R.hold)return false;
  const keep=[land,W,plats.slice(),herbs.slice(),moths.slice()];
  try{
    shapePath(...pathOf(q.k,R.d+1));const key=landKey();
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
