/* ===== 버섯 골짜기의 미니게임: 버섯 오르기 =====
   아래에서 독안개가 차올라서 버섯과 덩굴을 딛고 위로 올라가요. 화면은 저절로 올라가고, 아래로 떨어지면 갇혀요 */
const CLIMB={floor:420,row:92};
/* 발판의 자리: [가로, 높이 h, 너비, 종류, 흔들리는 폭, 흔들림의 시작]. 놀이판에서는 420-(h-D) */
const clX=(q,D)=>q[0]+(q[4]?Math.sin(D/62+q[5])*q[4]:0),clY=(h,D)=>CLIMB.floor-(h-D);
function climbCourse(r){const T=[],P=[],O=[];const near=(a,m)=>a+(r()*2-1)*m;let h=0,c=0;
  const add=(x,h,w,k='b',sw=0)=>T.push([clamp(x,-380+sw,380-sw),h,w,k,sw,r()*TAU]),gem=(x,h)=>P.push([x,h+44]),bat=(at,y,s)=>O.push({k:'b',at,y,s}),puff=(i,ph)=>{const q=T[i];O.push({k:'p',x:q[0]+(q[0]>c?1:-1)*q[2]*.3,h:q[1],ph})};
  const wideRow=(h)=>{T.push([0,h,820,'b',0,0]);c=0},laps=[0,1000,2150,3560];
  for(let i=0;i<3;i++){const end=laps[i+1]-60;h=i?laps[i]+60:0;if(i)wideRow(h);let j=0;
    while(h+CLIMB.row<end){h+=CLIMB.row;j++;const s=r()<.5?-1:1;let x=clamp(c+s*(90+r()*110),-270,270);if(Math.abs(x-c)<70)x=clamp(c-s*150,-270,270);const w=i===0?200:i===1?172:158,n=T.length;
      if(j%4===3){ /* 튀는 버섯: 두 줄을 한 번에 */
        add(x,h,122,'m');add(x-Math.sign(x||1)*(230+r()*50),h+8,w-20);c=x;gem(x,h+112);h+=CLIMB.row+16;x=clamp(c+s*(60+r()*90),-280,280);add(x,h,w+10);add(x>0?x-270:x+270,h-22,w-20);c=x}
      else{add(x,h,w,'b',i&&j%3===1?46+i*14:0);add(x>0?x-250-r()*60:x+250+r()*60,h+near(0,12),w-10);if(j%2)gem(x,h);c=x;if(i&&j%4===1)puff(n+1,r()*TAU)}
      if(i&&j%3===2){bat(h-300+r()*40,130+r()*170,r()<.5?-1:1)}if(i>1&&j%3===0)bat(h-250,110+r()*150,r()<.5?-1:1)}}
  wideRow(laps[3]+40);return{T,P:P.slice(0,28),O,laps}}
const BATV=3.3,batX=(o,D)=>-o.s*(540-(D-o.at)*BATV),batY=(o,D)=>o.y+Math.sin((D-o.at)*.11)*16;
/* 포자버섯의 숨: 0~1 부풀고(붉은 고리), 그다음 잠깐 포자가 퍼져요 */
const puffAt=(o,D)=>{const u=((D+o.ph*20)%126)/126;return u<.5?{w:u/.5,go:0}:u<.78?{w:0,go:1-(u-.5)/.28}:{w:0,go:0}},PUFF=60;
MINIS[2]={k:'climb',n:'독안개가 차오릅니다!',d:'버섯과 덩굴을 밟고 위로 올라가세요',c:'#d9b8ff',go:'오르기',gem:'버섯 등',win:'골짜기 위까지 올라왔습니다',laps:[0,1000,2150,3560],v:[66,78,88],soft:3,wide:26,tall:.42,
  set:climbCourse,start(e,i){const D=mini.D;e.x=W/2+[-120,120,0,-220,220,60][i%6];e.y=(D?clY(D+60,D):CLIMB.floor)-500;e.g=true;e.pf=mini.T?(D?1+mini.T.findIndex(q=>q[1]===D+60):0):0},
  solid(m,D){const L=[[0,CLIMB.floor+D,1200,'f',1]];for(const q of m.T){const y=clY(q[1],D);L.push(y<-200||y>760?[0,9e3,0,'b',1]:[clX(q,D),y,q[2],q[3]])}return L},
  bad(m,D,x,y,r){for(const o of m.O){if(o.k==='b'){const X=batX(o,D);if(Math.abs(X)<545&&Math.hypot(X-x,batY(o,D)-y)<19+r)return'b'}else{const Y=clY(o.h,D);if(Y<-90||Y>600)continue;const p=puffAt(o,D);if(p.go>0&&Math.hypot(o.x-x,Y-26-y)<PUFF-8+r)return'p'}}return''},
  goal(m,D,x,y){let best=null,b=1e9;for(const q of m.T){const Y=clY(q[1],D);if(Y>y-30||Y<y-210)continue;const X=clX(q,D),c=Math.abs(X-x)*.8+Math.abs(Y-(y-95))-(q[3]==='m'?20:0);if(c<b){b=c;best=[X,Y]}}const Y=Math.max(165,best?best[1]:200);return[best?best[0]*.96:0,Y]},
  need(m,X,Y,s){return s.g?0:s.vy>0?60:22},
  pearls:m=>m.P.map(([x,h])=>[W/2+x,clY(h,m.D)-500]),
  tick(m,dt,t){for(const o of m.O)if(o.k==='b'&&!o.cry&&m.D>o.at-60&&m.D<o.at){o.cry=1;sound('w_bat',{v:.4,x:W/2-o.s*400})}},
  draw:(t,dt)=>drawClimb(t,dt),flood:(n,L,T)=>{if(mini.ph===0&&miniBakeOne()===0)clBakeOne();miniVeil(n,L,T,'#b48ce0','#150c2a')},free:()=>miniFree()};
