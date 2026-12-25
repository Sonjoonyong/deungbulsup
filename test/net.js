const N=+(process.argv[2]||2);
require('./party')().then(async({b,P,join,all,w,snap,cmp})=>{
for(let i=0;i<N;i++){await join(i);await w(400)}await w(3500);await cmp('camp');
await all(()=>{me.x=TX;me.y=ground(TX);window.__auto=setInterval(()=>{me.inv=now()+9;const T=alive().sort((a,b)=>Math.abs(a.x-me.x)-Math.abs(b.x-me.x))[0];K.a=K.l=K.r=0;if(T){const D=T.x-me.x;if(Math.abs(D)>60)K[D>0?'r':'l']=1;else me.f=D>0?1:-1;if(Math.abs(D)<300)K.a=1;if(Math.random()<.05)cast(me,1+(Math.random()*2|0))}else if(R.clear){while(me.picks>0){if(!me.offer)me.offer=offer();takeBless(0)}const g=R.gates.at(-1);if(g){if(Math.abs(g.x-me.x)>30)K[g.x>me.x?'r':'l']=1}}},50)});
await w(3600);if(process.env.ROOM){await Promise.all(P.map(p=>p.evaluate(k=>{if(leads()){R.d=1;goRoom(k)}},process.env.ROOM)));await w(3000);if(process.env.ROOM==='glow')for(let i=0;i<P.length;i++)await P[i].evaluate(i=>{setInterval(()=>{const j=R.flies.findIndex((q,j)=>!(R.fire>>j&1)&&j%6===i);if(j>=0){me.x=R.flies[j][0];me.y=R.flies[j][1]+34;me.vy=0}},700)},i)}if(process.env.BOSS){const[d,alt]=process.env.BOSS.split(',').map(Number);await Promise.all(P.map(p=>p.evaluate(([d,alt])=>{if(leads()){R.d=d-1;R.seed=(R.seed&~14)|(alt?14:0);goRoom('boss')}},[d,alt])));await w(3000)}await cmp('hunt start');for(let i=0;i<4;i++){await w(2500);await cmp('fight')}
// 길잡이 나가기
const L=await snap(),li=L.findIndex(q=>q.lead);console.log('leader leaves:',li);await P[li].close();P[li]=null;for(let i=0;i<4;i++){await w(2500);await cmp('after leave')}
if(process.argv[3]){await join(li);await w(6000);await cmp('rejoin');await P[li].evaluate(()=>{window.__auto=1})}
for(let i=0;i<8;i++){await w(5000);await cmp('later');if(process.argv[4])console.log(JSON.stringify(await all(()=>[Math.round(me.x),Math.round(me.y),me.down,me.f,K.a,K.l,K.r,W,mobs.filter(q=>!q.dead).slice(0,3).map(q=>[q.k,q.x|0,q.y|0,q.awake,mobHp(q)])])))}
console.log(JSON.stringify(await all(()=>[me.bl,tally.kills,Math.round(tally.dmg),me.picks])));
await b.close();process.exit()});
