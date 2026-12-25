/* ===== 도깨비 내기판: 너른 돌상 앞에 앉은 외뿔 도깨비와 도는 동전 ===== */
GLYPH.dice='M-14 -14H14V14H-14ZM-7 -7h.1M7 -7h.1M0 0h.1M-7 7h.1M7 7h.1';GHUE.dice='#c79bff';
const goblinArt=art2(220,230,110,216,q=>{
  ink(q,'M-70 2C-84 -40 -70 -92 -36 -112C-16 -124 22 -124 40 -110C74 -88 82 -38 68 2Q0 14 -70 2Z',grad(q,-120,4,'#54506e','#2c2a42','#141322'),'#0b0a14',3);
  ink(q,'M-62 -8Q-40 -30 -8 -20Q28 -34 60 -8L66 4Q0 14 -68 4Z',grad(q,-32,4,'#6e3a34','#3a1f24'),'#0b0a14',2.4);
  ink(q,'M-34 -112C-44 -146 -26 -176 2 -178C32 -176 46 -146 36 -112Q2 -96 -34 -112Z',grad(q,-178,-104,'#6a6488','#38354f'),'#0b0a14',2.8);
  ink(q,'M-4 -174Q-2 -204 14 -214Q14 -190 12 -173Z',grad(q,-214,-172,'#e8d2b8','#8a6a5a'),'#0b0a14',2);
  for(const[x,h]of[[-34,30],[-24,38],[26,36],[36,28]])ink(q,`M${x-7} -148Q${x-10} ${-152-h*.4} ${x+(x<0?-12:12)} ${-150-h}Q${x+4} ${-150-h*.5} ${x+7} -144Z`,'#1a1828','#0b0a14',1.4);
  ink(q,'M-18 -122Q2 -114 22 -122',null,'#0b0a14',2.6);ink(q,'M-14 -121l3 9 4 -7M12 -119l4 7 3 -10','#e8d2b8','#0b0a14',1);
  for(const s of[-1,1]){ink(q,`M${s*50} -84C${s*84} -70 ${s*88} -44 ${s*58} -34`,null,'#0b0a14',25);ink(q,`M${s*50} -84C${s*84} -70 ${s*88} -44 ${s*58} -34`,null,'#38354f',19)}
  ink(q,'M66 -40L92 -112Q104 -128 112 -112L84 -34Z',grad(q,-124,-34,'#8a5a3e','#3e2520'),'#0b0a14',2.4);for(const[x,y]of[[96,-104],[90,-84],[100,-92]])oval(q,x,y,3,3,'#d8b070')});
const betTable=art2(230,80,115,64,q=>{ink(q,'M-78 4L-66 -34H66L78 4Q0 14 -78 4Z',grad(q,-34,6,'#5a6072','#262b3c'),'#0b0e18',2.6);ink(q,'M-98 -34Q-90 -52 0 -54Q90 -52 98 -34Q60 -22 0 -22Q-60 -22 -98 -34Z',grad(q,-54,-22,'#9098a8','#4a5064'),'#0b0e18',2.6);mossOn(q,-60,2,14);mossOn(q,64,2,12);
  for(const[x,y,r]of[[-52,-42,-.2],[-28,-37,.3]]){q.save();q.translate(x,y);q.rotate(r);ink(q,'M-8 -8H8V8H-8Z','#e8dcc4','#241a18',1.6);for(const[a,b]of[[-4,-4],[4,4],[0,0]])oval(q,a,b,1.5,1.5,'#6e2a24');q.restore()}
  for(let i=0;i<4;i++)oval(q,54,-37-i*4,12,4.4,i%2?'#c9a04a':'#e8c470')});
function drawDice(n,lights){const x=W/2,y=ground(x),t=calm?0:n;shine(g,'#8a5ad8',x,y-110,210,.4);oval(g,x,y+3,130,12,'#05060cb0');
  g.save();g.translate(x,y+2+Math.sin(t*1.5)*1.4);put2(goblinArt);const wink=t%5<.13?.4:3;for(const s of[-1,1]){shine(g,'#ffd24a',2+s*15,-141,13,.7);g.save();g.translate(2+s*15,-141);g.rotate(s*.32);oval(g,0,0,7.5,wink,'#fff0b8');g.restore()}g.restore();
  g.save();g.translate(x,y+6);put2(betTable);const u=(t*.55)%1,h=Math.sin(u*Math.PI)*74,w=Math.cos(t*13);shine(g,'#ffd24a',4,-58-h,34,.7);oval(g,4,-58-h,Math.max(1.6,Math.abs(w)*12),12,'#8a5a1c');oval(g,4,-58-h,Math.max(1,Math.abs(w)*10),10,w>0?'#ffe08a':'#d8a848');g.restore();
  for(const s of[-1,1])for(let i=0;i<2;i++){const X=x+s*(150+i*74),Y=ground(X)-96-i*26+Math.sin(t*1.7+i*2+s)*9,f=1+.12*Math.sin(t*7+i+s);shine(g,'#8f6aff',X,Y,54*f,.75);g.save();g.translate(X,Y);ink(g,`M-9 6Q-13 -8 ${Math.sin(t*6+i)*4} ${-26*f}Q13 -8 9 6Q0 14 -9 6Z`,'#b79aff');ink(g,`M-4 6Q-6 -2 0 ${-12*f}Q6 -2 4 6Q0 10 -4 6Z`,'#f4ecff');g.restore();lights.push([X,Y,150,'#a98bff',.7])}
  lights.push([x,y-90,330,'#d8b8ff',.9])}
