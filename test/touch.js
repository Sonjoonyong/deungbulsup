// 손가락으로 해 보는 시험: 조이스틱, 버튼 누르기, 막 뜬 카드 잘못 누르기, 세로로 든 휴대폰에서 밀기
const page=require('./page');let bad=0;const ok=(n,v,x='')=>{if(!v)bad++;console.log(v?'OK':'FAIL',n,v?'':JSON.stringify(x))};
const run=(vp,ins,turned)=>page(async(p,b,c)=>{const n=turned?'세로: ':'가로: ',w=ms=>p.waitForTimeout(ms),d=await c.newCDPSession(p);
  await d.send('Emulation.setSafeAreaInsetsOverride',{insets:{top:ins[0],right:ins[1],bottom:ins[2],left:ins[3]}});await w(300);
  await p.evaluate(()=>{if(tale)stopTale()});
  /* 돌려 그린 화면에서도 같은 자리를 누르게 바꿔요 */
  const at=(x,y)=>turned?[vp.width-y,x]:[x,y],T=(type,L)=>d.send('Input.dispatchTouchEvent',{type,touchPoints:L.map(([x,y,id])=>{const[X,Y]=at(x,y);return{x:X,y:Y,id}})});
  const box=async s=>{const r=await p.locator(s).boundingBox();return turned?[r.y+r.height/2,vp.width-(r.x+r.width/2)]:[r.x+r.width/2,r.y+r.height/2]};
  const x0=await p.evaluate(()=>me.x);await T('touchStart',[[150,250,1]]);await T('touchMove',[[200,250,1]]);await w(500);const r=await p.evaluate(()=>{const q=$('ring').getBoundingClientRect();return[me.x,K.r,q.left+q.width/2,q.top+q.height/2]});const s=at(150,250);
  ok(n+'밀면 움직임',r[0]>x0+40&&r[1]===1,r);ok(n+'조이스틱이 누른 자리에 생김',Math.abs(r[2]-s[0])<3&&Math.abs(r[3]-s[1])<3,[r,s]);
  const a=await box('#a0');await T('touchStart',[[200,250,1],[...a,2]]);await w(250);const k=await p.evaluate(()=>[K.a,K.r,me.cd[0]>0]);ok(n+'움직이면서 공격',k.every(Boolean),k);
  const j=await box('#pJ');await T('touchStart',[[200,250,1],[...a,2],[...j,3]]);await w(120);ok(n+'셋째 손가락으로 점프',await p.evaluate(()=>!me.g||me.vy<0));await T('touchEnd',[]);await w(150);ok(n+'손을 떼면 멈춤',await p.evaluate(()=>!K.r&&!K.a&&!K.j));
  await T('touchStart',[[150,250,1]]);await T('touchMove',[[210,250,1]]);await T('touchMove',[[330,250,1]]);await w(60);const go=await p.evaluate(()=>K.r);await T('touchMove',[[240,250,1]]);await w(60);ok(n+'멀리 밀어도 조금 되돌리면 바로 반대로',go===1&&await p.evaluate(()=>K.l===1&&K.r===0));await T('touchEnd',[]);await w(60);
  const a1=await box('#a1');await p.evaluate(()=>{me.cd[1]=now()+.34;window.__c=[];const o=cast;cast=(e,i)=>{const v=o(e,i);if(e===me&&i===1&&v)__c.push(1);else if(e===me&&i===1)__c.push(0);return v}});await T('touchStart',[[...a1,4]]);await w(40);const hold=await p.evaluate(()=>$('a1').classList.contains('hold'));await T('touchEnd',[]);await w(500);const c0=await p.evaluate(()=>__c.join());ok(n+'쿨타임 직전에 누른 스킬이 나감',hold&&c0==='1'&&await p.evaluate(()=>!$('a1').classList.contains('hold')),[hold,c0]);
  await p.evaluate(()=>{me.picks=2;me.offer=['edge','haste','ring'];askBless(true)});const q=await box('#cards button:nth-child(3)'),tap=async L=>{await T('touchStart',[[...L,5]]);await w(30);await T('touchEnd',[]);await w(60)};
  await p.evaluate(()=>askBless(true));await tap(q);ok(n+'막 뜬 카드는 안 골라짐',await p.evaluate(()=>me.picks===2));await w(700);await tap(q);ok(n+'조금 뒤에는 골라짐',await p.evaluate(()=>me.picks===1&&me.bl.ring===1));await tap(q);ok(n+'두 번 눌러도 하나만',await p.evaluate(()=>me.picks===1));
  await p.evaluate(()=>{me.picks=0;askBless();showPage('feat');$('gift').hidden=false});await w(200);await T('touchStart',[[400,300,1]]);for(let i=1;i<9;i++){await T('touchMove',[[400,300-i*20,1]]);await w(20)}await T('touchEnd',[]);await w(300);ok(n+'수첩을 밀어서 보기',await p.evaluate(()=>$('p_feat').scrollTop>60),await p.evaluate(()=>$('p_feat').scrollTop));
  await p.evaluate(()=>{$('gift').hidden=true;menu(true);showTab('set')});await w(150);await tap(await box('#bigB'));ok(n+'버튼 크게',await p.evaluate(()=>$('a0').offsetWidth>90&&localStorage.dbs_big==='1'&&$('menu').hidden===false));await p.evaluate(()=>{menu(false);$('gift').hidden=false});await w(150);
  await tap(await box('#giftX'));ok(n+'닫기',await p.evaluate(()=>$('gift').hidden));
},{touch:true,vp});
Promise.all([run({width:844,height:390},[0,47,21,47],false),run({width:390,height:844},[47,0,34,0],true)]).then(()=>{console.log(bad?`실패 ${bad}`:'모두 OK');process.exit(bad?1:0)});
