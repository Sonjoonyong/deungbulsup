// 새 보스의 공격마다 예고가 위험한 순간에 맞춰 나는지, 공격 소리가 제때 나는지: node beats.js [보스,보스]. 보스 하나에 1분쯤
process.env.SOUND=1;const only=process.argv[2]?.split(',')||['angler','knight','spider','bear','moth'];
require('./page.js')(async p=>{let bad=0;const w=ms=>p.waitForTimeout(ms);
  await p.evaluate(()=>{window.__notale=1;setMute(false);stopTale();draw=()=>{};window.__s=[];const o=Mixer.prototype.play;Mixer.prototype.play=function(k,S,q){const r=o.call(this,k,S,q);if(r)__s.push([S.id,now(),q?.off||0]);return r};setInterval(()=>{me.inv=now()+1;me.hp=maxHp(me);me.down=0;if(bot)bot.down=0},50)});await w(2500);
  for(const k of only){if(!await p.evaluate(k=>MOBS[k]&&!!SFX['enter_'+k],k)){console.log('     아직 없는 보스',k);continue}
    await p.evaluate(k=>{const z={angler:4,knight:5,spider:6,bear:7,moth:8}[k];BOSSES[z]=[k];R.seed=77;R.d=LONG.indexOf(z)*PER+7;goRoom('boss');think=()=>{};crumble=()=>{}},k);await w(3200);
    for(const half of[0,1])for(const a of await p.evaluate(k=>[...MOBS[k].acts],k)){
      const T=await p.evaluate(([k,a,half])=>{const q=mobs.find(z=>z.k===k);q.mine=half?q.max*.55:0;q.stage=2;q.sig='';q.act=null;q.stun=0;q.hid=false;q.x=W/2;q.y=ground(q.x);me.x=W/2-330;me.y=ground(me.x);__s.length=0;mobDo(q,a,me.x,me.y,3);q.next=now()+99;window.__a=q.act;return ACT[a].d},[k,a,half]);
      await w(120);const X=await p.evaluate(([k,a])=>{const q=mobs.find(z=>z.k===k);window.__want=[];const g=()=>{for(const b of TOLL[a]?.(q,__a)||[])if(!__want.some(z=>z[0]===b[0]&&z[1]===b[1]))__want.push(b.slice(0,3))};g();window.__g=setInterval(g,40);return[OWNCUE.has(a),ACT[a].w,hitSfx(a),SWAP[k]?.[hitSfx(a)]]},[k,a]);
      let last=0;for(let t=0;t<T*1000+300;t+=200){await w(200);if(!await p.evaluate(k=>!!mobs.find(z=>z.k===k)?.act,k)){last=t;break}}
      const G=await p.evaluate(()=>{clearInterval(__g);return{s:__s.map(([k,t,o])=>[k,+(t-__a.t0-o).toFixed(2)]),want:__want,end:now()-__a.t0}}),cue=['jump','move','gather','stay','freeze'],E=[];
      if(!X[0]&&!G.s.some(q=>cue.includes(q[0])&&Math.abs(q[1])<.1))E.push('처음 예고');
      for(const[t,c,len]of G.want)if(t<G.end-.2&&!G.s.some(q=>q[0]===c&&Math.abs(q[1]-(t-len))<.12))E.push(`${t.toFixed(2)}초 ${c}`);
      if(X[2]&&!G.s.some(q=>(q[0]===X[2]||q[0]===X[3])&&Math.abs(q[1]-X[1])<.15))E.push('공격 '+X[2]);
      if(['tide','snow'].includes(a)&&!G.s.some(q=>q[0]==='hopcue'))E.push('뛰어요');if(a==='lamps'&&G.s.filter(q=>q[0]==='lampnote').length!==8)E.push('초롱 여덟');
      if(E.length)bad++;console.log(E.length?'FAIL':'OK  ',k,a,half?'절반 아래':'처음',E.join(', '),E.length||process.env.ALL?JSON.stringify(G):'')}
    const m=await p.evaluate(()=>[...mixer.bufs.values()].reduce((a,b)=>a+b.length*4/1e6,0));if(m>=22)bad++;console.log(m<22?'OK  ':'FAIL',k,'소리 메모리',m.toFixed(1)+'MB')}
  console.log(bad?bad+'개 실패':'모두 통과')});
