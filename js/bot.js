/* 혼자일 때만 나오는 연습 친구: 내 직업에 부족한 역할로 와요 */
const bk={l:0,r:0,j:0,jp:0,d:0};
function runBot(dt){
  const real=[...S.others.values()].some(o=>o.r);
  if(real||!me.in||window.__solo){if(bot&&real)toast('친구가 합류해 연습 친구가 자리를 비켰습니다');bot=null;return}
  if(!bot)bot=body(clamp(me.x+120,80,W-80),{u:'ub'+uid.slice(2),name:'연습 친구',r:{tank:'bard',dealer:'herb',healer:'stone'}[JOBS[me.r].t],c:(me.c+3)%6}),bot.mh=me.mh,bot.hp=maxHp(bot);
  if(miniPlay()){miniBot(dt);return}
  const b=bot,t=now(),tank=b.r==='stone',T=prey2(targets()).filter(q=>!PROP2[q.k]?.calm&&Math.abs(me.x-q.x)<640).sort((a,c)=>Math.abs(a.x-b.x)-Math.abs(c.x-b.x))[0],g=!!T,d=!g&&camp()&&dolls.find(q=>Math.abs(me.x-q.x)<260),fallen=me.down>0,q=fallen?null:g?T:d,reach=tank?70:210;
  bk.l=bk.r=0;bk.d=(b.slam||0)>t?1:0;bk.jp=false;bk.j=b.vy<0?1:0;
  if(!b.down){
    const gx=q?q.x+(b.x<q.x?-1:1)*(reach+(g?46:20)):me.x-(fallen?0:me.f*112),m=gx-b.x,gap=q?16:34;bk.l=m<-gap?1:0;bk.r=m>gap?1:0;
    if(R.k==='twin'&&!R.clear&&!fallen){const L=twinX().filter((x,i)=>R.lit[i]<1),x=L.find(x=>!atLamp(me,x))??L[0];if(x!==undefined){const D=x-b.x;bk.l=D<-60?1:0;bk.r=D>60?1:0;if(tank&&T&&Math.abs(T.x-x)<110&&Math.abs(T.x-b.x)>60){bk.l=T.x<b.x?1:0;bk.r=T.x>b.x?1:0}else if(q&&Math.abs(D)<=60&&Math.abs(q.x-b.x)<reach+q.w){b.f=q.x>b.x?1:-1;cast(b,0);if(tank)cast(b,1)}}}
   
    if(q&&!bk.l&&!bk.r&&!hold2(b)){b.f=q.x>b.x?1:-1;cast(b,0);if(tank&&g){cast(b,1);if(T.act)cast(b,2)}}
    if(!tank){const low=Math.min(me.down?1:me.hp/maxHp(me),b.hp/maxHp(b));if(low<.72)cast(b,b.r==='herb'?2:1);if(b.r==='herb'&&low<.55)cast(b,1);if(b.r==='bard'&&g)cast(b,2)}
    if((b.ult||0)>=100&&g&&(tank?Math.abs(b.x-T.x)<200:b.r==='herb'?me.down||me.hp/maxHp(me)<.6:true))cast(b,4);
    const A=T?.act;if(A&&!b.root&&(A.k==='eclipse'||A.k==='clouds')){let go=null;if(A.k==='eclipse'){const[u,v]=[moonX(A,0),moonX(A,1)];go=Math.abs(u-b.x)<Math.abs(v-b.x)?u:v}else for(let i=0;i<4;i++)if(Math.abs(cloudX(A,i)-b.x)<100)go=cloudX(A,i)+(b.x<cloudX(A,i)?-104:104);if(go!==null){bk.l=go<b.x-20?1:0;bk.r=go>b.x+20?1:0}}
    if(b.g&&T?.act&&/roots|spikes|nova|dash|charge|swoop|roll/.test(T.act.k)&&Math.random()<dt*2.2){bk.jp=true;bk.j=1}
    {const w=turnWish(b);if(w&&(w.now||!g||Math.abs(T.x-b.x)>reach)){bk.l=w.go<b.x-20?1:0;bk.r=w.go>b.x+20?1:0;if(w.hit&&!bk.l&&!bk.r){b.f=w.hit.x>b.x?1:-1;cast(b,0)}}}
    if(R.k==='nook'&&b.g&&nookWish(b)?.jump){bk.jp=true;bk.j=1}
    {const x=coalWish(b);if(x!==null){bk.l=x<b.x?1:0;bk.r=x>b.x?1:0}}
    {const z=lastDodge(b,.3);if(z.duck)bk.jp=false;if(z.go!==null){bk.l=z.go<b.x-14?1:0;bk.r=z.go>b.x+14?1:0}if(z.jump&&b.g&&Math.random()<dt*14){bk.jp=true;bk.j=1}}
    {const x=R.clear?null:blueWish(b,240);if(x!==null&&!T?.act){bk.l=x<b.x-14?1:0;bk.r=x>b.x+14?1:0}}
    if(b.g&&!q&&(bk.l||bk.r)&&Math.random()<dt*.35){bk.jp=true;bk.j=1}}
  if(g&&!b.down){const i=evoCue(b);if(i&&Math.random()<dt*14)cast(b,i)}
  step(b,bk,dt);
}

