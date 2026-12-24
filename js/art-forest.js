/* 땅과 발판: 한 번만 그려 두고 옮겨 써요 */
const CH=1200,GT=60,GD=420,PX=1.5;
const chunks=[0,1,2].map(i=>{const c=mk(CH*PX,(GT+GD)*PX),g=c.getContext('2d'),r=rngOf(50+i),x0=i*CH;g.scale(PX,PX);g.translate(-x0,GT);
  g.beginPath();g.moveTo(x0-10,GD);for(let x=x0-10;x<=x0+CH+10;x+=8)g.lineTo(x,ground(x));g.lineTo(x0+CH+10,GD);g.closePath();
  const d=g.createLinearGradient(0,-40,0,300);d.addColorStop(0,'#1c6a62');d.addColorStop(.16,'#0d4148');d.addColorStop(1,'#052028');g.fillStyle=d;g.fill();
  g.save();g.clip();for(let k=0;k<60;k++){const x=x0+r()*CH,y=ground(x)+30+r()*240;g.fillStyle=r()<.5?'#0a343d':'#11505266';g.beginPath();g.ellipse(x,y,14+r()*46,6+r()*15,(r()-.5)*.5,0,TAU);g.fill()}
  for(let k=0;k<9;k++){const x=x0+r()*CH;g.strokeStyle='#07282f';g.lineWidth=5+r()*8;g.beginPath();g.moveTo(x,ground(x)+8);g.bezierCurveTo(x+30,ground(x)+60,x-40,120,x+(r()-.5)*160,240);g.stroke()}g.restore();
  g.strokeStyle='#8fe6bd';g.lineWidth=3;g.beginPath();for(let x=x0-10;x<=x0+CH+10;x+=8)g.lineTo(x,ground(x)+1);g.stroke();
  for(let x=x0;x<x0+CH;x+=5){const h=5+r()*15,l=(r()-.5)*12;g.strokeStyle=r()<.35?'#9cf0c4':r()<.5?'#3aa889':'#1f7f74';g.lineWidth=1.8;g.beginPath();g.moveTo(x,ground(x)+3);g.quadraticCurveTo(x+l*.3,ground(x)-h*.6,x+l,ground(x)-h);g.stroke()}
  for(let k=0;k<13;k++){const x=x0+r()*CH,y=ground(x)+3,s=16+r()*24;if(Math.abs(x-TX)<230)continue;g.strokeStyle='#2c9583';g.lineWidth=2;for(let j=-3;j<=3;j++){g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+j*s*.24,y-s,x+j*s*.52,y-s*(.8-Math.abs(j)*.14));g.stroke()}}
  return c});
const platArt=plats.map((p,i)=>{const c=mk((p.w+80)*PX,150*PX),g=c.getContext('2d'),r=rngOf(90+i),w=p.w;g.scale(PX,PX);g.translate(40+w/2,40);
  if(p.k==='m'){g.fillStyle='#8fcbb9';g.beginPath();g.moveTo(-13,6);g.quadraticCurveTo(-9,60,-20,108);g.lineTo(20,108);g.quadraticCurveTo(9,60,13,6);g.fill();
    const d=g.createLinearGradient(0,-16,0,34);d.addColorStop(0,'#ffc0a4');d.addColorStop(1,'#d4596a');g.fillStyle=d;g.beginPath();g.moveTo(-w/2,26);g.bezierCurveTo(-w/2,-12,w/2,-12,w/2,26);g.quadraticCurveTo(0,40,-w/2,26);g.fill();
    g.fillStyle='#ffe9d2';for(let k=0;k<8;k++){g.beginPath();g.ellipse((k-3.5)*w*.11,10+Math.abs(k-3.5)*2.6+(k%2)*6,5,3.2,0,0,TAU);g.fill()}}
  else{const d=g.createLinearGradient(0,0,0,40);d.addColorStop(0,'#1f6e64');d.addColorStop(1,'#07303a');g.fillStyle=d;g.beginPath();g.moveTo(-w/2-8,2);g.quadraticCurveTo(0,-4,w/2+8,2);g.bezierCurveTo(w/2,24,w*.2,30,0,34);g.bezierCurveTo(-w*.25,32,-w/2,22,-w/2-8,2);g.fill();
    g.strokeStyle='#8fe6bd';g.lineWidth=3;g.beginPath();g.moveTo(-w/2-7,2);g.quadraticCurveTo(0,-4,w/2+7,2);g.stroke();
    for(let x=-w/2;x<w/2;x+=5){const h=4+r()*10;g.strokeStyle=r()<.4?'#9cf0c4':'#2f9c83';g.lineWidth=1.7;g.beginPath();g.moveTo(x,1);g.lineTo(x+(r()-.5)*8,-h);g.stroke()}
    for(let k=0;k<6;k++){const x=(r()-.5)*w*.9,L=20+r()*62;g.strokeStyle='#1f7b72';g.lineWidth=2;g.beginPath();g.moveTo(x,20);g.quadraticCurveTo(x+6,20+L*.5,x-2,20+L);g.stroke();g.fillStyle='#2f9c83';for(let q=.35;q<=1;q+=.22){g.beginPath();g.ellipse(x+3,20+L*q,5,2.4,.7,0,TAU);g.fill()}}}
  return c});

/* 등불 나무 */
const lamps=(()=>{const r=rngOf(77),o=[];while(o.length<40){const a=r()*TAU,d=Math.sqrt(r()),x=Math.cos(a)*d*330,y=-560+Math.sin(a)*d*190;if(o.every(q=>Math.hypot(q.x-x,q.y-y)>46)&&!(Math.abs(x)<40&&y>-470))o.push({x,y,on:0})}
  return o.sort((a,b)=>Math.hypot(a.x,a.y+430)-Math.hypot(b.x,b.y+430))})();
const treeArt=(()=>{const c=mk(960*PX,900*PX),g=c.getContext('2d'),r=rngOf(12);g.scale(PX,PX);g.translate(480,860);
  const tuft=(n,dark)=>{for(let i=0;i<n;i++){const a=r()*TAU,d=Math.sqrt(r()),x=Math.cos(a)*d*400,y=-565+Math.sin(a)*d*225,up=clamp((-y-380)/400,0,1);g.fillStyle=dark?mix('#0c4650','#1a6a68',up):mix('#2c8f82','#a6f0c6',up*r()+up*.2);
    g.beginPath();g.ellipse(x,y,dark?34+r()*30:9+r()*13,dark?20+r()*16:4+r()*6,(r()-.5)*1.4,0,TAU);g.fill()}};
  tuft(150,1);
  const wood=g.createLinearGradient(-90,0,100,0);wood.addColorStop(0,'#8fd9b8');wood.addColorStop(.22,'#3c8a80');wood.addColorStop(1,'#0c3a45');
  g.strokeStyle=wood;g.lineCap='round';
  [[-20,-330,-190,-430,-300,-560,34],[10,-350,60,-480,20,-690,38],[30,-320,190,-420,290,-540,32],[-10,-380,-90,-520,-150,-680,24],[20,-380,130,-520,180,-690,22]].forEach(([a,b,cx,cy,x,y,w])=>{for(let t=0;t<1;t+=.03){const q=1-t;g.lineWidth=w*(1-t*.8);g.beginPath();const P=u=>[(1-u)**2*a+2*(1-u)*u*cx+u*u*x,(1-u)**2*b+2*(1-u)*u*cy+u*u*y];g.moveTo(...P(t));g.lineTo(...P(t+.035));g.stroke()}});
  g.fillStyle=wood;g.beginPath();g.moveTo(-210,26);g.bezierCurveTo(-110,0,-86,-70,-72,-190);g.bezierCurveTo(-64,-270,-62,-330,-40,-400);g.lineTo(52,-400);g.bezierCurveTo(66,-320,64,-250,78,-180);g.bezierCurveTo(92,-70,120,-4,230,26);g.closePath();g.fill();
  g.strokeStyle='#0b3a4488';g.lineWidth=4;for(let i=0;i<9;i++){const x=-60+i*15;g.beginPath();g.moveTo(x*1.7,16);g.bezierCurveTo(x,-80,x*1.1,-200,x*.6,-380);g.stroke()}
  g.fillStyle='#06262f';g.beginPath();g.moveTo(-34,-70);g.bezierCurveTo(-46,-150,-20,-196,4,-200);g.bezierCurveTo(34,-190,48,-140,36,-70);g.quadraticCurveTo(0,-52,-34,-70);g.fill();
  tuft(230,0);return c})();

