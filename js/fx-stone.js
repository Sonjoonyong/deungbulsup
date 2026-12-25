/* ===== 바위지기의 이펙트: 솟는 돌, 달궈진 틈, 구르는 먼지 =====
   무겁게 솟고 늦게 가라앉아요. 빛은 돌 틈에서만 새어 나와요 */
const STONEC=HUE.stone;
/* 땅에서 솟은 돌판 하나. h=높이, k=솟은 정도 */
const slabAt=(x,h,k,rot,i,a=1,s=0)=>{if(k<=.03||s&&!footIn(s,x))return;const z=h/108;g.save();fxA(a);g.translate(x,(s?footY(s,x):ground(clamp(x,0,W)))+7);g.rotate(rot);g.scale(z,z*k);put2(slabArt[i%3]);g.restore()};
/* 솟음: 확 튀어나와 조금 내려앉고, 끝에 가라앉아요 */
const heave=(p,i=0)=>{const q=clamp((p-(i%4)*.014)*8,0,1),up=1-(1-q)**3,over=1+.16*Math.sin(clamp((p-(i%4)*.014)*14,0,Math.PI));return up*over*(p>.58?Math.max(0,1-((p-.58)/.42)**2):1)};
const stonePlates=(s,p,a)=>{for(const e of s.all?fighters().filter(z=>Math.hypot(z.x-s.e.x,z.y-s.e.y)<s.all):[s.e]){if(e.down)continue;const u=1-(1-Math.min(1,p*2.3))**3;for(let i=0;i<8;i++){const h=(i*.618)%1,v=i*TAU/8+h,q=clamp(u*1.25-h*.25,0,1),R=(1-q)*(110+80*h)+24+16*h;cragAt(e.x+Math.cos(v)*R,e.y-38+Math.sin(v)*R*1.1+(1-q)*50,v+(1-q)*7,.6+.75*h,i,Math.min(1,p*9)*Math.min(1,a*2)*(q>.95?.55:1))}if(p>.3){const q=(p-.3)/.7;halo(STONEC,e.x,e.y-38,70,.4*(1-q)**2);fxDraw('burst',STONEC,q,e.x,e.y-38,120,112,.5*(1-q),.3)}}};
Object.assign(FXJOB,{
  /* 땅 울리기: 가운데가 가장 높게 솟아요 */
  crack(s,p,o,a){const r=s.r,big=r>300,heavy=r>135,H=big?112:heavy?78:r>60?56:40,n=heavy?big?11:7:3,y=footY(s,s.x),hot=clamp(1-p*1.5,0,1);
    pool(STONEC,s.x,y,r*1.15,.55*a);seam(s.x,r*.98,p,STONEC,fadeOut(p,.3),s.t0%1,heavy?5.5:3,s.on,y);
    dust(p,s.t0,{n:heavy?big?12:9:4,x:s.x,y,w:r,h:heavy?46:16,r:heavy?34:17,a:.55});
    for(let j=0;j<n;j++){const i=j%2?n-1-(j>>1):j>>1,u=n>1?i/(n-1)*2-1:0,h=(i*7+3)%5/5,x=s.x+u*r*.86+(h-.5)*22,k=heave(p,Math.round(Math.abs(u)*5));if(!footIn(s,x))continue;const z=H*(1.08-.55*Math.abs(u))*(.74+.5*h);slabAt(x+(h<.5?-1:1)*z*.2,z*.52,heave(p,i+2),u*.7+(h<.5?-.34:.34),i+1,1,s);slabAt(x,z,k,u*.55+(h-.5)*.24,i,1,s);if(hot>0&&k>.2)halo('#ffb84a',x,footY(s,x)-4,H*.42,.55*hot)}
    crags(p,s.d,s.t0,{n:heavy?big?16:11:5,x:s.x,y:y-6,vx:r*.95,vy:heavy?330:200,s:heavy?.85:.5,w:r*.5});if(heavy)sparks(p*1.3,s.t0,{n:big?16:9,x:s.x,y:y-8,r:r*.8,a0:-2.7,a1:-.44,up:30,g:120,c:STONEC,s:1.1})},
  /* 돌기둥: wide면 그 너비에 고르게 */
  pillars(s,p,o,a){const n=s.wide?9:s.big?7:5,R=s.wide||(s.big?150:95),y=footY(s,s.x);pool(STONEC,s.x,y,R*1.5,.6*a);for(let j=0;j<n;j++){const i=j%2?n-1-(j>>1):j>>1,u=i/(n-1)*2-1,x=clamp(s.x+u*R,0,W);slabAt(x,(s.big?196:s.wide?84:132)*(1-Math.abs(u)*(s.wide?.1:.46))*(.84+i*7%4*.1),heave(p,i),u*(s.wide?.1:.4),i,1,s);if(footIn(s,x))halo('#ffb84a',x,footY(s,x)-4,s.big?60:38,.6*clamp(1-p*1.4,0,1))}dust(p,s.t0,{n:8,x:s.x,y,w:R*1.2,h:50,r:s.big?44:30,a:.5});crags(p,s.d,s.t0,{n:s.big?14:8,x:s.x,y:y-20,vx:R*1.6,vy:s.big?420:260,w:R*.6})},
  /* 하늘에서 내려치기 */
  slam3(s,p){const e=s.e,z=s.z||1,k=Math.min(1,p*s.d*14+.25);fxDraw('comet',STONEC,0,e.x,e.y-120*z*k,300*z*k,96*z,.9,1.571);fxDraw('comet',SUNC,0,e.x,e.y-110*z*k,260*z*k,44*z,.9,1.571,1);halo(STONEC,e.x,e.y-20,84*z,.6);sparks((p*s.d*7)%1,s.t0,{n:8,x:e.x,y:e.y-60,r:70*z,a0:-2.2,a1:-.9,up:60,c:STONEC})},
  /* 화산 갑옷: 막아 낸 만큼 달아올라요. 둘레의 호가 모인 양이에요 */
  heat(s,p,o,a,t){const e=s.e;if(e.lava!==s.no||e.down)return;const k=mineIs(e)?clamp((e.kept||0)/90,.15,1):.5,u=calm?.5:.5+.5*Math.sin(t*(7+k*12)),c='#ffae3c';halo(c,e.x,e.y-36,54+44*k+6*u,.42+.3*k);const n=3+Math.round(k*4);for(let i=0;i<n;i++){const v=(i/(n-1||1))*2-1,h=(34+26*k)*(.8+.3*((i*.618)%1));fxDraw('plume',c,calm?.3:(t*1.5+i*.37)%1,e.x+v*34,e.y-h*.52,h*.7,h*1.25,.55+.3*k,v*.2)}
    const P=[];for(let i=0;i<=16;i++){const A=-1.57+TAU*k*i/16;P.push([e.x+Math.cos(A)*52,e.y-38+Math.sin(A)*52])}ribbon(P,w=>1.1+1.4*w,SUNC,.9)}});
Object.assign(LAYER,{pillars:0});
Object.assign(FXGLOW,{crack:(s,p)=>s.foe||s.by?null:[s.x,footY(s,s.x)-10,Math.min(330,s.r*1.1),STONEC,.75*(1-p)**1.6],pillars:(s,p)=>[s.x,footY(s,s.x)-30,240,STONEC,.7*(1-p)**1.4],slam3:s=>[s.e.x,s.e.y-40,200,STONEC,.7],heat:s=>[s.e.x,s.e.y-36,170,'#ffae3c',.55]});
/* 망치: 묵직한 두 번. 첫째(n=1)는 아래에서 퍼 올리며 흙이 튀고, 둘째는 위에서 내려찍어 자국이 더 두꺼워요 */
const stoneSwing=(e,d,f,own,n)=>{const h=clamp((d-.17)/.13,0,1),k=clamp((d-.3)/.22,0,1);if(!own)fxPal(e);const up=n===1;if(up&&k>0&&e.g)crags(k,.36,e.an.t0,{n:3,x:e.x+f*46,y:e.y-4,vx:110,vy:230,s:.42});g.save();g.translate(e.x+f*18,e.y-(up?64:32));g.scale(f,up?-1:1);const z=up?172:222;fxLit('sweep',STONEC,k*.9,0,0,z,z,h*fadeOut(k,.3),-1.95+1.62*h*h+.18*k,.45);if(!up)fxDraw('sweep',SUNC,Math.min(.99,k+.2),0,0,z*.82,z*.82,.6*h*(1-k),-2.1+1.62*h*h+.18*k,1);g.restore();fxDim=1};
/* 돌갑옷: 돌판이 날아와 붙어 천천히 돌아요 */
function drawArmor(e,t){const left=e.armor-t,on=calm?1:1-(1-clamp((4-left)/.3,0,1))**3,out=clamp(left/.35,0,1),y=e.y-38,hot=(e.ripo||0)>t;fxCare(e);
  halo(STONEC,e.x,y,64,.26*on*out);fxDraw('shell',hot?SUNC:STONEC,0,e.x,y,98,114,(hot?.6:.28)*on*out);if(hot)fxDraw('shell',SUNC,0,e.x,y,98,114,(.35+.2*Math.sin(t*8))*out,0,1);
  for(let i=0;i<7;i++){const v=(calm?.5:t*1.25)+i*TAU/7,d=Math.sin(v),R=46+(1-on)*70,z=(.8+.62*((i*.618)%1))*(1+.18*d);cragAt(e.x+Math.cos(v)*R,y+d*13+(i%3-1)*21,(i*1.7)+(1-on)*4+Math.sin(t+i)*.12,z,i,(d>-.1?1:.5)*Math.min(1,on*2)*out)}fxDim=1}
FXZONE.quake=(q,n,a,t)=>{const c=STONEC,Y=footY(q,q.x);pool(c,q.x,Y,225,(.32+.12*Math.sin(t*9))*a);runeAt('stone',c,q.x,Y,q.evo?212:200,t*.2,(q.evo?.75:.45)*a,.12);const b=(n*1.43)%1;for(let i=0;i<11;i++){const h=(i*.618)%1,u=clamp(i/10*2-1+(h-.5)*.17,-1,1),X=q.x+u*192;slabAt(X,18+34*h*h+(i%4===1?16:0),(.55+.4*Math.abs(Math.sin(t*8+i*2.1)))*a,u*.34+(h-.5)*.7,i,1,q)}seam(q.x,200,1,c,.55*a*(1-b*.6),.3,3.2,q.on,Y);dust(b,Math.floor(n*1.43),{n:5,x:q.x,y:Y,w:190,h:22,r:18,a:.35*a})};FXZONE.quake.whole=1;
FXZLIT.quake=(q,n,a)=>[q.x,q.y-14,240,STONEC,.5*a];
/* 구르는 바위 */
FXZONE.roll=(q,n,a,t)=>{const e=q.e,run=clamp(Math.abs(e.vx)/RULE.speed,0,1.4),f=e.vx<0?-1:1,y=e.y-36;if(run>.4){g.save();g.translate(e.x,y);g.scale(f,1);for(const[z,r,k]of[[126,0,.2],[112,2.2,.4]])fxDraw('sweep',STONEC,k,0,0,z,z,.8*run*a,t*9+r,1);fxDraw('comet',DUST,0,-60,14,170,60,.45*run*a);g.restore();dust((n*2.2)%1,Math.floor(n*2.2),{n:3,x:e.x-f*34,y:e.y,w:26,h:16,r:18,a:.5*a})}for(let i=0;i<8;i++){const v=i*TAU/8+t*(1.6+run*8)*f;cragAt(e.x+Math.cos(v)*(40+12*((i*.618)%1)),y+Math.sin(v)*(37+11*((i*.618)%1)),v,.75+.65*((i*.618)%1),i,a*(.5+run*.45))}};
/* 용암: 갈라진 땅에서 불꽃 혀가 올라와요 */
FXZONE.lava=(q,n,a,t)=>{const c='#ffae3c',G=x=>footY(q,x);pool(c,q.x,G(q.x),215,(.75+.1*Math.sin(t*5))*a);seam(q.x,186,1,c,a,.2,8,q.on,q.y);seam(q.x+8,150,1,'#ffe08a',.8*a,.7,4,q.on,q.y);const m=fxN(13);for(let i=0;i<m;i++){const h=(i*.618)%1,X=q.x-168+i*336/(m-1||1)+h*14,z=(34+40*h)*(.8+.25*Math.sin(t*6+i*2))*a;if(footIn(q,X))fxDraw('plume',c,calm?.3:(t*1.3+h)%1,X,G(X)-z*.52,z*.76,z*1.3,.9*a)}motes(t*1.6,3,{n:9,x:q.x,y:G(q.x),w:165,h:90,c,a})};
FXZLIT.roll=(q,n,a)=>[q.e.x,q.e.y-34,130,STONEC,.4*a];FXZLIT.lava=(q,n,a)=>[q.x,q.y-20,250,'#ffae3c',.75*a];
FXHIT.stone=(p,z,a,j)=>{fxDraw('burst',STONEC,p,0,0,124*z,116*z,.9*a,j);fxDraw('burst',SUNC,p,0,0,84*z,80*z,a*.4,j+1,1);fxDraw('smoke',DUST,p,0,8,84*z*(1+p),70*z*(1+p),.5*a,j);if(!calm)for(let i=0;i<fxN(5);i++){const v=i*1.26+j,r=(14+44*snap(p))*z;cragAt(Math.cos(v)*r,Math.sin(v)*r+40*p*p,v+p*7,.5*z,i,a)}};
