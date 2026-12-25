/* ===== 스킬을 쓰는 순간의 그림 =====
   규칙은 그대로 두고, 스킬이 나갈 때 보이는 것만 더해요. 친구가 쓴 스킬에도 똑같이 보여요. */
const SPELL={
  guard:[null,(e,x,y)=>['ward',{x,y,d:.7}],(e,x,y)=>['roar',{x,y,d:.75}]],
  hunter:[null,(e,x,y,f)=>['volley',{x,y,f,d:.42,wait:.15}],(e,x,y,f)=>['pierce',{x,y,f,d:.5,wait:.42}],null,(e,x,y,f,a)=>['sky',{x:a||x+f*300,d:2.9}]],
  shade:[null,null,e=>['blades',{e,d:.6}]],
  herb:[null,null,(e,x,y,f,a)=>['care',{e:fighters().find(q=>q.u===String(a||'').split('*')[0])||e,d:.95,wait:.2}]],
  bard:[null,(e,x,y)=>['song',{e,x,y,d:1.25,c:'#b9f29a'}],(e,x,y)=>['beat',{x,y,d:.95,c:'#ffd569'}],null,(e,x,y)=>['choir',{e,x,y,d:2.8}]]};
/* 기술 변형: 직업 이름 뒤에 변형과 액티브 번호 (변형 1의 액티브 2 = 12) */
const SPELL2={guard12:(e,x,y)=>['pull',{x,y,d:.6}],guard22:e=>['plates',{e,d:.6,c:1}],stone12:e=>['plates',{e,d:.6}],stone22:e=>['plates',{e,d:.6,all:330}],hunter11:(e,x,y,f)=>['volley',{x,y,f,d:.36}],hunter21:(e,x,y,f)=>['volley',{x,y,f,d:.42,wait:.12}],
  shade21:(e,x,y)=>['smoke',{x,y,d:.6}],shade22:(e,x,y)=>['smoke',{x,y,d:.9}],herb11:e=>['care',{e,d:.95,wait:.05}],herb12:e=>['care',{e,d:.95,wait:.2}],herb22:e=>['care',{e,d:.95,wait:.2}],
  bard11:(e,x,y)=>['lull',{e,x,y,d:1.5}],bard21:(e,x,y)=>['song',{e,x,y,d:2.9,c:'#b9f29a'}],bard12:(e,x,y)=>['beat',{x,y,d:.95,c:'#7fdcff'}]};
{const base=perform;perform=(e,id,x,y,f,own,arg)=>{base(e,id,x,y,f,own,arg);const m=(id>9?SPELL2[e.r+id]:SPELL[e.r]?.[id])?.(e,x,y,f,arg);if(m)fx.push({k:m[0],...m[1],d:m[1].d+(m[1].wait||0),few:!own&&fighters().length>3,t0:now()})}}
/* few: 여럿이 붐빌 때 친구 스킬은 장식을 줄여요 */
/* 기다렸다가 시작하는 효과: 남은 구간을 0~1로 다시 재요 */
const later=(s,p)=>s.wait?clamp((p*s.d-s.wait)/(s.d-s.wait),0,1):p;
const crestArt=fxArt(120,140,60,66,q=>{ink(q,'M0 -56Q28 -40 50 -42Q54 18 0 62Q-54 18 -50 -42Q-28 -40 0 -56Z',grad(q,-56,62,'#e8fbff','#6fd0ee','#256a94'),'#f4feff',4);ink(q,'M0 -42Q20 -30 38 -31Q40 12 0 46Q-40 12 -38 -31Q-20 -30 0 -42Z','#17506f','#a5e8ff',2);ink(q,'M0 -30L10 -6 30 0 10 7 0 34 -10 7 -30 0 -10 -6Z','#fff2c4','#ffcf62',2)});
/* 도발의 문양: 얇은 금빛 고리 안에 뿔 달린 방패 */
const maskArt=fxArt(150,150,75,75,q=>{q.globalCompositeOperation='lighter';shine(q,'#ffb84a',0,0,60,.45);q.globalCompositeOperation='source-over';q.strokeStyle='#2a1a06b0';q.lineWidth=5;q.beginPath();q.arc(0,0,50,0,TAU);q.stroke();q.strokeStyle='#ffd98a';q.lineWidth=2;q.beginPath();q.arc(0,0,50,0,TAU);q.stroke();q.lineWidth=1;q.beginPath();q.arc(0,0,43,0,TAU);q.stroke();for(let i=0;i<24;i++){q.save();q.rotate(i*TAU/24);q.fillStyle=i%6?'#ffd98a90':'#fff2c4';q.fillRect(-.6,-49,1.2,i%6?4:9);q.restore()}
  ink(q,'M0 -17Q10 -12 20 -13Q20 9 0 27Q-20 9 -20 -13Q-10 -12 0 -17Z',grad(q,-17,27,'#5a3c12','#1e1406'),'#ffdf98',1.8);ink(q,'M-13 -17Q-27 -20 -25 -34Q-20 -26 -9 -22ZM13 -17Q27 -20 25 -34Q20 -26 9 -22Z','#ffe6ae','#2a1a06',1.2);ink(q,'M0 -10V19M-12 -6Q-10 7 0 15Q10 7 12 -6',null,'#ffdf98',1.2)});
const bladeArt=fxArt(110,60,55,30,q=>{ink(q,'M-50 14Q-16 -34 50 -12Q-6 -14 -50 14Z',grad(q,-26,14,'#ffffff','#cdb0ff','#6a4ad0'),'#f4ecff',1.6)});
/* 네 갈래 별 무늬를 이은 별자리 */
const starMap=fxArt(460,150,230,75,q=>{const P=[[-200,20],[-140,-34],[-76,6],[-10,-46],[52,2],[118,-38],[190,14],[96,44],[-30,44],[-120,50]];q.globalAlpha=.75;ink(q,'M'+P.slice(0,7).map(a=>a.join(' ')).join('L')+'M52 2L96 44L-30 44L-76 6M-30 44L-120 50L-200 20',null,'#cfe6ff',1.8);q.globalAlpha=1;P.forEach(([x,y],i)=>{shine(q,'#ffe2a0',x,y,24,.8);glint(q,x,y,i%3?14:22)})});
/* 숲의 합창에 나와 노래하는 작은 정령: 도토리, 꽃, 버섯, 잎 */
const choirArt=[['#9fe8ff','#5aa8d0'],['#ffe2a0','#e0a040'],['#b9f29a','#4fa868'],['#d0acff','#7a5ac8']].map(([c,d],i)=>fxArt(70,86,35,70,q=>{shine(q,c,0,-26,34,.6);ink(q,'M-17 -4Q-24 -34 0 -42Q24 -34 17 -4Q0 6 -17 -4Z',grad(q,-42,2,'#fffdf2',c,d),'#1c2a3a',2.2);
  if(i===0)ink(q,'M-22 -32Q0 -58 22 -32Q0 -24 -22 -32ZM-2 -46L3 -56','#a8604a','#1c2a3a',2);if(i===1)for(let k=0;k<6;k++){q.save();q.translate(0,-44);q.rotate(k*TAU/6);ink(q,'M0 0Q-8 -10 0 -17Q8 -10 0 0Z','#fff6d0','#1c2a3a',1.4);q.restore()}if(i===2)for(const s of[-1,1])ink(q,`M0 -40Q${s*4} -60 ${s*22} -60Q${s*20} -42 0 -40Z`,'#7bd38a','#1c2a3a',1.8);if(i===3){ink(q,'M-25 -30Q-20 -56 0 -56Q20 -56 25 -30Q0 -22 -25 -30Z','#9a78e0','#1c2a3a',2);for(const[x,y]of[[-10,-42],[7,-46],[13,-35]])oval(q,x,y,3.4,3,'#f0e4ff')}
  for(const s of[-1,1])ink(q,`M${s*7-4} -19Q${s*7} -23 ${s*7+4} -19`,null,'#1c2a3a',2.2);oval(q,0,-10,4.4,5.6,'#5a1c30');oval(q,0,-7.5,2.8,2.4,'#ffd9a0');for(const s of[-1,1])oval(q,s*12,-13,3,2,'#ffcf9a99')}));

