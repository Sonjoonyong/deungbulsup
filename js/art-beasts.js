/* ===== 다리와 팔이 따로 움직이는 큰 적 그림 =====
   paint…는 몸(한 번만 그려 둠), …Leg와 …Arm은 매번 그리는 부분이에요. art-mobs.js가 가져다 써요. */
const art2=(w,h,ax,ay,paint)=>({c:tile(w,h,q=>{q.translate(ax,ay);paint(q)},1.7),w,h,ax,ay});
const put2=a=>g.drawImage(a.c,-a.ax,-a.ay,a.w,a.h);
const grad=(q,y0,y1,...L)=>{const d=q.createLinearGradient(0,y0,0,y1);L.forEach((c,i)=>d.addColorStop(i/(L.length-1),c));return d};
/* 마지막 보스 사슴: 몸, 목과 머리, 갈비뼈를 따로 그려요. 갈비뼈 안에 삼킨 등불이 보이고, 공격마다 목과 앞발을 다르게 써요 */
const STAG_LINE='#0b0813';
function paintStag(q){const hide=grad(q,-190,-78,'#7a5a86','#40305a','#1c1430');
  for(const[x,h]of[[88,30],[74,38],[58,34],[40,24]])ink(q,`M${x-11} -98L${x-3} ${-88+h}L${x+9} -102Z`,'#241a3a',STAG_LINE,1.6);
  ink(q,'M-100 -134C-106 -162 -80 -178 -50 -174C-20 -170 18 -172 50 -186C80 -194 104 -170 102 -140C100 -112 84 -90 60 -84C38 -80 18 -94 -12 -100C-34 -104 -48 -92 -66 -84C-90 -78 -98 -108 -100 -134Z',hide,STAG_LINE,3);
  ink(q,'M-92 -140C-90 -160 -70 -168 -46 -166M54 -178Q84 -178 92 -146M-88 -118Q-84 -98 -70 -92M66 -128Q84 -116 78 -96',null,'#b79ac4aa',2.2);
  ink(q,'M-34 -150Q4 -170 46 -156Q60 -128 34 -104Q0 -100 -26 -112Q-42 -130 -34 -150Z','#0a0610','#5a3a5c',2)}
function paintRibs(q){for(const x of[-28,-13,24,38]){const k=1-Math.abs(x-6)*.008;for(const[c,w]of[['#2a1c34',7],['#d9c6c4',4],['#fff3e2',1.3]])ink(q,`M${x} ${-131-26*k}Q${x+15} ${-131} ${x-3} ${-131+24*k}`,null,c,w)}ink(q,'M-34 -154Q6 -172 48 -158',null,'#d9c6c4',4)}
function paintStagHead(q){const hide=grad(q,-268,-120,'#6d4f7a','#46345f','#2a1f42');
  const horn=(L,w,c)=>L.forEach((d,i)=>ink(q,d,null,c,i?w*.66:w));
  const far=['M118 -262C128 -286 152 -296 164 -330','M132 -283C146 -284 158 -292 172 -290','M150 -299C164 -306 174 -318 188 -320'],near=['M108 -260C92 -288 58 -292 38 -338','M92 -280C76 -276 60 -282 46 -278','M68 -298C50 -298 38 -306 22 -304','M52 -314C58 -328 70 -334 74 -348','M100 -272C104 -292 98 -306 106 -322'];
  horn(far,12,STAG_LINE);horn(far,7,'#7a4038');
  ink(q,'M38 -180C62 -196 82 -224 100 -252L138 -232C132 -202 124 -166 104 -128C92 -112 56 -132 38 -180Z',hide);ink(q,'M38 -180C62 -196 82 -224 100 -252M138 -232C132 -202 124 -166 104 -128',null,STAG_LINE,3);
  for(let i=0;i<5;i++)ink(q,`M${122-i*4} ${-196+i*18}l${9-i} 15 -14 -3Z`,'#241a3a',STAG_LINE,1.4);
  ink(q,'M104 -246Q80 -266 62 -260Q74 -240 98 -234Z',hide,STAG_LINE,2.4);ink(q,'M96 -244Q82 -254 72 -254',null,'#c98a86',3);
  ink(q,'M98 -252C102 -270 122 -276 140 -266L182 -240C192 -232 190 -220 180 -217L150 -212C134 -206 116 -212 108 -226Q98 -240 98 -252Z','#2a1f42',STAG_LINE,3);
  ink(q,'M110 -260Q126 -272 142 -262L182 -238Q190 -230 180 -223L160 -222 156 -217 150 -222 144 -217 138 -223Q120 -228 114 -242Z',grad(q,-270,-218,'#fff6ea','#d9c4c0','#8d7084'),STAG_LINE,2);
  oval(q,134,-246,10,8.5,'#160b16',.3);oval(q,177,-231,4,2.6,'#160b16',.5);ink(q,'M144 -256L150 -246 146 -238 152 -230M122 -262L120 -252',null,'#5a3a50',1.6);
  horn(near,14,STAG_LINE);horn(near,8.5,'#c96a48');horn(near,2.4,'#ffc79a');for(const[x,y]of[[38,-338],[46,-278],[22,-304],[74,-348],[106,-322],[164,-330],[188,-320]])shine(q,'#ff8a3c',x,y,13,.95)}
/* 앞다리는 무릎이 앞으로, 뒷다리는 뒤꿈치가 뒤로 꺾여요 */
function stagLeg(q,x,k,far,raise=0){const front=x>0,up=Math.max(0,k)+raise,hx=x+k*32+raise*20,hy=-up*(front?26:16),kx=front?x+4+k*18+raise*22:x-17+k*20,ky=(front?-52:-46)-up*15,c=far?'#1a1328':'#3d2e54',w=front?14:19,sx=front?x:x+9+k*8;
  ink(q,`M${x-w} -122Q${sx-w} -84 ${kx-6} ${ky}L${hx-5} ${hy-10}H${hx+5}L${kx+6} ${ky+2}Q${sx+w} -78 ${x+w} -118Z`,c,STAG_LINE,2.4);
  ink(q,`M${hx-6} ${hy-13}H${hx+6}L${hx+11} ${hy+1}H${hx-8}Z`,far?'#8a3f2c':'#ff8a4a',STAG_LINE,1.6);if(!far){ink(q,`M${x+w*.5} -112Q${sx+w*.5} -80 ${kx+3} ${ky}L${hx+2} ${hy-14}`,null,'#a182b2',1.8)}}
const flames=(L,n,h0,b,cs=['#d2452e','#ff9a4a','#ffe0a0'])=>L.forEach(([x,y],i)=>{const t=calm?i:n*5+i*1.3,h=h0+(i%3)*8+Math.sin(t)*6,B=b+Math.sin(t*.8)*5;for(let j=0;j<3;j++){const f=[1,.62,.3][j];ink(g,`M${x-10*f} ${y+7}Q${x-11*f+B*.3} ${y-h*f*.5} ${x+B*f} ${y-h*f}Q${x+12*f+B*.2} ${y-h*f*.4} ${x+10*f} ${y+7}Z`,cs[j])}});
const stagBody=art2(260,140,130,205,paintStag),stagRibs=art2(120,80,40,170,paintRibs),stagHead=art2(200,270,10,370,paintStagHead);
function drawStag(q,n,a,wind,go,p,hurtP,tint,hot){
  const k=a?.k,t=calm?0:n,run=Math.min(1,Math.abs(q.vx)/60),v=q.x*(k==='charge'?.017:.03),w=go?Math.max(0,1-(p-ACT[k].w)*3):wind;
  let neck=Math.sin(t*1.5)*.03+run*.04,pitch=0,rear=0;
  if(k==='charge'){neck=.62*(go?1:wind);pitch=.05*wind;rear=go?0:.7*Math.max(0,Math.sin(n*13))*wind}
  if(k==='spikes'){pitch=-.3*w;rear=w*1.5;neck=-.1*w}
  if(k==='rain'||k==='call'){neck=-.3*w}
  if(k==='nova'){neck=go?-.35*w:.42*wind;pitch=.05*wind}
  g.save();g.scale(.9,.9);if(pitch){g.translate(-62,0);g.rotate(pitch);g.translate(62,0)}g.translate(0,run*Math.abs(Math.sin(v))*-5+Math.sin(t*1.9)*1.2);
  const cs=k==='nova'?['#7a2bd0','#d46aff','#ffe0ff']:undefined,big=k&&!go?1+wind*.5:1,gait=k==='charge'&&go?[[-78,.5,1],[-56,0,0],[50,2.6,1],[70,2.1,0]]:[[-78,1.6,1],[-56,0,0],[50,.4,1],[70,2.2,0]];
  const leg=f=>{for(const[x,o,far]of gait)if(!!far===f)stagLeg(g,x,run*Math.sin(v+o),far,x>0?rear*(far?.6:1):0)},rim=RIM.stag;
  put2(rimOf(stagBody,rim));leg(true);flames([[-104,-136],[-112,-120]],n,30,-26,cs);put2(stagBody);
  shine(g,cs?cs[1]:'#ff8a3c',6,-131,78*big,.7+.2*Math.sin(t*3));g.drawImage(lanternArt,-10,-160,33,48);put2(stagRibs);leg(false);
  flames([[40,-184],[18,-176],[-6,-173],[-30,-174],[-54,-175],[-78,-168]],n,26*big,-14-run*12,cs);
  g.save();g.translate(72,-152);g.rotate(neck);g.translate(-72,152);flames([[96,-250],[82,-232],[66,-212],[50,-192]],n,30*big,-22-run*12,cs);put2(rimOf(stagHead,rim));put2(stagHead);
  for(const[x,y,o]of[[46,-276,0],[24,-302,1.7],[186,-318,.8]]){g.save();g.translate(x,y);g.rotate(Math.sin(t*2+o)*.14-run*.2-neck);g.drawImage(deadLamp,-8,-2,16,23);g.restore()}
  shine(g,hot?'#ffd0a0':tint,134,-246,hot?34:22,hot?1:.7);oval(g,134,-246,3.8,q.stun>n?1.2:hot?2.8:3.8,'#fffbe6',.3);
  if(hurtP&&!calm){g.globalAlpha=hurtP*.6;g.drawImage(whiteOf(stagHead),-10,-370,200,270)}g.restore();
  if(hurtP&&!calm){g.globalAlpha=hurtP*.6;g.drawImage(whiteOf(stagBody),-130,-205,260,140);g.globalAlpha=1}g.restore()}
/* 오래뿌리: 뿌리로 선 늙은 나무. 우듬지와 팔이 따로 흔들려요 */
const woodOf=q=>grad(q,-210,8,'#a3a083','#6f7f68','#3c5a50','#1b383c');
function paintRoot(q){const wood=woodOf(q),L='#122c30';
  for(const[x,b,w]of[[-52,-104,15],[-26,-62,12],[30,64,12],[54,108,15]])ink(q,`M${x-w} -44Q${(x+b)/2-w} -14 ${b} 8Q${(x+b)/2+w*.6} 4 ${x+w} -20Z`,wood,L,2.4);
  ink(q,'M-62 2C-50 -34 -72 -66 -66 -104C-62 -138 -76 -156 -62 -182C-46 -204 -20 -196 0 -204C24 -196 50 -206 64 -180C76 -154 58 -136 66 -104C74 -66 50 -36 62 2Q30 12 0 5Q-32 12 -62 2Z',wood,L,3);
  ink(q,'M-52 -14C-42 -44 -60 -70 -54 -100M50 -14C42 -40 58 -68 54 -100M-34 -4Q-30 -22 -38 -36M34 -4Q28 -20 36 -36M-56 -156Q-48 -176 -34 -184M56 -156Q50 -174 34 -186M-8 -196Q-12 -178 -4 -168M10 -198Q16 -182 8 -170',null,'#24474a',3.6);
  ink(q,'M-57 -30C-50 -52 -66 -74 -60 -102C-56 -132 -68 -150 -58 -172',null,'#d3d2a8',2.4);
  for(const s of[-1,1]){ink(q,`M${4+s*40} -122Q${4+s*22} -146 ${4+s*7} -124Q${4+s*8} -108 ${4+s*22} -106Q${4+s*38} -108 ${4+s*40} -122Z`,'#0a1a1e',L,2);ink(q,`M${4+s*3} -134Q${4+s*20} -158 ${4+s*50} -142Q${4+s*42} -128 ${4+s*34} -132Q${4+s*18} -142 ${4+s*4} -124Z`,'#8f9478',L,2.2)}
  ink(q,'M-4 -122Q-8 -98 4 -92Q16 -98 12 -122Z','#7f8a70',L,2);
  ink(q,'M-40 -80Q-26 -86 -12 -82L-6 -74 2 -84 10 -74 18 -83Q34 -86 48 -80Q46 -46 22 -30L14 -40 4 -26 -6 -40 -14 -30Q-38 -46 -40 -80Z','#0a1a1e','#b9b48c',2.6);
  for(const[x,h]of[[-32,15],[-20,22],[24,22],[37,15]])ink(q,`M${x-6} ${-50+Math.abs(x)*.18}q5 ${h*.4} 3 ${h}q8 ${-h*.4} 7 ${-h}Z`,'#5f7f5c');
  moss(q,-46,-94,30,rngOf(6));moss(q,50,-92,30,rngOf(8));moss(q,-34,-20,34,rngOf(11));moss(q,38,-16,34,rngOf(12));q.drawImage(herbArt,-66,-72,28,23);q.drawImage(herbArt,46,-62,22,18)}
function paintCrown(q){const wood=woodOf(q),L='#122c30',r=rngOf(21);
  for(let i=0;i<20;i++){const a=Math.PI+i/19*Math.PI,x=Math.cos(a)*(92+r()*34),y=-222+Math.sin(a)*(44+r()*18);leaves(q,x*.92,y+16,22,rngOf(i+3),'#1f6a58')}
  for(const s of[-1,1]){q.save();q.scale(s,1);ink(q,'M8 -188Q34 -224 32 -272Q46 -256 50 -226Q78 -236 100 -270Q100 -232 66 -206Q104 -208 134 -232Q116 -190 62 -180Q40 -172 14 -172Z',wood,L,2.5);q.restore()}
  for(let i=0;i<17;i++){const a=Math.PI+i/16*Math.PI,x=Math.cos(a)*(96+r()*30),y=-226+Math.sin(a)*(42+r()*22);leaves(q,x*.94,y,17,rngOf(i+40),'#3f966a');leaves(q,x*.94+3,y-9,10,rngOf(i+80),i%3?'#8fd98d':'#c9ef9c')}
  moss(q,0,-190,110,rngOf(5))}
const handArt=art2(86,84,43,34,q=>{const w=grad(q,-30,44,'#a3a083','#5f7560','#2b4a48');for(const[x,X,h]of[[-19,-30,40],[-7,-11,47],[7,10,46],[19,29,38]])ink(q,`M${x-7} 2Q${X-9} ${h*.5} ${X} ${h}Q${X+7} ${h*.5} ${x+8} 2Z`,w,'#122c30',2.2);ink(q,'M-28 6C-34 -18 -18 -30 0 -30C18 -30 34 -18 28 6Q0 20 -28 6Z',w,'#122c30',2.4);ink(q,'M-20 -6Q-12 -20 2 -21M-14 6Q0 12 14 6',null,'#d3d2a8',2);moss(q,0,-26,36,rngOf(4))});
const rootBody=art2(230,222,115,212,paintRoot),crownArt=art2(320,150,160,300,paintCrown);
function drawRoot(q,n,a,wind,go,p,hurtP,tint,hot){
  const t=calm?0:n,k=a?.k,u=go?p-ACT[k].w:0,step=Math.min(1,Math.abs(q.vx)/30),sway=Math.sin(q.x*.07)*.05*step+Math.sin(t*1.1)*.012;
  g.save();g.rotate(sway);if(k==='slam'&&!go){g.scale(1-.03*wind,1+.05*wind)}if(k==='slam'&&go&&u<.3)g.scale(1+.08*(1-u/.3),1-.1*(1-u/.3));
  const shake=k==='acorn'||k==='call'?Math.sin(n*40)*.03*(go?Math.max(0,1-u*4):wind):0;
  g.save();g.translate(0,-184);g.rotate(Math.sin(t*1.3)*.022-sway*.8+shake);g.translate(0,184);put2(rimOf(crownArt,RIM.oldroot));put2(crownArt);if(hurtP&&!calm){g.globalAlpha=hurtP*.55;g.drawImage(whiteOf(crownArt),-160,-300,320,150);g.globalAlpha=1}g.restore();
  put2(rimOf(rootBody,RIM.oldroot));put2(rootBody);
  shine(g,a?'#ff7a3c':'#ffcf70',4,-58,60+(a?18*wind:0),.95);g.drawImage(lanternArt,-9,-80,26,38);if(hurtP&&!calm){g.globalAlpha=hurtP*.55;g.drawImage(whiteOf(rootBody),-115,-212,230,222);g.globalAlpha=1}
  eyes(q,4,-119,20,6.5,tint,hot);
  for(const s of[-1,1]){let up=Math.sin(t*1.4+s)*5,out=0;if(k==='slam')up=(go?-Math.max(0,1-u*2)*.35:wind)*96;if(k==='roots'){up=go?-18*Math.max(0,1-u*.6):-20*wind;out=-14*wind}if(k==='acorn'||k==='call')up=54*(go?Math.max(0,1-u*3):wind);
    const X=s*(96+out+up*.12),Y=-70-up*1.25,mx=s*(108+up*.05),my=-126-up*.42;
    for(const[c,w0,w1]of[['#122c30',32,24],['#5f7560',27,19]]){g.strokeStyle=c;g.lineCap='round';g.lineWidth=w0;g.beginPath();g.moveTo(s*56,-142);g.quadraticCurveTo(s*88,-142-up*.2,mx,my);g.stroke();g.lineWidth=w1;g.beginPath();g.moveTo(mx,my);g.quadraticCurveTo(s*114,(my+Y)/2,X,Y);g.stroke()}
    g.strokeStyle='#c3c49a';g.lineWidth=3;g.beginPath();g.moveTo(s*58,-151);g.quadraticCurveTo(s*92,-152-up*.2,mx+s*6,my-3);g.stroke();
    g.save();g.translate(X,Y+4);g.scale(s,1);g.rotate(up>30?-(up-30)*.022:k==='roots'?.25:0);put2(handArt);g.restore()}
  g.restore()}
/* 재늑대, 돌등거북, 포자 임금: 다리와 팔을 따로 움직여요 */
function paintWolf(q){const fur=grad(q,-70,-14,'#a8898c','#6a4d57','#3d2a38');
  ink(q,'M-34 -36Q-50 -40 -58 -56Q-62 -70 -52 -80Q-54 -62 -40 -58Q-30 -52 -26 -44Z',grad(q,-80,-34,'#ffd08a','#ff8a4a','#6a3a40'),'#251a26',1.8);
  ink(q,'M-42 -30Q-44 -50 -22 -50Q-4 -48 10 -54Q30 -60 38 -46Q42 -30 26 -20Q8 -18 -6 -26Q-22 -18 -34 -18Q-42 -22 -42 -30Z',fur,'#251a26',2.2);for(let i=0;i<7;i++)ink(q,`M${-30+i*9} ${-48-i*1.2}l${-4+i%2*2} ${-13-i%3*3} 11 9Z`,i%2?'#ffb060':'#ff7a42');
  ink(q,'M20 -48L22 -74 34 -60 42 -76 48 -56Q60 -52 72 -42Q72 -34 60 -33L48 -30Q30 -26 20 -48Z',fur,'#251a26',2.2);ink(q,'M70 -42L64 -44',null,'#251a26',4);ink(q,'M48 -32L52 -27 55 -33 59 -28 62 -34',null,'#fff0dc',2);ink(q,'M38 -55L52 -51',null,'#251a26',2.4);ink(q,'M20 -44Q14 -32 22 -24',null,'#d6b4ae88',2)}
const wolfLeg=(q,x,k,far)=>{const kx=x+k*9+(x>0?2:-5),fx=x+k*17+(x>0?1:2),ky=-13-Math.max(0,k)*3,fy=-Math.max(0,k)*6;ink(q,`M${x-9} -32Q${x-9} -20 ${kx-4} ${ky}L${fx-4} ${fy}H${fx+8}L${fx+5} ${fy-4}L${kx+4} ${ky}Q${x+10} -20 ${x+9} -32Z`,far?'#38283a':'#6a4d57','#251a26',1.8)};
function paintTurtle(q){const skin=grad(q,-100,4,'#a9c98c','#567f64','#24494a'),rock=grad(q,-150,-14,'#b7c4b2','#66817d','#29454d');
  ink(q,'M-96 -28Q-126 -28 -140 -4Q-114 -4 -92 -14Z',skin,'#173036',2.5);
  ink(q,'M70 -34Q86 -70 108 -84Q130 -100 152 -88Q166 -78 166 -62L160 -54 150 -56 146 -44Q120 -32 92 -16Z',skin,'#173036',3);ink(q,'M162 -58Q142 -58 128 -50',null,'#173036',2.6);ink(q,'M152 -56l3 8 4 -8M140 -54l3 7 4 -7','#fff6dc');ink(q,'M116 -86Q132 -92 150 -80L146 -74Q130 -80 118 -76Z','#33584f','#173036',1.8);oval(q,134,-67,14,8,'#132a30');for(const[x,y]of[[96,-56],[104,-46],[92,-42]])oval(q,x,y,3.5,2.6,'#3f6a56');
  ink(q,'M-112 -20C-118 -86 -68 -142 0 -146C70 -142 112 -86 106 -20Q0 0 -112 -20Z',rock,'#173036',3.4);
  ink(q,'M-34 -112H32L56 -66 30 -28H-34L-58 -66Z',grad(q,-112,-28,'#ffffff30','#ffffff08'),'#25444b',4);ink(q,'M-34 -112L-52 -132M32 -112L54 -130M56 -66L102 -58M-58 -66L-108 -58M30 -28L36 -10M-34 -28L-40 -10',null,'#25444b',4);
  ink(q,'M-20 -96L-6 -78 -18 -60 2 -44M70 -92L62 -76 78 -60M-82 -84L-70 -70 -84 -50',null,'#7dffd8',3);ink(q,'M-20 -96L-6 -78 -18 -60 2 -44M70 -92L62 -76 78 -60M-82 -84L-70 -70 -84 -50',null,'#f0fffa',1);ink(q,'M-106 -26Q0 -8 100 -26',null,'#dfe9cd',3.4);
  for(const[x,y,h,r]of[[-74,-108,38,-.6],[-38,-134,46,-.25],[4,-144,46,.03],[46,-132,44,.32],[80,-100,34,.66]]){q.save();q.translate(x,y);q.rotate(r);ink(q,`M-12 8L-9 ${-h*.62}L0 ${-h}L10 ${-h*.55}L13 8Z`,grad(q,-h,8,'#eafff8','#74dcc8','#2a7d7c'),'#1c5257',2.2);ink(q,`M-2 2L0 ${-h+6}`,null,'#ffffffaa',1.6);q.restore()}moss(q,-22,-132,44,rngOf(3));moss(q,-92,-66,30,rngOf(4));moss(q,86,-70,28,rngOf(9))}
const turtleLeg=(q,x,k,far)=>{const fx=x+k*15,fy=2-Math.max(0,k)*9;ink(q,`M${x-20} -40Q${x-22} -14 ${fx-19} ${fy}H${fx+20}Q${x+22} -14 ${x+20} -40Z`,far?'#2b4f4c':'#5d8a69','#173036',2.6);if(!far)for(const d of[-11,1,13])ink(q,`M${fx+d-5} ${fy}q5 -9 10 0Z`,'#eaf2d0','#173036',1.4)};
function paintKing(q){ink(q,'M-60 6C-74 -40 -66 -86 -40 -120H40C66 -86 74 -40 60 6L44 -4 30 8 14 -4 0 8 -14 -4 -30 8 -44 -4Z',grad(q,-120,6,'#7b3f9c','#4a2370','#2a1248'),'#241036',3);
  ink(q,'M-42 0C-56 -50 -42 -92 -34 -128H34C42 -92 56 -50 42 0Q0 14 -42 0Z',grad(q,-128,4,'#fff0ff','#cfaee2','#7a5aa0'),'#38194f',3);for(const s of[-1,1])oval(q,s*26,3,25,10,'#8c74ab');
  for(const x of[-12,18])oval(q,x,-78,13,14,'#3a1c55');ink(q,'M-30 -98L-2 -88M36 -98L8 -88',null,'#4b2a66',6);
  ink(q,'M-30 -56Q-14 -66 3 -58Q20 -66 36 -56Q34 -26 20 -14L14 -24 8 -6 0 -18 -8 -4 -14 -20 -20 -10Q-32 -26 -30 -56Z',grad(q,-64,-4,'#ffffff','#e3c8f4','#b58fd2'),'#7a5aa0',1.8);ink(q,'M-8 -52Q3 -44 14 -52',null,'#4b2a66',3.4);
  ink(q,'M-112 -112C-118 -186 -56 -222 0 -222C56 -222 118 -186 112 -112Q56 -90 0 -94Q-56 -90 -112 -112Z',grad(q,-222,-96,'#ff9ad2','#a848b8','#4d2673'),'#30153f',3.4);ink(q,'M-98 -140C-92 -182 -52 -206 -18 -210',null,'#ffd6f0aa',4);for(const[x,y,r]of[[-62,-160,16],[-12,-190,18],[48,-168,15],[84,-130,10],[-90,-126,9],[10,-138,12],[-38,-124,8]]){oval(q,x,y+2,r,r*.8,'#6a2f8a66');oval(q,x,y,r,r*.8,'#ffe6f6')}for(let i=-7;i<=7;i++)ink(q,`M${i*13} -102L${i*5} -92`,null,'#f0d4ff99',2);
  ink(q,'M-40 -214L-50 -256 -22 -234 0 -268 22 -234 50 -256 40 -214Q0 -202 -40 -214Z',grad(q,-268,-206,'#fff2b8','#ffcf62','#c07f2e'),'#5a3210',2.5);for(const[x,c]of[[-22,'#7fe0ff'],[0,'#ff7a9c'],[22,'#7fe0ff']])oval(q,x,-219,5,5,c)}
const kingArm=(q,s,up)=>{const X=s*(80-up*6),Y=-30-up*78;for(const[c,w]of[['#38194f',25],['#d9bfe8',18]])ink(q,`M${s*42} -78Q${s*(84+up*10)} ${-74-up*20} ${X} ${Y}`,null,c,w);oval(q,X,Y,17,16,'#38194f');oval(q,X,Y,14,13,'#ecd8f6');ink(q,`M${X-6} ${Y+8}v-8M${X+1} ${Y+10}v-9`,null,'#a583bf',2)};
/* 부엉이 날개: 깃털을 겹쳐요 */
function feathers(x,y,flap,n){for(const s of[-1,1]){g.save();g.translate(x+s*30,y);g.scale(s,1);g.rotate(.25-flap*.62);for(let i=7;i>=0;i--){const a=-.28+i*.2,h=150-i*11;g.save();g.translate(12+(7-i)*5,-6);g.rotate(1.35+a+(calm?0:Math.sin(n*3+i)*.015));ink(g,`M-11 0C-17 ${-h*.4} -14 ${-h*.85} 0 ${-h}C14 ${-h*.85} 15 ${-h*.4} 11 0Z`,i%2?'#33284f':'#43356a','#110c20',2);ink(g,`M0 -10V${-h*.86}`,null,'#8f7cc0',1.4);ink(g,`M-6 ${-h*.8}Q0 ${-h*.7} 6 ${-h*.8}`,null,'#ffcf8a',2.6);g.restore()}
  for(let i=4;i>=0;i--){g.save();g.translate(4+i*11,-4);g.rotate(1.75+i*-.06);ink(g,'M-10 0C-15 -26 -10 -48 0 -56C10 -48 15 -26 10 0Z',i%2?'#5b4a86':'#6d5a9c','#1a1330',1.6);g.restore()}ink(g,'M-10 8Q24 -26 78 -24Q88 -14 74 -8Q30 -2 -10 8Z','#7d6aac','#1a1330',2);g.restore()}}
/* 달나방 여왕의 날개 무늬 */
function queenWing(flap,n){wing(0,-20,150,104,flap,'#7a5cc2f2','#f1e2ff','#ffe2a0');for(const s of[-1,1]){g.save();g.translate(0,-20);g.scale(s*flap,1);for(const[a,b]of[[106,-76],[134,-56],[120,-14]])ink(g,`M10 -4Q${a*.5} ${b*.8-10} ${a} ${b}`,null,'#d9c2ff88',2);ink(g,'M20 10Q52 34 58 52',null,'#d9c2ff88',2);for(let i=0;i<6;i++)oval(g,136-i*5,-66+i*13-(i>3?6:0),4.6,4.6,'#ffe9c4cc');oval(g,56,36,9,9,'#ffc4ea');oval(g,56,36,4,4,'#7a5cc2');g.restore()}}
const turtleBody=art2(330,214,150,196,paintTurtle),wolfBody=art2(150,96,72,86,paintWolf),kingBody=art2(270,290,135,276,paintKing);
const stride=(q,L,f,kick)=>{const run=Math.min(1,Math.abs(q.vx)/40);return far=>{for(const[x,o,b]of L)if(!!b===far)f(g,x,run*Math.sin(q.x*kick+o),b)}};
function drawBeast(q,n,a,wind,go){
  if(q.k==='wolf'){const L=stride(q,[[-32,3.1,1],[-22,0,0],[22,.4,1],[32,2.7,0]],wolfLeg,.075);L(true);put2(wolfBody);L(false)}
  if(q.k==='turtle'){const L=stride(q,[[-66,3.1,1],[-44,0,0],[44,.4,1],[66,2.7,0]],turtleLeg,.05);L(true);put2(turtleBody);L(false)}
  if(q.k==='king'){put2(kingBody);const up=a?(go?.2:wind):.06+.06*Math.sin(n*2);for(const s of[-1,1])kingArm(g,s,up)}}
