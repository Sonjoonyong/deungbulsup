/* ===== 잠긴 직업: 대검은 8지역의 보스를 이기면 열려요 =====
   나중에 지역이 더 생겨도 기준은 늘 여덟 번째 지역의 보스예요(OPENAT). 그래서 '모험 클리어'와 따로 save.n.part8에 적어요.
   save.n은 저장 옮기기(keep.js의 cleanSave)에 그대로 실려요. 함께 이긴 사람은 저마다 자기 화면에서 적으니 모두 열려요.
   이 기록이 생기기 전(9.x)에 끝까지 깬 사람: 8지역이 마지막이던 때의 완주 기록으로 알아봐요.
     best는 도달한 가장 먼 방이라 64면 마지막 방까지 간 것이고, wins가 있으면 이긴 적이 있는 거예요. 오늘의 숲(24번째 방까지)이나 옛 짧은 모험으로는 best가 64가 되지 않아요.
     옆에 둔 판에서 이미 64번째 방을 이겼거나 지나갔으면 그것도 인정해요. 헷갈리면 여는 쪽을 골라요 */
const OPENAT=8*PER,SHUT_TEXT='8지역의 보스를 처치하면 열립니다',SHUT_TAG='8지역 보스 처치 시 해금'; // 뒤의 것은 좁은 칸에
const openOld=()=>save.best>OPENAT||save.best>=OPENAT&&save.wins>0||Object.values(save.job).some(j=>j&&j.best>=OPENAT&&j.win>0)||runsNow().some(z=>!dayOf(z.seed)&&(z.d>OPENAT||z.d===OPENAT&&z.clear===1));
let openAt=-1e9; // 아직 잠긴 사람은 2초에 한 번만 옛 기록을 살펴요. 찾으면 새 기록으로 옮겨 적어요
function swordOpen(){if(cnt('part8')>0)return true;const T=performance.now();if(T-openAt<2000)return false;openAt=T;if(!openOld())return false;save.n.part8=1;keep();return true}
const jobShut=r=>r==='sword'&&!swordOpen();
/* 보스를 이겼을 때(feats.js의 bossFeats) */
function openMark(){if(dayOf(R.seed)||R.d<OPENAT)return;const was=swordOpen();save.n.part8=1;if(!was)soon(6.4,()=>toast(`새 직업 해금: ${JOBS.sword.n}`))}
/* 직업 버튼: 잠겨 있으면 그림자와 조건만 보여요 */
const jobText=(b,r)=>{const shut=jobShut(r);b.classList.toggle('shut',shut);b.setAttribute('aria-disabled',String(shut));let s=b.querySelector('span');if(!s)b.append(s=document.createElement('span'));const t=shut?SHUT_TAG:JOBS[r].n;if(s.textContent!==t)s.textContent=t;return shut};
/* 한 사람의 그림자. e는 hero에 넘기는 것과 같아요 */
const shadePad=mk(8,8);
function shadowHero(q,e,t,c='#0a1220',rim='#c9a96a'){const k=2,w=300*k,h=230*k,z=shadePad.getContext('2d');if(shadePad.width!==w){shadePad.width=w;shadePad.height=h}z.setTransform(1,0,0,1,0,0);z.clearRect(0,0,w,h);z.setTransform(k,0,0,k,150*k,190*k);hero(z,e,t);
  z.setTransform(1,0,0,1,0,0);z.globalCompositeOperation='source-in';const f=z.createLinearGradient(0,0,0,h);f.addColorStop(0,rim);f.addColorStop(.3,c);f.addColorStop(1,c);z.fillStyle=f;z.fillRect(0,0,w,h);z.globalCompositeOperation='source-over';q.drawImage(shadePad,0,0,w,h,-150,-190,300,230)}
const swordLook=o=>({r:'sword',c:me.c,vx:0,vy:0,f:1,g:true,seed:1,...o});

/* ----- 처음 열릴 때의 짧은 장면. 준비 화면이나 큰 나무에서 한 번만, 혼자 봐요. 이야기 틀(story.js)을 그대로 써요 ----- */
const penBack=()=>{g.globalAlpha=1;g.globalCompositeOperation='source-over'}; // 이펙트가 바꿔 둔 붓을 되돌려요
const showAt=(x,y,z,f)=>{penBack();g.save();g.translate(x,y);g.scale(z,z);f();g.restore();penBack()};
TALES.sword=[
  /* 새벽빛을 등지고 걸어오는 그림자 */
  {s:'큰 등불 여덟이 모두 켜진 밤, 숲 끝에서 누군가 걸어옵니다.',go(t,w){dusk(w,.8);const x=w*.5-110+(calm?70:Math.min(t,3.6)*30),y=512,k=clamp(t*.7,0,1);
    g.save();g.globalCompositeOperation='lighter';shine(g,'#ff9c3c',w*.5,y-60,420,.34*k);shine(g,'#ffd98a',w*.5,y-90,230,.5*k);g.restore();fxDraw('shaft',SUNC,0,w*.5,y-230,420,560,.34*k,0,1);motes(t*.4,3,{n:16,x:w*.5,y,w:380,h:300,c:SUNC,a:k});
    showAt(x,y,2.2,()=>shadowHero(g,swordLook({gw:7,vx:calm?0:110,walk:t*5.5}),t))}},
  /* 빛의 검이 꽂히며 모습이 드러나요 */
  {s:'가장 깊은 밤에 홀로 새벽을 지키던 대검입니다.',go(t,w){dusk(w,.76);const x=w*.5,y=512,u=clamp((t-.7)/.28,0,1),q=clamp((t-.98)/.8,0,1);
    fxDraw('shaft',SUNC,0,x,y-250,u<1?150:460,580,(u<1?.5:.34)*clamp(t*2,0,1),0,1);if(u>=1){runeAt('sword',SUNC,x,y+2,250,t*.3,.7);pool(SUNC,x,y,420,.6)}
    if(u>0)skyAt(x,y,1.2,u,Math.min(1,u*2)*(1-.45*q),t);if(q>0&&q<1){fxDraw('wave',SUNC,q,x,y,900*snap(q),130*snap(q),1-q,0,1);fxDraw('burst',SUNC,q,x,y-60,560,420,.9*fadeOut(q,.2),.3,1)}
    showAt(x,y,2.2,()=>u<1?shadowHero(g,swordLook({gw:7}),t):hero(g,swordLook({gw:7}),t));motes(t*.5,2,{n:12,x,y,w:260,h:330,c:SUNC,a:u})}},
  /* 처음 만났을 때와 다 자란 뒤 */
  {s:()=>`이제 ${JOBS.sword.n}${josa(JOBS.sword.n)}고를 수 있습니다.`,go(t,w){dusk(w,.6);const x=w*.5,y=512,k=clamp(t*1.6,0,1);runeAt('sword',SUNC,x+50,y+2,240,t*.3,.7);pool(SUNC,x+20,y,460,.6);fxDraw('shaft',SUNC,0,x+50,y-230,420,560,.36,0,1);motes(t*.6,2,{n:14,x,y,w:280,h:330,c:SUNC});
    penBack();g.globalAlpha=k;for(const[X,z,n]of[[-190,1.6,0],[70,2.2,7]]){g.save();g.translate(x+X,y);g.scale(z,z);hero(g,swordLook({gw:n}),t);g.restore()}penBack()}}];
const openDue=()=>!window.__notale&&!cnt('t_sword')&&swordOpen();
const seenOpen=()=>{save.n.t_sword=1;keep()};
/* 준비 화면이 열릴 때(opening.js의 chooseHero) */
function openShow(back){if(!openDue()||tale)return false;seenOpen();const s=$('start');s.hidden=true;playTale('sword',()=>{if(back)s.hidden=false;back?.();chime(5,.7)});return true}
/* 큰 나무에서 결과 창을 닫은 뒤 */
$('endGo').addEventListener('click',()=>{if(camp()&&me.in)openShow(()=>{$('start').hidden=true;toast('메뉴의 직업·방 바꾸기에서 선택할 수 있습니다')})});
