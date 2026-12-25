/* ===== 길 잃은 불씨와 적의 둥지 그림 ===== */
GLYPH.walk='M-4 -16A6 7 0 1 0 4 -16Q0 -10 -4 -16M-18 12h22M-2 5l8 7-8 7M12 12h6';GLYPH.nest='M-17 14C-20 -6 -10 -14 0 -14C10 -14 20 -6 17 14ZM-7 14C-9 2 -5 -4 0 -4C5 -4 9 2 7 14M-10 -13L-15 -20M10 -13L15 -20M0 -14v-7';GHUE.walk='#ffd08a';GHUE.nest='#c9a2ff';
/* 둥지: 가시덩굴이 감싼 고치. 적을 낳기 전에는 부풀고 가운데가 벌어지며 눈이 보여요 */
const NL='#150f28',thornV=(q,d,w)=>{ink(q,d,null,NL,w+4);ink(q,d,null,'#6f5a9c',w);ink(q,d,null,'#b9a2ea88',w*.25)};
const paintNest=q=>{ink(q,'M-50 4C-62 -30 -40 -74 0 -78C40 -74 62 -30 50 4Q0 16 -50 4Z',grad(q,-78,8,'#8a6cc0','#4a3478','#1f1438'),NL,3.2);
  for(const[x,y,r]of[[-30,-50,11],[32,-46,12],[-36,-16,9],[37,-12,8],[4,-68,8]]){oval(q,x,y,r,r*.9,'#2b1c50');oval(q,x-1,y-1,r*.8,r*.7,'#d06ad8');oval(q,x-r*.3,y-r*.35,r*.3,r*.22,'#ffd6ff')}
  ink(q,'M-24 -4C-30 -32 -14 -54 0 -56C14 -54 30 -32 24 -4Q0 6 -24 -4Z','#0f0720','#c08aff',2.6);
  thornV(q,'M-58 6C-60 -30 -46 -58 -22 -72',8);thornV(q,'M58 6C62 -30 44 -62 18 -76',8);thornV(q,'M-54 -2C-30 8 20 10 56 -2',7);
  for(const[x,y,a]of[[-58,-20,-1.5],[-48,-48,-1],[-28,-68,-.5],[59,-22,1.5],[48,-52,.9],[24,-73,.4],[-30,4,-2.6],[32,4,2.6]]){q.save();q.translate(x,y);q.rotate(a);ink(q,'M-5 2L0 -17 5 2Z','#d9c8ff',NL,1.6);q.restore()}};
MART.nest=art2(170,130,85,108,q=>{paintNest(q)});MART.nest.lit=null;RIM.nest='#c9a2ff';
const nestLeg=art2(40,110,20,100,q=>ink(q,'M-9 6Q-14 -46 6 -94Q4 -50 11 6Z',grad(q,-94,4,'#a98fe0','#4a3478','#1f1438'),NL,2.6));
const pangOf=(q,n)=>clamp(1-(q.next-n)/1.6,0,1)*(q.awake?1:.2);
SMALL.nest={back(q,n){const p=pangOf(q,n),t=calm?0:n;for(const[x,a]of[[-44,-.62],[-24,-.28],[24,.28],[44,.62]]){g.save();g.translate(x,2);g.rotate(a*(1+.35*p)+Math.sin(t*(1.6+p*14)+x)*(.03+.05*p));put2(nestLeg);g.restore()}shine(g,'#b07bff',0,-36,80+60*p,.35+.4*p)},
  front(q,n){const p=pangOf(q,n),t=calm?0:n,o=p*p;g.save();g.beginPath();g.ellipse(0,-28,21,25,0,0,TAU);g.clip();shine(g,p>.5?'#ff7ad8':'#b07bff',0,-24,24+30*p,.6+.4*p);
    // 안쪽에서 두리번거리는 눈
    const lx=Math.sin(t*1.1+q.id)*5;for(const s of[-1,1])oval(g,lx+s*7,-26-3*o,3.4+1.6*o,(calm||Math.sin(t*1.7+q.id)>-.93)?3.6+2.4*o:.7,'#fff0ff');g.restore();
    if(p>.05){g.globalAlpha=p;for(let i=0;i<5;i++){const x=-16+i*8;ink(g,`M${x-4} -52L${x} ${-42+4*o} ${x+4} -52Z`,'#ffe6ff')}g.globalAlpha=1}
    const u=mobHp(q)/q.max;if(u<.66)ink(g,'M-34 -62L-22 -46 -32 -34 -20 -18',null,'#ffb8f4',2.6);if(u<.33)ink(g,'M36 -58L24 -44 38 -28 28 -8M-6 -76L2 -64',null,'#ffb8f4',2.6)}};
/* 길 끝의 큰 등불: 불씨가 닿으면 켜져요 */
const homeArt=art2(190,250,95,240,q=>{const st=grad(q,-220,6,'#b9c9b4','#6f8f86','#27484c'),L='#143036';ink(q,'M-60 8L-50 -12H50L60 8Q0 18 -60 8Z',st,L,3);ink(q,'M-38 -12L-32 -28H32L38 -12Z',st,L,2.6);ink(q,'M-14 -28L-10 -84H10L14 -28Z',st,L,2.6);
  ink(q,'M-34 -84H34L26 -98H-26Z',st,L,2.4);for(const s of[-1,1])ink(q,`M${s*30} -98C${s*44} -130 ${s*44} -170 ${s*24} -200`,null,L,9),ink(q,`M${s*30} -98C${s*44} -130 ${s*44} -170 ${s*24} -200`,null,'#8aa898',5);ink(q,'M-62 -192Q-30 -206 -14 -230H14Q30 -206 62 -192Q0 -180 -62 -192Z',st,L,3);oval(q,0,-234,8,7,'#b9c9b4');moss(q,-14,-200,70,rngOf(12));moss(q,-10,-14,70,rngOf(13));moss(q,14,-90,40,rngOf(14))});
/* 불씨의 얼굴: 0 기다림, 1 걷는 중, 2 무서움, 3 도착 */
function emberFace(m,t){const E='#4a2208';if(m===3){for(const s of[-1,1])ink(g,`M${3+s*7-4} -15Q${3+s*7} -20 ${3+s*7+4} -15`,null,E,2.6);ink(g,'M-2 -10Q3 -2 8 -10Z','#a3341a',E,1.6)}
  else if(m===2){for(const s of[-1,1]){oval(g,3+s*7,-16,4.6,5.2,'#fff8e8');oval(g,3+s*7+Math.sin(t*23)*.8,-15,2,2.4,E);ink(g,`M${3+s*3} -24L${3+s*11} ${-21}`,null,E,2)}ink(g,'M-1 -7Q1 -10 3 -7Q5 -10 7 -7',null,E,2);const u=(t*1.6)%1;oval(g,14,-14+u*12,2.4,3.4*(1-u)+1,'#9fe6ff')}
  else{const wink=t%3.4<.13,look=m?2:Math.sin(t*1.2)*3;for(const s of[-1,1]){oval(g,3+s*6.5+look*.5,-16,2.9,wink?.6:3.9,E);if(!wink)oval(g,2+s*6.5+look*.5,-17.5,1,1.2,'#fff')}ink(g,m?'M-1 -10Q3 -5 7 -10':'M0 -9Q3 -7 6 -9',null,E,2)}
  if(m!==2)for(const s of[-1,1])oval(g,3+s*13,-11,3,1.9,'#ff6a4a99')}
/* 불씨의 몸: up=팔을 든 높이 */
function emberBody(t,m,go,up,f=Math.sin(t*9)*3){
  for(const s of[-1,1]){const v=go?Math.sin(t*14+s*1.57):0;foot(s*8+v*4,-2-Math.max(0,v)*4,6,'#a5522a','#5a240c')}
  shine(g,'#ff9a3c',0,-28,72,.8);
  ink(g,`M-22 -14C-26 -36 -12 -40 ${-14+f} -58Q-4 -50 -2 -46Q-2 -60 ${6+f*1.3} -72C10 -56 14 -52 15 -46Q18 -52 ${19+f} -56C22 -40 26 -32 22 -14C18 3 -18 3 -22 -14Z`,'#ff8a3c','#7a2f10',2.4);ink(g,`M-15 -11C-18 -28 -6 -32 ${-3+f*.5} -44C2 -36 ${8+f*.4} -42 9 -34C18 -26 18 -20 15 -11C11 0 -11 0 -15 -11Z`,'#ffd36a');oval(g,2,-12,12,9.500,'#fff0b4');
  for(const s of[-1,1]){const X=s*22,Y=m===2?-10:-14+up*(m===1?s:1);g.lineCap='round';ink(g,`M${s*17} -12Q${X} -12 ${m===2?s*11:X+s*3} ${Y}`,null,'#7a2f10',6.5);ink(g,`M${s*17} -12Q${X} -12 ${m===2?s*11:X+s*3} ${Y}`,null,'#ffb04e',3.6)}}
function drawWays(n,vis,lights){
  if(R.k==='nest')for(const q of nests())if(vis(q.x,140)){const p=pangOf(q,n);lights.push([q.x,q.y-30,130+90*p,p>.5?'#ff8ae0':'#b07bff',.6+.35*p])}
  if(R.k!=='walk')return;const e=walkEnd(),t=calm?0:n,inn=emberIn(),home=emberLit(),won=R.clear===1;
  if(vis(e,260)){const y=ground(e);oval(g,e,y+3,64,9,'#042d3880');if(home){const up=clamp((emberP()-EMBER.in)/(1-EMBER.in),0,1);if(!R.clear){g.save();g.globalAlpha=.13*up;oval(g,e,y-2,WALK.near,17,'#ffd98a');g.restore()}g.save();g.translate(e,y-146);g.globalCompositeOperation='lighter';for(let i=0;i<10;i++){g.rotate(TAU/10);g.save();g.rotate(t*.1);g.globalAlpha=(won?.5:.26)*up;g.drawImage(streak('#ffd98a'),40,-9,(won?150:104)*(.4+.6*up)+14*Math.sin(t*2+i),18);g.restore()}g.restore()}
    g.save();g.translate(e,y+4);put2(homeArt);g.translate(0,-148);g.rotate(Math.sin(t*1.3)*.03);g.scale(2,2);if(!home)g.globalAlpha=.5;else shine(g,'#ffc270',0,0,60+4*Math.sin(t*4));g.drawImage(home?lanternArt:deadLamp,-20,-29,40,58);if(home){g.scale(.5,.5);g.translate(-3,16);emberFace(won?3:1,t)}g.restore();
    if(!inn&&!R.clear){const b=.5+.5*Math.sin(t*3);g.globalAlpha=.35+.4*b;path(g,`M${e-9} ${y-262-6*b}h18l-9 13Z`,'#ffe2a0');g.globalAlpha=1}lights.push([e,y-140,home?won?400:330:130,'#ffc270',home?1:.5])}
  if(inn){ // 움츠렸다가 등불로 뛰어들어요
    const p=emberP()/EMBER.in;if(p>=1)return;const c=clamp(p/.36,0,1),j=clamp((p-.36)/.64,0,1),x0=emberAt.ep===R.ep?emberAt.x:R.wx,X=lerp(x0,e,j),Y=lerp(ground(x0),ground(e)-128,j)-Math.sin(j*Math.PI)*74,z=lerp(1.08,.42,j*j),q=j?1.1:1-.26*Math.sin(c*Math.PI);
    if(!calm&&j)for(let i=1;i<7;i++){const v=Math.max(0,j-i*.045);g.globalAlpha=.7*(1-i/7);oval(g,lerp(x0,e,v),lerp(ground(x0),ground(e)-128,v)-Math.sin(v*Math.PI)*74-18,4.6-i*.5,4.6-i*.5,'#ffd08a')}g.globalAlpha=1;
    if(!j)oval(g,X,Y+1,18,4,'#042d3880');g.save();g.translate(X,Y);g.scale(z*(2-q),z*q);emberBody(t,3,false,j?-20:-14);emberFace(3,t);g.restore();lights.push([X,Y-30,330,'#ffc270',1]);return}
  if(!vis(R.wx,260)||R.clear)return;const x=R.wx,y=ground(x),k=R.lamp/(R.lampMax||1),go=R.go&&!R.clear,fear=!R.clear&&(k<.35||alive().some(q=>Math.abs(q.x-x)<105&&!(q.stun>n))),m=fear?2:go?1:0;
  const hop=calm?0:go?Math.abs(Math.sin(n*7))*8:Math.sin(n*2)*1.5+1.5,sq=m===2?.88+.03*Math.sin(t*30):1+Math.sin(t*(go?14:4))*.035,f=Math.sin(t*9)*3-(go?5:0),size=.86+.2*k;
  if(!R.clear){g.save();g.globalAlpha=go?.16:.07;oval(g,x,y-2,WALK.near,17,'#ffd98a');g.globalAlpha=go?1:.5;g.strokeStyle='#ffe2a0';g.lineWidth=3;g.setLineDash([10,9]);g.lineDashOffset=go?-t*40:0;g.beginPath();g.ellipse(x,y-2,WALK.near,17,0,0,TAU);g.stroke();g.restore()}
  // 지나온 길에 남는 빛
  if(go&&!calm)for(let i=1;i<6;i++){const u=(n*1.1+i/5)%1;g.globalAlpha=(1-u)*.8;oval(g,x-16-u*58,ground(x-16-u*58)-6-Math.sin(u*3+i)*16,3.4*(1-u)+1,3.4*(1-u)+1,'#ffd08a')}g.globalAlpha=1;
  oval(g,x,y+1,18-hop*.3,4,'#042d3880');g.save();g.translate(x+(m===2&&!calm?Math.sin(n*50)*1.3:0),y-hop);g.scale(size*(2-sq),size*sq);
  emberBody(t,m,go,m===2?-7:go?Math.sin(t*14)*5:0,f);emberFace(m,t);g.restore();lights.push([x,y-30,190+150*k,'#ffc270',.95]);if(!R.clear)bar(x,y-92,84,k,0,k<.35?'#ff9477':'#ffd569')}
