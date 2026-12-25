// 끊긴 친구가 돌아오는 시간: node drop.js [몇 번씩=3]. 실제 속도로 넷이서 방장이나 친구의 연결을 끊고, 모두가 서로 보일 때까지를 재요
// RELAY=both면 실제 게임처럼 우회로도 켜고, 없으면 직접 연결만으로 재요
const each=+(process.argv[2]||3),N=4;
require('./party')().then(async({P,join,all,w})=>{
  const f1=v=>(v/1000).toFixed(1),look=()=>all(()=>({u:uid,o:[...S.others.keys()],l:leads(),h:NET.role==='host',ep:R.ep,n:R.n}));
  const whole=L=>L.every(z=>z.o.length===N-1)&&L.filter(z=>z.l).length===1&&new Set(L.map(z=>z.ep)).size===1;
  const till=async max=>{const t=Date.now();let good=0,split=0,alone=0,was=t;for(;;){const L=await look(),T=Date.now();if(whole(L)){good||=T;if(T-good>1500)return{back:good-t,split,alone}}else{good=0;if(L.filter(z=>z.l).length>1)split+=T-was;if(L.some(z=>!z.o.length))alone+=T-was}was=T;if(T-t>max)return{back:Infinity,split,alone};await w(100)}};
  for(let i=0;i<N;i++){await join(i);await w(500)}let r=await till(40000);console.log('처음 모이기',f1(r.back)+'초');
  const kinds={'방장 끊김':[1,'cut'],'친구 끊김':[0,'cut'],'방장 새로 열기':[1,'reload'],'친구 새로 열기':[0,'reload'],'방장 9초 멈춤':[1,'sleep']};let bad=0;
  for(const[name,[host,how]]of Object.entries(kinds)){const B=[],S2=[],A=[];for(let k=0;k<each;k++){const L=await look(),i=Math.max(0,L.findIndex(z=>z.h===!!host));
      if(how==='cut')await P[i].evaluate(()=>{NET.peer?.destroy()});else if(how==='sleep')await P[i].evaluate(()=>{const e=performance.now()+9000;while(performance.now()<e);});else{await P[i].context().close();await join(i)}
      r=await till(45000);B.push(r.back);S2.push(r.split);A.push(r.alone);if(r.back===Infinity)bad++;await w(1500)}
    console.log(name,'| 모두 다시 보임',B.map(f1).join(' '),'초 | 길잡이가 둘',S2.map(f1).join(' '),'| 혼자 남음',A.map(f1).join(' '))}
  console.log(bad?bad+'번 못 돌아옴':'모두 돌아옴');process.exit(bad?1:0)});
