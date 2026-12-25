/* ===== 등장인물 그리기: 발끝이 (0,0). e.an이 있으면 공격이나 스킬 동작을 해요 ===== */
// 무기마다 준비, 타격, 복귀를 다르게 그린다. 시간은 기존 동작의 시계만 읽는다.
const impactBeat={guard:[.12,.18,.16,0,.32],stone:[.3,.42,.2,0,.93],hunter:[.15,.15,.42,0,.35],
  shade:[.06,.21,.3,0,.42],herb:[.16,.22,.18,0,.45],bard:[.1,.15,.18,0,.38]};
const ease=u=>u*u*(3-2*u);
/* 기본 공격은 연속기의 몇 번째인지에 따라 맞는 순간이 달라요(jobs.js의 a.c) */
const hitOfAn=(r,a)=>a.id?impactBeat[r][a.id]:chainOf(r,a.s)[3],stepAn=e=>e.an&&!e.an.id?e.an.s||1:0;
/* 스쳐 지나가는 베기에서 몸이 앞으로 나간 거리. 확 나갔다가 부드럽게 돌아와요 */
const DART=78,dartAt=age=>DART*(age<.26?ease(age/.26):age<.5?1:1-ease((age-.5)/.5));
function swingOf(e){
  const a=e.an;if(!a)return 0;
  const dt=now()-a.t0,d=a.d,hit=hitOfAn(e.r,a)||d*.4;
  if(dt<=0||dt>=d)return 0;
  const prep=hit*(e.r==='hunter'?.86:.62);
  if(dt<prep)return -.65*ease(dt/prep);
  if(dt<hit)return lerp(-.65,1,ease((dt-prep)/(hit-prep)));
  const u=(dt-hit)/(d-hit);
  return (1-ease(u))*(1-.16*Math.sin(u*Math.PI*2))
}
// 장비는 종류마다 한 번만 그린다.
const shieldArt=tileSoon(46,68,q=>{
  q.translate(23,33);
  ink(q,'M-17 -25L0 -31 17 -25V-1Q15 19 0 31Q-15 19-17-1Z','#165466','#fff2d7',2.7);
  ink(q,'M-13 -22L0 -27 13 -22V-1Q11 15 0 25Q-11 15-13-1Z','#277e8a','#8affea',1.6);
  ink(q,'M0 -27L13 -22V-1Q10 17 0 25Z','#07425199');
  ink(q,'M0 -18Q2 -5 10 -3Q3 -2 0 15Q-3 -2 -10 -3Q-2 -5 0 -18Z','#ffda83');
  ink(q,'M0 -10L3 -3 0 6-3-3Z','#fffde0');
  oval(q,0,18,2,2,'#ffe99e')
},2,{},1);
const path=(g,s,fill,stroke,w)=>{const p=pathOfD(s);if(fill){g.fillStyle=fill;g.fill(p)}if(stroke){g.strokeStyle=stroke;g.lineWidth=w;g.stroke(p)}};
/* 무기를 쥐는 자리와 기울기 [x, y, 돌림]. sw=휘두르는 정도, lift=스킬에서 들어 올림. 키가 자라면 손도 올라가요.
   s=기본 공격이 연속기의 몇 번째인지(스킬이면 0). 쉬는 자세에서 시작해 쉬는 자세로 돌아오게, sw가 0일 때는 어느 번째든 자리가 같아야 해요 */
const GRIP={
  guard:(a,sw,lift,id,on,s)=>{const x=lerp(23,27,a),y=lerp(-19,-39,a),k=lerp(.7,1,a),up=Math.max(0,-sw),dn=Math.max(0,sw);
    if(s===1)return[x+dn*15-up*9,y+sw*24*k,sw*1.05];if(s===2)return[x+dn*23-up*12,y-dn*2,dn*.1];if(s===3)return[x+dn*17-up*14,y+dn*25*k-up*64*k,dn*.75-up*1.05];
    return[x+sw*17,y-sw*3-lift*(id===4?31:11),sw*.13-lift*.27]},
  stone:(a,sw,lift,id,on,s)=>on?[lerp(14,16,a)+sw*6,lerp(-17,-36,a)-lift*6-(s===1?Math.max(0,sw)*8:0),id===2?-.32+sw*.3:s===1?lerp(2.35,-.2,(sw+.65)/1.65):lerp(s?-.95:-.58,1.78,(sw+.65)/1.65)]:[lerp(17,24,a),lerp(-21,-53,a),lerp(-1.25,-.98,a)],
  hunter:(a,sw,lift,id,on,s)=>on?[lerp(21,24,a)+sw*(s===3?6:3),lerp(-22,-58,a)-lift*3,id===4?-lift*1.27:s===1?-Math.abs(sw)*.1:s===2?Math.abs(sw)*.07:0]:[lerp(23,26,a),lerp(-17,-40,a),lerp(.3,.26,a)],
  herb:(a,sw,lift,id,on,s)=>[lerp(25,29,a)+3*sw+(s===3?Math.min(0,sw)*12:0),lerp(-16,-33,a)-13*lift+(s===2?-Math.max(0,sw)*9:s===3?Math.min(0,sw)*26:0),lerp(.1,.05,a)+sw*(id===1?-.24:s===2?-.5:s===3?.95:.69)-lift*.19],
  bard:(a,sw,lift,id,on,s)=>[lerp(8,9,a)+(s?Math.max(0,sw)*(s+1):0),lerp(-16,-47,a)-lift*6-(s?Math.max(0,sw)*(s*3-1):0),-.45-lift*.25-(s?sw*.07*s:0)+Math.sin(now()*(on?31:2))*(on?.065:.02)]};
/* ----- 두 팔. 어깨에서 나와 팔꿈치가 굽고, 손은 늘 무기나 제자리에 닿아요. near=보는 쪽 어깨, far=몸 뒤쪽 어깨. 팔은 구운 그림 두 조각(위팔, 아래팔+손)을 돌려서 그려요 ----- */
const turnBy=(x,y,k)=>[x*Math.cos(k)-y*Math.sin(k),x*Math.sin(k)+y*Math.cos(k)];
/* 어깨와 손이 정해지면 팔꿈치는 아래쪽으로, 앞팔은 뒤로(out<0), 뒷팔은 몸 바깥으로(out>0) 굽어요. 손이 멀면 팔을 그만큼만 늘려요 */
function elbow([sx,sy],[hx,hy],[p,q],out=-.6){const dx=hx-sx,dy=hy-sy,D=Math.max(2,Math.hypot(dx,dy)),k=Math.max(1,D/(p+q)/.995),P=p*k,Q=q*k,m=clamp((P*P-Q*Q+D*D)/(2*D),-P,P),h=Math.sqrt(Math.max(0,P*P-m*m)),ux=dx/D,uy=dy/D,A=[sx+ux*m-uy*h,sy+uy*m+ux*h],B=[sx+ux*m+uy*h,sy+uy*m-ux*h];return[...(A[1]+A[0]*out>=B[1]+B[0]*out?A:B),k]}
const bone=(g,a,[x,y],[X,Y],k)=>{g.save();g.translate(x,y);g.rotate(Math.atan2(Y-y,X-x)-Math.PI/2);if(k>1)g.scale(1,k);gwPut(g,a);g.restore()};
/* 이번 장면의 손과 무기 자리 */
function rigOf(e,sw,st,run){
  const r=e.r,a=LK.a,on=!!e.an,id=e.an?.id,s=stepAn(e),age=on?now()-e.an.t0:0,lift=on&&id>0?Math.sin(Math.PI*clamp(age/e.an.d,0,1)):0,[N,F]=LK.sh,L=LK.arm,full=L[0]+L[1],air=e.g===false?1:0;
  const rest=(S,k)=>[S[0]-full*.05+st*run*k*full*.34-air*full*.22,S[1]+full*(.93-.1*run-.16*air)],R={on,id,s,age,lift,N,F};if(r==='sword')return swordRig(e,R);
  if(r==='shade'){R.arms=[0,1].map(k=>[(k?lerp(18,19,a):lerp(3,2,a))+(on&&!k?sw*5:0)+(s===3?Math.max(0,sw)*(k?7:4):0),lerp(-16,-40,a)+(k?0:lerp(1,3,a))-(s===2?sw*5:0),(k?.5:lerp(-.94,-1.75,a))+(on?s===2?sw*(k?-1.7:1.5):s===3?sw*(k?1.1:2.6):sw*(k?2.1:-2.1)+(id===2?age*13:0):Math.sin(now()*2+k)*.06)]);R.n=R.arms[0];R.f=R.arms[1];return R}
  const[x,y,rot]=R.w=GRIP[r](a,sw,lift,id,on,s),at=(X,Y)=>{const p=turnBy(X,Y,rot);return[x+p[0],y+p[1]]},mix2=(p,q,k)=>[lerp(p[0],q[0],k),lerp(p[1],q[1],k)],busy=clamp(Math.abs(sw)*2.4,0,1);
  R.f=[x,y];R.n=rest(N,1);
  if(r==='guard'){R.f=at(-1,0);R.n=mix2(R.n,[N[0]-full*(.12+.3*Math.max(0,sw))+full*.35*Math.max(0,-sw),N[1]+full*(.66-.2*Math.max(0,-sw))-lift*full*(id===4?1.1:.2)],Math.max(busy,lift))}
  else if(r==='stone'){if(on){R.n=at(0,lerp(2,5,a));R.f=at(0,lerp(-5,-9,a))}}
  else if(r==='hunter'){const[bx]=BOWTIP(),pull=R.pull=sw<0?-sw*lerp(20,31,a)*(s===3?1.35:s?.85:1):0;R.f=at(lerp(6,7,a),0);if(on)R.n=mix2(R.n,at(bx-(sw>0||age>=hitOfAn('hunter',e.an)?lerp(5,10,a):pull),1),Math.max(busy,clamp(lift*3,0,1)))}
  else if(r==='herb')R.n=mix2(R.n,lift?[N[0]+full*.62,N[1]-full*.3*lift]:at(0,lerp(6,11,a)),Math.max(busy,lift));
  else if(r==='bard'){R.n=at(lerp(-1,-2,a),on?Math.sin(age*33)*6:3);R.f=at(lerp(18,30,a),lerp(-3.5,-6.5,a))}
  return R}
const armTop=(g,S,k,sh,h)=>{const E=elbow(sh,h,LK.arm,k?.7:-.6);bone(g,k?S.up2:S.up,sh,E,E[2])},armEnd=(g,S,k,sh,h)=>{const E=elbow(sh,h,LK.arm,k?.7:-.6);bone(g,k?S.fo2:S.fo,E,h,E[2])};
/* 몸 뒤: 쉴 때 메는 망치와 뒤쪽 팔 */
function gearBack(g,e,S,R){if(R.lay===0)swordPut(g,e,S,R);if(e.r==='stone'&&!R.on){const[x,y,k]=R.w;g.save();g.translate(x,y);g.rotate(k);gwPut(g,S.arm);g.restore()}armTop(g,S,1,R.F,R.f);if(e.r==='guard')armEnd(g,S,1,R.F,R.f)}
/* 몸과 머리 사이: 앞쪽 위팔과 그 위를 덮는 어깨 장비 */
function gearMid(g,S,R){armTop(g,S,0,R.N,R.n);if(S.pad)gwPut(g,S.pad);if(R.lay===1)swordPut(g,R.e,S,R)}
/* 맨 앞: 무기와 그것을 쥔 손 */
function gear(g,e,sw,S,R){
  const r=e.r,a=LK.a,{on,s,age}=R;g.save();g.lineCap='round';g.lineJoin='round';
  if(r==='shade'){for(const k of[1,0]){const[x,y,rot]=R.arms[k];g.save();g.translate(x,y);g.rotate(rot);gwPut(g,S.arm);g.restore();armEnd(g,S,k,k?R.F:R.N,R.arms[k])}}
  else if(r==='sword'){swordPut(g,e,S,R,R.lay<2);armEnd(g,S,1,R.F,R.f);armEnd(g,S,0,R.N,R.n)}
  else{const[x,y,rot]=R.w;if(r==='guard')armEnd(g,S,0,R.N,R.n);
    g.save();g.translate(x,y);g.rotate(rot);if(r==='guard')g.scale(s===1?1-.42*Math.min(1,Math.abs(sw)*1.4):1+R.lift*.16,1);
    if(r==='hunter'){const[bx,by]=BOWTIP(),pull=R.pull;gwPut(g,S.arm);path(g,`M${bx} ${-by}L${bx-(on?pull:0)} 0L${bx} ${by}`,null,'#fffbe8',1.2);
      if(on&&age<hitOfAn('hunter',e.an)&&sw<=0){g.save();g.translate(bx-pull,0);path(g,'M0 0H30M22 -4l8 4-8 4',null,'#fff1b2',2);if(s===3)gwShine(g,'#ffd98a',26,0,15,clamp(-sw*1.5,0,1));g.restore()}}
    else if(r!=='stone'||on)gwPut(g,S.arm);g.restore();
    if(r!=='guard'){armEnd(g,S,1,R.F,R.f);armEnd(g,S,0,R.N,R.n)}}
  g.restore()}
/* 구운 조각을 뒤에서부터 겹쳐요: 망토, 다리, 몸, 깃, 머리, 눈, 무기. 비율은 이미 그림에 들어 있어서 여기서는 움직임만 더해요 */
function hero(g,e,t){
  const turnU=growing(e);if(turnU)return growHero(g,e,t,turnU);const LOOK=lookOf(e);if(e.x!=null&&!growReady(e.r,LOOK.n,e.c|0,t))return{lx:0,ly:-80};const S=growSet(e.r,LOOK.n,e.c|0);LK=LOOK; // 지역마다 자라는 모습(js/art-grow.js, art-looks.js)
  const{a,m}=LK,J=GWJOB[e.r],c=COLORS[e.c]||COLORS[0],run=clamp(Math.abs(e.vx)/RULE.speed,0,1),st=e.g?Math.sin(e.walk||0):.6,seed=e.seed||0,bob=(e.g?Math.abs(Math.cos(e.walk||0))*3*run+Math.sin(t*2.2+seed)*1.1*(1-run):0)*lerp(1.3,.9,a);
  const sw=swingOf(e)*(calm?.6:1),f=e.f<0?-1:1;
  const size=GROWSIZE[LK.f];g.save();
  const age=e.an?clamp((now()-e.an.t0)/e.an.d,0,1):0,pulse=Math.sin(Math.PI*age),s0=stepAn(e);
  if(s0===3&&e.r==='shade'&&!calm)g.translate(f*dartAt(age),0); // 스쳐 지나가는 베기: 그림만 나갔다 와요. 서 있는 자리와 맞는 자리는 그대로예요
  g.scale(f*size,size);
  const turn=e.r==='shade'&&e.an?.id===2&&!calm?Math.cos(age*TAU*2):1;
  const recoil=calm?0:Math.max(0,1-(now()-(e.hurtT??-20))/.17);
  const lean=(e.r==='shade'&&e.an?.id===1?.42*pulse:s0===3&&e.r==='shade'?.34*pulse:e.r==='hunter'?-.095*sw*(s0===3?1.7:1):e.r==='bard'?-.12*pulse*(s0?.5+.35*s0:1):s0===1&&e.r==='stone'?-.13*sw:sw*(e.r==='stone'?.215:s0===3?.21:.14))*lerp(1,.8,a);
  if(turn!==1)g.scale((turn<0?-1:1)*(.5+.5*Math.abs(turn)),1);
  const sq=clamp(e.vy/1700,-.16,.12);g.scale(1-sq*.5,1+Math.abs(sq)*.6);g.rotate(lean+run*.08-recoil*.15);
  g.lineCap=g.lineJoin='round';
  const mx=sw*4-recoil*3,my=-bob+Math.max(0,-sw)*4+(e.r==='shade'?pulse*6:e.r==='bard'&&s0===3?-pulse*6:0),body=fn=>{g.save();g.translate(mx,my);fn();g.restore()};
  /* 망토는 어깨를 붙잡고 아래로 갈수록 크게 밀려요. 떨어질 때는 끝이 들려요 */
  const sway=(-run*17+Math.sin(t*5+seed)*(run*2.4+(calm?0:1.3))-sw*7)*lerp(.5,1,a),lift=clamp((e.vy||0)/60,-6,14)/lerp(60,95,a),top=lerp(-32,-78,a);
  body(()=>{g.translate(0,top);g.transform(1,0,sway/Math.max(24,-top),1-lift,0,0);g.translate(0,-top);gwPut(g,S.cape)});
  const rig=rigOf(e,sw,st,run);body(()=>gearBack(g,e,S,rig));
  const hy=lerp(-10,-30,a)-LK.leg,long=e.r==='herb'?lerp(1,.45,a):1;
  for(const[i,x]of[[1,lerp(8,7,a)],[-1,lerp(-7,-4,a)]]){const w=st*i*-1*run*lerp(.6,1.05,a)*long,fx=x-w*12,fy=-Math.max(0,w)*7,kx=x-w*4+4*run,ky=lerp(-7,-17,a)-LK.leg*.4-Math.max(0,w)*4; // 다리: 무릎이 굽어요
    if(a>.08){const d=new Path2D(`M${x*.8} ${hy}L${kx} ${ky}L${fx} ${fy-lerp(4,9,a)}`),lw=lerp(6,6.4,a);g.strokeStyle=gwMix(gwMix(J.leg[0],J.leg[1],m),'#0c1220',i>0?.08:.34);g.lineWidth=lw;g.stroke(d)}
    g.save();g.translate(fx,fy);g.rotate(clamp(-w*.35,-.4,.5)*run);gwPut(g,S.boot);g.restore()}
  body(()=>{gwPut(g,S.body);gearMid(g,S,rig)});
  if(S.lamp&&LK.n>1)body(()=>{g.translate(lerp(-7,-5.5,a)+sway*.1,lerp(-17,-45,a));g.rotate(calm?0:Math.sin(t*2.6+seed)*.1+run*.22);const s=lerp(.7,.95,a);g.scale(s,s);gwPut(g,S.lamp)});
  /* 머리는 몸보다 조금 늦게 따라와요 */
  const nx=3,ny=lerp(-31,-76,a),tilt=calm?0:Math.sin(t*1.7+seed)*.018*(1-run)-run*.05+sw*.04;let lx=lerp(3,8,a),ly=lerp(-86,-98,a);
  body(()=>{g.translate(nx,ny+bob*.25);g.rotate(tilt);g.translate(-nx,-ny);
    if(S.tail){const px=lerp(-10,-5,a),py=e.r==='shade'?lerp(-33,-72,a):lerp(-68,-98,a);g.save();g.translate(px,py);g.rotate((calm?0:Math.sin(t*(3+run*4)+seed)*(.05+run*.05))+run*.16+clamp((e.vy||0)/2600,-.2,.35));g.translate(-px,-py);gwPut(g,S.tail);g.restore()}
    gwPut(g,S.head);
    /* 눈: 가끔 깜빡여요 */
    const ey=lerp(-43.5,-88.6,a);g.save();if((t*.31+seed*.17)%1<.03){g.translate(0,ey);g.scale(1,.15);g.translate(0,-ey)}gwPut(g,S.eyes);g.restore();
    const hat=e.hat|0,s=lerp(1.25,1,a);
    if(S.bud&&!hat){const k=lerp(1,.62,a/.6),bx=lerp(2,7,a),by=lerp(e.r==='herb'?-83:e.r==='bard'?-85:e.r==='shade'?-69:-78,-107,a);g.save();g.translate(bx,by);g.rotate((calm?0:Math.sin(t*2.1+seed)*.07)-run*.18-clamp(e.vy/2400,-.2,.2));g.scale(k,k);gwPut(g,S.bud);gwShine(g,c,-1.6,-13.5,17,.75);g.restore();lx=bx;ly=by-13*k}
    if(hat){g.save();g.translate(lerp(3,8,a),lerp(-74,-103,a));g.scale(s,s);g.translate(-4,62);drawHat(g,hat,4,-79,c,t);g.restore();gwShine(g,c,lx,ly,16,.45)}});
  body(()=>gear(g,e,sw,S,rig));
  g.restore();
  return{lx:f*lx*size,ly:(ly-bob)*size}
}
