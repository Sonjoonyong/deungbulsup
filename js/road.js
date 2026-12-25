/* ===== 길 위의 이야기 =====
   여덟 지역을 한 줄거리로 이어요. 누군가 우리보다 먼저 등불을 보러 다녀갔고, 등불지기들은 겁이 나서 불을 품에 숨겼어요.
   발자국과 쪽지의 주인은 밤이에요. 여기서는 말하지 않고, 깊이 6을 깬 뒤의 '밤의 이야기'에서 만나요.
   장면은 지역마다 셋: in=들어갈 때, note=우두머리를 이겼을 때, free=보스를 이겼을 때(꺼진 숲은 마지막 이야기가 대신해요).
   언제 어떻게 함께 보는지는 scene.js에 있어요. */
const FLOOR=548,night0='#7f8dff';
/* 장면의 배경: 지금 있는 지역의 하늘과 숲을 그대로 쓰고, 앞에 검은 땅을 깔아요 */
const roadBg=(t,w,a=.3)=>{g.save();const L=cam.x-vw/2+(calm?0:t*14);drawFar(g,now(),sc*dpr,L,Math.min(-vh+170,-240),vh+4);g.restore();dusk(w,a);
  ink(g,`M-9 ${FLOOR}Q${w*.25} ${FLOOR-16} ${w*.5} ${FLOOR-2}T${w+9} ${FLOOR-6}V660H-9Z`,'#05090f','#2b4650',1.6)};
/* 작은 발자국: 하나씩 찍혀요 */
const prints=(t,w,x0=.12,x1=.9,n=11,y=FLOOR+34)=>{for(let i=0;i<n;i++){const a=clamp(t*3.2-i*.55,0,1);if(!a)continue;const x=lerp(x0,x1,i/(n-1))*w,Y=y+(i%2?11:-5);g.save();g.translate(x,Y);g.globalAlpha=a;shine(g,night0,0,0,34,.55*a);g.globalAlpha=a;oval(g,0,0,11,5.6,'#aab4ff');for(let k=-1;k<2;k++)oval(g,11+Math.abs(k)*-2,k*4.6,2.7,2.2,'#dfe4ff');g.restore()}};
/* 쪽지: 구겨진 종이에 서툰 그림. 등불과 까맣고 작은 아이 */
const paperArt=art2(300,220,150,110,q=>{ink(q,'M-132 -84L-40 -96 52 -88 134 -92 128 -8 136 78 44 90 -46 82 -130 92 -136 6Z',grad(q,-96,92,'#f3e6c4','#dcc795','#b89a66'),'#4a3520',2.6);ink(q,'M-40 -96L-46 82M52 -88L44 90M-136 6L128 -8',null,'#8a6c4055',2);
  for(let i=0;i<3;i++)ink(q,`M${-104} ${26+i*18}q18 -7 34 0t34 0t30 0`,null,'#5b4a38',2.6);
  ink(q,'M50 -44L64 -58H84L98 -44 88 6H60Z',null,'#5b4a38',3);ink(q,'M74 -36q-14 16 0 26q14 -10 0 -26M74 -58v-14',null,'#a5642a',3.4);
  ink(q,'M12 40C8 14 16 4 22 14Q30 8 38 14Q44 4 48 14C56 20 52 40 46 44H18Z','#3a3148','#2a2238',2);oval(q,25,25,2.6,3.2,'#f6ecd0');oval(q,38,25,2.6,3.2,'#f6ecd0')});
const paper=(t,w,y=300,s=1.5)=>{const u=clamp(t*1.5,0,1),e=1-(1-u)**3;g.save();g.globalAlpha=u;g.translate(w/2,y+60*(1-e)+(calm?0:Math.sin(t*1.3)*4));g.rotate(-.06+.1*(1-e));g.scale(s,s);shine(g,'#ffe2a0',0,0,210,.28*u);g.globalAlpha=u;put2(paperArt);g.restore()};
/* 풀려난 등불지기: 품에서 불이 새어 나와요 */
const keeperOf=z=>{const L=bossesIn(z);return!camp()&&R.k==='boss'&&zoneOf(R.d)===z?bossOf(R.d):L.find(freed)||L[0]};
const keeper=(z,t,w,x=.5,s=.92)=>{const k=keeperOf(z),fly=MOBS[k].fly?70:0,o=clamp(t/1.8,0,1);g.save();g.globalCompositeOperation='lighter';shine(g,'#ffc043',w*x,FLOOR-120-fly,150+190*o,.75*o);g.restore();actor(k,w*x,FLOOR-fly,s);bigLamp(w*x+(MOBS[k].w*s+92),FLOOR-150-(calm?0:Math.sin(t*1.4)*6),1.7,o)};
/* 지역마다 하나씩 있는 물건 */
const shardAt=(x,y,h,a,c='#9fe6ff')=>{g.save();g.translate(x,y);g.rotate(a);ink(g,`M${-h*.16} 0L${-h*.2} ${-h*.7} 0 ${-h} ${h*.17} ${-h*.66} ${h*.15} 0Z`,'#1a3a56',c,2.4);ink(g,`M0 ${-h}L${-h*.03} 0M${-h*.2} ${-h*.7}L${h*.17} ${-h*.66}`,null,c+'88',1.6);g.restore()};
const bramble=(x,y,s,f)=>{g.save();g.translate(x,y);g.scale(s*f,s);ink(g,'M0 20C-10 -90 60 -150 20 -250C0 -310 70 -340 110 -300',null,'#0c070c',21);ink(g,'M0 20C-10 -90 60 -150 20 -250C0 -310 70 -340 110 -300',null,'#4b3540',13);for(const[X,Y,a]of[[6,-40,1.3],[22,-100,1],[40,-150,1.5],[34,-200,1.9],[18,-256,1.6],[36,-302,.6],[80,-318,.2]]){g.save();g.translate(X,Y);g.rotate(a);ink(g,'M-7 4L0 -26 7 4Z','#8d6a72','#0c070c',2);g.restore()}g.restore()};
const fallStar=(w,i,t)=>{const u=(t*.32+i*.37)%1,x=((i*.29+.12)%1)*w+u*150,y=-20+u*420;g.save();g.globalAlpha=Math.sin(u*Math.PI);ink(g,`M${x-90} ${y-190}L${x+4} ${y-3} ${x-3} ${y+4}Z`,'#ffe98a66');shine(g,'#ffe98a',x,y,28,.9);oval(g,x,y,4,4,'#fffbe0');g.restore()};
const flakes=(w,t,n=44)=>{for(let i=0;i<n;i++){const x=((i*.618+(calm?0:Math.sin(t*.5+i)*.012))%1)*w,y=((i*.37+(calm?0:t*(.05+i%5*.012)))%1)*640;g.globalAlpha=.35+.5*(i%3)/2;oval(g,x,y,1.6+i%3,1.6+i%3,'#eaf6ff')}g.globalAlpha=1};
/* 우리를 따라오는 어둠: 눈만 보여요. 나오는 것은 뒷모습까지 */
const watcher=(x,y,s,a,t)=>{g.save();g.translate(x,y);g.scale(s,s);g.globalAlpha=a*.92;path(g,'M-62 34Q-84 -34 -46 -66Q-34 -96 -22 -72Q0 -82 22 -72Q34 -96 46 -66Q84 -34 62 34Q34 46 0 42Q-34 46 -62 34Z','#04060f');const b=!calm&&t%3.6<.13?.1:1;for(const k of[-1,1])oval(g,k*20,-22,7,6*b,'#c9cfff');g.restore()};
const ROAD={
  1:{in:[{s:'이끼 위에 작은 발자국이 나 있어요.',go(t,w){roadBg(t,w);prints(t,w)}},
      {s:'우리보다 먼저, 누군가 등불을 보러 왔었나 봐요.',go(t,w){roadBg(t+4,w,.5);prints(9,w);walkers(w*.4+t*(calm?0:22),FLOOR+8,1.1,t,Math.min(84,w/9))}}],
    note:[{s:'쪽지예요. "등불 보러 왔는데, 문이 닫혔어요."',go(t,w){roadBg(t,w,.55);paper(t,w)}}],
    free:[{s:'누군가 등불을 보여 달라고 했대요. 겁이 나서 품에 숨겼대요.',go(t,w){roadBg(t,w,.45);keeper(1,t,w)}},
      {s:'발자국은 골짜기로 이어져요.',go(t,w){roadBg(t,w,.3);prints(t,w,.3,1.02,9)}}]},
  2:{in:[{s:'포자가 발자국 위에만 내려앉지 않았어요.',go(t,w){roadBg(t,w);for(let i=0;i<30;i++){const x=(i*.618%1)*w,y=FLOOR+16+(i*37%60);shine(g,'#d0acff',x,y,14,.5);oval(g,x,y,3,2.2,'#e9d8ff')}prints(t,w)}},
      {s:'골짜기의 문마다 작게 두드린 자국이 있어요.',go(t,w){roadBg(t,w,.45);for(const[x,s]of[[.24,.9],[.5,1.25],[.77,.9]]){g.save();g.translate(x*w,FLOOR+4);g.scale(s*1.5,s*1.5);ink(g,'M-46 4V-70Q-44 -122 0 -128Q44 -122 46 -70V4Z','#1b1236','#8f79d8',2.6);ink(g,'M-16 4V-120M16 4V-120M-46 -40H46',null,'#43347a',2);oval(g,30,-54,4,4,'#c9b2ff');for(let i=0;i<3;i++){const a=clamp(t*2.4-i*.6-x,0,1);if(a){shine(g,night0,-22+i*9,-28-i*4,16*a,.8*a);oval(g,-22+i*9,-28-i*4,3.6,3.6,'#aab4ff')}}g.restore()}}}],
    note:[{s:'또 쪽지예요. "똑똑 했더니, 안에서 불을 껐어요."',go(t,w){roadBg(t,w,.55);paper(t,w)}}],
    free:[{s:'손님의 얼굴은 못 봤대요. 그저 아주 어두웠대요.',go(t,w){roadBg(t,w,.45);keeper(2,t,w,.42);watcher(w*.86,FLOOR-20,.9,clamp(t-1,0,1)*.6,t)}},
      {s:'골짜기를 나서자 물 냄새가 나요.',go(t,w){roadBg(t,w,.3);prints(t,w,.3,1.02,9)}}]},
  4:{in:[{s:'호수에 등불이 하나 비쳐요. 그런데 물 위에는 없어요.',go(t,w){lake(t,w);const y=560+(calm?0:Math.sin(t*1.2)*4);g.save();g.globalAlpha=.75;g.translate(w*.5,y);g.scale(1,-.8);g.drawImage(lanternArt,-44,-64,88,128);g.restore();shine(g,'#ffc270',w*.5,y,170,.75);ripples(w*.5,y-38,t)}},
      {s:'등불지기가 물 밑에 숨겼나 봐요.',go(t,w){lake(t,w,.3);watcherRow(t,w);walkers(w*.4,476,.92,t*0,Math.min(70,w/10))}}],
    note:[{s:'젖은 쪽지예요. "물에 비친 불은 만져도 된대요. 그런데 차가워요."',go(t,w){roadBg(t,w,.55);paper(t,w);for(let i=0;i<6;i++){const u=(t*.6+i/6)%1;g.globalAlpha=1-u;oval(g,w/2-150+i*60,420+u*90,3,4.6,'#a9d8ff');g.globalAlpha=1}}}],
    free:[{s:'그 손님은 밤새 물가에 앉아 물속의 불을 보고 있었대요.',go(t,w){lake(t,w);keeper(4,t,w,.3,.78);watcher(w*.74,470,.62,clamp(t*.8,0,1),t);ripples(w*.74,520,t)}},
      {s:'아침에는 발자국만 남아 있었대요.',go(t,w){roadBg(t,w,.3);prints(t,w,.2,1.02,11)}}]},
  5:{in:[{s:'가시가 모두 바깥을 보고 있어요. 등불은 그 안에 있대요.',go(t,w){roadBg(t,w,.45);shine(g,'#ffb45e',w*.5,FLOOR-130,190+(calm?0:12*Math.sin(t*2)),.6);castle(w*.5);for(const[x,s,f]of[[.2,1.1,1],[.34,.8,1],[.8,1.1,-1],[.66,.8,-1]])bramble(x*w,FLOOR+20,s,f)}},
      {s:'누구를 막은 게 아니라, 스스로 숨은 성이에요.',go(t,w){roadBg(t,w,.55);castle(w*.5,1.25);const a=clamp(t*.6,0,1);shine(g,'#ffcf8a',w*.5,FLOOR-150,60+80*a,.8*a);for(const[x,s,f]of[[.16,1.3,1],[.84,1.3,-1]])bramble(x*w,FLOOR+20,s,f)}}],
    note:[{s:'가시에 걸린 쪽지예요. "긁혔지만 괜찮아요. 창문으로 조금 봤어요."',go(t,w){roadBg(t,w,.6);bramble(w*.24,FLOOR+20,1.2,1);bramble(w*.78,FLOOR+20,1.1,-1);paper(t,w)}}],
    free:[{s:'문을 닫은 날부터 성은 어두웠대요. 아무도 불을 빼앗지 않았는데도요.',go(t,w){roadBg(t,w,.5);keeper(5,t,w)}},
      {s:'그럼 등불을 끈 건 누구였을까요?',go(t,w){roadBg(t,w,.72);LAMPS(8).forEach((x,i)=>bigLamp(x*w,300,1.15,i<4?1:0));prints(t,w,.55,1.02,6)}}]},
  6:{in:[{s:'벽마다 작은 불빛이 갇혀 있어요.',go(t,w){roadBg(t,w,.5);for(let i=0;i<13;i++){const x=(i+.5)/13*w,h=110+(i*53%120);shardAt(x,FLOOR+24,h,(i%5-2)*.09);if(i%2)shine(g,'#ffc270',x,FLOOR-h*.45,26+(calm?0:5*Math.sin(t*3+i)),.9)}}},
      {s:'등불지기가 빛을 조각내 감춰 두었어요.',go(t,w){roadBg(t,w,.6);const o=clamp(t*.7,0,1);for(let i=0;i<8;i++){const a=i/8*TAU,x=w*.5+Math.cos(a)*(20+150*o),y=300+Math.sin(a)*(14+110*o);shardAt(x,y+26,54,a+1.57,'#ffe2a0');shine(g,'#ffc270',x,y,34,.8)}bigLamp(w*.5,300,1.6,1-o)}}],
    note:[{s:'벽에 그림이 있어요. 등불 여덟 개, 그 앞에 까맣고 작은 하나.',go(t,w){roadBg(t,w,.6);mural(t,w)}}],
    free:[{s:'빛은 쪼갤수록 어두워졌대요.',go(t,w){roadBg(t,w,.5);keeper(6,t,w)}},
      {s:'그림 속 아이는 웃고 있어요. 등불을 보면서요.',go(t,w){roadBg(t,w,.6);mural(9,w,1.35)}}]},
  7:{in:[{s:'등불이 사라지자 숲이 통째로 얼었어요.',go(t,w){roadBg(t,w,.35);for(let i=0;i<9;i++)shardAt((i+.4)/9*w,FLOOR+22,60+(i*47%70),(i%3-1)*.12,'#dff4ff');flakes(w,t)}},
      {s:'발자국도 여기서는 자주 멈춰 섰어요.',go(t,w){roadBg(t,w,.45);prints(t,w,.12,.34,4);prints(t-1.2,w,.42,.52,3);prints(t-2.2,w,.66,.72,2);flakes(w,t)}}],
    note:[{s:'언 쪽지예요. "추워요. 등불 곁은 따뜻하다던데."',go(t,w){roadBg(t,w,.55);paper(t,w);flakes(w,t,60)}}],
    free:[{s:'문 두드리는 소리를 들었대요. 바람이라고 믿고 싶었대요.',go(t,w){roadBg(t,w,.5);keeper(7,t,w);flakes(w,t,30)}},
      {s:'이번에는 문을 열어 둔 채로 떠나요.',go(t,w){roadBg(t,w,.5);const o=clamp(t*.8,0,1);g.save();g.translate(w*.62,FLOOR+4);g.scale(1.7,1.7);ink(g,'M-46 4V-70Q-44 -122 0 -128Q44 -122 46 -70V4Z','#ffcf7a','#dff0ff',3);shine(g,'#ffd98a',0,-60,150*o+40,.8);ink(g,`M-46 4V-70Q-44 -122 0 -128L${-46*o} -118V4Z`,'#22384e','#dff0ff',2.4);g.restore();walkers(w*.24+t*(calm?0:12),FLOOR+8,.95,t,Math.min(62,w/12));flakes(w,t,30)}}]},
  8:{in:[{s:'별이 하나둘 떨어져요.',go(t,w){roadBg(t,w,.4);for(let i=0;i<9;i++)fallStar(w,i,t+2)}},
      {s:'떨어진 별을 누군가 한곳에 모아 두었어요. 등불처럼요.',go(t,w){roadBg(t,w,.55);starPile(w*.5,FLOOR+10,t);prints(9,w,.1,.38,5);for(let i=0;i<3;i++)fallStar(w,i*3,t)}}],
    note:[{s:'마지막 쪽지예요. "별은 금방 식어요. 마지막 등불에게 가 볼게요."',go(t,w){roadBg(t,w,.6);starPile(w*.17,FLOOR+10,t,.7);paper(t,w)}}],
    free:[{s:'이 등불지기는 손님을 가까이서 봤대요. 불을 끄러 온 게 아니었대요.',go(t,w){roadBg(t,w,.5);keeper(8,t,w);for(let i=0;i<3;i++)fallStar(w,i*2,t)}},
      {s:'남은 등불은 하나예요. 꺼진 숲에 있어요.',go(t,w){roadBg(t,w,.7);LAMPS(8).forEach((x,i)=>bigLamp(x*w,300,1.15,i<7?1:.12+.1*Math.sin(t*5)))}}]},
  3:{in:[{s:'발자국이 여기서 끝나요.',go(t,w){roadBg(t,w,.45);prints(t,w,.12,.56,7)}},
      {s:'어둠이 몇 걸음 뒤에서 우리 등불을 보고 있어요.',go(t,w){roadBg(t,w,.66);walkers(w*.6,FLOOR+8,1.05,t*0,Math.min(74,w/10));watcher(w*.13,FLOOR-24,1.25,clamp(t*.7,0,1),t)}}],
    note:[{s:'이번에는 쪽지가 없어요. 어둠이 한 걸음 물러나 길을 내줘요.',go(t,w){roadBg(t,w,.6);const u=clamp(t*.5,0,1);watcher(w*(.5+.26*u),FLOOR-24,1.5,1,t);prints(t-1.6,w,.1,.46,6)}}]}};
/* 장면에 쓰는 큰 그림들 */
const LAMPS=n=>Array.from({length:n},(_,i)=>(i+.7)/(n+.4));
function lake(t,w,a=.2){roadBg(t,w,a);const d=g.createLinearGradient(0,484,0,660);d.addColorStop(0,'#2c5b6c');d.addColorStop(.25,'#12303f');d.addColorStop(1,'#050d16');g.fillStyle=d;g.fillRect(-9,492,w+18,170);for(let i=0;i<9;i++){const y=500+i*i*2.1,x=((i*.37+(calm?0:t*.01*(i%2?1:-1)))%1+1)%1*w;g.globalAlpha=.28;oval(g,x,y,70+i*16,1.6,'#a9d8e6');g.globalAlpha=1}}
const ripples=(x,y,t)=>{for(let i=0;i<3;i++){const u=((calm?.5:t*.35)+i/3)%1;g.globalAlpha=(1-u)*.7;g.strokeStyle='#d5ecf5';g.lineWidth=1.8;g.beginPath();g.ellipse(x,y,20+130*u,3+13*u,0,0,TAU);g.stroke()}g.globalAlpha=1};
const watcherRow=(t,w)=>{const a=clamp(t*.8,0,1);shine(g,'#ffc270',w*.72,590,120*a,.55*a);ripples(w*.72,560,t)};
const castle=(x,s=1)=>{g.save();g.translate(x,FLOOR+6);g.scale(s,s);ink(g,'M-120 0V-150L-104 -214 -88 -150V-96H-56V-190L-34 -274 -12 -190V-120H22V-168L42 -236 62 -168V-96H92V-140L106 -196 122 -140V0Z','#0a0a12','#5a4650',2);for(const[X,Y]of[[-104,-140],[-34,-184],[42,-160],[106,-130],[0,-70]]){shine(g,'#ff9a4a',X,Y,18,.6);oval(g,X,Y,4,7,'#ffcf8a')}g.restore()};
const starPile=(x,y,t,s=1)=>{g.save();g.translate(x,y);g.scale(s,s);shine(g,'#ffe98a',0,-30,190,.55);for(const[X,Y,r,a]of[[-52,-8,20,.3],[-18,-12,25,-.2],[22,-10,22,.5],[56,-6,17,0],[-32,-38,19,.8],[6,-44,22,.1],[34,-34,16,-.4],[-6,-72,18,.4]]){g.save();g.translate(X,Y);g.rotate(a);const b=.75+(calm?0:.25*Math.sin(t*2+X));let d='';for(let i=0;i<10;i++){const v=i*Math.PI/5-1.57,q=i%2?r*.48:r;d+=(i?'L':'M')+(Math.cos(v)*q).toFixed(1)+' '+(Math.sin(v)*q).toFixed(1)}shine(g,'#ffd56a',0,0,r*1.9,.5*b);ink(g,d+'Z','#d8b45e','#fff2c4',1.8);g.restore()}g.restore()};
/* 벽화: 등불 여덟과 작은 아이 */
const mural=(t,w,s=1.15)=>{g.save();g.translate(w/2,310);g.scale(s*Math.min(1,w/760),s*Math.min(1,w/760));ink(g,'M-300 -120L-170 -148 20 -132 210 -150 306 -108 292 60 306 128 90 146 -110 132 -298 140 -290 10Z','#24465c','#6fb0c4',2.4);for(let i=0;i<8;i++){const a=clamp(t*2-i*.22,0,1),x=-232+i*66,y=-66+Math.abs(i-3.5)*7;g.globalAlpha=a;shine(g,'#ffc270',x,y+6,42,.5*a);g.globalAlpha=a;ink(g,`M${x-13} ${y-10}L${x-7} ${y-24}H${x+7}L${x+13} ${y-10} ${x+8} ${y+24}H${x-8}Z`,'#d58a3c','#ffe2a0',2)}
  const a=clamp(t-1.8,0,1);g.globalAlpha=a;ink(g,'M-34 112C-44 62 -28 44 -18 58Q0 50 18 58Q28 44 34 58C46 74 42 100 34 112Z','#0b0d22','#8f9bff',2);for(const k of[-1,1])ink(g,`M${k*13-6} 82q6 -8 12 0`,null,'#dfe4ff',2.6);ink(g,'M-7 94q7 7 14 0',null,'#dfe4ff',2.4);g.restore()};

for(const z in ROAD)for(const k in ROAD[z])TALES[k+z]=ROAD[z][k];
const roadSeen=k=>cnt('t_'+k)>0;

/* ===== 도감: 숲에서 만난 것들 =====
   처음 쓰러뜨리면 수첩의 '이야기'에 적혀요. 저마다 등불이 숨겨진 뒤에 이렇게 됐어요. */
const BOOK={
  moss:'등불 아래에서 졸던 이끼예요. 어두워진 뒤로는 깜짝깜짝 놀라 뛰어요.',thorn:'길가에 앉아 있던 돌이에요. 밟힐까 봐 먼저 달려들어요.',wisp:'등불에서 떨어진 불씨예요. 돌아갈 등불을 찾고 있어요.',
  shroom:'밤마다 포자로 길을 표시하던 버섯이에요. 이제는 아무 데나 뿌려요.',bat:'불빛을 따라 날던 나방이에요. 등불을 든 우리에게 곧장 내려와요.',bloom:'씨앗을 멀리 던지는 꽃이에요. 빛이 드는 자리를 찾는 거래요.',
  wolf:'꺼진 숲을 지키던 늑대예요. 재를 하도 밟아 털이 재가 됐어요.',guardian:'등불지기의 문을 지키던 문지기예요. 문이 없어진 뒤에도 방패를 안 내려요.',ember:'꺼지기 싫은 불씨예요. 혼자 꺼질까 봐 누구든 꼭 껴안아요.',
  frog:'물에 비친 등불을 파리인 줄 알고 삼켰어요. 그 뒤로 배 속이 환해요.',lily:'등불이 앉던 자리예요. 비어 있는 게 서운해서 씨앗을 던져요.',eel:'물 밑에 숨긴 등불의 그림자예요. 위에서 발소리가 나면 올라와 봐요.',
  hedge:'성에 살던 쥐예요. 문이 닫힐 때 놀라 몸을 만 뒤로 아직 못 폈어요.',vine:'성문을 붙잡고 있으라는 말을 들었어요. 이제는 지나가는 발도 붙잡아요.',page:'손님을 들이지 말라는 명령만 남았어요. 성 안에 누가 있는지는 몰라요.',
  shard:'빛 조각을 먹고 자란 박쥐예요. 날개를 털 때마다 조각이 쏟아져요.',mole:'갇힌 빛을 꺼내려고 굴을 파요. 다 캐면 등불을 도로 붙여 줄 거래요.',prism:'쪼개진 빛이 모여 생겼어요. 한 줄로 모이면 등불이 될 줄 알아요.',
  hare:'언 땅이 차가워서 오래 서 있지 못해요. 두 번 뛰고 나서야 쉬어요.',snowolf:'등불 곁에서 자던 늑대예요. 울음소리는 불을 켜 달라는 말이래요.',icicle:'처마에서 등불을 기다리다 얼었어요. 아래로 지나가면 말을 걸듯 떨어져요.',
  star:'소원을 못 들어준 별이에요. 식기 전에 한 번 더 반짝이려고 해요.',scarab:'떨어진 별을 굴려 언덕 위로 옮겨요. 하늘에 도로 올려놓을 거래요.',shadow:'등불이 꺼지며 남은 그림자예요. 주인이 없어서 우리 걸음을 따라 해요.'};
const met=k=>cnt('m_'+k)>0,bookOrder=()=>[...new Set(LONG.flatMap(z=>POOL[z].map(q=>q[0])))].filter(k=>BOOK[k]);
function metTick(){let n=0;for(const q of mobs)if(q.dead&&q.mine>0&&!q.noted){q.noted=1;if(BOOK[q.k]&&!met(q.k)){save.n['m_'+q.k]=1;n++}}if(n)keep()}
const bookZone=k=>ZONES[LONG.find(z=>POOL[z].some(q=>q[0]===k))].n;
