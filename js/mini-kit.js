/* ===== 뒤쪽 세 지역 미니게임(거울 빛, 썰매, 별 밟기)이 함께 쓰는 것 =====
   틀(js/mini.js)과 그림(js/art-mini.js) 위에 세 놀이에만 필요한 고리를 더해요. 다른 놀이에는 아무 일도 하지 않아요.
     q.pos(base,at,m)       어디까지 왔는지를 시간 말고 다른 것(푼 방의 수)으로 정할 때
     q.pilot(e,k,실력,dt)   자동 플레이가 스스로 누를 때
     q.rider(e,n,t,lights)  사람을 다르게 그릴 때(썰매)
     q.news(m), q.hear(v,m) 놀이마다 나눌 것(거울이 돈 횟수, 밟힌 별). 소식 mg=[방, 때의 번호, 값]
     q.back=[제목, 다시 할 때, 건너뛸 때]  되돌아갈 때의 말 */
SLOW.push('mg');
{const M=matePart,H=hearWho,P=miniPos,B=miniPress,D=miniHero,E=enterPhase;
  matePart=light=>{const o=M(light),v=miniHere()&&!R.clear&&mini.q.news?.(mini);if(v)o.mg=[mini.ep,mini.seq,v];return o};matePart.cr=M.cr;
  hearWho=(o,p)=>{H(o,p);const z=p.mg;if(Array.isArray(z)&&z!==o.mgRaw&&miniHere()&&!R.clear&&z[0]===R.ep&&z[1]===mini.seq&&mini.q.hear){o.mgRaw=z;mini.q.hear(z[2],mini)}};
  miniPos=(q,base,at,m)=>q.pos?q.pos(base,at,m):P(q,base,at,m);
  miniPress=(e,k,skill,dt)=>{if(!mini.q.pilot)return B(e,k,skill,dt);k.l=k.r=k.j=k.d=0;k.jp=false;if(mini.ph===1)mini.q.pilot(e,k,skill,dt)};
  miniHero=(e,n,t,lights,o)=>mini.q.rider?mini.q.rider(e,n,t,lights):D(e,n,t,lights,o);
  enterPhase=()=>{E();const b=mini.q.back;if(b&&mini.ph===2)title(b[0],b[mini.tries>MINI.skip?2:1],1700)}}
/* 때(seq)가 바뀌면 나눈 것을 처음으로 */
const mgFresh=(m,f)=>{if(m.mgSeq!==m.seq){m.mgSeq=m.seq;f(m)}};
/* 놀이판 좌표로 그리기: f(빛 놓기) */
const onBoard=(lights,f)=>{g.save();g.translate(W/2,-500);f((x,y,r,c,a)=>lights.push([W/2+x,y-500,r,c,a]));g.restore()};
const putAt=(a,x,y,s=1)=>g.drawImage(a.c,x-a.ax*s,y-a.ay*s,a.w*s,a.h*s),onView=(X,w)=>X>MV.x0-w&&X<MV.x1+w;
/* 땅에서 보이는 앞뒤의 덮임: 0=안 보임, 1=다 덮임 */
const bdFlood=m=>m.ph===0?clamp((m.at-.25)/(MINI.swap-.25),0,1):m.ph===3?1-clamp((m.at-MINI.land)/(MINI.out-MINI.land-.25),0,1):0;
/* 올 것을 알리는 화면 끝의 가는 표시. f=1이면 오른쪽, -1이면 왼쪽을 가리켜요 */
const bdArrow=(x,y,u,t,f=1)=>miniEdgeRed(()=>{for(const o of[0,11]){g.moveTo(x+o*f,y-10);g.lineTo(x+(10+o)*f,y);g.lineTo(x+o*f,y+10)}},(.35+.65*clamp(u,0,1))*(calm?1:.75+.25*Math.sin(t*16)),2);
/* 저마다 조금 다른 자리로 가게 하는 숫자 */
const mgNo=e=>[...(e.u||(e===bot?'b':uid))].reduce((a,c)=>a*31+c.charCodeAt(0)|0,7)>>>0;
/* 물결치는 땅을 지역의 방과 같은 붓(SOILS)으로 구워요. 물결은 len마다 되풀이돼서 이음매가 없어요. waves=[높이,바퀴,시작] 둘 */
function bdSoil(z,n,waves,seed){const len=CH*n,k=PX,q=[...waves[0],...waves[1]];
  const make=i=>{const L0=land,W0=W,c=mk(CH*k,(GT+GD)*k),p=c.getContext('2d'),x0=len*20+i*CH;p.scale(k,k);p.translate(-x0,GT);p.lineCap=p.lineJoin='round';W=1e6;land={...L0,camp:false,seed,zone:z,q:[q[0],len/(TAU*q[1]),q[2],q[3],len/(TAU*q[4]),q[5]]};try{SOILS[z](p,x0,z,seed+i)}finally{land=L0;W=W0}return c};
  return{len,pics:Array(n).fill(null),at(i){return this.pics[i]??=make(i)},one(){const i=this.pics.indexOf(null);if(i<0)return 0;this.at(i);return 1},free(){this.pics.forEach(freeArt)},
    /* s0~s1을 가로 s-D에, 땅의 가운데 높이가 0이 되게 그려요 */
    draw(D,s0,s1){for(let s=s0;s<s1-.5;){const u=((s%len)+len)%len,i=Math.min(n-1,Math.floor(u/CH)),o=u-i*CH,w=Math.min(CH-o,s1-s),c=this.at(i);g.drawImage(c,o*k,0,Math.max(1,w*k),c.height,s-D,-GT,w+1.2,GT+GD);s+=Math.max(.5,w)}}}}
