/* ===== 등장인물 그리기: 발끝이 (0,0). e.an이 있으면 공격이나 스킬 동작을 해요 ===== */
// 무기마다 준비, 타격, 복귀를 다르게 그린다. 시간은 기존 동작의 시계만 읽는다.
const impactBeat={guard:[.12,.18,.16,0,.32],stone:[.3,.42,.2,0,.93],hunter:[.15,.15,.42,0,.35],
  shade:[.06,.21,.3,0,.42],herb:[.16,.22,.18,0,.45],bard:[.1,.15,.18,0,.38]};
const ease=u=>u*u*(3-2*u);
function swingOf(e){
  const a=e.an;if(!a)return 0;
  const dt=now()-a.t0,d=a.d,hit=impactBeat[e.r][a.id]||d*.4;
  if(dt<=0||dt>=d)return 0;
  const prep=hit*(e.r==='hunter'?.86:.62);
  if(dt<prep)return -.65*ease(dt/prep);
  if(dt<hit)return lerp(-.65,1,ease((dt-prep)/(hit-prep)));
  const u=(dt-hit)/(d-hit);
  return (1-ease(u))*(1-.16*Math.sin(u*Math.PI*2))
}
// 장비는 종류마다 한 번만 그린다.
const shieldArt=relief(tile(46,68,q=>{
  q.translate(23,33);
  ink(q,'M-17 -25L0 -31 17 -25V-1Q15 19 0 31Q-15 19-17-1Z','#165466','#fff2d7',2.7);
  ink(q,'M-13 -22L0 -27 13 -22V-1Q11 15 0 25Q-11 15-13-1Z','#277e8a','#8affea',1.6);
  ink(q,'M0 -27L13 -22V-1Q10 17 0 25Z','#07425199');
  ink(q,'M0 -18Q2 -5 10 -3Q3 -2 0 15Q-3 -2 -10 -3Q-2 -5 0 -18Z','#ffda83');
  ink(q,'M0 -10L3 -3 0 6-3-3Z','#fffde0');
  oval(q,0,18,2,2,'#ffe99e')
},2),2);
const hammerArt=relief(tile(60,88,q=>{
  q.translate(30,75);
  ink(q,'M0 4V-47',null,'#402d2f',8);ink(q,'M0 4V-47',null,'#c98c4b',4);
  ink(q,'M-21 -67H21L25 -62V-46L20 -40H-20L-25 -45V-62Z','#3a545f','#d2ece8',2.2);
  ink(q,'M-21 -66H21L17 -59H-18ZM-23 -45H23L20 -40H-20Z','#8fb6b7');
  ink(q,'M-15 -66V-42M15 -66V-42M-5 -34H5',null,'#ffd787',3);
  ink(q,'M0 -64L8 -54 0 -44-8 -54Z','#ffdd91','#25464d',1.4);
  ink(q,'M0 -59L4 -54 0 -49-4 -54Z','#fff7d4');
  for(let k=0;k<3;k++)ink(q,'M-3 '+(-21+k*5)+'l6 -2',null,'#774832',2)
},2),2);
const luteArt=relief(tile(68,38,q=>{
  q.translate(21,21);
  ink(q,'M4 -4L34 -12L36 -7L6 5Z','#96552e','#ffdfa1',1.4);
  oval(q,-1,0,16,13,'#965531');oval(q,0,-2,15,11.5,'#f5ad64');
  oval(q,2,-2,6.2,6.2,'#ffdf8a');oval(q,2,-2,4.7,4.7,'#412d2b');
  ink(q,'M-10 -3L33 -11M-10 0L34 -9M-10 3L34 -7',null,'#fff4d5',.9);
  ink(q,'M-10 -5V5M29 -13L31 -5',null,'#714433',2.5)
},2),2);
const path=(g,s,fill,stroke,w)=>{const p=new Path2D(s);if(fill){g.fillStyle=fill;g.fill(p)}if(stroke){g.strokeStyle=stroke;g.lineWidth=w;g.stroke(p)}};
function gear(g,e,sw,back){ // 직업마다 다른 장비. 자란 무기(arm)는 art-grow.js에 있어요
  const r=e.r,arm=LK.w,on=!!e.an,id=e.an?.id,age=on?now()-e.an.t0:0,lift=on&&id>0?Math.sin(Math.PI*clamp(age/e.an.d,0,1)):0;
  g.save();g.lineCap='round';g.lineJoin='round';
  if(r==='guard'&&!back){
    g.translate(28+sw*17,-27-sw*3-lift*(id===4?31:11));g.rotate(sw*.13-lift*.27);
    g.scale(.83+lift*.16,.86);arm?putArm(g,r,e):g.drawImage(shieldArt,-23,-33,46,68)
  }
  if(r==='stone'){const ham=()=>arm?putArm(g,r,e):g.drawImage(hammerArt,-30,-75,60,88);
    if(back){if(!on){g.save();g.translate(-10,-24);g.rotate(-.5);ham();g.restore()}}
    else{if(on){g.translate(15+sw*6,-26-lift*6);g.rotate(id===2?-.32+sw*.3:lerp(-.58,2.02,(sw+.65)/1.65));ham()}}}
  if(r==='hunter'){if(back&&!on&&arm){const[bx,by]=BOWTIP[LK.w].map(v=>v*armSize(r));g.translate(-13,-35);g.scale(-.86,.86);putArm(g,r,e);path(g,`M${bx} ${-by}V${by}`,null,'#ffffffaa',1.2)}else if(back&&!on){path(g,'M-13 -11A27 27 0 0 1 -14 -60',null,'#e9c79a',3.4);path(g,'M-13 -11L-14 -60',null,'#ffffffaa',1.1)}
    if(!back&&on){
      g.translate(27+sw*3,-37-lift*3);if(id===4)g.rotate(-lift*1.27);
      const pull=sw<0?-sw*31:0;
      if(arm){const[bx,by]=BOWTIP[LK.w].map(v=>v*armSize(r));putArm(g,r,e);path(g,`M${bx} ${-by}L${-6-pull} 0L${bx} ${by}`,null,'#fffbe8',1.35)}
      else{path(g,'M-6-30Q22 0 -6 30M-6 -30l-1 -4M-6 30l-1 4',null,'#764731',5);
      path(g,'M-6-30Q22 0 -6 30',null,'#ffcd79',3.1);
      path(g,'M-6-30L'+(-6-pull)+' 0L-6 30',null,'#fffbe8',1.35)}
      if(age<impactBeat.hunter[id]&&sw<=0){
        g.translate(-pull,0);path(g,'M-6 0H24M16 -4l8 4-8 4',null,'#fff1b2',2);
        oval(g,-6,1,4.5,4,'#603c30')
      }
    }}
  if(r==='shade'){if(!back)for(const k of[0,1]){g.save();g.translate(k?18:4,k?-21:-20);g.rotate((k?.58:-.94)+(on?sw*(k?2.1:-2.1)+(id===2?age*13:0):Math.sin(now()*2+k)*.06));if(arm)putArm(g,r,e);else{path(g,'M0 3Q15 -8 11 -31Q3 -17 -4 -1Z','#eaf6ff','#7fdcff',1.2);path(g,'M-3 4L3 -1',null,'#7c4a3e',4)}g.restore()}}
  if(r==='herb'){if(!back){if(arm){g.save();g.translate(9,-17);const s=1-.22*(LK.k||0);g.scale(s,s);g.translate(-9,17);gwPut(g,GROWPOT[LK.w]);g.restore()}else{path(g,'M-3 -25H21Q20 -9 9 -9Q-2 -9 -3 -25Z','#c99a63');path(g,'M-2 -19H20M0 -14H18',null,'#8a623a',2);g.fillStyle='#ff9477';g.beginPath();g.arc(5,-26,4.5,Math.PI,0);g.arc(14,-26,3.8,Math.PI,0);g.fill()}
      g.translate(24+3*sw,-22-13*lift);g.rotate(.12+sw*(id===1?-.24:.69)-lift*.19);if(arm)putArm(g,r,e);else{path(g,'M0 20Q3 -10 0 -44',null,'#a9764a',4);path(g,'M0 -44Q-14 -50 -9 -62Q3 -58 0 -44Q12 -52 10 -64Q0 -62 0 -44','#9cf0c4','#d9fff2',1.2)}}}
  if(r==='bard'&&!back){
    g.translate(8,-21-lift*6);g.rotate(-.45-lift*.25+Math.sin(now()*(on?31:2))*(on?.065:.02));
    arm?putArm(g,r,e):g.drawImage(luteArt,-21,-21,68,38);
    oval(g,-3,on?Math.sin(age*33)*6:3,3.9,4.9,'#423333',-.4);
    oval(g,-3,on?Math.sin(age*33)*6-1:2,3.5,3.4,'#ffc978')
  }
  g.restore()}
function hero(g,e,t){
  const turnU=growing(e);if(turnU)return growHero(g,e,t,turnU);LK=wornBy(e); // 지역마다 자라는 모습(js/art-grow.js)
  const c=COLORS[e.c]||COLORS[0],run=clamp(Math.abs(e.vx)/RULE.speed,0,1),st=e.g?Math.sin(e.walk||0):.6,bob=e.g?Math.abs(Math.cos(e.walk||0))*3*run+Math.sin(t*2.2+(e.seed||0))*1.1*(1-run):0;
  const sw=swingOf(e)*(calm?.6:1),tank=JOBS[e.r]?.t==='tank',f=e.f<0?-1:1;
  g.save();g.scale(f*(tank?1.12:1),tank?1.12:1);
  const age=e.an?clamp((now()-e.an.t0)/e.an.d,0,1):0,pulse=Math.sin(Math.PI*age);
  const turn=e.r==='shade'&&e.an?.id===2&&!calm?Math.cos(age*TAU*2):1;
  const recoil=calm?0:Math.max(0,1-(now()-(e.hurtT??-20))/.17);
  const lean=e.r==='shade'&&e.an?.id===1?.42*pulse:e.r==='hunter'?-.095*sw:e.r==='bard'?-.12*pulse:sw*(e.r==='stone'?.215:.14);
  if(turn!==1)g.scale((turn<0?-1:1)*(.5+.5*Math.abs(turn)),1);
  const sq=clamp(e.vy/1700,-.16,.12);g.scale(1-sq*.5,1+Math.abs(sq)*.6);g.rotate(lean+run*.08-recoil*.15);
  /* 몸은 길고 머리는 작게. 옷은 어둡고, 사람마다 다른 색은 목도리와 옷단, 등불에만 써요 */
  const cloth=mix(c,'#101a28',.74),deep=mix(c,'#070c16',.88),trim=mix(c,'#d8c7a0',.22);
  g.lineCap=g.lineJoin='round';
  for(const[i,x]of[[1,5],[-1,-4]]){const w=st*i*-1*run,fx=x-w*12,fy=-Math.max(0,w)*7,kx=x-w*4+4*run+1,ky=-16-Math.max(0,w)*4; // 다리: 무릎이 굽어요
    g.strokeStyle=i>0?'#0d1521':'#131e2c';g.lineWidth=5.2;g.beginPath();g.moveTo(x*.7,-32);g.lineTo(kx,ky);g.lineTo(fx,fy-4);g.stroke();
    path(g,`M${fx-3.6} ${fy-9}L${fx+3} ${fy-9}L${fx+4} ${fy-4}Q${fx+9} ${fy-3} ${fx+8.6} ${fy}H${fx-4}Z`,i>0?'#1a1d26':'#2a2a30');path(g,`M${fx-3.6} ${fy-9}L${fx+3} ${fy-9}`,null,'#7a6a50',1.4)}
  g.translate(sw*4-recoil*3,-bob+Math.max(0,-sw)*4+(e.r==='shade'?pulse*6:0));
  const up=fn=>{g.save();g.translate(-1.5,-29);g.scale(.76,.76);fn();g.restore()}; // 모자와 어깨는 작아진 머리에 맞춰요
  up(()=>wear(g,e,'back',t,run));g.save();g.translate(-2,-10);gear(g,e,sw,true);g.restore();
  const sway=-run*17+Math.sin(t*5+(e.seed||0))*(run*2.4+(calm?0:1.3))-sw*7,lift=clamp((e.vy||0)/60,-6,14); // 망토
  const back=`M-3 -57C-13 -52 -14 -40 ${-15+sway*.35} -28L${-23+sway} ${-9-lift}L${-17+sway*.9} ${-12-lift*.8}L${-15+sway*.8} ${-5-lift*.7}L${-9+sway*.55} ${-11-lift*.4}L${-5+sway*.4} ${-6-lift*.3}L4 -13L9 -30L8 -54Z`;
  const cl=g.createLinearGradient(-8,-58,-14,-4);cl.addColorStop(0,mix(c,'#141d2c',.6));cl.addColorStop(.55,cloth);cl.addColorStop(1,deep);
  growCloak(g,c,true,sway,lift,t,e);path(g,back,cl);path(g,`M-5 -50Q-11 -34 ${-14+sway*.75} -12M1 -48Q-3 -30 ${-6+sway*.4} -11`,null,'#04080f88',1.6);path(g,`M-4 -57C-13.500 -52 -14.500 -40 ${-15.5+sway*.35} -28L${-23.5+sway} ${-9-lift}`,null,mix(c,'#fff4dc',.5),1.3);growCloak(g,c,false,sway,lift,t,e);
  /* 앞섶과 허리띠 */
  path(g,'M-6 -56C4 -60 12 -56 12.500 -47L11 -32L13 -17Q6 -14 -1 -16L-5 -33Z',mix(c,'#1a2230',.78));path(g,'M12.500 -47L11 -32L13 -17',null,mix(c,'#fff4dc',.42),1.2);
  path(g,'M-5 -34Q4 -31 11.500 -34L11.500 -30.500Q4 -27.500 -5 -30.500Z','#4a3524');path(g,'M4 -34.500h5v5.500h-5Z','#c9a35c');path(g,'M-1 -17Q6 -15 13 -18L13.300 -15.500Q6 -12.500 -1.500 -14Z',trim);
  if(LK.h)up(()=>growBody(g,e));
  /* 두건과 얼굴의 그늘 */
  path(g,'M-8 -60C-11 -74 -2 -79 6 -78C16 -77 18 -67 15 -58Q12 -52 3 -52Q-6 -53 -8 -60Z',mix(c,'#141d2c',.66));path(g,'M-1 -62C-2 -72 4 -74 8.500 -73.500C15 -73 16.500 -66 14 -59Q10 -55 5 -55.500Q0 -57 -1 -62Z','#05080e');
  path(g,'M-8.500 -61C-11 -74 -2 -79 6 -78',null,mix(c,'#fff4dc',.55),1.2);
  const bl=(t*.31+(e.seed||0)*.17)%1<.03?.15:1;shine(g,c,8,-64.500,11,.35);path(g,`M4.200 ${-64.5-2.4*bl}Q6.600 ${-64.5-.8*bl} 6.400 ${-64.5+2.2*bl}Q3.900 ${-64.5+1.6*bl} 4.200 ${-64.5-2.4*bl}ZM12.600 ${-64.5-2.2*bl}Q10.400 ${-64.5-.8*bl} 10.400 ${-64.5+2.1*bl}Q12.700 ${-64.5+1.500*bl} 12.600 ${-64.5-2.2*bl}Z`,'#fff6dc');
  /* 목도리: 멀리서도 누구인지 알아보는 색 */
  const sc=Math.sin(t*6+(e.seed||0))*(calm?0:2.4);path(g,`M-5 -55Q${-18+sway*.5} ${-55+sc} ${-25+sway*1.1} ${-47-lift*.8-sc}L${-22+sway*1.05} ${-42-lift*.8-sc}Q${-14+sway*.4} ${-49+sc} -4 -49Z`,mix(c,'#1a1420',.36));path(g,'M-9 -57Q3 -50 15 -57L14.500 -51Q4 -44 -8 -51Z',mix(c,'#20161c',.16));path(g,'M-8.500 -55.500Q3 -49 14.500 -55.500',null,mix(c,'#ffffff',.45),1);
  const sx=-7-run*9-sw*4+(calm?0:Math.sin(t*2.1+(e.seed||0))*1.8)-clamp(e.vy/120,-6,6)*.4,sy=-93+clamp(e.vy/90,-7,9)*-.6; // 머리 위 새싹 등
  g.strokeStyle='#4a5a48';g.lineWidth=1.7;g.beginPath();g.moveTo(1,-77);g.quadraticCurveTo(3,-87,sx,sy);g.stroke();
  up(()=>wear(g,e,'front',t,run));if(LK.h>2)up(()=>growGlow(g,e));const hat=e.hat|0;if(!growLamp(g,e,c,sx,sy,t)){shine(g,c,sx,sy,15,.75);g.fillStyle='#fffdf2';g.beginPath();g.arc(sx,sy,2.7,0,TAU);g.fill()}if(hat)drawHat(g,hat,sx,sy,c,t);
  g.save();g.translate(-2,-10);gear(g,e,sw,false);g.restore();
  g.restore();
  return{lx:f*sx,ly:(sy-bob)*(tank?1.12:1)}
}

