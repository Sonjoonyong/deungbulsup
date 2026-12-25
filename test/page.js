const {chromium}=require('./need')('playwright');
module.exports=async(fn,o={})=>{const b=await chromium.launch({args:['--use-gl=swiftshader',...(process.env.SOUND?['--autoplay-policy=no-user-gesture-required']:[])]});const c=await b.newContext({viewport:o.vp||{width:1280,height:720},hasTouch:!!o.touch,isMobile:!!o.touch});const p=await c.newPage();
p.on('pageerror',e=>console.log('ERR',e.message,(e.stack||'').split('\n').slice(1,4).join('|')));
await p.addInitScript(()=>{window.PEER_OPTS={};window.__solo=0});
await p.route(/^https:/,r=>r.abort());
await p.goto('file://'+require('path').join(__dirname,'../index.html'));await p.waitForTimeout(300);
await p.evaluate(({r,s})=>{document.querySelector('#skip').click();document.querySelector('#play').click();document.querySelector(`[data-r=${r}]`).click();document.querySelector('#name').value='시험';if(s)Object.assign(__t.save,s);document.querySelector('#card').requestSubmit()},{r:o.r||'hunter',s:o.save});
await p.waitForTimeout(500);await fn(p,b,c);await b.close()};
