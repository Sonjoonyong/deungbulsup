// 여섯 명이 실제 멀티로 함께 싸우는 동안 한 사람에게 들리는 소리를 받아 적어요: node crowd.js [저장할 파일] [방] [번째] [초]
// 받아 적은 것은 LOG=파일 node sound.js crowd 로 다시 연주해서 재요. '밀림'은 음악이 제때 못 나온 횟수예요
process.env.SOUND=1;const[,,file='/tmp/dbs-sound/crowd.json',kind='boss',d='12',sec='22']=process.argv,fs=require('fs'),pilot=require('./pilot');
require('./party')().then(async({b,P,join,all,w})=>{
  await Promise.all([0,1,2,3,4,5].map(i=>w(i*350).then(()=>join(i))));await w(2500);
  for(const[i,p]of P.entries())await p.evaluate(i=>{draw=()=>{};me.mh=extraHp();if(i)setMute(true);else setMute(false);setInterval(()=>{if(me.hp<maxHp(me)*.3||me.down){me.down=0;me.hp=maxHp(me)}if((me.ult|0)<100&&Math.random()<.004)me.ult=100},50)},i);
  await all(()=>{leads()&&enterRoom([R.ep+1,77,0,'camp',6,0,3],true)});await w(700);
  await P[0].evaluate(()=>{window.__c={t0:0,sfx:[],mood:[]};const p=mixer?.constructor.prototype||Mixer.prototype,o=p.play,r=Band.prototype.run;
    p.play=function(k,S,q){if(__c.t0){const[id,i,W]=k.split('/'),{v=1,rate=1,pan=0,off=0,pri}=q;__c.sfx.push({k,id,i:+i,w:+W,t:this.c.currentTime-__c.t0,o:{v,rate,pan,off,pri}})}return o.call(this,k,S,q)};
    Band.prototype.run=function(u,st){if(__c.t0)__c.mood.push([this.m.c.currentTime-__c.t0,{...st}]);return r.call(this,u,st)}});
  await all(new Function(`if(leads()){R.d=${+d-1};goRoom('${kind}')}`));await w(3200);for(const p of P){await p.evaluate(pilot,.8);await p.evaluate(()=>{setInterval(()=>__pilot(),16)})}
  await P[0].evaluate(()=>{__c.t0=ac.currentTime;tune&&(tune.late=0)});await w(sec*1000);
  const r=await P[0].evaluate(()=>({...__c,sec:ac.currentTime-__c.t0,song:tune?.name,late:tune?.late|0,room:R.k+R.d,n:R.n,state:ac.state,mobs:alive().length}));fs.mkdirSync(require('path').dirname(file),{recursive:true});fs.writeFileSync(file,JSON.stringify(r));
  const c={};for(const e of r.sfx)c[e.id]=(c[e.id]|0)+1;console.log(r.room,'인원',r.n,'소리',r.state,'곡',r.song,'받아 적은 시간',r.sec.toFixed(1),'효과음',r.sfx.length,'밀림',r.late,JSON.stringify(c),'heat',[...new Set(r.mood.map(m=>m[1].heat))].join());await b.close();process.exit()});
