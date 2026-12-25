/* ===== 2차 진화의 그림 =====
   진화한 기술은 발밑에 별 문양이 한 번 피어서 멀리서도 알아봐요. 규칙은 evolve.js에 있고 여기서는 보이는 것만 그려요.
   분홍과 빨강은 적의 예고 색이라 땅에 까는 넓은 표시에는 쓰지 않아요. 판정 범위와 그림의 크기를 맞춰 뒀어요. */
const MARK3={guard:'#8fe0ff',stone:'#ffc46a',hunter:'#a8f0d8',shade:'#c9a6ff',herb:'#c6f58a',bard:'#ffd98a'};
/* 여덟 갈래 별 문양. 한 번만 그려 두고 납작하게 눌러 땅에 깔아요 */
const star8=c=>star8[c]??=fxArt(240,240,120,120,q=>{q.strokeStyle=c;q.lineWidth=2.4;for(const r of[104,92,52]){q.globalAlpha=r===92?.5:.95;q.beginPath();q.arc(0,0,r,0,TAU);q.stroke()}q.globalAlpha=1;for(let i=0;i<8;i++){q.save();q.rotate(i*TAU/8);ink(q,i%2?'M0 -84L7 -52 0 -40 -7 -52Z':'M0 -104L11 -52 0 -26 -11 -52Z',i%2?c:'#fffdf2',c,1.6);q.restore()}for(let i=0;i<16;i++){const v=i*TAU/16;oval(q,Math.cos(v)*98,Math.sin(v)*98,2.4,2.4,'#fffdf2')}});
/* 초승달 칼날 */
const moonCut=c=>moonCut[c]??=fxArt(280,280,140,140,q=>{const m=(R,c0,al)=>{q.globalAlpha=al;ink(q,`M-94 -71A118 118 0 0 1 94 -71A${R} ${R} 0 0 0 -94 -71Z`,c0,null)};q.shadowColor=c;q.shadowBlur=14;m(200,c,.22);m(155,c,.5);q.shadowBlur=0;m(129,'#fffdf2',.95);q.globalAlpha=1});
const pickArt=fxArt(80,120,40,112,q=>{ink(q,'M-22 6L-13 -58 4 -106 14 -62 24 6Z',grad(q,-106,6,'#fff3c8','#d79a52','#4a3426'),'#2a1c14',2.4);ink(q,'M4 -106L-2 -52 -8 4M4 -106L14 -62',null,'#fff8df',2)});
const thornArt=fxArt(60,120,30,112,q=>{ink(q,'M-14 4Q-20 -44 0 -104Q12 -50 16 4Z',grad(q,-104,4,'#eaffc0','#6fc46f','#1f4a3a'),'#12281f',2.2);ink(q,'M-10 -30L-26 -44 -9 -46ZM10 -56L24 -72 6 -72Z','#a6e87a','#12281f',1.6);ink(q,'M0 -100Q-6 -48 -4 2',null,'#f4ffd9',2)});
const seedArt3=fxArt(60,80,30,60,q=>{shine(q,'#ffd569',0,-22,30,.8);ink(q,'M0 -44Q-2 -56 4 -66',null,'#5a7a3a',3);ink(q,'M3 -58Q18 -66 22 -54Q12 -48 3 -58Z','#9cf08a','#2f5a3a',1.4);ink(q,'M0 -44C-24 -46 -26 -10 0 -4C26 -10 24 -46 0 -44Z',grad(q,-44,-4,'#fff6c8','#ffc04a','#d99a2a'),'#6a3a14',2);ink(q,'M-10 -34Q-15 -26 -11 -18',null,'#fffdf2',3)});


LAYER.mark3=0;LAYER.pillars=0;LAYER.thorns=0;
Object.assign(SPELL2,{guard31:(e,x,y)=>['ward',{x,y,d:.7}],guard32:(e,x,y)=>['roar',{x,y,d:.75}],guard42:(e,x,y)=>['pull',{x,y,d:.6}],guard52:(e,x,y,f,a)=>parseInt(a)?null:['plates',{e,d:.6,c:1}],stone42:(e,x,y,f,a)=>parseInt(a)?null:['plates',{e,d:.6}],stone32:e=>['plates',{e,d:.6}],stone52:e=>['plates',{e,d:.6,all:340}],
  hunter31:(e,x,y,f)=>['volley',{x,y,f,d:.42,wait:.15}],hunter41:(e,x,y,f)=>['volley',{x,y,f,d:.36}],hunter51:(e,x,y,f)=>['volley',{x,y,f,d:.42,wait:.12}],hunter34:(e,x,y,f)=>['sky',{x:x+f*270,d:.01}],shade32:e=>['blades',{e,d:.9}],shade51:(e,x,y)=>['smoke',{x,y,d:.6}],
  herb41:e=>['care',{e,d:.95,wait:.05}],herb42:e=>['care',{e,d:.95,wait:.2}],herb52:e=>['care',{e,d:.95,wait:.2}],bard31:(e,x,y)=>['song',{e,x,y,d:1.25,c:'#b9f29a'}],bard41:(e,x,y)=>['lull',{e,x,y,d:1.9}],bard51:(e,x,y)=>['song',{e,x,y,d:2.9,c:'#ffe2a0'}],bard32:(e,x,y,f,a)=>parseInt(a)?null:['beat',{x,y,d:.95,c:'#ffd569'}],bard42:(e,x,y)=>['beat',{x,y,d:.95,c:'#7fdcff'}],bard52:(e,x,y)=>['beat',{x,y,d:.95,c:'#ffd569'}],bard34:(e,x,y)=>['choir',{e,x,y,d:2.8}],bard44:(e,x,y)=>['choir',{e,x,y,d:2.8}]});
delete SPELL2.hunter34;

/* ----- 자리에 남는 것 ----- */
const EVOZONE={hunt(){},spread(){}};
const ZONEHUE={roll:'#e8c88a',lava:'#ffb84a',hunt:'#ffd569',rain:'#ffe2a0',shade:'#c9a6ff',full:'#e4d6ff',sprout:'#9fe8ff',bond:'#9cf0c4',fruit:'#ffd569',tempo:'#ffd569',voices:'#ffe2a0'};
/* 진화한 벽, 덫, 달, 땅, 무대는 원래 그림 위에 덧그려요 */
const EVOMORE={
  wall(q,n,a,t){const y=q.y,x=q.x;for(const s of[-1,1]){g.globalAlpha=a*.9;path(g,`M${x+s*26} ${y+2}L${x+s*20} ${y-150} ${x+s*10} ${y-196} ${x+s*4} ${y-150}L${x+s*6} ${y+2}Z`,'#9fe4f7aa','#f4feff',2.2)}glint(g,x,y-198,26+(calm?0:6*Math.sin(t*5)));if(q.push)for(let i=0;i<7;i++){g.globalAlpha=.8;g.drawImage(streak('#a3edff'),q.push>0?x-190:x+10,y-166+i*24,180,13)}},
  trap(q,n,a,t){const L=fields.filter(z=>z.form==='trap'&&z.e===q.e&&z.till>n&&z.x>q.x).sort((a,b)=>a.x-b.x)[0];glint(g,q.x,q.y-24,13+(calm?0:4*Math.sin(t*5)));if(!L)return;for(const[c,w]of[['#12382c',6],['#8fe67a',2.6]]){g.strokeStyle=c;g.lineWidth=w;g.beginPath();const m=Math.max(4,Math.round((L.x-q.x)/40));for(let i=0;i<=m;i++){const x=lerp(q.x,L.x,i/m),y=Math.min(ground(x),lerp(q.y,L.y,i/m)+2)-5-(i%2?7:0);i?g.lineTo(x,y):g.moveTo(x,y)}g.stroke()}},
  moon(q,n,a,t){shine(g,'#fff2c4',q.x,q.y,72,.7*a);if(q.back)for(let i=0;i<3;i++){g.globalAlpha=.8;g.save();g.translate(q.x,q.y);g.rotate(Math.atan2(q.e.y-40-q.y,q.e.x-q.x));g.drawImage(streak('#c9a6ff'),-210,-18+i*12,200,13);g.restore()}},
  quake(q,n,a,t){g.globalAlpha=a*.85;g.save();g.translate(q.x,ground(q.x)-1);g.scale(1.9,.2);g.rotate(calm?0:t*.3);put2(star8('#ffc46a'));g.restore()},
  stage(q,n,a,t){for(const s of[-1,1]){g.globalAlpha=a*.95;const x=q.x+s*178,y=q.y;path(g,`M${x} ${y}V${y-190}`,null,'#c9a35c',4);path(g,`M${x} ${y-190}Q${x-s*14} ${y-110} ${x-s*46} ${y-172}Q${x-s*18} ${y-190} ${x} ${y-190}ZM${x} ${y-160}Q${x-s*6} ${y-70} ${x-s*24} ${y-20}L${x} ${y}Z`,'#8a4ab0','#ffd569',2)}path(g,`M${q.x-178} ${q.y-190}Q${q.x} ${q.y-150} ${q.x+178} ${q.y-190}`,null,'#ffd569',4);const f=clamp(1-(n-(q.flare||-9))/1.6,0,1);if(f)for(let i=0;i<9;i++){g.globalAlpha=f;g.drawImage(streak('#ffe2a0'),q.x-160+i*40-4,q.y-60,8,8);glint(g,q.x-160+i*40,q.y-60-(1-f)*180-(i%3)*20,24*f)}}};
function drawEvo(q,n,lights,base){const f=EVOZONE[q.form],a=clamp(Math.min((n-q.t0)*5,(q.till-n)*3),0,1),t=calm?0:n;if(!f)base(q,n,lights);g.save();g.lineCap=g.lineJoin='round';g.globalAlpha=a;(f||EVOMORE[q.form])?.(q,n,a,t);g.restore();if(f&&ZONEHUE[q.form])lights.push([q.x,(q.y||ground(clamp(q.x,0,W)))-34,q.form==='lava'?220:q.form==='rain'?260:130,ZONEHUE[q.form],.55*a])}
