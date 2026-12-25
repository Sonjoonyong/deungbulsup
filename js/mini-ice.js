/* ===== 수정 동굴의 미니게임: 거울을 돌려 빛을 문까지 잇기 =====
   굴 셋을 차례로 지나요. 왼쪽 수정에서 나온 빛이 거울에 부딪혀 꺾여요. 거울 밑에서 뛰었다 내려앉으면 거울이 한 칸(45도) 돌고, 홈에 맞으면 잠겨요.
   거울의 수는 사람 수를 따라가요(마지막 굴은 한 사람에 하나). 그동안 천장에서 수정이 떨어지고, 거울에 맞은 수정은 거울을 돌려놓아요. 둘레에서는 어둠이 좁혀 와요.
   문에 빛을 한동안 비춰야 열려요. 그동안에도 수정이 떨어져 거울을 돌려놓으니, 저마다 맡은 거울을 지켜야 해요.
   돌린 횟수는 저마다 자기 몫만 세서 mg로 알리고, 모두의 몫을 더한 것이 거울의 방향이에요. 그래서 소식이 늦거나 겹쳐도 같아져요 */
const ICE={floor:430,lv:[430,312,196],up:140,limit:[30,40,48],ease:5,laps:[0,1000,2000,3000],open:[3,7,11],wait:1.1,pan:.9,fall:.5,warn:1.1,src:-476,door:[446,322]};
const icAng=(a,b)=>Math.atan2(b[1]-a[1],b[0]-a[0]);
function iceCourse(r){
  const n=clamp(R.n|0||1,1,6),CNT=[1+(n>1)+(n>3),clamp(n-1,3,5),Math.max(4,n)],P=[],rooms=CNT.map((N,c)=>{
    let l=c?r()<.5?1:0:1;const M=[],A=[];
    for(let i=0;i<N;i++){const x=(N===1?0:lerp(-290,290,i/(N-1)))+(r()-.5)*(N<4?50:16);if(i)l=l===0?1:l===2?1:r()<.6?2:0;M.push({x,l,y:ICE.lv[l],r0:1+(r()*3|0),v:r()*3|0})}
    if(c&&M.every(q=>q.l<2)){const i=M.findIndex((q,i)=>q.l===0&&i>0);if(i>0&&M[i-1].l===1&&(M[i+1]?.l??1)===1){M[i].l=2;M[i].y=ICE.lv[2]}}
    for(const q of M)if(q.l)A.push([q.x,q.y,132]);
    /* 두 층 위의 거울 옆에는 디딤돌 */
    M.forEach((q,i)=>{if(q.l===2&&!A.some(a=>a[1]===ICE.lv[1]&&Math.abs(a[0]-q.x)<185)){const s=q.x>0?-1:1;A.push([q.x+s*145,ICE.lv[1],112])}});
    const pt=M.map(q=>[q.x,q.y-ICE.up]),src=[ICE.src,clamp(pt[0][1]+(r()-.5)*90,90,340)];
    M.forEach((q,i)=>{const a=icAng(i?pt[i-1]:src,pt[i]),b=icAng(pt[i],i<N-1?pt[i+1]:ICE.door);q.in=a;q.ok=(a+b)/2;q.p=pt[i]});
    /* 떨어지는 수정: [때, 자리, 맞는 거울(-1이면 없음)] */
    const K=[],gap=[3.4,2.1,1.6][c],every=c?[0,4,3][c]-(n>3?1:0):0;let hit=0;for(let t=[5,4,3][c];t<ICE.limit[c]-1;t+=gap*(.8+r()*.4)){const aim=c&&++hit%every===0?r()*N|0:-1;K.push([t,aim<0?clamp((r()*2-1)*420,-430,410):M[aim].x+(r()-.5)*10,aim])}
    for(let i=0;i<5;i++){const a=A[i%Math.max(1,A.length)];P.push([c,a&&i%2?a[0]+(i%4===1?-40:40):-350+i*170+r()*40,a&&i%2?a[1]-46:384-(i%3?0:88)])}
    return{M,A,K,src,N}});
  return{rooms,O:rooms,L:[],P,sol:[],cn:new Map(),go:0,mgSeq:0}}
/* 지금 굴의 번호, 시작한 때, 지난 시간 */
const icFresh=m=>mgFresh(m,m=>{m.sol=[];m.cn=new Map();m.go=0;m.shown=-1});
const icBase=m=>miniLap(m.q,m.base),icK=m=>Math.min(2,icBase(m)+m.sol.length),icDone=m=>icBase(m)+m.sol.length>2;
const icT0=m=>m.sol.length?m.sol.at(-1)+ICE.wait+ICE.pan:.4,icTc=m=>m.ph===1?m.at-icT0(m):-1,icLimit=(m,k)=>ICE.limit[k]+ICE.ease*miniEase(m,k);
/* 보이는 굴: 푼 뒤 잠깐 빛을 보여 주고 다음 굴로 미끄러져 가요 */
const icView=m=>{const k=icBase(m)+m.sol.length;if(m.ph!==1||!m.sol.length)return Math.min(2,k);const u=clamp((m.at-m.sol.at(-1)-ICE.wait)/ICE.pan,0,1);return k>2?2:k-1+u*u*(3-2*u)};
/* 거울 i가 홈에서 얼마나 어긋났는지. 0이면 맞음 */
function icRot(m,k,i,tc=icTc(m)){const q=m.rooms[k].M[i];let n=q.r0;for(const v of m.cn.values())if(v.k===k)n+=v.c[i]|0;for(const[t,,a]of m.rooms[k].K)if(a===i&&t<=tc)n--;return((n%4)+4)%4}
const icLit=(m,k)=>{const L=m.rooms[k].M;let i=0;while(i<L.length&&!icRot(m,k,i))i++;return i};
const icLand=(o,x)=>{let y=ICE.floor;for(const[a,b,w]of o.A)if(Math.abs(a-x)<w/2+8)y=Math.min(y,b);return y};
MINIS[6]={k:'ice',n:'동굴이 어두워집니다!',d:'거울 밑에서 뛰어 거울을 돌리고, 문이 열릴 때까지 빛을 지키세요',c:'#9ff6ff',go:'빛 잇기',gem:'수정 불씨',win:'빛이 문에 닿았습니다',laps:ICE.laps,v:[1,1,1],wide:0,
  back:['어둠에 잠겼습니다','이 굴에서 다시 시작합니다','빛이 다음 굴까지 데려다줍니다'],set:iceCourse,
  pos(base,at,m){icFresh(m);if(m.ph!==1)return base;const k=icBase(m)+m.sol.length;if(k>2)return at-m.sol.at(-1)>1.5?3000:2990;return k*1000+980*clamp((at-icT0(m))/icLimit(m,k),0,1)},
  start(e,i){e.x=W/2-400+(i%6)*44;e.y=ICE.floor-500;e.g=true;e.pf=0;e.icG=true;e.pD=undefined},
  solid:m=>{const v=icView(m),k=Math.round(v),L=[[0,ICE.floor,1200,'f']];if(Math.abs(v-k)<.01)for(const[x,y,w]of m.rooms[k].A)L.push([x,y,w,'b']);return L},
  bad(m,D,x,y,r){const k=icK(m),tc=icTc(m);if(tc<0||icDone(m))return'';for(const[t,X]of m.rooms[k].K){const u=(tc-t+ICE.fall)/ICE.fall;if(u<0||u>1.12||Math.abs(X-x)>r+17)continue;const Y=lerp(-30,icLand(m.rooms[k],X)-16,Math.min(1,u)**2);if(Math.abs(Y-y)<r+26)return'k'}return''},
  reach:(e,m)=>!icDone(m)&&icTc(m)>icLimit(m,icK(m))?'dark':'',
  pearls:m=>{const v=icView(m);return m.P.map(([c,x,y])=>[W/2+x+(c-v)*1000,y-500])},
  news:m=>[m.sol.map(t=>Math.round(t*100)/100),[...m.cn].map(([u,v])=>[u,v.k,...v.c])],
  hear(v,m){if(!Array.isArray(v)||!Array.isArray(v[0])||!Array.isArray(v[1]))return;icFresh(m);
    v[0].slice(0,3-icBase(m)).forEach((t,i)=>{t=num(t,0,999);if(i<m.sol.length)m.sol[i]=Math.min(m.sol[i],t);else if(i===m.sol.length)m.sol.push(t)});
    for(const q of v[1].slice(0,8)){if(!Array.isArray(q)||typeof q[0]!=='string'||q[0]===uid)continue;const k=num(q[1],0,2)|0,c=q.slice(2,8).map(n=>num(n,0,999)|0),w=m.cn.get(q[0]);if(!w||k>w.k)m.cn.set(q[0],{k,c});else if(k===w.k)w.c=w.c.concat(Array(6).fill(0)).slice(0,6).map((n,i)=>Math.max(n|0,c[i]|0))}},
  tick(m,dt,t){icFresh(m);if(m.ph!==1)return;const k=icK(m),o=m.rooms[k],tc=icTc(m),done=icDone(m),v=icView(m);
    /* 다음 굴로 미끄러지는 동안에는 빛이 사람을 데려가요 */
    if(v%1>.001)for(const[i,e]of mineL().entries()){const X=-400+((standAt()+i)%6)*44,u=v%1;if(e.panK!==m.sol.length){e.panK=m.sol.length;e.panX=mnX(e);e.panY=e.y}e.x=W/2+lerp(e.panX,X,u);e.y=lerp(e.panY,ICE.floor-500,u);e.vx=e.vy=0;e.inv=Math.max(e.inv||0,t+.6);e.icG=true}
    for(const e of mineL()){const land=e.g&&!e.icG;e.icG=e.g;if(!land||e.bub||tc<-.2||done)continue;const x=mnX(e),y=mnY(e);let best=46,at=-1;o.M.forEach((q,i)=>{const d=Math.abs(q.x-x);if(Math.abs(q.y-y)<12&&d<best){best=d;at=i}});
      if(at>=0&&icRot(m,k,at)){const c=m.cn.get(uid)?.k===k?m.cn.get(uid):{k,c:[0,0,0,0,0,0]};c.c[at]=(c.c[at]|0)+1;m.cn.set(uid,c);me.acted=1}}
    /* 거울이 돌면 소리와 빛 */
    if(m.shown!==k){m.shown=k;m.was=o.M.map((q,i)=>icRot(m,k,i));m.turnAt=o.M.map(()=>-9)}
    o.M.forEach((q,i)=>{const n=icRot(m,k,i);if(n===m.was[i])return;m.was[i]=n;m.turnAt[i]=t;const x=W/2+q.x;if(n)sound('hit_glass',{v:.5,x});else{sound('lit',{v:.8,x});chime(2+i,.8);burst(x,q.p[1]-500,'#bff6ff',9)}});
    for(const[a,X]of o.K){const y=icLand(o,X);if(tc>=a&&tc-dt<a&&!done){sound('hit_rock',{v:.8,x:W/2+X});quake=Math.max(quake,.16);burst(W/2+X,y-510,'#8fd8f4',10)}else if(tc>=a-ICE.warn&&tc-dt<a-ICE.warn&&!done)sound('creak',{v:.35,x:W/2+X})}
    if(!done&&tc>0&&icLit(m,k)===o.N){m.go+=dt;if(m.go>ICE.open[k]&&m.sol.length<3-icBase(m)){m.sol.push(m.at);m.go=0;me.acted=1;sound('gate',{v:.8});quake=Math.max(quake,.2)}}else if(!done)m.go=Math.max(0,m.go-dt*.12);
    const left=icLimit(m,k)-tc;if(!done&&tc>0&&left<8&&m.told!==m.seq*9+k){m.told=m.seq*9+k;sound('dim');toast('어둠이 거의 다 왔습니다! 빛을 이으세요')}},
  /* 자동 플레이: 저마다 다른 거울을 맡아 올라가고, 홈에 맞을 때까지 뛰어요 */
  pilot(e,k,skill,dt){const m=mini,K=icK(m),o=m.rooms[K],tc=icTc(m),x=mnX(e),y=mnY(e),z=e.icz??={t:0,to:null};if(e.bub){k.r=x<-40?1:0;k.l=x>40?1:0;return}if(icView(m)%1>.001||icDone(m))return;
    z.t-=dt;if(z.t<=0){z.t=.1+(1-skill)*.8*Math.random();const F=fighters().filter(q=>!q.bub).sort((a,b)=>mgNo(a)-mgNo(b)),hurt=fighters().find(q=>q.bub),bad=o.M.map((q,i)=>i).filter(i=>icRot(m,K,i)),j=F.indexOf(e);
      if(hurt&&(F.length>2?j===0:1))z.to=[mnX(hurt),Math.min(ICE.floor,Math.max(196,mnY(hurt)+30)),-1];else if(bad.length){const i=bad[j%bad.length];z.to=[o.M[i].x,o.M[i].y,i]}else z.to=[330+(j%3)*30,ICE.floor,-1]}
    const[tx,ty,ti]=z.to;let gx=tx,jump=0;
    if(ty<y-20){const L=o.A.filter(a=>a[1]<y-15&&a[1]>y-135),aim=L.find(a=>Math.abs(a[0]-tx)<30&&Math.abs(a[1]-ty)<9)||L.sort((a,b)=>Math.abs(a[0]-tx)-Math.abs(b[0]-tx))[0];if(aim){gx=aim[0];const on=e.pf>0&&o.A[e.pf-1];if(e.g&&(Math.abs(x-gx)<aim[2]/2+34||on&&Math.abs(x-gx)<240&&(gx-x)*(x-on[0])>0&&Math.abs(x-on[0])>on[2]/2-14))jump=1}else if(ti<0&&Math.abs(x-tx)<60)jump=1}
    else if(ty>y+20){if(e.g&&e.pf>0&&Math.abs(x-tx)<60)k.d=1}
    else if(ti>=0&&e.g&&Math.abs(x-tx)<26)jump=2;
    /* 떨어질 자리는 비켜서요 */
    for(const[i,[t,X]]of o.K.entries())if(t>tc-.05&&t-tc<.8&&Math.abs(X-x)<54&&((i*7919+mgNo(e)*131+m.seq*17)%100)/100<.45+skill*.5){gx=x+(x>=X&&x<420||x<-420?90:-90);jump=0}
    k.l=gx<x-9?1:0;k.r=gx>x+9?1:0;if(jump&&e.g){k.jp=true;k.j=1;z.hold=jump===1?1:0}if(!e.g&&e.vy<0&&z.hold)k.j=1},
  draw:(t,dt)=>drawIce(t,dt),flood:(n,L,T)=>floodIce(n,L,T),free:()=>miniFree()};
