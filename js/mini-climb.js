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
  draw:(t,dt)=>drawClimb(t,dt),flood:(n,L,T)=>drawDust(n,L,T,'#b48ce0'),free:()=>miniFree()};
/* ----- 그림 ----- */
function drawClimb(t,dt){const m=mini,D=m.D,F=CLIMB.floor;miniRoom(t,dt,{way:300,up:D*.17,gy:F,front:'top',veil:'#150c2a',
  back(n,lights){if(D<420){miniScenery(F+D,300,lights,4);miniGround(F+D,300)}
    /* 골짜기의 큰 버섯 기둥이 천천히 내려가요 */
    const big=PROPS[2][0];for(let i=0;i<40;i++){const h=260+i*230,r=rngOf(i*31+7),y=F-(h-D*.72)+120;if(y<-60||y>900)continue;const s=(i%2?-1:1),x=s*(330+r()*110),k=1.15+r()*.5;g.save();g.translate(W/2+x,y-500);g.scale(k*s,k);g.globalAlpha=.55;put2(big);g.restore();g.globalAlpha=1;lights.push([W/2+x,y-500-200*k,170,'#9fdcff',.32])}
    m.laps.forEach((s,i)=>{if(!i)return;const y=clY(s+60,D);if(y<-120||y>600)return;for(const x of[-330,-165,0,165,330])if(D>=s-6||i===3){lights.push([W/2+x,y-572,100,'#ffd376',.75]);}for(const x of[-330,-165,0,165,330]){g.globalAlpha=D>=s-6?1:.6;g.drawImage(lanternArt,W/2+x-10,y-588,20,29);g.globalAlpha=1;ink(g,`M${W/2+x} ${y-500}V${y-560}`,null,'#c9b98a66',1.4)}});
    m.T.forEach((q,i)=>{const y=clY(q[1],D);if(y<-90||y>640)return;const x=clX(q,D),W2=Math.round(q[2]);if(W2>600)for(let k=-2;k<=2;k++)miniPlat(x+k*165,y,205,'b',k+2);else miniPlat(x,y,W2,q[3],i%3);if(q[3]==='m')lights.push([W/2+x,y-500,120,'#ffb8e8',.5])})},
  body(n,lights){miniGems(m,lights);for(const o of m.O){if(o.k==='b'){const X=batX(o,D);if(Math.abs(X)>MV.x1+60)continue;miniMob('bat'+Math.round(o.at),'bat',X,batY(o,D)+14,o.s);lights.push([W/2+X,batY(o,D)-500,110,'#c9b2ff',.6])}
      else{const y=clY(o.h,D);if(y<-90||y>620)continue;const p=puffAt(o,D),a=p.w>.05||p.go?{k:'puff',t0:n-(p.go?ACT.puff.w+(1-p.go)*.4:p.w*ACT.puff.w),n:0,seen:new Set()}:null;miniMob('sh'+Math.round(o.h),'shroom',o.x,y,o.x>0?-1:1,{act:a});lights.push([W/2+o.x,y-540,120,'#d9a0ff',.5]);
        if(p.go){const u=1-p.go;for(let i=0;i<9;i++){const a=i/9*TAU+o.ph,l=PUFF*(.35+.6*ease(Math.min(1,u*2)));shine(g,'#c98fe8',W/2+o.x+Math.cos(a)*l,y-526+Math.sin(a)*l*.8,30,.5*p.go)}}}}},
  wash(n,lights){ /* 차오르는 독안개 */
    const{L}=MV,B=MV.y1-500,H=118;for(let i=0;i<5;i++){const x=L+(((i*.31+t*.03*(1+i%3))%1.3+1.3)%1.3-.15)*vw;shine(g,i%2?'#a44fc8':'#5f2f9c',x,B-6+Math.sin(t*.9+i)*8,150+i%3*36,.6)}const d=grad(g,B-H,B,'rgba(110,40,150,0)','rgba(74,20,110,.82)');g.fillStyle=d;g.fillRect(L,B-H,vw,H+2)},
  over(n){for(const o of m.O){if(o.k==='b'){const u=1-(o.at-D)/80;if(u>0&&u<1)climbWarn(o.s,o.y,u,t);continue}const y=clY(o.h,D);if(y<-90||y>620)continue;const p=puffAt(o,D);if(p.w>.12||p.go)miniEdgeRed(()=>g.arc(W/2+o.x,y-526,PUFF-6,-Math.PI/2,-Math.PI/2+TAU*(p.go?1:p.w)),p.go?.75:.3+.35*p.w,1.6)}
    miniEdgeRed(()=>{for(let x=-520;x<=520;x+=16){const X=W/2+x,Y=MV.y1-534+Math.sin(x*.03+t*1.6)*5;x<=-520?g.moveTo(X,Y):g.lineTo(X,Y)}},.34,1.1)}})}
/* 옆에서 날아올 자리의 가는 표시. s=1 왼쪽에서, -1 오른쪽에서 */
function climbWarn(s,y,u,t){const a=(.3+.6*clamp(u,0,1))*(calm?1:.75+.25*Math.sin(t*16)),x=s>0?MV.x0:MV.x1;miniEdgeRed(()=>{for(const o of[0,11]){const X=W/2+x+s*(20+o);g.moveTo(X,y-511);g.lineTo(X+s*11,y-500);g.lineTo(X,y-489)}},a,2)}
