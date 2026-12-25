// 느린 기기 자동 조절(js/main.js의 easeUp)과 속도 보기 주소: node test/ease.js  브라우저 없이 1초
const stage=require('./stage');let bad=0;const ok=(n,v)=>{if(!v)bad++;console.log(v?'OK':'FAIL',n)};
/* 기기 흉내: job=명령에 드는 초, fill=원래 크기로 칠하는 초, cap=한 장의 가장 짧은 초 */
const play=(w,{job,fill,cap=1/60},sec,log=[])=>{for(let t=0;t<sec;){const[q,k]=w.run('[quality,trim]'),j=job*(1-.2*k),a=Math.max(cap,j+fill*q*q*(k>1?.8:1));t+=a;w.run(`easeUp(${a},${j})`);if(log.at(-1)?.join()!==[q,k].join())log.push([q,k])}return[...w.run('[quality,trim]'),log]};
const make=o=>stage(o);
{const w=make(),[q,k]=play(w,{job:.004,fill:.006},60);ok('빠른 기기는 그대로',q===1&&k===0)}
{const w=make(),[q,k]=play(w,{job:.005,fill:.04},30);ok(`칠하기가 느린 기기는 작게 (크기 ${q} 장식 -${k})`,q<1);const[a,b]=play(w,{job:.004,fill:.006},400);ok('넉넉해지면 원래대로',a===1&&b===0)}
{const w=make(),[q,k]=play(w,{job:.03,fill:.004},30);ok(`명령이 느린 기기는 장식부터 (크기 ${q} 장식 -${k})`,k>0)}
{const w=make(),[q,k]=play(w,{job:.004,fill:.006,cap:1/30},120);ok('절전 모드의 초당 30장은 그대로',q===1&&k===0)}
{const w=make(),[,,L]=play(w,{job:.006,fill:.026},600);ok(`겨우 버티는 기기에서 자꾸 오르내리지 않음 (10분에 ${L.length}번)`,L.length<14)}
{const w=make();let n=0;for(let i=0;i<600;i++)w.run(`easeUp(${i%100===50?.4:1/60},.005)`)&&n++;ok('방을 여는 한 번의 멈춤에는 그대로',w.run('quality===1&&trim===0'))}
for(const[h,want]of[['#ab3de-perf','#ab3de'],['#perf',''],['#perfs','#perfs'],['#ab3de','#ab3de']]){const S={removeItem(){}},w=make({hash:h,session:S});ok(`주소 ${h} → ${want||'없음'}`,w.env.location.hash===want&&(S.dbs_perf==='1')===/perf$/.test(h))}
{const S={removeItem(){},dbs_perf:'1'},w=make({session:S});w.join({});w.go(3);const b=w.doc.getElementById('perf');ok('속도 보기 글: '+(b?.textContent||'없음').split('\n')[0],!!b&&!w.errs.length);if(w.errs[0])console.log(w.errs[0])}
process.exit(bad?1:0);
