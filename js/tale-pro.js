/* ===== 처음 이야기: 등불이 어떻게 사라졌고, 우리가 왜 떠나는지 =====
   우리는 큰 나무에서 일을 배우던 꼬마 등불지기예요. 보스는 모두 우리를 가르치던 등불지기라서, 물리치는 것이 아니라 깨우러 가는 길이에요. */
/* 등불지기가 등불 곁에 선 자리. 처음 세 컷이 같은 자리에서 이어져요 */
const PROSET=(t,o={})=>{stand1(-222,1,o.on??1,t);kids(268,t,{n:3,s:.92,gap:74,f:-1,...o.crew});keep1('oldroot',42,t,{f:o.f??-1,s:.96,lit:o.lit??.75,...o.keep})};
TALES.pro=[
  {s:'깊은 숲의 밤은 아주 캄캄해요. 그래서 커다란 등불 여덟 개가 밤새 길을 밝혀 줬어요.',d:7,cue:[[.8,'lit',.5],[1.7,'lit',.45],[2.6,'lit',.4],[3.5,'lit',.4]],go(t,w){vista(t,w,{cam:[[0,-70,-60,1.3],[7,30,0,1.04]],on:i=>span(t,.5+i*.42,1.2+i*.42),amb:tone('#566a80','#a9b8c4',span(t,.4,4))})}},
  {s:'등불마다 등불지기가 한 명씩 살면서 불을 돌봤어요. 우리는 그 곁에서 일을 배우는 꼬마 등불지기였고요.',d:7.5,go(t,w){shot(t,w,{z:1,cam:[[0,-160,faceY(200,2),2],[3.2,-60,-10,1.3],[7.5,24,0,1.12]],amb:'#7d8f8c',back:{ox:120},main(){PROSET(t)},glowing(){sparkLine(-160,-190,-30,-270,(t*.16)%1,t,{n:10,w:60,h:90,s:.7})}})}},
  {s:'그러던 어느 밤, 커다란 그림자 하나가 등불을 찾아왔어요.',d:6.5,cue:[[.5,'dim',.6],[1.6,'thump',.5],[2.7,'thump',.6]],go(t,w){const u=span(t,.4,4.4);shot(t,w,{z:1,cam:[[0,24,0,1.12],[6.5,-110,0,1.02]],amb:tone('#7d8f8c','#33424e',u),back:{ox:120,ray:1-u},
      mid(){shade(-400+40*u,14,200+170*u,t,{a:u,eye:span(t,2.6,3.2)*1.1,look:.5})},main(){PROSET(t,{on:1-.45*u+(calm?0:.12*Math.sin(t*17)*u),lit:.5-.2*u,crew:{f:-1}})}})}},
  {s:'겁이 난 등불지기들은 불을 빼앗길까 봐, 등불을 품속 깊이 숨겨 버렸어요.',d:6.5,cue:[[1.1,'inhale',.6],[2.9,'fuse',.6]],go(t,w){const u=span(t,1.2,3),v=span(t,3,5.4),[hx,hy]=CHEST.oldroot;shot(t,w,{z:1,cam:[[0,-90,0,1.2],[6.5,30,faceY(150,1.75),1.75]],amb:tone('#4a5a62','#1a242e',v),back:{ox:120,ray:0,fog:.7},
      mid(){shade(-385,14,370,t,{a:1-.6*v,eye:1-v,look:.5})},
      main(){stand1(-222,1,-1,t);keep1('oldroot',42,t,{f:-1,s:.96,act:'slam',p:.25+.55*u*(1-.5*v),lit:.3+.5*u-.6*v,dark:.55*v});const e=u*u*(3-2*u),x=lerp(-222+HOOK[0],42+hx,e),y=lerp(HOOK[1]+6,hy-64,e)-70*Math.sin(e*Math.PI);if(v<1)great(x,y,lerp(.92,.34,e),1-.75*v,t,{rot:.5*Math.sin(e*Math.PI)});lamp1(42+hx,hy,90,'#ff9a3c',.7*u*(1-.5*v))},
      glowing(){if(u>0)sparkLine(-160,-190,42+hx,hy,clamp((t-1)/2.4,0,1),t,{n:22,h:90});shine(g,'#ff9a3c',42+hx,hy,60+20*wob(t,4),.55*u*(1-.4*v))}})}},
  {s:'등불 여덟 개가 하나둘 사라지자, 숲은 온통 어둠에 잠겼어요.',d:6.5,cue:[[.7,'ember_stop',.5],[1.6,'ember_stop',.5],[2.5,'ember_stop',.5],[3.4,'ember_stop',.5],[4.3,'dim',.7]],go(t,w){vista(t,w,{cam:[[0,30,0,1.04],[6.5,-20,-10,1.2]],on:i=>1-span(t,.4+i*.46,1+i*.46),amb:tone('#a9b8c4','#27323f',span(t,.6,4.6)),over(){dusk(w,.25*span(t,3,5))}})}},
  {s:'불을 혼자 끌어안은 등불지기들도 어둠에 물들어, 우리조차 알아보지 못하게 됐어요.',d:7,cue:[[.9,'heart',.7],[2.1,'heart',.8],[3.3,'enter_oldroot',.5]],go(t,w){const u=span(t,.6,2.2);shot(t,w,{z:1,cam:[[0,16,faceY(128,1.8),1.8],[7,18,faceY(122,2.3),2.3]],amb:tone('#141b26','#2a2230',u),back:{ox:120,ray:0,fog:.5},edge:1,
      main(){keep1('oldroot',18,t,{f:-1,s:1.02,act:t>1?'slam':'',p:.55+.05*wob(t,2),lit:.22,lc:'#ff6a4a',dark:.18});lamp1(18+CHEST.oldroot[0],CHEST.oldroot[1],120,'#ff6a3a',.5+.25*wob(t,3.4))},
      glowing(){const y=-122;for(const k of[-1,1])shine(g,'#ff4a34',18+k*23-3,y,30+4*wob(t,3.4),.75*u);shine(g,'#ff7a3c',18+CHEST.oldroot[0],CHEST.oldroot[1],44+10*wob(t,3.4),.6)},near:{top:0}})}},
  {s:'큰 나무에 남은 건 우리들과, 마지막 불씨 하나뿐이었어요.',d:6.5,cue:[[.6,'lit',.6],[1.3,'chime',2]],go(t,w){const u=span(t,.6,2.6);shot(t,w,{z:0,cam:[[0,0,0,2.1],[6.5,0,-26,1.12]],amb:tone('#0f1a24','#33464e',u),back:{orb:0,ray:.35,fog:.6},
      mid(){g.drawImage(treeArt,-480,-856,960,900)},main(){kids(-122,t,{n:3,s:1.05,f:1,gap:70});const L=CREW().slice(3);L.forEach((q,i)=>{const X=74+i*72;g.save();g.translate(X,i%2?0:4);g.scale(-1.05,1.05);hero(g,{seed:i+5,vx:0,vy:0,f:1,g:true,walk:0,...q},t);g.restore();lamp1(X,-52,110,COLORS[q.c],.55)});
        g.save();g.translate(0,2);g.scale(.62,.62);put2(pitArt);g.restore();flame1(0,-6,44*u,t);lamp1(0,-26,(280+10*wob(t,6))*u,'#ffb85e',u);lamp1(0,-190,260,'#ffc270',.35*u)},
      glowing(){shine(g,'#ff9c30',0,-22,110*u,.6*u);sparkLine(0,-30,0,-250,(t*.2)%1,t,{n:12,w:70,h:20,s:.6})}})}},
  {s:'이제 우리가 갈 차례예요. 등불지기들을 깨우고, 숨겨진 등불 여덟 개를 되찾아 와요!',d:7,cue:[[.2,'gate',.5],[1.2,'chime',0],[1.6,'chime',2],[2,'chime',4]],go(t,w){shot(t,w,{z:1,cam:[[0,-150,0,1.22],[7,30,0,1]],amb:'#3f5660',back:{ox:-260,ray:.7,fog:1.2},
      mid(){const a=span(t,4.4,5.2);if(a>0)shade(-430+16*t,14,300,t,{a:.85*a,eye:a,look:.6})},main(){kids(-150+t*34,t,{walk:1,s:1.2,gap:70})},near:{ox:200}})}}];
