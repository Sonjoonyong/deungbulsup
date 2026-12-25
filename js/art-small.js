/* ===== 보통 적의 움직이는 부분 =====
   몸 그림(MART)은 그대로 두고 발, 가시, 창, 불꽃, 입만 매번 그려요. back은 몸 뒤, front는 몸 앞(눈보다 먼저). */
const foot=(x,y,w,c,l)=>{oval(g,x,y,w+1.6,w*.56+1.6,l);oval(g,x,y,w,w*.56,c)};
/* 걷는 발: x는 자리, o는 박자 */
const feet=(q,L,w,c,l,k=.12)=>{const run=q.g===false?0:Math.min(1,Math.abs(q.vx)/40);for(const[x,o]of L){const v=q.x*k+o;foot(x+run*Math.sin(v)*7,(q.g===false?6:0)-run*Math.max(0,Math.cos(v))*6,w,c,l)}};
const quillArt=art2(130,80,65,72,q=>{for(let i=0;i<11;i++){q.save();q.rotate(-1.35+i*.27);ink(q,'M-7 -24L0 -66 7 -24Z',grad(q,-66,-24,'#ffe0c4','#e0607a','#5a2f55'),'#3a2540',1.6);q.restore()}});
/* 파수꾼의 달날 창 */
const glaiveArt=art2(60,190,30,110,q=>{ink(q,'M0 70V-62',null,'#16122a',9);ink(q,'M0 70V-62',null,'#8a6a5c',5);ink(q,'M-9 -58H9V-48H-9Z','#ffcf7a','#16122a',1.8);ink(q,'M-6 -58C-14 -80 -6 -98 14 -106C26 -84 24 -66 8 -58Z',grad(q,-106,-58,'#fff6e0','#ff9a6a','#8f3f4a'),'#16122a',2.4);ink(q,'M-2 -64C-6 -80 0 -92 13 -100',null,'#ffffffaa',1.8);ink(q,'M-6 -66L-20 -76 -8 -54Z','#c96a5a','#16122a',1.6)});
const SMALL={
  moss:{back(q,n,a,w,go,t){const s=Math.sin(t*3+q.id);ink(g,`M-22 -14Q${-40-s*3} -22 ${-38-s*5} -40Q${-34-s*3} -44 ${-32-s*4} -38Q-34 -26 -18 -24Z`,'#4aa863','#123f40',1.8);feet(q,[[-13,0],[15,3.1]],9,'#2f7a5e','#123f40')},
    front(q,n,a,w){if(w)ink(g,`M-6 -14Q6 ${-17} 18 -14Q${17} ${-11+9*w} 6 ${-9+9*w}Q-6 ${-11+9*w} -6 -14Z`,'#5a2438','#123f40',1.8);else ink(g,'M0 -13Q6 -8 12 -13',null,'#123f40',2.2);for(const x of[-9,21])oval(g,x,-15,4,2.4,'#ffb0a088')}},
  thorn:{back(q,n,a,w,go,t){feet(q,[[-24,0],[-8,2.6],[12,3.6],[26,.8]],8.5,'#3a4166','#1d2440',.09);g.save();g.translate(-6,-22);const k=1+.34*w;g.scale(k,k*(go?.8:1));g.rotate((go?-.5:0)-.12);if(w&&!calm)g.rotate(Math.sin(n*60)*.02*w);put2(quillArt);g.restore()},
    front(q,n,a,w){ink(g,'M18 -33L38 -30',null,'#1d2440',a?4:0.01);ink(g,'M30 -13Q36 -9 42 -12',null,'#1d2440',2);if(w>.3)puff('#d9ccb0',-44,-6,16*w,.7*w)}},
  wisp:{back(q,n,a,w,go,t){const k=calm?0:1;for(let i=0;i<3;i++){const u=(n*.8+i/3)%1;g.globalAlpha=(1-u)*.6*k;oval(g,-6+Math.sin(i*2+n*2)*12-q.vx*q.f*.06*u,-30-u*44,7*(1-u)+2,10*(1-u)+2,'#8fd0ff')}g.globalAlpha=1;const s=Math.sin(t*6+q.id)*4;ink(g,`M-12 6Q${-26-s} -10 ${-18-s*1.6} -32Q-12 -20 -6 -12ZM12 6Q${27-s} -8 ${20-s*1.5} -28Q14 -18 6 -12Z`,'#5a86e8')},
    front(q,n,a,w,go){if(w&&!go){shine(g,'#ff5fa0',27,-12,14+26*w,.95);oval(g,27,-12,3+6*w,3+6*w,'#fff0f6')}for(const[x,y]of[[-13,2],[14+8*w,-2-6*w]]){oval(g,x,y,5.4,4.6,'#2f56b8');oval(g,x,y,4,3.4,'#d9f4ff')}}},
  shroom:{back(q){feet(q,[[-10,0],[12,3.1]],10,'#8c74ab','#38194f',.1)},
    front(q,n,a,w,go){if(a)ink(g,'M-8 -30L1 -26M14 -30L6 -26',null,'#4b2a66',3);ink(g,w?`M-3 -12Q3 ${-18} 10 -12Q3 ${-8+5*w} -3 -12Z`:'M-2 -13Q3 -10 9 -13',w?'#5a2438':null,'#4b2a66',2);if(w&&!go){shine(g,'#ff8ad8',0,-58,60*w,.8*w);if(!calm)for(let i=0;i<5;i++){const u=(n*1.4+i*.2)%1;puff('#ffb8e8',-34+i*17,-76-u*30,9+8*u,(1-u)*w)}}}},
  bat:{back(q,n,a,w,go,t){for(const s of[-1,1])ink(g,`M${s*4} -14L${s*(20+Math.sin(t*5+q.id)*2)} -34L${s*13} -8Z`,'#6a56b0','#1f1a44',1.8);for(const s of[-1,1])ink(g,`M${s*5} 11L${s*6} 19M${s*5} 11L${s*10} 17`,null,'#cdb8ff',2)},
    front(q,n,a,w){ink(g,'M-7 -3Q1 2 9 -3L6 0 5 6 2 1 -1 1 -3 6 -5 0Z','#ffffff','#1f1a44',1);if(w)shine(g,'#ff5fa0',1,-10,30*w,.6)}},
  bloom:{back(q,n,a,w,go,t){g.save();g.translate(0,-70);g.rotate(Math.sin(t*.8+q.id)*.12);for(let i=0;i<8;i++){g.save();g.rotate(i*TAU/8+.39);oval(g,0,-23-4*w,9,15,i%2?'#c9486e':'#d9607a');g.restore()}g.restore()},
    front(q,n,a,w,go){if(w){const k=go?1-Math.min(1,(n-a.t0)*1.2-.8):w;g.save();g.translate(3,-64);g.scale(1,Math.max(.2,k));oval(g,0,0,11,9,'#2a0d1c');for(let i=-2;i<=2;i++){ink(g,`M${i*4-2} -8L${i*4} -2 ${i*4+2} -8Z`,'#fff0dc');ink(g,`M${i*4-2} 8L${i*4} 3 ${i*4+2} 8Z`,'#fff0dc')}g.restore();shine(g,'#ff7046',3,-64,38*w,.7)}else ink(g,'M-3 -61Q3 -57 9 -61',null,'#ffb7a8',2)}},
  wolf:{back(q,n){flames([[-54,-72],[-50,-62]],n,24,-12-Math.min(14,Math.abs(q.vx)*.04))},
    front(q,n,a,w){flames([[-24,-46],[-10,-49],[6,-50],[20,-54]],n,13+9*w,-8-Math.min(12,Math.abs(q.vx)*.04));if(w){ink(g,`M46 -33L70 -37Q${70} ${-28+8*w} 54 ${-25+8*w}Q46 -28 46 -33Z`,'#4a1420','#251a26',1.8);for(const x of[50,57,64])ink(g,`M${x-3} -34L${x} -27 ${x+3} -35Z`,'#fff0dc')}}},
  ember:{back(q){feet(q,[[-10,0],[12,3.1]],7,'#5b3038','#1a1019',.14)},
    front(q,n,a,w,go,t){const f=calm?1:.8+.2*Math.sin(n*17);shine(g,'#ffb35a',3,-68,16+30*w,f);glint(g,3,-68,(8+10*w)*f);if(!calm)for(let i=0;i<3;i++){const u=(n*1.7+i/3)%1;g.globalAlpha=1-u;oval(g,3-q.vx*q.f*.05*u+Math.sin(i*3+n*4)*8*u,-70-20*u,2.4*(1-u)+.6,2.4*(1-u)+.6,'#ffe0a0')}g.globalAlpha=1;if(w)shine(g,'#ff4a1a',0,-28,30+26*w,.85*w);ink(g,w?'M-4 -17Q4 -23 12 -17Q4 -8 -4 -17Z':'M-2 -18Q4 -14 10 -18',w?'#ffd08a':null,'#ff8a3c',2)}},
  guardian:{back(q,n,a,w,go,t){const s=Math.sin(t*1.8+q.id)*3+Math.min(10,Math.abs(q.vx)*.1);ink(g,`M-18 -84C${-40-s} -66 ${-46-s*1.6} -34 ${-54-s*2} -4L${-40-s} -12 ${-32-s} 2 -14 -10 -8 -60Z`,'#8f3f4a','#16122a',2.2);ink(g,`M-24 -70C${-36-s} -50 ${-40-s} -34 ${-44-s*1.6} -14`,null,'#ff9a6a88',2.4)},
    front(q,n,a,w,go,t){const u=go?Math.min(1,(n-a.t0-ACT[a.k].w)*8):0,r=a?go?-1.05+2.9*u*Math.max(0,1-Math.max(0,n-a.t0-ACT[a.k].w-.25)*1.2):-.12-.93*w:-.12+Math.sin(t*1.8+q.id)*.03;g.save();g.translate(-22+6*u,-52);g.rotate(r);if(w>.4)shine(g,'#ff8a5a',6,-84,46*w,.8);put2(glaiveArt);g.restore();oval(g,-22+6*u,-52,9.4,8.6,'#16122a');oval(g,-22+6*u,-52,7.4,6.6,'#8f80aa')}}};
SMALL.goldy=SMALL.moss;
