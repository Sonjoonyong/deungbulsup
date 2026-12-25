/* ===== 싸움: 스킬 하나하나가 하는 일 =====
   내가 준 피해는 내 화면에서, 내가 맞거나 회복하는 것도 내 화면에서 정해요. 그래서 멀리 있어도 억울하지 않아요. */
const tasks=[],shots=[],fx=[],nums=[],fields=[];let quake=0;
/* 지금 누가 얼마나 자란 기술을 쓰는 중인지 {e, tier}. 그림이 친구 것을 옅게, 자란 기술을 깊게 그리려고 봐요(js/art-fx.js) */
let fxCtx=null;const fxAs=(c,fn)=>{const b=fxCtx;fxCtx=c;try{fn()}finally{fxCtx=b}};
const soon=(s,fn)=>{const c=fxCtx;tasks.push([now()+s,c?()=>fxAs(c,fn):fn])};
for(const L of[fx,fields,shots])L.push=(...a)=>{if(fxCtx)for(const s of a){s.who??=fxCtx.e;s.tier??=fxCtx.tier}return Array.prototype.push.apply(L,a)};
const pop=(x,y,s,c,big)=>{if(swarm()&&isNaN(s)&&nums.some(z=>z.s===s&&now()-z.t0<1.2))return;nums.push({x:x+(Math.random()-.5)*56,y:y-(nums.length%3)*14,s:String(s),c,big,t0:now()});if(nums.length>(swarm()?18:40))nums.shift()};
const G={x:2420,life:1,mine:0,by:new Map(),n:0,ga:null,act:null,next:0,stun:0,taunt:null,hit:-9,dead:0};
const dolls=[{x:1250,hit:-9},{x:1090,hit:-9}];
const golemHp=()=>Math.max(0,RULE.golemHp-G.mine-[...G.by.values()].reduce((a,b)=>a+b,0));
const fighters=()=>me.in?[me,...allies()]:allies(), mineL=()=>me.in?(bot?[me,bot]:[me]):[];
const near=(x,y,r,fn)=>{for(const e of mineL())if(!e.down&&Math.hypot(e.x-x,e.y-y)<r)fn(e)};
const ring=(x,y,r,c,d=.55,w=5)=>fx.push({k:'ring',x,y,r,c,d,w,t0:now()});
const foes=()=>{const a=camp()?dolls.map(d=>({d,x:d.x,y:ground(d.x),w:26,h:92})):[];if(camp()&&!G.dead)a.push({d:G,x:G.x,y:ground(G.x),w:62,h:150});for(const q of mobs)if(!q.dead&&!q.hid&&!PROP2[q.k]?.calm)a.push({d:q,x:q.x,y:q.y,w:q.w,h:q.h});return a};

const charge=(e,n)=>{if(e&&(e===me||e===bot))e.ult=Math.min(100,(e.ult||0)+n*Math.min(STACK.ult,teamUlt()+.2*bl(e,'wick')+.5*bl(e,'oDry')+(omen('moon')?.5:0)+quizUlt(e)-1))};
const inDome=e=>fields.some(q=>q.dome&&now()<q.till&&Math.hypot(e.x-q.x,e.y-q.y)<q.dome);
function heal(e,n,quiet){if(e.down||dim2(e))return;n*=mend2(e)*(1-.3*bl(e,'oDry'));const v=Math.min(n,maxHp(e)-e.hp);if(e===me&&n>0)mixHeal(e,Math.max(0,v),n-Math.max(0,v));if(n>v&&bl(e,'xRoot')&&!camp()){const s=e.shT>now()?e.sh:0;if(s<50){e.sh=Math.min(50,s+n-Math.max(0,v));e.shT=now()+12}}if(e===me&&v>0)tally.heal+=v;if(v<=0)return;e.hp+=v;if(!quiet&&v>=1){pop(e.x,e.y-158,'+'+Math.round(v),'#b9f29a');burst(e.x,e.y-40,'#b9f29a',5);if(e===me)chime(3,.6)}}
function hurt(e,n,q,drip){ // q=때린 적, drip=머무는 동안 거듭 닿는 피해라서 딱 맞게 피하기로 셈하지 않아요
  if(e.down)return;if((e.inv||0)>now()){if(!drip)justDodge(e,n,q);return}
  if(inDome(e)){pop(e.x,e.y-158,'무적','#ffe2a0');return}
  n*=shake2(e,q);charge(e,n*ULT.hurt);const raw=n/(e.evoK||1),k0=(lack('tank')?.82:1)*(1-aidK())*(1+rough('dmg'))*mild(q)*(1+.1*bl(e,'oHurry'));
  if(e.r==='guard'&&e.g&&Math.abs(e.vx)<20)n*=.6;
  if((e.armor||0)>now()){e.kept=(e.kept||0)+n*.7;n*=.3}
  if((e.ripo||0)>now()&&!(now()-(e.ripoT||0)<.3)){e.ripoT=now();ring(e.x,e.y-36,175,'#ffd569',.35,8);strike(true,e,e.x,e.y-36,175,e.ripoN,1)}
  if(lack('tank'))n*=.82;n=teamHurt(n)*(1-aidK())*(1+rough('dmg'))*mild(q);
n*=(1+.1*bl(e,'oHurry'))*(1-.18*bl(e,'oHeavy'));if(bl(e,'oAlone'))e.sh=0;
  if(bl(e,'hearth')&&cosy(e))n*=1-.09*bl(e,'hearth');
  n*=(1-.1*bl(e,'bark'))*quizSoft(e);if(reso(e,'덩굴')&&e.hp<maxHp(e)*.5)n*=.7;n=Math.max(n,raw*k0*STACK.guard);if(e===me&&me.fury)n*=1+me.fury*.6;
  if(bl(e,'thorn')&&q&&!q.dead)for(const z of alive())if(z===q||Math.hypot(z.x-e.x,z.y-e.y)<120)harm(z,18*bl(e,'thorn')*(bl(e,'xThorn')?2:1),'#b9f29a');
  if(bl(e,'xThorn')&&q&&!q.dead&&now()-q.bindAt>5){q.bindAt=now();bindMob(q,1,true)}
  if(e.r==='stone')e.rage=true;
  n=mixTake(e,pwTake(e,relTake(e,n,drip)));
  if(e.sh>0&&e.shT>now()){const a=Math.min(e.sh,n);e.sh-=a;n-=a;if(e===me)force(a);if(a>=1)pop(e.x,e.y-176,'막음 '+Math.round(a),'#7fdcff')}
  if(bl(e,'yShell')&&n>=1&&Math.random()<LUCKY.shell[bl(e,'yShell')-1]){n=0;e.inv=Math.max(e.inv||0,now()+.35);pop(e.x,e.y-158,'빗나감','#ffd24a',1)}
  n=Math.round(Math.min(n,maxHp(e)*cap2(e,q)));if(!drip)n=sear2(e,n,q);e.hurtT=now(); // 한 방에 6할 넘게는 닳지 않아요
  if(n>0&&e===me){force(n);mixHurt(e,n)}
  if(n>0){e.hp-=n;pop(e.x,e.y-158,'-'+n,'#ff9477',1);burst(e.x,e.y-36,'#ff9477',8);if(q||n>=12)e.inv=Math.max(e.inv||0,now()+(n>maxHp(e)*.25?.8:.35));if(e===me){if(q||n>=12)dareHit();tally.hitHere=1;quake=.35;me.acted=1;sfx('hurt')}}
  if(e.hp<=0&&bl(e,'last')&&e.saved!==R.ep+1){e.saved=R.ep+1;e.hp=1;e.inv=now()+2;pop(e.x,e.y-176,'마지막 불씨','#ffd569',1);ring(e.x,e.y-34,120,'#ffd569',.6,7)}
  if(e.hp<=0&&!teamSave(e)&&!pwHold(e)){if(e===me){tally.downs++;sfx('down')}e.hp=0;fellHere(e);e.fellN++;e.down=camp()?RULE.getUp:downTime();e.spare=false;if(e===me&&!camp()){if(quizRise(e)){e.spare=true;e.down=3}else if(tally.spare<gift('spare')){tally.spare++;e.spare=true;e.down=3}}e.sh=0;e.an=null;e.dash=0;e.slam=0;e.armor=e.cheer=e.mark=e.bloom=e.chorus=0;e.rage=false;e.hide=e.ripo=0;if(tough2())fall2(e);else if(e===me)toast('쓰러졌습니다! 아군이 곁에 오면 부활이 빨라집니다')}
}
/* 많이 겹친 힘은 top을 넘는 만큼을 절반만 쳐요 */
const bend=(k,top)=>k>top?top+(k-top)*.5:k;
/* 준 피해로 회복: 1초에 최대 체력의 STACK.feast까지 */
function sup(e,n){const t=now(),top=maxHp(e)*STACK.feast;e.supN=Math.max(0,(e.supN||0)-(t-(e.supT||0))*top);e.supT=t;n=Math.min(n,top-e.supN);if(n>0){e.supN+=n;heal(e,n,1)}}
/* 함께 때리기: 1.5초 안에 다른 아군도 때린 적은 피해를 15% 더 받아요 */
function joined(m,e){const t=now(),w=m.who??={};w[e.u]=t;const duo=Object.keys(w).some(u=>u!==e.u&&t-w[u]<1.5);if(duo&&!(t-m.duoAt<6)){m.duoAt=t;if(e===me)pop(m.x,m.y-m.h-34,'함께 공격','#97fadf')}return duo}
function wound(q,n,e,big,ult,from=e.x){if(q.d.dead)return;const T=tough(q.d);if(!T){q.d.hit=now();if(q.d.k==='bell'){q.d.mine+=1;struck(q.d,e===me,big);if(e===me)me.acted=1}else pop(q.x,q.y-q.h-26,'막힘','#c3dcd6');return}n*=T;if(!ult)charge(e,n*ULT.hit);
  const m=q.d,mob='by'in m&&m!==G,dizzy=m.stun>now(),duo=mob&&joined(m,e),fifth=reso(e,'공격')&&(e.hits=(e.hits|0)+1)%5===0,block=mob&&MOBS[m.k].shield&&!ult&&now()>m.stun&&!(m.act?.on)&&(from-m.x)*m.f>0,lucky=Math.random()<.1*bl(e,'crit');
  n*=relHit(e,q.d,ult,from);
  /* 피해를 늘리는 것은 두 묶음으로 나눠 묶음 안에서는 더하고 묶음끼리만 곱해요. 모두 곱하면 몇 개만 겹쳐도 열 배가 넘어요
     own=내가 고른 힘(축복, 선물, 맹세, 유물, 길, 융합), team=함께 만든 때(응원, 표식, 함께 공격, 큰 등불, 기절과 무력화) */
  const own=Math.max(.3,1+.15*bl(e,'edge')+giftDmg(e)+oathPow(e)+(e===me?me.fury||0:0)+quizBy(e,'pow')-1+luckHit(e)-1+relAdd(e,m,from)+(mob?pwAdd(e,m)+mixAdd(e,m,ult):0)+(bl(e,'xRun')&&Math.abs(e.vx)>60?.25:0)),
    team=1+(cheerOn(e)?.3:0)+((m.prey||0)>now()?.25:0)+(starred(e)?.25:0)+(duo?duoK()-1:0)+(mob?teamHit()-1:0)+(mob&&m.burn&&reso(e,'불꽃')?.2:0)+((e.star||0)>now()?.6:0)+(lack('dealer')?.2:0)+(dizzy?.3+.18*bl(e,'gap'):0);
  const sneak=!ult&&((e.hide||0)>now()||now()-(e.hideHit||-9)<.03);if(sneak){if(e.hide)e.hideHit=now();e.hide=0;n*=e.hideN;big=1}
  n=Math.round(n*bend(bend(own,STACK.own)*team,STACK.all)*quizBy(e,'weak')*(1+aidK())*(lucky&&fifth?3:lucky||fifth?2:1)*(block?.25:1)*(mob&&isT(m,2)?.65:1)*(mob&&warded(m)?.5:1)*(mob?ward2(m,e,from):1)*(.94+Math.random()*.12));if(lucky||fifth)big=1;if(block)pop(q.x+m.f*30,q.y-q.h-26,'막힘','#c3dcd6');
  if(mob){m.awake=true;if(bl(e,'burn'))m.burn={till:now()+3,tick:m.burn?.tick||now()+.5,n:5*bl(e,'burn')};
    if(big&&bl(e,'bind')&&now()-m.bindAt>5){m.bindAt=now();bindMob(m,bl(e,'bind')>1?1.6:1,true)}
    if(bl(e,'xWick')&&!ult&&n<60)charge(e,.8);
    if(bl(e,'spark')&&(Math.random()<(e.r==='sword'?.5:.25)||lucky&&bl(e,'xStorm'))){const L=alive().filter(z=>z!==m&&Math.hypot(z.x-m.x,z.y-m.y)<300).slice(0,bl(e,'spark')+1);for(const z of L){fx.push({k:'bolt',x:q.x,y:q.y-q.h/2,X:z.x,Y:z.y-z.h/2,d:.3,t0:now()});harm(z,bl(e,'xStorm')?40:20,'#7fdcff')}}}
  if(bl(e,'feast')&&mob)sup(e,n*.09);tally.dmg+=n;q.d.hit=now();pop(q.x,q.y-q.h-4,n,big?'#ffd569':'#ffffff',big);burst(q.x+(e.x<q.x?-1:1)*q.w*.6,q.y-q.h*.5,big?'#ffd569':'#eafff4',big?12:6);struck(m,e===me,big,block);if(e===me&&big)chime(4,.25);if(mob)jolt(m,from,nudge(e,n));if(e===me&&big&&!ult)quake=Math.max(quake,.1);if(big)fx.push({k:'hit',x:q.x+(from<q.x?-1:1)*q.w*.4,y:q.y-q.h*.5,a:Math.random()*3,d:.2,t0:now()});if('mine'in m){m.mine+=Math.round(n*frail(m));if(e===me)me.acted=1}if(mob){pwHit(e,m,ult);mixHit(e,m,ult)}}
function swing(e,n,reach,back,big,ult){let c=0;const a=e.x-(e.f>0?back:reach),b=e.x+(e.f>0?reach:back);for(const q of foes())if(q.x+q.w>a&&q.x-q.w<b&&q.y>e.y-110&&q.y-q.h<e.y+12){wound(q,n,e,big,ult);c++}return c}
const shoot=(e,f,o)=>shots.push({x:e.x+f*24,y:e.y-38,vx:0,vy:0,g:0,r:8,life:1.6,f,e,seen:new Set(),...o});
const slash=(e,f,c,big,kind=0)=>fx.push({k:'slash',e,f,c,big,kind,d:kind===3?.28:.2,t0:now()});

/* DO[직업][번호](누가, 내 것인지, x, y, 방향, 덧붙임). 0=기본 공격, 1과 2=액티브, 3=패시브가 터질 때, 4=궁극기 */
const ULTS={
  guard:(e,o,x,y)=>{y=floorAt(x,y);fields.push({dome:240,x,y,t0:now(),till:now()+6,tick:0});ring(x,y-30,300,'#ffe2a0',.7,9)},
  stone:(e,o,x,y,f,a,then)=>plunge(e,o,x,y,{hop:860,at:.93,deep:1,hit:.93,z:1.15},(X,Y)=>{crackAt(X,Y,360,1);crackAt(X,Y,190,.7);ring(X,Y-20,380,'#ffd569',.6,11);
    slamHit(o,e,X,Y,360,120,1,1);slamStun(X,Y,360,3);lure(e,X,360);if(Math.abs(me.x-X)<700)quake=.7;then?.(X,Y)}),
  hunter:(e,o,x,y,f,a)=>{const c=a||x+f*300;ring(c,ground(c)-6,170,'#ffe2a0',.6,6);for(let i=0;i<16;i++)after(e,.35+i*.13,()=>{const X=c+((i*7)%16-7.5)*13;shots.push({k:'star',x:X-90,y:ground(X)-620,vx:128,vy:900,g:0,r:16,life:1.4,f:1,e,own:o,n:19,seen:new Set(),big:1})})},
  shade:(e,o,x,y)=>{fx.push({k:'moon',x,y,d:1.4,t0:now()});if(o)e.inv=now()+1.4;for(let i=0;i<8;i++)after(e,.18+i*.13,()=>{const L=foes().filter(q=>Math.abs(q.x-x)<430);for(const q of L){fx.push({k:'cut',x:q.x,y:q.y-q.h*.5,a:i*2.3+.4,d:.3,t0:now()});if(o)wound(q,20,e,i%2,1);else q.d.hit=now()}if(!L.length)fx.push({k:'cut',x:x+Math.cos(i*2.4)*110,y:y-50+Math.sin(i*2.4)*40,a:i*2.3,d:.3,t0:now()})})},
  herb:(e,o,x,y)=>{y=floorAt(x,y);fx.push({k:'tree',x,y,d:2.2,t0:now()});ring(x,y-30,520,'#b9f29a',1,8);for(const q of mineL())if(Math.hypot(q.x-x,q.y-y)<700){if(q.down){q.down=0;q.hp=1;q.inv=now()+1.5;if(q===me){me.acted=1;toast(`${e===me?'나':e.name}의 세계수로 부활!`)}}heal(q,60);q.bloom=now()+8}},
  bard:(e,o,x,y)=>{for(let i=0;i<4;i++)after(e,i*.2,()=>ring(e.x,e.y-36,520,['#9fe8ff','#ffe2a0','#b9f29a','#d0acff'][i],.8,6));for(const c of['#ffd569','#9fe8ff'])fx.push({k:'notes',x,y,c,d:1.7,t0:now()});near(x,y,700,q=>{q.chorus=now()+10;pop(q.x,q.y-158,'쿨타임 단축','#ffd569')})}};
const after=(e,s,fn)=>soon(s,()=>{if(!e.down)fn()}); // 그 사이 쓰러졌으면 취소
/* 기본 공격의 덧붙임(a)은 연속기의 몇 번째인지(1부터). 값은 jobs.js의 a.c에 있어요. 마지막 한 번이 닿으면 화면이 아주 살짝 울려요 */
const landed=(e,a,hit)=>{if(hit&&e===me&&chainEnd(e.r,a))quake=Math.max(quake,.08)};
/* 여진: 찍은 자리에서 두 번 더 */
const aftershock=(e,o,x,y,l)=>{if(l)for(const s of[.43,.83])after(e,s,()=>{crackAt(x,y,220);slamHit(o,e,x,y,220,9+7*l,1)})};
const DO={
  guard:[(e,o,x,y,f,a)=>{const[n,,,at]=chainOf('guard',a);after(e,at,()=>{const w=bl(e,'gBash');slash(e,f,'#a9ecd9',w?112:70,a);if(o)landed(e,a,swing(e,n*(1+.4*w),84+50*w,6))})},
    (e,o,x,y,f,l)=>{ring(x,y-34,230,'#7fdcff');near(x,y,230,a=>{a.sh=45+20*num(l,0,3);a.shT=now()+6;pop(a.x,a.y-158,'보호막','#7fdcff')})},
    (e,o,x,y)=>{ring(x,y-40,300,'#ffd569',.5,8);lure(e,x,480);const l=bl(e,'gRoar');if(o&&l)for(const q of alive())if(Math.abs(q.x-x)<300)harm(q,30*l,'#ffd569')}],
  stone:[(e,o,x,y,f,a)=>{const[n,,,at]=chainOf('stone',a),end=chainEnd('stone',a);after(e,at,()=>{const big=o&&e.rage;if(end||big)bodyCrack(e.x+f*62,e.y-4,54,.4);if(o){e.rage=false;swing(e,big?n*(2+bl(e,'sRage')):n,100,16,big);if(e===me)quake=Math.max(quake,end?.2:.1)}})},
    (e,o,x,y)=>plunge(e,o,x,y,{hop:430,hit:.42},(X,Y)=>{crackAt(X,Y,200,.7);ring(X,Y-10,210,'#ffd569',.4,8);slamHit(o,e,X,Y,200,26,1);slamStun(X,Y,210,1.5);lure(e,X,210);if(Math.abs(me.x-X)<500)quake=.4;aftershock(e,o,X,Y,bl(e,'sAfter'))}),
    e=>{e.armor=now()+4;const l=bl(e,'sBoil');if(l)for(let i=1;i<5;i++)after(e,i-.2,()=>{ring(e.x,e.y-34,120,'#ffc46b',.4,5);for(const q of alive())if(Math.hypot(q.x-e.x,q.y-e.y)<140+q.w)harm(q,14*l,'#ffc46b')});ring(e.x,e.y-34,90,'#c3dcd6',.4)}],
  hunter:[(e,o,x,y,f,a)=>{const[n,,,at]=chainOf('hunter',a),end=chainEnd('hunter',a);after(e,at,()=>{for(let i=0;i<=bl(e,'hTwin');i++)shoot(e,f,{k:'arrow',vx:f*((end?1020:900)-i*60),vy:(end?-30:-40)-i*70,g:end?170:200,own:o,n:i?7:n,pierce:bl(e,'hPierce'),glow:end&&!i?1:0,then:i?null:()=>landed(e,a,1)})})},
    (e,o,x,y,f)=>after(e,.15,()=>{for(const v of[-250,-95,45])shoot(e,f,{k:'arrow',vx:f*860,vy:v,g:260,own:o,n:13})}),
    (e,o,x,y,f)=>{fx.push({k:'charge',e,f,d:.42,t0:now()});after(e,.42,()=>{shoot(e,f,{k:'beam',vx:f*1350,r:20,own:o,n:56,pierce:1,life:.9,big:1});if(e===me)quake=.2})}],
  shade:[(e,o,x,y,f,a)=>{const[n,,,at]=chainOf('shade',a);after(e,at,()=>{const big=a===3;slash(e,f,big?'#ffd569':'#d0acff',big?86:68,a);if(o&&swing(e,n,big?88:78,8,big)&&big&&bl(e,'aDrain'))heal(e,4*bl(e,'aDrain'))})},
    (e,o,x,y,f)=>{fx.push({k:'trail',e,x,y,X:x,d:.42,t0:now()});if(o){e.f=f;e.dash=.21;e.inv=now()+.32;after(e,.21,()=>swing(e,24,40,Math.abs(e.x-x)+20,1))}},
    (e,o)=>{for(let i=0;i<5;i++)after(e,.06+i*.1,()=>{fx.push({k:'spin',e,a:i*1.3,d:.26,t0:now()});const w=bl(e,'aMoon');if(o)swing(e,11*(1+.35*w),114+35*w,114+35*w)})}],
  herb:[(e,o,x,y,f,a)=>{const[n,,,at]=chainOf('herb',a),end=chainEnd('herb',a);after(e,at,()=>{for(const i of bl(e,'bSeed')?[0,-1,1]:[0])shoot(e,f,{k:'seed',vx:f*(470+i*130),vy:-330-i*30,g:1150,r:12,own:o,n:i?6:n,glow:end&&!i?1:0,then:()=>landed(e,a,!i),on:end&&!i?(q,s)=>fx.push({k:'seedbloom',x:s.x,y:s.y,d:.5,t0:now()}):null})})},
    (e,o,x,y,f,l)=>{l=num(l,0,3);y=floorAt(x,y);fields.push({x,y,t0:now(),till:now()+5+2*l,tick:now(),sting:o?l:0,e});ring(x,y-10,140,'#9fe8ff',.5)},
    (e,o,x,y,f,a)=>{const[A,l]=String(a||'').split('*');a=A;const z=fighters().find(q=>q.u===a)||e;fx.push({k:'vine',e,z,d:.6,t0:now()});after(e,.18,()=>{for(const q of mineL())if(q.u===a){heal(q,40);if(+l){q.sh=Math.max(q.shT>now()?q.sh:0,25*clamp(+l,0,3));q.shT=now()+6}}})}],
  bard:[(e,o,x,y,f,a)=>{const[n,,,at]=chainOf('bard',a);after(e,at,()=>shoot(e,f,{k:'note',vx:f*560,r:30,own:o,n,step:clamp(a|0,1,3),life:.6*(1+.4*bl(e,'cEcho')),pierce:bl(e,'cEcho'),then:()=>{landed(e,a,1);cast(e,3)}}))},
    (e,o,x,y)=>{for(let i=0;i<3;i++)after(e,i*.14,()=>ring(e.x,e.y-36,300,'#b9f29a',.6,4));fx.push({k:'notes',x,y,c:'#b9f29a',d:1.1,t0:now()});after(e,.15,()=>{near(x,y,300,a=>heal(a,28));const l=bl(e,'cRing');if(o&&l)for(const q of alive())if(Math.hypot(q.x-x,q.y-y)<330)harm(q,24*l,'#9fe8ff')})},
    (e,o,x,y,f,l)=>{ring(x,y-36,300,'#ffd569',.6,7);fx.push({k:'notes',x,y,c:'#ffd569',d:1.1,t0:now()});near(x,y,300,a=>{a.cheer=now()+6+3*num(l,0,3);pop(a.x,a.y-158,'공격력 증가','#ffd569')})},
    (e,o,x,y)=>{fx.push({k:'notes',x,y,c:'#9fe8ff',d:.7,t0:now(),few:1});near(x,y,260,a=>heal(a,3))}]};
for(const k in ULTS)DO[k][4]=ULTS[k];
const infoOf=(r,id,v)=>id===4?{...JOBS[r].u,...formOf(r,4,v)}:id?formOf(r,id,v)||JOBS[r].s[id-1]:JOBS[r].a;
function perform(e,id,x,y,f,own,arg){ // 번호의 십의 자리는 변형
  const v=id/10|0;id%=10;const F=formOf(e.r,id,v),w=F?(e,o,x,y,f,a)=>{const[t,l]=String(a||'0*0').split('*');F.go(e,o,x,y,f,1+.3*num(+l,0,3),+t,num(+l,0,3),t)}:DO[e.r]?.[id];if(!w)return;if(!id)arg=clamp(arg|0,1,chainMax(e.r));if(id!==3)e.an={id,t0:now(),d:id?infoOf(e.r,id,v).an:chainOf(e.r,arg)[2],s:id?0:arg};if(id===4)fx.push({k:'title',e,s:infoOf(e.r,4,v).n,d:1.5,t0:now()});w(e,own,x,y,f,arg);voice(e,id,v,arg);if(id===4)linkUlt(e,own);relUse(e,id,own);pwUse(e,id,own);if(own)mixUse(e,id)}
/* 기본 공격 한 번 뒤에 쉬는 시간. 앞의 것은 빨리 이어지고 마지막 뒤에 숨을 골라요. 축복으로 빨라질수록 고르게 퍼져서, 너무 짧은 사이에 몰려 '적중하면' 붙는 효과를 놓치지 않아요 */
const chainRest=(e,s,haste)=>JOBS[e.r].a.cd/haste*(1+(chainOf(e.r,s)[1]-1)*clamp(2-haste,0,1));
function cast(e,id){ // 내가 쓰거나 연습 친구가 쓸 때. 0 공격, 1·2 액티브, 3 패시브, 4 궁극기
  if(e.down||miniPlay())return false;const t=now(),v=vr(e,id),F=formOf(e.r,id,v);let arg=0;if(id<3){if(t<e.cd[id])return false;
    if(!id){arg=e.heave||(e.combo=t-e.cd[0]>CHAIN_REST?1:(e.combo||0)%JOBS[e.r].a.c.length+1);e.cd[0]=t+chainRest(e,arg,1+.15*bl(e,'haste')+.3*bl(e,'oBlood'))}
    else e.cd[id]=t+infoOf(e.r,id,v).cd*(e===me&&me.vr[id]===0?.8:1)*Math.max(STACK.cool,quizCd(e)*(1-.1*bl(e,'clear'))*(1-.15*bl(e,'oHurry')));if(id&&JOBS[e.r].t==='healer')charge(e,ULT.heal);if(id&&bl(e,'oBlood')&&!camp()&&!e.echo){const n=Math.min(e.hp-1,6*bl(e,'oBlood'));if(n>0){e.hp-=n;pop(e.x,e.y-158,'-'+Math.round(n),'#ff6b5c')}}}
  if(id===4){if((e.ult||0)<100)return false;e.ult=0}
  if(id===2&&e.r==='herb')arg=fighters().filter(q=>!q.down&&Math.hypot(q.x-e.x,q.y-e.y)<460).sort((a,b)=>a.hp/maxHp(a)-b.hp/maxHp(b))[0]?.u||e.u;
  if(e===me||e===bot){if(id===1&&e.r==='guard')arg=bl(e,'gWall');if(id===1&&e.r==='herb')arg=bl(e,'bBloom');if(id===2&&e.r==='bard')arg=bl(e,'cBeat');if(id===1&&e.r==='sword')arg=bl(e,'tCleave');if(id===2&&e.r==='herb'&&bl(e,'bCare'))arg+='*'+bl(e,'bCare')}
  if(F)arg=`${F.aim?.(e)||0}*${bl(e,F.link)}`;
  if(F?.k==='두 번'&&!e.echo){if(e.twice>t)e.twice=0;else{const back=e.cd[1];e.twice=t+1.6;e.cd[1]=t+.24;soon(1.6,()=>{if(e.twice){e.twice=0;e.cd[1]=back}})}}
  if((id===1||id===2)&&reso(e,'바람')&&Math.random()<.2){e.cd[id]=now()+.3;if(id===1)e.twice=0;if(e.re)e.re[id]=null;pop(e.x,e.y-176,'한 번 더!','#7fdcff',1)}
  if(id===4&&reso(e,'직업'))e.ult=25;if(id===4&&bl(e,'yFlame')&&Math.random()<LUCKY.flame[bl(e,'yFlame')-1]){e.ult=60;pop(e.x,e.y-176,'불꽃이 남았습니다','#ffd24a',1)}
  const x=Math.round(e.x),y=Math.round(e.y);
  if(id===4&&e.r==='hunter'){const q=foes().filter(q=>(q.x-e.x)*e.f>-40&&Math.abs(q.x-e.x)<640).sort((a,b)=>b.w-a.w||Math.abs(a.x-e.x)-Math.abs(b.x-e.x))[0];arg=Math.round(q?q.x:clamp(e.x+e.f*300,90,W-90))}
  if(id===4&&e.r==='sword'&&!F)arg=swordAim(e);
  if(e===me){S.cs=[...S.cs,[++S.csN,id+v*10,x,y,e.f,arg]].slice(-6);me.acted=1;if(id===4)[0,2,3,5].forEach((n,i)=>soon(i*.09,()=>chime(n,.9)))}
  if((id===1||id===2)&&bl(e,'echo')&&!e.echo&&(e.casts=(e.casts|0)+1)%2===0)soon(.7,()=>{if(e.down)return;const c=e.cd[id];e.cd[id]=0;e.echo=1;cast(e,id);e.echo=0;e.cd[id]=c;pop(e.x,e.y-176,'메아리','#ffe98a',1)});
  perform(e,id+v*10,x,y,e.f,true,arg);if(!e.echo&&(id===1||id===2))linkCast(e);return true}

