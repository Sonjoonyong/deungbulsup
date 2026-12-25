/* ===== 이야기: 왜 숲을 지나는지, 보스는 누구인지, 끝까지 가면 무엇이 달라지는지 =====
   보스는 모두 등불을 안은 채 어둠에 잠긴 등불지기예요. 이기면 큰 나무로 돌아와 살아요. */
const LORE={
  oldroot:{who:'길 잃은 이를 재워 주던 등불지기',bye:'고맙구나. 이제 좀 쉬어야겠다.',at:1450,s:.44,d:'등불이 추울까 봐 뿌리로 감싸 안았어요. 그대로 잠들었다가 어둠에 잠겼어요.',say:['뿌리가 따뜻하구나.','천천히 가거라. 길은 도망가지 않는다.']},
  turtle:{who:'등불을 지고 숲을 돌던 등불지기',bye:'아, 등이 이렇게 가벼웠나.',at:2130,s:.5,d:'하룻밤도 쉬지 않고 등불을 날랐어요. 짐이 무거워질수록 등딱지가 돌로 변했어요.',say:['짐이 가벼워졌어.','급하면 굴러가. 나처럼.']},
  queen:{who:'불빛에 모인 나방을 돌보던 등불지기',bye:'아이들이 다시 빛을 찾았어요.',at:1330,s:.62,fly:46,d:'등불이 꺼지자 나방들이 길을 잃었어요. 달을 등불로 삼으려고 끝없이 날아올랐어요.',say:['달보다 여기가 밝네요.','높이 뛰면 바람이 받아 줄 거예요.']},
  king:{who:'밤마다 잔치를 열던 등불지기',bye:'문을 열어라! 다시 잔치다!',at:2660,s:.52,d:'어둠이 무서워 골짜기 문을 닫았어요. 포자로 틈을 다 막고는 혼자 남았어요.',say:['오늘 저녁은 버섯죽이다!','문은 활짝 열어 두었다.']},
  stag:{who:'마지막 등불을 삼킨 등불지기',bye:'이 불을 너희에게 돌려주마.',at:2860,s:.46,d:'꺼져 가는 마지막 불을 지키려고 삼켰어요. 불은 몸속에서 뜨겁게 타올랐어요.',say:['불은 나눠야 꺼지지 않더구나.','너희 등불은 참 따뜻하다.']},
  owl:{who:'밤마다 등불을 세던 등불지기',bye:'하나, 둘, 셋. 다시 셀 수 있겠군.',at:960,s:.5,fly:8,d:'매일 밤 등불을 셌어요. 셀 것이 하나도 없던 밤, 눈을 감고 어둠이 됐어요.',say:['하나, 둘, 셋. 다 켜져 있군.','밤에는 내가 셀게.']}};
const NIGHT={n:'밤',at:3080,d:'밤은 등불을 끄려던 게 아니었어요. 가까이서 보고 싶었을 뿐이에요.',say:['조금만 더 보고 갈게.','꺼지지 않게 살살 볼게.']};
const freed=k=>cnt('b_'+k)>0,nightHome=()=>cnt('t_night')>0;

/* 짧은 장면들. s=글, go(장면 안에서 흐른 초, 너비)=그림. 화면 높이는 640이에요 */
const actor=(k,x,y,s,f=1,t=now())=>{g.save();g.translate(x,y);g.scale(s,s);const m=MOBS[k];drawMob({id:3,k,el:0,x:0,y:0,vx:0,vy:0,f,g:true,s:1,w:m.w,h:m.h,hit:-9,stun:0,root:0,act:null,burn:null,max:1,mine:0,by:new Map(),trait:0},t);g.restore()};
const bigLamp=(x,y,s,a)=>{g.save();g.globalAlpha=.35+.65*a;g.translate(x,y);g.rotate(calm?0:.03*Math.sin(now()*1.1+x));g.scale(s,s);g.drawImage(lanternArt,-20,-29,40,58);g.restore();if(a>0){g.save();g.globalCompositeOperation='lighter';shine(g,'#ff9c21',x,y,120*s*.8,.5*a);shine(g,'#ffe2a0',x,y,50*s,.6*a);g.restore()}};
const dusk=(w,a)=>{g.fillStyle=`rgba(1,12,22,${a})`;g.fillRect(-9,-9,w+18,660)};
const walkers=(x,y,s,t,gap=84)=>{const L=Object.keys(JOBS).filter(r=>r!==me.r&&r!=='sword').slice(0,5);[...L.map((r,i)=>({r,c:i%6})),{r:me.r,c:me.c,hat:me.hat}].forEach((q,i)=>{const X=x+(i-3)*gap;shine(g,COLORS[q.c],X,y-34*s,95*s,.5);g.save();g.translate(X,y);g.scale(s,s);hero(g,{seed:i,vx:calm?0:150,vy:0,f:1,g:true,walk:t*7+i,...q},t);g.restore()})};
/* 여덟 지역의 등불과, 그 곁에 선 등불지기(지역마다 하나씩) */
const eight=LONG.map((_,i)=>[(i+.7)/(LONG.length+.4),i%2?282:222]),KEEP=()=>LONG.map(z=>BOSSES[z][0]).filter(Boolean);
const keepers=(w,on,t)=>{const L=KEEP(),n=L.length,s=Math.min(.8,3.1/n);eight.forEach(([x,y],i)=>bigLamp(x*w,y-92,1.15,on(i)));L.forEach((k,i)=>actor(k,(i+.7)/(n+.4)*w,MOBS[k].fly?440:524,s,i<n/2?1:-1));return[L,n,s]};
const TALES={
  pro:[{s:'숲의 밤을 지키던 큰 등불이 여덟 있었어요.',go(t,w){dusk(w,.35);eight.forEach(([x,y],i)=>bigLamp(x*w,y,1.5,clamp(t*2.2-i*.28,0,1)))}},
    {s:'등불마다 등불지기가 곁을 지켰어요.',go(t,w){dusk(w,.35);keepers(w,()=>1,t)}},
    {s:'어느 밤, 등불지기들이 등불을 품에 숨긴 채 어둠에 잠겼어요.',go(t,w){dusk(w,.35);const[L,n,s]=keepers(w,i=>clamp(1-(t-.3-i*.22)*2,0,1),t);dusk(w,clamp(t*.3,0,.66));if(t>1.9)L.forEach((k,i)=>shine(g,'#ff5a3c',(i+.7)/(n+.4)*w,(MOBS[k].fly?440:524)-MOBS[k].h*s*.62,30,.75*clamp(t-1.9,0,1)))}},
    {s:'작은 빛을 든 우리가 데리러 가요.',go(t,w){dusk(w,.72);walkers(w*.42+t*(calm?0:26),524,1.25,t,Math.min(92,w/8))}}],
  end:[{s:'불은 꺼지지 않았어요. 등불지기가 품고 있었어요.',go(t,w){dusk(w,.72);const k=bossOf(lastOf()),o=clamp(t/2.6,0,1);actor(k,w/2,k==='owl'?470:530,1.05);g.save();g.globalCompositeOperation='lighter';shine(g,'#ffc043',w/2,k==='owl'?390:400,120+300*o,.8*o);g.restore()}},
    {s:'큰 등불 여덟이 다시 켜지고, 숲에 길이 돌아왔어요.',go(t,w){const o=clamp(t/2,0,1);g.save();g.globalCompositeOperation='lighter';eight.forEach(([x,y],i)=>shine(g,'#ffd98a',x*w,y,300*clamp(t*1.8-i*.22,0,1),.42*o));g.restore();eight.forEach(([x,y],i)=>bigLamp(x*w,y,1.5,clamp(t*2.2-i*.24,0,1)));walkers(w/2,524,1.05,t,Math.min(80,w/8))}},
    {s:'등불지기들은 이제 문을 닫지 않기로 했어요.',go(t,w){dusk(w,.12);const L=Object.keys(LORE).filter(freed),n=Math.max(1,L.length),s=Math.min(.5,3.4/n);L.forEach((k,i)=>actor(k,w*(i+.7)/(n+.4),LORE[k].fly?455:522,s,i<n/2?1:-1))}},
    {s:()=>warmEnd()?'우리가 비워 둔 자리에, 작은 발자국이 앉았다 간 자국이 있어요.':'발자국의 주인은 끝내 만나지 못했어요.',go(t,w){dusk(w,.6);prints(t+1,w,.14,.86,9,560)}},
    {s:'더 깊은 숲에서, 누군가 등불을 보고 있어요.',go(t,w){dusk(w,.8);const o=clamp((t-.8)/1.4,0,1);nightArt(w*.5,330,1.5,o*.9,t)}}],
  night:[{s:'숲의 가장 깊은 곳에서 발자국의 주인을 만났어요. 밤이었어요.',go(t,w){dusk(w,.86);prints(t+3,w,.1,.4,5,560);nightArt(w*.56,380,2.3,clamp(t/1.6,0,1),t)}},
    {s:'밤은 등불을 끄려던 게 아니었어요. 가까이서 보고 싶었대요.',go(t,w){dusk(w,.7);nightArt(w*.6,410,2,1,t);bigLamp(w*.36,360,1.6,clamp(t,0,1));}},
    {s:'그날부터 큰 나무에는 밤이 앉을 자리가 생겼어요.',go(t,w){dusk(w,.25);nightArt(w*.7,490,.9,1,t);walkers(w*.36,524,1,t*0,Math.min(70,w/9))}}]};
/* 밤: 별이 비치는 둥근 어둠 */
function nightArt(x,y,s,a,t){g.save();g.globalAlpha=a;g.translate(x,y);g.scale(s,s);shine(g,'#7f8dff',0,-20,150,.5*a);g.globalAlpha=a;path(g,'M-62 34Q-84 -34 -46 -66Q-34 -96 -22 -72Q0 -82 22 -72Q34 -96 46 -66Q84 -34 62 34Q34 46 0 42Q-34 46 -62 34Z','#0d1238','#5d6ad0',2.5);const r=rngOf(5);for(let i=0;i<16;i++){const X=(r()-.5)*96,Y=-50+r()*78;shine(g,'#dfe4ff',X,Y,5,.4+.5*Math.sin((calm?0:t)*2+i))}
  const b=!calm&&t%4<.13?.12:1;for(const k of[-1,1]){oval(g,k*20,-22,9,11*b,'#fff2c4');oval(g,k*20+2,-21,4,6*b,'#1a1f4d')}g.restore()}

/* 장면 틀: 누르면 다음으로, 건너뛰기로 끝. 싸움과는 겹치지 않고, 친구가 먼저 떠나면 바로 끝나요 */
let tale=null;
function playTale(k,done){if(tale)stopTale();$('taleX').textContent='건너뛰기';letGo();tale={k,L:k==='road'?roadTale:TALES[k],i:0,t0:now(),ep:R.ep,done};$('tale').hidden=false;$('stage').classList.add('telling');taleText()}
function taleText(){const e=$('taleT');const s=tale.L[tale.i].s;e.textContent=typeof s==='function'?s():s;if(!calm)e.animate({opacity:[0,1],transform:['translateY(8px)','none']},{duration:600,fill:'both'});[[0,2],[1,3],[2,4],[3,5]][tale.i%4].forEach((n,j)=>soon(.1+j*.28,()=>chime(n,.7)))}
function nextTale(){if(tale?.shared){tapScene();return}if(!tale||now()-tale.t0<.35)return;tale.i++;tale.t0=now();if(tale.i>=tale.L.length)stopTale();else taleText()}
function stopTale(){const d=tale?.done;tale=null;$('tale').hidden=true;$('stage').classList.remove('telling');d?.()}
function drawTale(t){if(R.ep!==tale.ep){stopTale();return}
  const q=now()-tale.t0;if(q>4.8&&!tale.shared){nextTale();if(!tale)return}
  if(camp()||tale.k==='pro')drawTitle(t);const k=cv.height/640,w=cv.width/k;g.save();g.setTransform(k,0,0,k,0,0);tale.L[tale.i].go(now()-tale.t0,w);const f=clamp(1-(now()-tale.t0)/.5,0,1);if(f)dusk(w,f);g.restore()}
$('tale').addEventListener('click',nextTale);$('taleX').onclick=e=>{e.stopPropagation();tale?.shared?skipScene():stopTale()};
addEventListener('keydown',e=>{if(!tale||e.ctrlKey||e.metaKey||/^F\d/.test(e.code))return;e.preventDefault();e.stopImmediatePropagation();if(e.repeat)return;if(e.code==='Escape')tale.shared?skipScene():stopTale();else if(['Space','Enter','ArrowRight','KeyZ'].includes(e.code))nextTale()},true);
const firstTale=()=>{if(camp()&&!cnt('t_pro')){save.n.t_pro=1;keep();playTale('pro',()=>{if(camp())title('큰 나무','큰 나무 앞에 모두 모이면 출발합니다')})}};
/* 끝까지 깬 뒤: 처음이면 마지막 장면, 가장 깊은 숲을 처음 깼으면 밤의 이야기 */
const endTale=then=>{endThen=then}; // 함께 돌아온 모두가 같이 봐요. 장면이 없거나 끝나면 scene.js가 결과를 열어요

/* 큰 나무에 돌아와 사는 등불지기 */
const homes=()=>[...Object.keys(LORE).filter(freed).map(k=>({k,...LORE[k]})),...(nightHome()?[{k:'night',...NIGHT}]:[])];
const nearHome=()=>homes().find(q=>Math.abs(q.at-me.x)<105&&Math.abs(me.y-ground(q.at))<90);
function drawHomes(n,vis,lights){for(const q of homes()){if(!vis(q.at,130))continue;const y=ground(q.at)-(q.fly?q.fly+(calm?0:Math.sin(n*1.6)*6):0);if(q.k==='night')nightArt(q.at,y-26,.62,1,n);else actor(q.k,q.at,y,q.s,me.x<q.at?-1:1,n);lights.push([q.at,y-50,150,q.k==='night'?'#a9b8ff':'#ffd98a',.75])}}
function labelHome(n,F){const q=nearHome();if(!q||$('gift').hidden===false)return;const s=q.say[Math.floor(n/4)%q.say.length],y=ground(q.at)-(q.k==='night'?86:MOBS[q.k].h*q.s+(q.fly||0)+52);g.font=F(14);const w=g.measureText(s).width+26,h=fz(14)+15,name=q.n||MOBS[q.k].n;g.fillStyle='#f1fbf5';g.beginPath();g.roundRect(q.at-w/2,y-h,w,h,15);g.moveTo(q.at-6,y-1);g.lineTo(q.at+6,y-1);g.lineTo(q.at,y+8);g.fill();g.fillStyle='#062630';g.fillText(s,q.at,y-h/2+fz(14)*.36);g.font=F(13);g.lineWidth=4;g.strokeStyle='#04060acc';g.strokeText(name,q.at,y-h-8);g.fillStyle='#ffe2a0';g.fillText(name,q.at,y-h-8)}

/* 수첩의 이야기 쪽 */
function talePage(){const box=$('p_tale'),n=Object.keys(LORE).filter(freed).length,p=document.createElement('p');p.textContent=`큰 나무로 돌아온 등불지기 ${n}/${Object.keys(LORE).length}`;
  const list=document.createElement('div');list.className='lore';for(const k in LORE){const on=freed(k),e=loreCard(k,on);
    e.append(Object.assign(document.createElement('b'),{textContent:on?MOBS[k].n:'아직 어둠 속에 있습니다'}),Object.assign(document.createElement('span'),{textContent:on?LORE[k].d:LORE[k].who}));list.append(e)}
  const row=document.createElement('div');row.className='replay';for(const[k,s]of[['pro','처음 이야기'],['end','숲이 깨어난 이야기'],['night','밤의 이야기']])if(k==='pro'||cnt('t_'+k)){const b=document.createElement('button');b.type='button';b.textContent=s+' 다시 보기';b.onclick=()=>{$('gift').hidden=true;playTale(k)};row.append(b)}
  /* 길에서 본 장면은 지역마다 단추 하나로 모아 다시 봐요 */
  const way=document.createElement('div');way.className='replay';for(const z of LONG){const L=['in','note','free'].filter(k=>ROAD[z]?.[k]&&roadSeen(k+z)).flatMap(k=>ROAD[z][k]);if(!L.length)continue;const b=document.createElement('button');b.type='button';b.textContent=ZONES[z].n;b.onclick=()=>{$('gift').hidden=true;roadTale=L;playTale('road')};way.append(b)}
  const all=bookOrder(),book=document.createElement('div');book.className='lore';for(const k of all){const on=met(k),e=loreCard(k,on);e.append(Object.assign(document.createElement('b'),{textContent:on?MOBS[k].n:'아직 만나지 못했습니다'}),Object.assign(document.createElement('span'),{textContent:on?BOOK[k]:bookZone(k)}));book.append(e)}
  const head=s=>Object.assign(document.createElement('h3'),{textContent:s});box.replaceChildren(p,row,...(way.children.length?[head('길에서 본 이야기'),way]:[]),head('등불지기'),list,head(`숲에서 만난 것들 ${all.filter(met).length}/${all.length}`),book)}
let roadTale=[];
/* 그림 하나와 글 두 줄을 넣을 칸. 아직 모르는 것은 그림자로만 보여요 */
function loreCard(k,on){const a=MART[k],c=mk(150,130),q=c.getContext('2d'),z=Math.min(140/a.w,120/a.h),e=document.createElement('div');q.drawImage(a.c,(150-a.w*z)/2,(130-a.h*z)/2,a.w*z,a.h*z);if(!on){q.globalCompositeOperation='source-in';q.fillStyle='#021820';q.fillRect(0,0,150,130)}e.append(c);return e}
