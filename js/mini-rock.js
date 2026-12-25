/* ===== 이끼 숲의 미니게임: 바위 피하기 =====
   커다란 바위가 뒤에서 굴러와서 숲길을 달려요. 땅은 저절로 뒤로 흐르고, 앞에서는 작은 바위가 굴러오거나 통통 튀어 오고, 위에서 떨어져요 */
const ROCK={floor:420,home:-130,back:.62,rest:-660,near:-196,R:170};
const rkX=(o,D)=>ROCK.home+(o.s-D-ROCK.home)*(1+(o.k==='r'||o.k==='h'?ROCK.back:0)),rkY=(o,D)=>o.k==='h'?ROCK.floor-o.r-Math.abs(Math.sin((o.s-D-ROCK.home)/o.w*Math.PI+o.ph))*o.a:ROCK.floor-o.r;
/* 떨어지는 바위: 땅의 표시가 먼저 뜨고(warn) 떨어진 뒤 부서져요. u=0 떨어지기 시작, 1 땅에 닿음 */
const FALLR={warn:270,drop:120,rest:46},rkFall=(o,D)=>(D-(o.at-FALLR.drop))/FALLR.drop;
function rockCourse(r){const O=[],P=[],G=[],L=[],T=[];let s=560;const gem=(a,y)=>P.push([a,y]),roll=(a,R)=>O.push({k:'r',s:a,r:R}),hop=(a,ph=0)=>O.push({k:'h',s:a,r:27,a:168,w:250,ph}),gap=(a,w)=>{G.push([a,w]);gem(a,292)},fall=(a,x)=>O.push({k:'f',s:a,r:34,at:a-x}),ledge=(a,y,w)=>{T.push([a,y,w]);gem(a,y-42)};
  const put=k=>{if(k==='r'){roll(s,27);gem(s,300);s+=360}else if(k==='R'){roll(s,42);gem(s,276);s+=400}else if(k==='rr'){roll(s,25);roll(s+330,25);s+=560}else if(k==='g'){gap(s,118+r()*22);s+=360}else if(k==='h'){hop(s,r()<.5?0:.5*Math.PI);s+=390}
    else if(k==='f'){const x=ROCK.home+(r()-.3)*90;fall(s,x);fall(s+190,x+(r()<.5?-110:120));s+=430}else if(k==='l'){ledge(s,308,190);roll(s+10,42);s+=420}else if(k==='gr'){gap(s,120);roll(s+300,27);s+=570}else if(k==='S'){L.push(s-80);fall(s+60,60);s+=430}};
  const mix2=(a,...b)=>{for(let i=b.length;--i>0;){const j=r()*(i+1)|0;[b[i],b[j]]=[b[j],b[i]]}return[...a,...b]};
  for(const k of mix2(['r','g'],'r','l','f'))if(s<2300)put(k);s=3260;for(const k of mix2(['r'],'h','f','R','g','rr','l','gr'))if(s<5650)put(k);s=6560;for(const k of mix2(['h'],'S','R','f','rr','gr','S','h','l','f'))if(s<9500)put(k);
  return{O,P:P.filter(q=>q[0]<9800).slice(0,28),G,L,T}}
/* 뒤쫓는 큰 바위의 앞면(가로) */
const RUSH={warn:260,go:90,hold:60,back:230};
function rkBig(m,D){const Z=ROCK,base=D<3000?-560:D<6300?-500:-468;for(const s of m.L){const d=D-s;if(d<-RUSH.warn||d>RUSH.go+RUSH.hold+RUSH.back)continue;if(d<0)return{x:base,warn:clamp((d+RUSH.warn)/110,0,1)};if(d<RUSH.go)return{x:lerp(base,Z.near,ease(d/RUSH.go)),warn:0,go:1};if(d<RUSH.go+RUSH.hold)return{x:Z.near,warn:0,go:1};return{x:lerp(Z.near,base,ease((d-RUSH.go-RUSH.hold)/RUSH.back)),warn:0}}return{x:base,warn:0}}
MINIS[1]={k:'rock',n:'바위가 굴러옵니다!',d:'앞으로 달리며 바위와 구덩이를 뛰어넘으세요',c:'#a9ecd9',go:'달리기',gem:'숲의 빛',win:'굴러오는 바위에서 벗어났습니다',laps:[0,2700,6000,9900],v:[212,242,270],wide:24,
  set:rockCourse,run:m=>m.ph===1?m.q.v[m.lap]:0,lo:m=>rkBig(m,m.D).x+70,
  start(e,i){e.x=W/2+ROCK.home+[0,-46,46,-92,92,138][i%6];e.y=ROCK.floor-500;e.g=true;e.pf=0},
  /* 땅은 구덩이 사이의 조각들. 발판은 그 뒤에 */
  solid(m,D){const L=[];let a=-700;for(const[s,w]of m.G){const l=s-w/2-D,r=s+w/2-D;L.push([(a+l)/2,ROCK.floor,Math.max(0,l-a),'f',1]);a=r}L.push([(a+1400+12e3-D)/2,ROCK.floor,Math.max(0,12e3-D+1400-a),'f',1]);for(const[s,y,w]of m.T)L.push([s-D,y,w,'b',1]);
    for(let i=0;i<m.G.length;i++)if(L[i][2]<=0)L[i][1]=9e3;return L},
  bad(m,D,x,y,r){if(rkBig(m,D).x>x-r)return'big';for(const o of m.O){if(o.k==='f'){const X=o.s-D,u=rkFall(o,D);if(Math.abs(X-x)>70||u<.2||D>o.at+FALLR.rest)continue;const Y=u<1?lerp(-80,ROCK.floor-o.r,u*u):ROCK.floor-12;if(Math.hypot(X-x,Y-y)<o.r-4+r)return'f';continue}
      const X=rkX(o,D);if(Math.abs(X-x)<o.r+r&&Math.hypot(X-x,rkY(o,D)-y)<o.r-3+r)return'r'}return''},
  goal(m,D,x){const b=rkBig(m,D+60),J=b.go||b.warn;const p=m.P.find(([s],i)=>!(m.bits>>i&1)&&Math.abs(s-D-ROCK.home)<120);return[J?-30:p?clamp(p[0]-D,-190,20):ROCK.home,p?p[1]+36:ROCK.floor]},
  pearls:m=>m.P.map(([s,y])=>[W/2+s-m.D,y-500]),
  tick(m,dt,t){const b=rkBig(m,m.D);if(b.warn&&!m.growl){m.growl=1;sound('crumble',{v:.6});toast('큰 바위가 덮쳐 옵니다! 앞으로 달리세요')}if(b.go&&m.growl===1){m.growl=2;quake=Math.max(quake,.4);sound('boom',{v:.7})}if(!b.warn&&!b.go)m.growl=0;
    for(const o of m.O)if(o.k==='f'&&!o.hit&&m.D>=o.at&&m.D<o.at+60){o.hit=1;const x=W/2+o.s-m.D;burst(x,ROCK.floor-510,'#9fd0b0',10);sound('crack',{x,v:.5});quake=Math.max(quake,.14)}},
  draw:(t,dt)=>drawRock(t,dt),flood:(n,L,T)=>drawDust(n,L,T,'#8fc4b4'),free:()=>miniFree()};

/* ----- 그림 ----- */
/* 바위: 결은 구르고, 빛과 그늘은 제자리에 있어요 */
const boulderTex=art2(212,212,106,106,q=>{const r=rngOf(77);let d='';for(let i=0;i<=22;i++){const a=i/22*TAU,l=100*(1-.05*Math.abs(Math.sin(a*3.5+1))-.025*Math.sin(a*8));d+=(i?'L':'M')+(Math.cos(a)*l).toFixed(1)+' '+(Math.sin(a)*l).toFixed(1)}const p=new Path2D(d+'Z');q.fillStyle='#8fa198';q.fill(p);q.save();q.clip(p);
    for(let i=0;i<34;i++){const a=r()*TAU,l=Math.sqrt(r())*96,x=Math.cos(a)*l,y=Math.sin(a)*l;oval(q,x,y,8+r()*24,5+r()*13,r()<.5?'#66796f':'#b4c2b2',r()*3)}
    for(let i=0;i<7;i++){const a=r()*TAU,x=Math.cos(a)*70,y=Math.sin(a)*70;ink(q,`M${x} ${y}q${-x*.4+r()*20} ${-y*.3} ${-x*.7} ${-y*.8+r()*24}`,null,'#2f4243',2.6);ink(q,`M${x+2} ${y+2}q${-x*.4+r()*20} ${-y*.3} ${-x*.7} ${-y*.8+r()*24}`,null,'#a9b8aa66',1.2)}
    for(const[a0,n]of[[.6,20],[3.4,26],[5,12]])for(let i=0;i<n;i++){const a=a0+(r()-.5)*1.1,l=66+r()*34;oval(q,Math.cos(a)*l,Math.sin(a)*l,5+r()*13,4+r()*8,r()<.45?'#3c8f72':r()<.7?'#246a5c':'#6dbb8c',a+1.57)}q.restore()},{lit:'#cfe8d8',dark:'#b9c4c8',gray:.08,brush:1}),
  boulderShade=fxArt(212,212,106,106,q=>{q.save();q.beginPath();q.arc(0,0,97,0,TAU);q.clip();const d=q.createRadialGradient(-34,-42,12,0,0,108);d.addColorStop(0,'rgba(226,246,230,.34)');d.addColorStop(.35,'rgba(120,160,150,.04)');d.addColorStop(.7,'rgba(8,28,34,.26)');d.addColorStop(1,'rgba(3,14,20,.66)');q.fillStyle=d;q.fillRect(-106,-106,212,212);q.restore()});
function boulder(x,y,R,a){const k=R/98;g.save();g.translate(W/2+x,y-500);g.scale(k,k);g.save();g.rotate(a);put2(boulderTex);g.restore();put2(boulderShade);g.restore()}
function drawRock(t,dt){const m=mini,D=m.D,F=ROCK.floor,v=m.ph===1?m.q.v[m.lap]:0;miniRoom(t,dt,{way:D,gy:F,run:v,veil:'#0b1c1e',
  back(n,lights){miniScenery(F,D,lights,3);m.q.laps.forEach((s,i)=>{if(i)miniLine(s-D+ROCK.home,D>=s-6,lights,60,F)});miniGround(F,D,m.G.map(([s,w])=>[s-w/2-D,s+w/2-D]));for(const[s,y,w]of m.T)if(Math.abs(s-D)<MV.x1+150)miniPlat(s-D,y,w,'b',s%5|0)},
  body(n,lights){const{x0,x1}=MV,vis=(X,r)=>X>x0-r&&X<x1+r;miniGems(m,lights);
    for(const o of m.O){if(o.k==='f'){const X=o.s-D,u=rkFall(o,D);if(!vis(X,60))continue;if(u<0||D>o.at+FALLR.rest+80)continue;const Y=u<1?lerp(-80,F-o.r,u*u):F-o.r*.2;if(u<1)boulder(X,Y,o.r,u*4);else{const p=clamp((D-o.at)/126,0,1);g.globalAlpha=1-p;for(let i=0;i<5;i++)boulder(X+(i-2)*(10+p*34),F-9-Math.sin(p*3.1)*(20+i%2*22),11-i%3*2.5,i+p*5);g.globalAlpha=1}continue}
      const X=rkX(o,D);if(!vis(X,o.r+10))continue;const Y=rkY(o,D);if(o.k==='h')oval(g,W/2+X,F-499,o.r*(.6+.4*Y/F),4,'#02100f66');boulder(X,Y,o.r,(X-ROCK.home)/o.r);lights.push([W/2+X,Y-500,o.r*3.2,'#dcf2e2',.62])}
    const b=rkBig(m,D),R=ROCK.R;if(b.x>x0-30){boulder(b.x-R*.93,F-R+8,R,D/R);lights.push([W/2+b.x-40,F-500-R*1.3,190,'#d8f0dc',.55]);if(!calm&&m.ph===1&&Math.random()<dt*14)burst(W/2+b.x-40+Math.random()*30,F-503,'#7fae98',1)}},
  over(n){miniPits(m.G.map(([s,w])=>[s-w/2-D,s+w/2-D]),F);const x0=MV.x0,x1=MV.x1;for(const o of m.O){if(o.k==='f'){const X=o.s-D,p=(D-(o.at-FALLR.warn))/FALLR.warn;if(p>0&&p<1&&X>x0&&X<x1){const u=clamp(p*1.2,0,1);miniEdgeRed(()=>g.ellipse(W/2+X,F-499,(o.r+8)*(1.5-.5*u),5,0,0,TAU),.35+.5*u,1.8)}}
      else{const X=rkX(o,D);if(X>x0-30&&X<x1+30)miniEdgeRed(()=>g.arc(W/2+X,rkY(o,D)-500,o.r+1,Math.PI*.62,Math.PI*1.38),.5,1.2);else if(X>=x1+30&&X<x1+430)swWarn(x1,o.k==='h'?F-120:F-o.r,1-(X-x1)/430,t)}}
    const b=rkBig(m,D);if(b.warn){g.save();g.setLineDash([13,10]);const X=W/2+ROCK.near+18;hazLine(X,-420,X,F-500,b.warn*(calm?.9:.72+.28*Math.sin(t*14)),2);g.restore()}}})}
/* 땅에서 보는 앞뒤: 먼지와 안개가 화면을 덮었다가 걷혀요. 물이 차는 헤엄치기 말고는 모두 이것을 써요 */
function drawDust(n,L,T,c){const m=mini,u=m.ph===0?clamp((m.at-.5)/(MINI.swap-.5),0,1):m.ph===3?1-clamp((m.at-MINI.land)/1.5,0,1):0;if(u<=0)return;const t=now();g.save();const d=grad(g,T,T+vh,'#0000',c+'55');g.globalAlpha=u;g.fillStyle=d;g.fillRect(L,T,vw,vh);
  for(let i=0;i<7;i++){const x=L+((i*.37+t*.045*(1+i%3))%1.3-.15)*vw,y=T+vh*(.98-u*(.25+.11*(i%5)));shine(g,c,x,y,vw*(.26+.05*(i%3)),.5*u)}g.globalAlpha=u*u*u;g.fillStyle='#0b1c1e';g.fillRect(L,T,vw,vh);g.restore()}
