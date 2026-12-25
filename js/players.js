/* ===== 나, 연습 친구, 다른 사람 ===== */
const uid='u'+Math.random().toString(36).slice(2,9);
const body=(x,o)=>({x,y:ground(x),vx:0,vy:0,f:1,g:true,walk:0,coy:0,buf:0,dj:false,seed:Math.random()*9,hp:JOBS[o.r].hp,mh:0,sh:0,shT:0,cd:[0,0,0],down:0,hurtT:-99,...o});
const me=body(TX-330+Math.random()*180,{u:uid,name:'',r:'hunter',c:1,in:false});
let bot=null;
const S={say:null,cs:[],csN:0,others:new Map()};
// 직업을 바꾸는 중인 친구(away)는 숲에 서 있지 않은 것으로 봐요
const allies=()=>{const a=[...S.others.values()].filter(o=>o.r&&!o.away&&(o.ep??R.ep)===R.ep);if(bot)a.push(bot);return a};
const maxHp=e=>Math.max(30,JOBS[e.r].hp+(e.mh||0));
const cheerOn=e=>(e.cheer||0)>now(),pace=e=>(JOBS[e.r]?.spd??1)*(cheerOn(e)?1.2:1)*(omen('rush')?1.1:1)*(chilled(e)?.72:1)*tread2(e)*((e.held||0)>now()?.08:1)*slowLoad(e)*mire(e)*(e.chg?HEAVE.slow:1)*(e===me||e===bot?1+.1*(me.bl.fox||0)-.1*(me.bl.oHeavy||0):1+(e.sp||0)/100);

function step(e,k,dt){ // 걷기, 점프, 발판
  if(miniPlay())return miniStep(e,k,dt); // 미니게임에서는 놀이마다 다르게 움직여요
  const acc=(e.g?2600:1900)*slick(e)*grip2(e),want=(k.r?1:0)-(k.l?1:0);
  e.vx+=clamp(want*RULE.speed*pace(e)-e.vx,-acc*dt,acc*dt);if(want&&!(e.dash>0))e.f=want;
  e.coy=e.g?.1:e.coy-dt;e.buf=k.jp?.12:e.buf-dt;k.jp=false;
  if(e.buf>0){if(e.coy>0){e.vy=-RULE.jump*(omen('wind')?1.14:1);e.g=false;e.coy=0;e.buf=0;e.dj=0;e.hop=1;e.acted=1;if(e===me)hopSound(1)}
    else if((e.dj|0)<(e.r==='hunter'?1:0)+bl(e,'plume')){e.vy=-RULE.jump*.92;e.hop=1;e.dj=(e.dj|0)+1;e.buf=0;e.acted=1;if(!e.ghost)burst(e.x,e.y,COLORS[e.c],9)}}
  if(!k.j&&e.vy<-260&&e.hop)e.vy+=2600*dt;
  e.vy=Math.min(e.vy+RULE.gravity*lift()*light2(e)*dt,1150);
  if(e.dash>0){e.dash-=dt;e.vx=(e.df||e.f)*(e.dash>0?1150:RULE.speed);if(e.dash<=0)e.df=0;e.vy=0}
  const oy=e.y,fell=e.vy;e.x=clamp(e.x+e.vx*dt,70,W-70);e.y+=e.vy*dt;const wasG=e.g;e.g=false;
  const gy=ground(e.x);if(e.y>=gy||(wasG&&e.vy>=0&&gy-e.y<14&&!e.on)){e.y=gy;e.vy=0;e.g=true;e.on=null}
  if(e.vy>=0&&!k.d&&!((e.deep||0)>now()))for(const p of plats)if(Math.abs(e.x-p.x)<p.w/2+6&&oy<=p.y+2&&e.y>=p.y){
    if(p.k==='m'&&(e.dive||0)>now()){if(!e.ghost)p.sq=1;continue} // 내리꽂을 때는 버섯을 누르고 지나가요
    if(p.k==='m'){e.y=p.y;e.vy=-1010;e.hop=0;e.dj=0;if(!e.ghost)p.sq=1;if(e===me)sound('boing')}else{e.y=p.y;e.vy=0;e.g=true;e.on=p}break}
  if(!e.g)e.on=null;
  if(e===me&&e.g&&!wasG&&fell>380)hopSound(0);
  relMove(e,oy,(e.dive||0)>now()?Math.min(fell,e.fall):fell,wasG,k); // 내리꽂은 빠르기로 '떨어지는 별 신발'이 세지지 않게, 그냥 떨어졌을 때로 봐요
  e.walk+=Math.abs(e.vx)*dt*.052;
}

