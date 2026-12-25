/* 속도 보기(js/main.js의 perfTick). 주소에서 말을 떼어 내서 초대 링크와 방 코드에는 남지 않고, 이 창을 닫을 때까지 켜져 있어요 */
let PERF=false;try{const h=/^#(?:([a-z0-9]{3,5})-)?perf$/.exec(location.hash),q=/[?&]perf\b/.test(location.search);if(h||q){sessionStorage.dbs_perf='1';history.replaceState(null,'',location.pathname+location.search.replace(/([?&])perf\b(?:=[^&]*)?&?/,'$1').replace(/[?&]$/,'')+(h?h[1]?'#'+h[1]:'':location.hash))}PERF=sessionStorage.dbs_perf==='1';
  if(PERF){window.__canvases=[];const f=document.createElement.bind(document);document.createElement=(n,...a)=>{const e=f(n,...a);if(n==='canvas')window.__canvases.push(new WeakRef(e));return e}}}catch{}
const $=i=>document.getElementById(i), TAU=Math.PI*2;
const clamp=(v,a,b)=>v<a?a:v>b?b:v, lerp=(a,b,t)=>a+(b-a)*t, num=(v,a,b,d=0)=>Number.isFinite(v)?clamp(v,a,b):d;
const rngOf=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
/* 판마다 남아야 하는 값을 새로 만들면 그 파일에서 keepRun 한 줄만 불러요. 적기, 다듬기, 되살리기, 새 판에서 비우기가 다 돼요.
     keepRun('relic',{get:()=>me.relic,set:v=>{me.relic=v},clean:v=>아는 값만 고른 것(처음이면 v는 undefined)})
   싸우는 중에도 지금 값을 적어요. 그래서 내기에서 진 뒤 닫았다 열어도 그대로 진 것이에요. 결과가 정해지면 바로 stash()도 불러요.
   방을 처음부터 다시 할 때 함께 되돌아가야 하는 값만 door:1을 붙여요.
   모두 쓰러져 체크포인트로 돌아가면 그때의 값이 돼요. 그래도 남아야 하는 것(진 내기 같은)은 back:(그때 값,지금 값)=>돌아간 뒤의 값 을 적어요 */
const RUNKEEP={},keepRun=(k,q)=>{RUNKEEP[k]=q;q.set(q.clean(undefined))},extras=door=>Object.fromEntries(Object.entries(RUNKEEP).filter(([,q])=>!q.door===!door).map(([k,q])=>[k,q.get()]));
const putExtras=x=>{for(const k in RUNKEEP)RUNKEEP[k].set(RUNKEEP[k].clean((x||{})[k]))};
/* 설정의 한 줄(메뉴의 #mbtn): 왼쪽에 이름, 오른쪽에 지금 상태. d는 이름 밑의 짧은 설명 */
const knob=(id,n,on,d)=>{const e=$(id);e.innerHTML=`<span>${n}${d?`<small>${d}</small>`:''}</span>`;e.dataset.on=on;e.setAttribute('aria-label',`${n} ${on}`)};
