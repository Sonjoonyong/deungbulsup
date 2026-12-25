// 하던 판에서 직업을 바꾸거나, 이야기를 보는 사이에 판이 시작될 때
const ok=(s,v,x='')=>{console.log(v?'OK  ':'FAIL',s,v?'':JSON.stringify(x));if(!v)process.exitCode=1};
const swap=async(p,r)=>{await p.evaluate(()=>document.querySelector('#swap').click());await p.waitForTimeout(250);await p.evaluate(r=>{document.querySelector(`[data-r=${r}]`).click();document.querySelector('#card').requestSubmit()},r);await p.waitForTimeout(500)};
require('./page.js')(async p=>{const go=(k,d,s=5)=>p.evaluate(([k,d,s])=>{tale=null;R.d=d-1;R.seed=s;goRoom(k);me.picks=0;me.vr={1:0,2:0}},[k,d,s]),w=ms=>p.waitForTimeout(ms);
  await p.evaluate(()=>{if(tale)stopTale()});
  await go('rest',3);await w(2200);await p.evaluate(()=>{me.picks=0;askBless();bot=null;window.__solo=1;me.hp=maxHp(me)/2});await swap(p,'hunter');
  let q=await p.evaluate(()=>({deals:me.deals,hidden:$('bless').hidden,title:$('zone').textContent,hp:me.hp/maxHp(me)}));
  ok('쉼터에서 직업을 바꿔도 고르는 창이 다시 떠요',q.deals&&!q.hidden,q);ok('방 안에서는 "큰 나무" 제목이 안 떠요',!/^큰 나무/.test(q.title),q);ok('직업을 바꿔도 체력 비율은 그대로',Math.abs(q.hp-.5)<.12,q);
  await go('hunt',5);await w(300);await p.evaluate(()=>{me.picks=1;me.offer=['aMoon','edge','crit']});await swap(p,'guard');
  q=await p.evaluate(()=>me.offer);ok('앞 직업의 축복이 남지 않아요',!q?.includes('aMoon'),q);
  await p.evaluate(()=>{me.inv=0;for(let i=0;i<4;i++){me.inv=0;hurt(me,999)}});await swap(p,'stone');q=await p.evaluate(()=>[me.down,me.hp]);ok('쓰러진 채 바꾸면 쓰러진 그대로',q[0]>0&&q[1]===0,q);
  /* 끝 이야기를 보는 사이에 친구들이 먼저 떠났을 때 */
  await p.evaluate(()=>{me.down=0;goRoom('camp',1)});await w(300);await p.evaluate(()=>{$('end').hidden=true;save.n.t_end=0;endTale(()=>0);tale.done=null;stopTale();save.n.t_end=0;finish(2,12)});await w(300);
  await p.evaluate(()=>goRoom('hunt'));await w(500);q=await p.evaluate(()=>[!!tale,$('end').hidden]);ok('새 판이 시작되면 지난 결과가 화면을 덮지 않아요',!q[0]&&q[1],q);
  await p.evaluate(()=>goRoom('camp',1));await w(300);await p.evaluate(()=>{save.n.t_pro=0;firstTale()});await w(200);await p.evaluate(()=>goRoom('hunt'));await w(500);q=await p.evaluate(()=>$('zone').textContent);ok('처음 이야기를 보다 끌려가면 방 제목이 보여요',!/^큰 나무/.test(q),q);
  /* 두 번 걷기의 쿨타임 */
  await swap(p,'shade');q=await p.evaluate(async()=>{const z=ms=>new Promise(r=>setTimeout(r,ms));me.vr={1:1,2:0};me.bl={aChain:1};me.cd=[0,0,0];cast(me,1);const m=spawn('moss',me.x+200);m.mine=9999;m.next=1e9;await z(300);const a=me.cd[1]-now();await z(1600);return[a,me.cd[1]-now()]});ok('이어지는 그림자로 돌아온 돌진이 다시 막히지 않아요',q[0]<=0&&q[1]<=0,q);
  /* 체력을 바친 친구의 최대 체력 */
  q=await p.evaluate(()=>{const m={...core(),u:'uabc1234',r:'hunter',name:'벗',mh:-20,lf:118,q:1,rn:tellRoom()};hear(m);const o=S.others.get('uabc1234');const v=[o.hp,maxHp(o)];S.others.clear();return v});ok('체력을 바친 친구의 체력 바가 맞아요',q[0]===q[1],q);
  /* 갈라진 정예의 조각 */
  q=await p.evaluate(()=>{const z=spawn('thorn',900,2),a=addMob(900,'thorn',900,2),b=addMob(901,'thorn',900,0);return[z.max,a.max,Math.round(b.max*.7)]});ok('갈라진 조각의 체력이 모두에게 같아요',q[0]===q[1]&&Math.abs(q[0]-q[2])<2,q);
},{r:'hunter',save:{n:{run:3}}});
