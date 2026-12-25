/* ===== 새 지역 적의 예고와 움직임 그림 ===== */
Object.assign(TELL,{
  tongue:(q,a,p)=>{band(q.x,q.x+q.f*330*p,p,12);shine(g,'#ff8aa0',q.x+q.f*18,q.y-26,10+22*p,.9)},sink:(q,a,p)=>{const x=clamp(a.tx,60,W-60);band(x-88,x+88,p,18)},spin:(q,a,p)=>band(q.x,q.x+q.f*560*p,p,22),
  snare:(q,a,p)=>{band(a.tx-70,a.tx+70,p,16);spot(a.tx,ground(a.tx),p)},thrust:(q,a,p)=>band(q.x,q.x+q.f*(208*q.s+60)*p,p,26),shards:(q,a,p)=>shine(g,DNG,q.x,q.y-12,16+30*p,.95),
  burrow:(q,a,p)=>{const x=p>.2?q.x:a.tx;band(x-104,x+104,p,16)},
  ray:(q,a,p)=>{const A=Math.atan2(a.ty-34-(q.y-26),a.tx-q.x);g.save();g.globalAlpha=.3+.6*p;for(const[c,w]of[[DNG+'40',4+14*p],[DNGD,4.5],[DNG,2]]){g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(q.x,q.y-26);g.lineTo(q.x+Math.cos(A)*RAY,q.y-26+Math.sin(A)*RAY);g.stroke()};g.restore();shine(g,DNG,q.x,q.y-26,16+34*p,.95)},
  bound:(q,a,p)=>spot(clamp(q.x+clamp(a.tx-q.x,-200,200),60,W-60),ground(a.tx),p),howl:(q,a,p)=>circ(q.x,q.y-30,40+120*p,p),drip:(q,a,p)=>{for(const i of[-1,0,1])spot(q.x+i*46,ground(q.x+i*46),p)},
  twinkle:(q,a,p)=>shine(g,DNG,q.x,q.y-26,20+46*p,.95),ball:(q,a,p)=>band(q.x,q.x+q.f*620*p,p,20),mimic:(q,a,p)=>band(q.x,q.x+q.f*330*p,p,18)});
/* 공격이 나가는 동안의 그림: 혀와 빛줄기, 땅속의 흙무더기 */
function drawFoeActs(n,vis,lights){for(const q of mobs){const a=q.act;if(q.dead||!a||!vis(q.x,620))continue;const p=n-a.t0;
  if(a.k==='tongue'&&p>.6&&p<1.1){const r=p<.8?(p-.6)/.2*330:330*(1-(p-.8)/.3),f=a.dir||q.f;ink(g,`M${q.x+f*14} ${q.y-24}L${q.x+f*r} ${q.y-28}`,null,DNGD,11);ink(g,`M${q.x+f*14} ${q.y-24}L${q.x+f*r} ${q.y-28}`,null,DNG,6.5);oval(g,q.x+f*r,q.y-28,10,8,'#ffb3c2')}
  if(a.k==='ray'&&a.ang!==undefined&&p>1.15&&p<1.5){const u=1-(p-1.15)/.35,X=q.x+Math.cos(a.ang)*RAY,Y=q.y-26+Math.sin(a.ang)*RAY;g.save();g.lineCap='round';for(const[w,c]of[[40,DNGD+'66'],[30,DNG+'70'],[17,DNG],[7,'#ffd0c8'],[2.6,'#ffffff']]){g.strokeStyle=c;g.lineWidth=w*u;g.beginPath();g.moveTo(q.x,q.y-26);g.lineTo(X,Y);g.stroke()}g.restore();lights.push([(q.x+X)/2,(q.y+Y)/2,300,'#ffb0f0',u])}
  if(q.hid){const y=ground(q.x);for(let i=0;i<5;i++)oval(g,q.x+(i-2)*17,y-2-(calm?4:Math.abs(Math.sin(n*14+i))*9),13,8,zoneOf(R.d)===4?'#bfeaff':'#8a7a9a')}}}
