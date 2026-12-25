const pilot=require('./pilot.js');const role=process.argv[2]||'shade',d0=(process.argv[3]||'1,5,9').split(',').map(Number);
require('./page.js')(async p=>{await p.evaluate(pilot,.8);await p.evaluate(()=>{setInterval(()=>__pilot(),16);const d=draw;window.__ms=[];draw=(t,x)=>{const a=performance.now();d(t,x);__ms.push(performance.now()-a)}});let n=0;
for(const d of d0){await p.evaluate(d=>{R.d=d-1;R.seed=77;goRoom(d%4===0?'boss':d%4===1?'hunt':'wave');me.inv=0;me.ult=100;me.bl={burn:1,spark:1,bind:1}},d);await p.waitForTimeout(5000);for(let i=0;i<2;i++){await p.waitForTimeout(1700);await p.screenshot({path:`/tmp/v${n++}.png`})}}
console.log(n,await p.evaluate(()=>{const L=__ms.slice().sort((a,b)=>a-b);return [L.length,L[L.length>>1],L[L.length*.95|0]]}))},{r:role})
