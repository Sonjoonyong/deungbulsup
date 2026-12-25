/* ===== 틈틈이 굽기 =====
   켜질 때 큰 그림을 한꺼번에 그리면 첫 화면이 그만큼 늦게 떠요. 인트로가 도는 동안 한 장에 조금씩 그려요.
     bakeSoon(0,일)  0=타이틀 숲, 1=직업 고르기의 그림, 2=숲에 들어간 뒤에 쓰는 그림. 일은 함수이고, function*이면 yield에서 쉬어 가요
     bakeUp(k)       k까지 남은 것을 지금 다 그려요. 그 그림을 쓰는 화면으로 넘어가기 바로 전에 불러요
   캔버스는 미리 만들어 두고 속만 나중에 그리니, 쓰는 쪽은 언제 그렸는지 몰라도 돼요. */
const oven=[[],[],[]],bakeSoon=(k,f)=>{oven[k].push(f)};
function bakeBit(L){const q=L.shift();try{const it=q.next?q:q();if(it?.next&&!it.next().done)L.unshift(it)}catch(e){console.error(e)}}
const bakeUp=k=>{for(const L of oven.slice(0,k+1))while(L.length)bakeBit(L)};
/* 한 장에 5ms쯤만 써요 */
function bakeTick(){const t=performance.now();let L;while((L=oven.find(L=>L.length))&&performance.now()-t<5)bakeBit(L);if(L)requestAnimationFrame(bakeTick)}
