/* ===== 골렘, 허수아비, 스킬 그림 ===== */
const rock=(g,x,y,rx,ry,a,c)=>{g.fillStyle=c;g.beginPath();g.ellipse(x,y,rx,ry,a,0,TAU);g.fill()};
function drawGolem(t){
  const gy=ground(G.x),hit=t-G.hit<.16?Math.sin(t*90)*3:0,stun=t<G.stun,p=G.act?clamp((t-G.act.t0)/.75,0,1):0,br=Math.sin(t*1.7)*2;g.save();g.translate(G.x+hit,gy);
  if(G.dead){for(const[x,y,a,b]of[[-58,-12,30,20],[0,-18,44,28],[56,-11,28,18],[-20,-40,24,17],[26,-38,20,14]])rock(g,x,y,a,b,x*.01,'#5d7a73');for(const x of[-40,6,44])rock(g,x,-34,18,6,.1,'#5fb893');g.restore();return}
  const up=G.act?(G.act.kind?Math.sin(p*1.57)*74:Math.sin(p*1.57)*56):0,face=G.act?.tx<G.x?-1:1;
  rock(g,-36,-15,29,20,-.1,'#4b6a66');rock(g,36,-15,29,20,.1,'#3f5d5b');rock(g,-40,-20,20,9,-.2,'#7f9c90');
  const d=g.createLinearGradient(-60,-130,60,0);d.addColorStop(0,'#c3d3b9');d.addColorStop(.45,'#7d988d');d.addColorStop(1,'#3b5a59');
  g.fillStyle=d;g.beginPath();g.moveTo(-50,-20);g.bezierCurveTo(-78,-62,-66,-116+br,-22,-126+br);g.bezierCurveTo(10,-132+br,62,-122+br,66,-74);g.bezierCurveTo(70,-44,60,-22,44,-16);g.quadraticCurveTo(0,-4,-50,-20);g.fill();
  g.strokeStyle='#eaf5df';g.lineWidth=2.4;g.beginPath();g.moveTo(-60,-48);g.bezierCurveTo(-72,-84,-58,-118+br,-22,-126+br);g.stroke();g.strokeStyle='#34514f';g.lineWidth=3.4;g.beginPath();g.moveTo(-30,-98+br);g.lineTo(-12,-78);g.lineTo(-20,-56);g.moveTo(34,-94+br);g.lineTo(24,-70);g.lineTo(38,-52);g.stroke();
  for(const s of[-1,1]){rock(g,s*70,-84+br-up*.62,22,29,s*.3,s<0?'#93ab9c':'#6a867e');rock(g,s*84,-44-up*1.42,27,25,0,s<0?'#a5bbaa':'#7b968c');rock(g,s*84-6,-53-up*1.42,13,7,-.3,G.act?'#ffb09a':'#c9d9bf')} // 팔
  rock(g,2,-144+br,37,29,0,'#9db4a4');rock(g,4+face*3,-140+br,25,15,0,'#17343a');rock(g,-3,-165+br,31,10,-.1,'#7fd99f');rock(g,-52,-119+br,25,9,-.45,'#7fd99f');rock(g,54,-111+br,21,8,.45,'#5fb883');
  g.drawImage(herbArt,-70,-158+br,34,28);
  const eye=stun?'#5f8086':G.act?'#ffb09a':'#c5f6ff';for(const x of[-9,11])rock(g,x+face*3,-141+br,4.6,stun?1.6:G.act?6.4:5.4,0,eye);
  if(stun)for(let i=0;i<3;i++){const a=t*5+i*2.1;rock(g,Math.cos(a)*38,-178+Math.sin(a)*8,5,5,0,'#ffe2a0')}
  if(G.act&&!G.act.kind)rock(g,0,-196,19*p,17*p,t,'#8a6a5c');
  g.restore();
  if(G.act?.kind){g.fillStyle=`rgba(255,148,119,${.2+.35*p})`;g.beginPath();g.ellipse(G.x,gy+3,185,15,0,0,TAU);g.fill();g.fillStyle='rgba(255,176,154,.55)';g.beginPath();g.ellipse(G.x,gy+3,185*p,15*p,0,0,TAU);g.fill()}
  if(G.act&&!G.act.kind){g.strokeStyle=`rgba(255,148,119,${.4+.5*p})`;g.lineWidth=4;g.beginPath();g.ellipse(G.act.tx,G.act.ty+2,40-p*14,8,0,0,TAU);g.stroke()}
}
function drawDoll(q,t){const a=t-q.hit,s=a<.8?Math.sin(a*26)*Math.exp(-a*5)*.32:Math.sin(t*1.2+q.x)*.012;g.save();g.translate(q.x,ground(q.x)+3);g.rotate(s);g.lineCap='round';
  path(g,'M0 0V-60M-34 -54L34 -62',null,'#8a623a',7);path(g,'M-34 -54l-10 -6M-34 -54l-11 3M34 -62l10 -7M34 -62l11 2',null,'#ffe2a0',3);
  path(g,'M-17 -22Q-22 -50 -14 -66H15Q22 -48 17 -22Q0 -14 -17 -22Z','#c99a63','#e9c79a',2);path(g,'M-15 -42H18',null,'#8a623a',4);
  rock(g,0,-78,17,16,0,'#e9c79a');path(g,'M-8 -82l5 5M-3 -82l-5 5M4 -82l5 5M9 -82l-5 5M-5 -70Q0 -67 6 -70',null,'#5b3420',2.2);path(g,'M-27 -88Q0 -98 27 -88Q14 -92 8 -108Q0 -114 -8 -108Q-13 -92 -27 -88Z','#d4596a','#ffb09a',1.6);g.restore()}
function drawEmber(e,t){const s=1+Math.sin(t*9)*.12;g.save();g.translate(e.x,e.y-8);g.scale(s,1/s);path(g,'M0 8Q-13 6 -10 -6Q-8 -12 -3 -14Q-4 -22 3 -28Q3 -18 9 -12Q14 2 0 8Z',COLORS[e.c]);path(g,'M0 6Q-6 4 -5 -3Q-2 -8 1 -13Q7 -2 0 6Z','#fffdf2');g.restore()}
function drawShots(t){for(const s of shots){const a=Math.atan2(s.vy,s.vx);g.save();g.translate(s.x,s.y);
  if(s.k==='rock'){g.rotate(t*7);rock(g,0,0,19,16,.3,'#6e4f47');rock(g,-4,-5,9,6,.3,'#a97a68')}
  else if(s.k==='star'){g.rotate(a);path(g,'M-74 0L4 -5V5Z','rgba(255,226,160,.55)');path(g,'M-6 -9L4 -4L18 0L4 4L-6 9L-1 0Z','#fffdf2','#ffd569',2)}
  else if(s.k==='seed'){g.rotate(t*12);path(g,'M0 10Q-10 2 0 -11Q10 2 0 10Z','#b9f29a','#f1fff0',1.4)}
  else if(s.k==='note'){g.scale(s.f,1);g.lineCap='round';for(let i=0;i<3;i++){g.strokeStyle=`rgba(255,226,160,${.95-i*.28})`;g.lineWidth=5-i;g.beginPath();g.arc(-i*13-14,0,20+(.6-s.life)*26-i*3,-1,1);g.stroke()}}
  else if(s.k==='beam'){g.rotate(a);path(g,'M-120 -5Q-20 -13 34 0Q-20 13 -120 5Z','#fff2c4');path(g,'M12 -17L48 0L12 17L22 0Z','#ffd569')}
  else{g.rotate(a);path(g,'M-22 0H14',null,'#f4e3c4',2.6);path(g,'M11 -5L22 0L11 5Z','#fffdf2');path(g,'M-22 0l-7 -5M-22 0l-7 5',null,'#ff9477',2)}
  g.restore()}}
/* 층: 0=인물 뒤(달, 세계수), 1=빛 효과, 2=글자 */
const LAYER={moon:0,tree:0,title:2};
function drawFx(t,layer){g.lineCap='round';for(let i=fx.length;i--;){const s=fx[i],p=(t-s.t0)/s.d;if(p>=1){fx.splice(i,1);continue}if((LAYER[s.k]??1)!==layer)continue;const o=1-(1-p)**3,a=1-p;g.save();g.globalAlpha=a;
  if(s.k==='ring'){g.strokeStyle=s.c;g.lineWidth=s.w*a+1;g.beginPath();g.ellipse(s.x,s.y,s.r*o,s.r*o*.62,0,0,TAU);g.stroke();g.globalAlpha=a*.13;g.fillStyle=s.c;g.fill()}
  if(s.k==='slash'){g.translate(s.e.x+s.f*8,s.e.y-38);g.scale(s.f,s.kind===2?-1:1);const R=s.big,b=-1.35+o*2.3;g.fillStyle=s.c;g.beginPath();g.arc(0,0,R,b-1.15*a-.25,b+.35);g.arc(-R*.2,0,R*.86,b+.3,b-1.1*a-.2,true);g.fill()}
  if(s.k==='spin'){g.translate(s.e.x,s.e.y-34);const b=s.a+o*4.4;for(let q=0;q<2;q++){g.strokeStyle=q?'#ffffff':'#d0acff';g.lineWidth=q?4:13*a+3;g.beginPath();g.ellipse(0,0,104,33,0,b-2.3*a-.5,b);g.stroke()}}
  if(s.k==='title'){g.globalAlpha=p<.7?1:(1-p)/.3;const S=1+.5*(1-Math.min(1,p*7))**2;g.translate(s.e.x,s.e.y-182);g.scale(S,S);g.textAlign='center';g.font=`700 ${fz(30)}px "Gowun Batang",serif`;g.lineJoin='round';g.lineWidth=7;g.strokeStyle='#04222be0';g.strokeText(s.s,0,0);g.fillStyle='#ffe2a0';g.fillText(s.s,0,0)}
  if(s.k==='moon'){g.globalAlpha=Math.sin(Math.min(1,p*1.05)*Math.PI)*.95;const m=g.createRadialGradient(s.x-30,s.y-110,20,s.x,s.y-90,190);m.addColorStop(0,'#fffdf2');m.addColorStop(.7,'#dfe3ff');m.addColorStop(1,'#a797e6');g.fillStyle=m;g.beginPath();g.arc(s.x,s.y-90,180,0,TAU);g.fill();for(const[a,b,c]of[[-60,-130,26],[48,-60,34],[70,-150,16],[-30,-40,18]])rock(g,s.x+a,s.y+b,c,c*.85,0,'#b7c6ee')}
  if(s.k==='cut'){g.translate(s.x,s.y);g.rotate(s.a);g.scale(o*1.05,1);path(g,'M-165 0Q0 -11 165 0Q0 11 -165 0Z','#ffffff','#d0acff',2.5)}
  if(s.k==='tree'){g.globalAlpha=Math.sin(Math.min(1,p*1.02)*Math.PI);const h=330*Math.min(1,p*3);g.translate(s.x,s.y);path(g,`M-26 6Q-10 ${-h*.4} -9 ${-h*.62}H9Q10 ${-h*.4} 28 6Z`,'#eafff0');for(let k=0;k<15;k++){const a=k*2.4,R=34+k*7.5;rock(g,Math.cos(a)*R*1.25,-h*.8+Math.sin(a)*R*.62,40-k,27-k*.6,a,k%3?'#b9f29a':'#f1ffe0')}for(let k=0;k<12;k++){const u=(p*1.6+k/12)%1;rock(g,Math.sin(k*2.1)*210,-h*.8+u*260,7,4,k+t*3,k%2?'#ffe2a0':'#b9f29a')}}
  if(s.k==='crack'){g.translate(s.x,s.y);for(let k=-4;k<=4;k++){const x=k/4*s.r*o,h=(26+18*Math.abs(Math.sin(k*2.3)))*Math.sin(p*3.1)*(s.r>100?1.5:1);path(g,`M${x-9} 3L${x+k*2} ${-h}L${x+9} 3Z`,k%2?'#ffe2a0':'#8fcbb9')}}
  if(s.k==='trail'){if(t-s.t0<.24)s.X=s.e.x;const L=s.X-s.x,m=g.createLinearGradient(s.x,0,s.x+L,0);m.addColorStop(0,'#d0acff00');m.addColorStop(1,'#eaf6ff');g.fillStyle=m;g.beginPath();g.ellipse(s.x+L/2,s.y-36,Math.abs(L)/2+4,20*a+4,0,0,TAU);g.fill()}
  if(s.k==='charge'){g.globalAlpha=p;g.strokeStyle='#ffd569';g.lineWidth=3;g.beginPath();g.arc(s.e.x+s.f*26,s.e.y-38,34*(1-p)+5,0,TAU);g.stroke()}
  if(s.k==='vine'){const x=s.e.x,y=s.e.y-46,X=s.z.x,Y=s.z.y-40,mx=(x+X)/2,my=Math.min(y,Y)-60;g.strokeStyle='#9cf0c4';g.lineWidth=5*a+1;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(mx,my,X,Y);g.stroke();for(let k=0;k<7;k++){const u=clamp(o*1.1-k*.03,0,1),z=1-u,q=k*.9+t*4;rock(g,z*z*x+2*z*u*mx+u*u*X+Math.cos(q)*24*p,z*z*y+2*z*u*my+u*u*Y+Math.sin(q)*24*p,7,3.4,q,'#b9f29a')}}
  if(s.k==='notes')for(let k=0;k<(s.few?3:9);k++){const x=s.x+Math.sin(k*2.4)*(40+k*13)*(.5+o*.6),y=s.y-50-o*(50+k*9)+Math.sin(t*6+k)*5;rock(g,x,y,5.5,4.2,-.3,s.c);path(g,`M${x+5} ${y-1}V${y-18}q6 2 6 8`,null,s.c,2)}
  g.restore()}}
function drawAura(e,t){ // 보호막, 돌갑옷, 응원, 도발 표시
  const y=e.y-38;if(e.sh>0&&e.shT>t){g.fillStyle='rgba(127,220,255,.17)';g.strokeStyle='rgba(197,246,255,.85)';g.lineWidth=2.4;g.beginPath();g.ellipse(e.x,y-4,40,50,0,0,TAU);g.fill();g.stroke()}
  if((e.armor||0)>t)for(let i=0;i<6;i++){const a=t*2.4+i*1.047;rock(g,e.x+Math.cos(a)*38,y+Math.sin(a)*38,8,6.5,a,i%2?'#a9c7c4':'#6f9196')}
  if(cheerOn(e))for(let i=0;i<3;i++){const u=(t*.9+i/3)%1;g.globalAlpha=1-u;path(g,`M${e.x-20+i*20} ${e.y-14-u*70}l-6 8h12Z`,'#ffd569');g.globalAlpha=1}
  if((e.chorus||0)>t)for(let i=0;i<4;i++){const a=t*2.2+i*1.57,x=e.x+Math.cos(a)*42,Y=y-6+Math.sin(a)*14;rock(g,x,Y,5,3.8,-.3,['#ffb09a','#ffe2a0','#b9f29a','#d0acff'][i]);path(g,`M${x+4.5} ${Y-1}V${Y-16}`,null,'#fff2c4',2)}
  if((e.mark||0)>t)path(g,`M${e.x-5} ${e.y-148}h10l-2 17h-6ZM${e.x-3.5} ${e.y-127}h7v6h-7Z`,'#ff9477','#4a1a10',1.5)}
function drawDome(q,n){const a=clamp(Math.min((n-q.t0)*4,(q.till-n)*2.5),0,1),R=q.dome*(.7+.3*a);g.save();g.translate(q.x,q.y+4);g.globalAlpha=a;const m=g.createRadialGradient(0,-R*.3,R*.2,0,-R*.2,R);m.addColorStop(0,'rgba(255,242,196,.04)');m.addColorStop(.8,'rgba(255,226,160,.16)');m.addColorStop(1,'rgba(255,242,196,.5)');
  g.fillStyle=m;g.strokeStyle='#fff2c4';g.lineWidth=4;g.beginPath();g.arc(0,0,R,Math.PI,TAU);g.closePath();g.fill();g.stroke();g.lineWidth=1.6;g.strokeStyle='rgba(255,242,196,.5)';for(let i=1;i<4;i++){g.beginPath();g.ellipse(0,0,R*i/4,R,0,Math.PI,TAU);g.stroke()}g.beginPath();g.moveTo(-R*.86,-R*.5);g.lineTo(R*.86,-R*.5);g.stroke();g.restore()}
const fz=s=>Math.max(s,s*.88/sc);
function bar(x,y,w,p,sh,c){g.fillStyle='#04222bd0';g.beginPath();g.roundRect(x-w/2-2,y-2,w+4,10,5);g.fill();g.fillStyle=c;g.beginPath();g.roundRect(x-w/2,y,Math.max(0,w*p),6,3);g.fill();if(sh>0){g.fillStyle='#7fdcff';g.fillRect(x-w/2,y+4,w*Math.min(1,sh),2.4)}}

