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
// 캐릭터 장식은 색마다 한 번, 장비는 종류마다 한 번만 그린다.
const collars=COLORS.map(c=>tile(52,37,q=>{
  q.translate(26,1);
  ink(q,'M-19 0Q-8 8 18 6L16 15Q6 21 -18 10Z',mix(c,'#092b3e',.47),'#093540',1.3);
  ink(q,'M-18 2Q-7 12 17 8M-16 7Q-8 14 14 14',null,'#fff1c6',1.25);
  ink(q,'M-2 8L3 14-2 21-7 14Z','#efb861','#745030',1);
  ink(q,'M-2 10L1 14-2 18-5 14Z','#ffffdd');
  ink(q,'M-4 21L-8 28M-1 21L0 26',null,'#fff0ae',1.35)
},2));
const shieldArt=tile(46,68,q=>{
  q.translate(23,33);
  ink(q,'M-17 -25L0 -31 17 -25V-1Q15 19 0 31Q-15 19-17-1Z','#165466','#fff2d7',2.7);
  ink(q,'M-13 -22L0 -27 13 -22V-1Q11 15 0 25Q-11 15-13-1Z','#277e8a','#8affea',1.6);
  ink(q,'M0 -27L13 -22V-1Q10 17 0 25Z','#07425199');
  ink(q,'M0 -18Q2 -5 10 -3Q3 -2 0 15Q-3 -2 -10 -3Q-2 -5 0 -18Z','#ffda83');
  ink(q,'M0 -10L3 -3 0 6-3-3Z','#fffde0');
  oval(q,0,18,2,2,'#ffe99e')
},2);
const hammerArt=tile(60,88,q=>{
  q.translate(30,75);
  ink(q,'M0 4V-47',null,'#402d2f',8);ink(q,'M0 4V-47',null,'#c98c4b',4);
  ink(q,'M-21 -67H21L25 -62V-46L20 -40H-20L-25 -45V-62Z','#3a545f','#d2ece8',2.2);
  ink(q,'M-21 -66H21L17 -59H-18ZM-23 -45H23L20 -40H-20Z','#8fb6b7');
  ink(q,'M-15 -66V-42M15 -66V-42M-5 -34H5',null,'#ffd787',3);
  ink(q,'M0 -64L8 -54 0 -44-8 -54Z','#ffdd91','#25464d',1.4);
  ink(q,'M0 -59L4 -54 0 -49-4 -54Z','#fff7d4');
  for(let k=0;k<3;k++)ink(q,'M-3 '+(-21+k*5)+'l6 -2',null,'#774832',2)
},2);
const luteArt=tile(68,38,q=>{
  q.translate(21,21);
  ink(q,'M4 -4L34 -12L36 -7L6 5Z','#96552e','#ffdfa1',1.4);
  oval(q,-1,0,16,13,'#965531');oval(q,0,-2,15,11.5,'#f5ad64');
  oval(q,2,-2,6.2,6.2,'#ffdf8a');oval(q,2,-2,4.7,4.7,'#412d2b');
  ink(q,'M-10 -3L33 -11M-10 0L34 -9M-10 3L34 -7',null,'#fff4d5',.9);
  ink(q,'M-10 -5V5M29 -13L31 -5',null,'#714433',2.5)
},2);
const path=(g,s,fill,stroke,w)=>{const p=new Path2D(s);if(fill){g.fillStyle=fill;g.fill(p)}if(stroke){g.strokeStyle=stroke;g.lineWidth=w;g.stroke(p)}};
function gear(g,e,sw,back){ // 직업마다 다른 장비
  const r=e.r,on=!!e.an,id=e.an?.id,age=on?now()-e.an.t0:0,lift=on&&id>0?Math.sin(Math.PI*clamp(age/e.an.d,0,1)):0;
  g.save();g.lineCap='round';g.lineJoin='round';
  if(r==='guard'&&!back){
    g.translate(28+sw*17,-27-sw*3-lift*(id===4?31:11));g.rotate(sw*.13-lift*.27);
    g.scale(.83+lift*.16,.86);g.drawImage(shieldArt,-23,-33,46,68)
  }
  if(r==='stone'){const ham=()=>g.drawImage(hammerArt,-30,-75,60,88);
    if(back){if(!on){g.save();g.translate(-10,-24);g.rotate(-.5);ham();g.restore()}path(g,'M-25 -50Q-14 -64 -2 -56L-6 -42Q-18 -38 -25 -50Z','#5f7f84','#a9c7c4',1.6)}
    else{path(g,'M8 -32Q22 -40 26 -26Q20 -15 10 -19Z','#6f9196','#c3dcd6',1.6);if(on){g.translate(15+sw*6,-26-lift*6);g.rotate(id===2?-.32+sw*.3:lerp(-.58,2.02,(sw+.65)/1.65));ham()}}}
  if(r==='hunter'){if(back&&!on){path(g,'M-13 -11A27 27 0 0 1 -14 -60',null,'#e9c79a',3.4);path(g,'M-13 -11L-14 -60',null,'#ffffffaa',1.1)}
    if(back)path(g,'M-6 -62Q-24 -78 -30 -72Q-22 -62 -8 -56Z','#ff9477');
    if(!back&&on){
      g.translate(27+sw*3,-37-lift*3);if(id===4)g.rotate(-lift*1.27);
      const pull=sw<0?-sw*31:0;
      path(g,'M-6-30Q22 0 -6 30M-6 -30l-1 -4M-6 30l-1 4',null,'#764731',5);
      path(g,'M-6-30Q22 0 -6 30',null,'#ffcd79',3.1);
      path(g,'M-6-30L'+(-6-pull)+' 0L-6 30',null,'#fffbe8',1.35);
      if(age<impactBeat.hunter[id]&&sw<=0){
        g.translate(-pull,0);path(g,'M-6 0H24M16 -4l8 4-8 4',null,'#fff1b2',2);
        oval(g,-6,1,4.5,4,'#603c30')
      }
    }}
  if(r==='shade'){if(back)path(g,'M2 -44Q-22 -46 -40 -34Q-30 -35 -24 -30Q-14 -38 2 -36Z','#ff9477');
    else for(const k of[0,1]){g.save();g.translate(k?18:4,k?-21:-20);g.rotate((k?.58:-.94)+(on?sw*(k?2.1:-2.1)+(id===2?age*13:0):Math.sin(now()*2+k)*.06));path(g,'M0 3Q15 -8 11 -31Q3 -17 -4 -1Z','#eaf6ff','#7fdcff',1.2);path(g,'M-3 4L3 -1',null,'#7c4a3e',4);g.restore()}}
  if(r==='herb'){if(!back){path(g,'M-3 -25H21Q20 -9 9 -9Q-2 -9 -3 -25Z','#c99a63');path(g,'M-2 -19H20M0 -14H18',null,'#8a623a',2);g.fillStyle='#ff9477';g.beginPath();g.arc(5,-26,4.5,Math.PI,0);g.arc(14,-26,3.8,Math.PI,0);g.fill();
      g.translate(24+3*sw,-22-13*lift);g.rotate(.12+sw*(id===1?-.24:.69)-lift*.19);path(g,'M0 20Q3 -10 0 -44',null,'#a9764a',4);path(g,'M0 -44Q-14 -50 -9 -62Q3 -58 0 -44Q12 -52 10 -64Q0 -62 0 -44','#9cf0c4','#d9fff2',1.2)}}
  if(r==='bard'&&!back){
    g.translate(8,-21-lift*6);g.rotate(-.45-lift*.25+Math.sin(now()*(on?31:2))*(on?.065:.02));
    g.drawImage(luteArt,-21,-21,68,38);
    oval(g,-3,on?Math.sin(age*33)*6:3,3.9,4.9,'#423333',-.4);
    oval(g,-3,on?Math.sin(age*33)*6-1:2,3.5,3.4,'#ffc978')
  }
  g.restore()}
function hero(g,e,t){
  const c=COLORS[e.c]||COLORS[0],run=clamp(Math.abs(e.vx)/RULE.speed,0,1),st=e.g?Math.sin(e.walk||0):.6,bob=e.g?Math.abs(Math.cos(e.walk||0))*3*run+Math.sin(t*2.2+(e.seed||0))*1.1*(1-run):0;
  const sw=swingOf(e)*(calm?.6:1),tank=JOBS[e.r]?.t==='tank',f=e.f<0?-1:1;
  g.save();g.scale(f*(tank?1.12:1),tank?1.12:1);
  const age=e.an?clamp((now()-e.an.t0)/e.an.d,0,1):0,pulse=Math.sin(Math.PI*age);
  const turn=e.r==='shade'&&e.an?.id===2&&!calm?Math.cos(age*TAU*2):1;
  const recoil=calm?0:Math.max(0,1-(now()-(e.hurtT??-20))/.17);
  const lean=e.r==='shade'&&e.an?.id===1?.42*pulse:e.r==='hunter'?-.095*sw:e.r==='bard'?-.12*pulse:sw*(e.r==='stone'?.215:.14);
  if(turn!==1)g.scale((turn<0?-1:1)*(.5+.5*Math.abs(turn)),1);
  const sq=clamp(e.vy/1700,-.16,.12);g.scale(1-sq*.5,1+Math.abs(sq)*.6);g.rotate(lean+run*.08-recoil*.15);
  g.strokeStyle='#0a2f38';g.lineWidth=5;g.lineCap='round'; // 다리
  g.beginPath();g.moveTo(-5,-15);g.lineTo(-5+st*9*run,-1-(st>0?st*5*run:0));g.moveTo(6,-15);g.lineTo(6-st*9*run,-1-(st<0?-st*5*run:0));g.stroke();
  g.translate(sw*4-recoil*3,-bob+Math.max(0,-sw)*4+(e.r==='shade'?pulse*6:0));
  gear(g,e,sw,true);
  const sway=-run*13+Math.sin(t*6+(e.seed||0))*(run*2+(calm?0:1.5))-sw*6; // 망토
  const cl=g.createLinearGradient(14,-60,-20,-8);cl.addColorStop(0,c);cl.addColorStop(.5,mix(c,'#1d6c77',.42));cl.addColorStop(1,mix(c,'#0a2f38',.72));
  g.fillStyle=cl;g.beginPath();g.moveTo(3,-66);g.bezierCurveTo(24,-64,24,-42,17,-32);g.quadraticCurveTo(21,-18,18,-9);g.quadraticCurveTo(4,-5,-8,-9);g.quadraticCurveTo(-18+sway*.5,-6,-25+sway,-11);g.bezierCurveTo(-19+sway*.4,-26,-21,-36,-19,-46);g.bezierCurveTo(-18,-60,-8,-66,3,-66);g.fill();
  g.strokeStyle=mix(c,'#ffffff',.6);g.lineWidth=1.8;g.beginPath();g.moveTo(3,-66);g.bezierCurveTo(24,-64,24,-42,17,-32);g.quadraticCurveTo(21,-18,18,-9);g.stroke();
  // 망토 가장자리의 두 겹 자수와 작은 등불 브로치
  g.strokeStyle=mix(c,'#fff3ce',.58);g.lineWidth=1.4;g.beginPath();g.moveTo(-22+sway,-16);
  g.quadraticCurveTo(-9+sway*.35,-12,1,-15);g.quadraticCurveTo(9,-12,18,-15);g.stroke();
  g.drawImage(collars[e.c]||collars[0],-26,-36,52,37);
  g.beginPath();g.ellipse(8,-46,14,13.4,.07,0,TAU);g.fillStyle=mix(c,'#041b2d',.68);g.fill();
  g.fillStyle='#0a2830';g.beginPath();g.ellipse(9,-46,12,11.5,0,0,TAU);g.fill(); // 얼굴
  const bl=(t*.31+(e.seed||0)*.17)%1<.03?.15:1;g.fillStyle='#fffbe6';g.beginPath();g.ellipse(6,-46,2.5,4*bl,0,0,TAU);g.ellipse(14.5,-46,2.3,3.8*bl,0,0,TAU);g.fill();
  const sx=-6-run*9-sw*4+(calm?0:Math.sin(t*2.1+(e.seed||0))*1.8)-clamp(e.vy/120,-6,6)*.4,sy=-86+clamp(e.vy/90,-7,9)*-.6; // 머리 위 새싹 등
  g.strokeStyle=mix(c,'#1d6c77',.35);g.lineWidth=2.6;g.beginPath();g.moveTo(1,-65);g.quadraticCurveTo(3,-78,sx,sy);g.stroke();
  g.fillStyle=mix(c,'#3aa889',.55);g.beginPath();g.ellipse(6,-74,7,3,-.6,0,TAU);g.fill();
  const hat=e.hat|0;oval(g,sx,sy,7.5,7.5,'#fff6bf4d');oval(g,sx,sy+5,3.2,1.4,'#e5ad60');
  g.fillStyle='#fffdf2';g.beginPath();g.arc(sx,sy,4.8,0,TAU);g.fill();if(hat)drawHat(g,hat,sx,sy,c,t);
  gear(g,e,sw,false);
  g.restore();
  return{lx:f*sx,ly:(sy-bob)*(tank?1.12:1)}
}

