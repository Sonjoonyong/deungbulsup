/* ===== 등장인물 그리기: 발끝이 (0,0). e.an이 있으면 공격이나 스킬 동작을 해요 ===== */
const swingOf=e=>{const a=e.an;if(!a)return 0;const p=(now()-a.t0)/a.d;return p>=1?0:p<.32?-.65*Math.sin(p/.32*1.57):p<.55?lerp(-.65,1,(p-.32)/.23):1-(p-.55)/.45};
const path=(g,s,fill,stroke,w)=>{const p=new Path2D(s);if(fill){g.fillStyle=fill;g.fill(p)}if(stroke){g.strokeStyle=stroke;g.lineWidth=w;g.stroke(p)}};
function gear(g,e,sw,back){ // 직업마다 다른 장비
  const r=e.r,on=!!e.an;g.save();g.lineCap='round';g.lineJoin='round';
  if(r==='guard'&&!back){g.translate(25+sw*17,-27-sw*3);g.rotate(sw*.12);g.scale(.88,.88);path(g,'M-11 -25Q0 -31 13 -25V2Q12 19 1 27Q-10 19 -11 2Z','#2f8d9b','#d9fff2',2.4);path(g,'M1 -17L6 -5L1 9L-4 -5Z','#ffe2a0');path(g,'M-11 -25Q0 -31 13 -25V-19Q0 -25 -11 -19Z','#8fe6bd')}
  if(r==='stone'){const ham=()=>{path(g,'M0 4V-44',null,'#a9764a',5);path(g,'M-15 -62H15Q18 -53 15 -43H-15Q-18 -53 -15 -62Z','#7c9ba0','#d5ebe4',2);path(g,'M-15 -58H15','','#ffe2a0',2)};
    if(back){if(!on){g.save();g.translate(-10,-24);g.rotate(-.5);ham();g.restore()}path(g,'M-25 -50Q-14 -64 -2 -56L-6 -42Q-18 -38 -25 -50Z','#5f7f84','#a9c7c4',1.6)}
    else{path(g,'M8 -57Q19 -62 25 -50Q20 -40 10 -43Z','#6f9196','#c3dcd6',1.6);if(on){g.translate(8,-30);g.rotate(lerp(-1.7,1.35,clamp((sw+.65)/1.65,0,1)));ham()}}}
  if(r==='hunter'){if(back&&!on){path(g,'M-13 -11A27 27 0 0 1 -14 -60',null,'#e9c79a',3.4);path(g,'M-13 -11L-14 -60',null,'#ffffffaa',1.1)}
    if(back)path(g,'M-6 -62Q-24 -78 -30 -72Q-22 -62 -8 -56Z','#ff9477');
    if(!back&&on){g.translate(24,-37);const pull=sw<0?-sw*20:0;path(g,'M-4 -25A26 26 0 0 1 -4 25',null,'#e9c79a',3.6);path(g,`M-4 -25L${-6-pull} 0L-4 25`,null,'#ffffffcc',1.2);if(sw<=0)path(g,`M${-6-pull} 0H${18-pull}`,null,'#ffe2a0',2.4)}}
  if(r==='shade'){if(back)path(g,'M2 -44Q-22 -46 -40 -34Q-30 -35 -24 -30Q-14 -38 2 -36Z','#ff9477');
    else for(const k of[0,1]){g.save();g.translate(k?18:8,k?-24:-28);g.rotate((k?.5:-.5)+(on?sw*(k?2.1:-2.1):Math.sin(now()*2+k)*.06));path(g,'M0 3Q15 -8 11 -31Q3 -17 -4 -1Z','#eaf6ff','#7fdcff',1.2);path(g,'M-3 4L3 -1',null,'#7c4a3e',4);g.restore()}}
  if(r==='herb'){if(!back){path(g,'M-3 -25H21Q20 -9 9 -9Q-2 -9 -3 -25Z','#c99a63');path(g,'M-2 -19H20M0 -14H18',null,'#8a623a',2);g.fillStyle='#ff9477';g.beginPath();g.arc(5,-26,4.5,Math.PI,0);g.arc(14,-26,3.8,Math.PI,0);g.fill();
      g.translate(24,-22);g.rotate(.12+sw*.75);path(g,'M0 20Q3 -10 0 -44',null,'#a9764a',4);path(g,'M0 -44Q-14 -50 -9 -62Q3 -58 0 -44Q12 -52 10 -64Q0 -62 0 -44','#9cf0c4','#d9fff2',1.2)}}
  if(r==='bard'&&!back){g.translate(9,-22);g.rotate(-.5+Math.sin(now()*(on?34:2))*(on?.07:.02));path(g,'M4 -4L30 -9V-3L6 5Z','#a9764a');g.fillStyle='#e0a05e';g.beginPath();g.ellipse(-1,1,15,12,0,0,TAU);g.fill();g.strokeStyle='#ffe2a0';g.lineWidth=1.6;g.stroke();g.fillStyle='#5b3420';g.beginPath();g.arc(1,0,4.6,0,TAU);g.fill();path(g,'M-9 -1L29 -7M-9 2L29 -5',null,'#fff6dd',1)}
  g.restore()}
function hero(g,e,t){
  const c=COLORS[e.c]||COLORS[0],run=clamp(Math.abs(e.vx)/RULE.speed,0,1),st=e.g?Math.sin(e.walk||0):.6,bob=e.g?Math.abs(Math.cos(e.walk||0))*3*run+Math.sin(t*2.2+(e.seed||0))*1.1*(1-run):0;
  const sw=swingOf(e),tank=JOBS[e.r]?.t==='tank',f=e.f<0?-1:1;
  g.save();g.scale(f*(tank?1.12:1),tank?1.12:1);
  if(e.r==='shade'&&e.an?.id===2&&now()<e.an.t0+e.an.d)g.scale(Math.cos((now()-e.an.t0)*22),1); // 회전 베기
  const sq=clamp(e.vy/1700,-.16,.12);g.scale(1-sq*.5,1+Math.abs(sq)*.6);g.rotate(sw*.15);
  g.strokeStyle='#0a2f38';g.lineWidth=5;g.lineCap='round'; // 다리
  g.beginPath();g.moveTo(-5,-15);g.lineTo(-5+st*9*run,-1-(st>0?st*5*run:0));g.moveTo(6,-15);g.lineTo(6-st*9*run,-1-(st<0?-st*5*run:0));g.stroke();
  g.translate(sw*4,-bob);
  gear(g,e,sw,true);
  const sway=-run*13+Math.sin(t*6+(e.seed||0))*2*run-sw*6; // 망토
  const cl=g.createLinearGradient(14,-60,-20,-8);cl.addColorStop(0,c);cl.addColorStop(.5,mix(c,'#1d6c77',.42));cl.addColorStop(1,mix(c,'#0a2f38',.72));
  g.fillStyle=cl;g.beginPath();g.moveTo(3,-66);g.bezierCurveTo(24,-64,24,-42,17,-32);g.quadraticCurveTo(21,-18,18,-9);g.quadraticCurveTo(4,-5,-8,-9);g.quadraticCurveTo(-18+sway*.5,-6,-25+sway,-11);g.bezierCurveTo(-19+sway*.4,-26,-21,-36,-19,-46);g.bezierCurveTo(-18,-60,-8,-66,3,-66);g.fill();
  g.strokeStyle=mix(c,'#ffffff',.6);g.lineWidth=1.8;g.beginPath();g.moveTo(3,-66);g.bezierCurveTo(24,-64,24,-42,17,-32);g.quadraticCurveTo(21,-18,18,-9);g.stroke();
  g.fillStyle='#0a2830';g.beginPath();g.ellipse(9,-46,12,11.5,0,0,TAU);g.fill(); // 얼굴
  const bl=(t*.31+(e.seed||0)*.17)%1<.03?.15:1;g.fillStyle='#fffbe6';g.beginPath();g.ellipse(6,-46,2.5,4*bl,0,0,TAU);g.ellipse(14.5,-46,2.3,3.8*bl,0,0,TAU);g.fill();
  const sx=-6-run*9-clamp(e.vy/120,-6,6)*.4,sy=-86+clamp(e.vy/90,-7,9)*-.6; // 머리 위 새싹 등
  g.strokeStyle=mix(c,'#1d6c77',.35);g.lineWidth=2.6;g.beginPath();g.moveTo(1,-65);g.quadraticCurveTo(3,-78,sx,sy);g.stroke();
  g.fillStyle=mix(c,'#3aa889',.55);g.beginPath();g.ellipse(6,-74,7,3,-.6,0,TAU);g.fill();
  g.fillStyle='#fffdf2';g.beginPath();g.arc(sx,sy,4.8,0,TAU);g.fill();
  gear(g,e,sw,false);
  g.restore();
  return{lx:f*sx,ly:(sy-bob)*(tank?1.12:1)}
}

