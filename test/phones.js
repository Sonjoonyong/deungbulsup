// 휴대폰 여러 대의 화면을 찍고, 누르기 힘든 버튼, 작은 글자, 겹친 표시, 노치에 가린 표시를 찾아요.
// node phones.js [캡처 폴더] [기기 이름 일부] [화면 이름 일부(정규식)]
const {chromium}=require('./need')('playwright'),fs=require('fs'),cp=require('child_process'),path=require('path'),os=require('os');
const [out,only='',pickS='']=process.argv.slice(2);if(out)fs.mkdirSync(out,{recursive:true});
/* [이름, 너비, 높이, 노치 여백(위 오른쪽 아래 왼쪽)] 브라우저 주소창이 있으면 높이가 더 낮아요 */
const PHONES=[['se-bar',568,270,[0,0,0,0]],['small',640,360,[0,0,0,0]],['android-bar',800,312,[0,0,0,0]],['android',800,360,[0,0,0,32]],['iphone-bar',844,340,[0,47,21,47]],['iphone',844,390,[0,47,21,47]],['max',932,430,[0,59,21,59]],['tablet',1024,768,[0,0,0,0]],['upright',390,844,[47,0,34,0]]];
/* 글꼴은 진짜 것으로 재야 글자 너비가 맞아요. 인터넷이 막혀 있으면 기본 글꼴로 해요 */
const FD=path.join(os.tmpdir(),'dbs-fonts');fs.mkdirSync(FD,{recursive:true});
const font=(url,ua)=>{const f=path.join(FD,require('crypto').createHash('md5').update(url).digest('hex'));if(!fs.existsSync(f)){const r=cp.spawnSync('curl',['-sf','-m','20','-A',ua,'-o',f,url]);if(r.status){fs.rmSync(f,{force:true});return null}}return fs.readFileSync(f)};
const pals=require('./pals.js');
const room=(d,k,more='')=>`R.d=${d-1};R.seed=77;goRoom('${k}');me.inv=1e9;me.hp=maxHp(me);${more}`;
const SCREENS=[
 ['title',async p=>{await p.evaluate(()=>showTitle(false));await p.waitForTimeout(500)}],
 ['start',async p=>{await p.evaluate(()=>{chooseHero();$('name').value='숲속나그네';$('code').value='ab3de'})}],
 ['tale',async p=>{await p.evaluate(()=>{me.name='숲속나그네';enter()});await p.waitForTimeout(1200)}],
 ['camp',async p=>{await p.evaluate(()=>{if(tale)stopTale();NET.code='ab3de';save.deep=6;save.tier=6;save.light=345});await p.evaluate(pals,5);await p.waitForTimeout(3000)}],
 ['says',async p=>{await p.evaluate(()=>{$('says').hidden=false})},async p=>p.evaluate(()=>{$('says').hidden=true})],
 ['menu',async p=>p.evaluate(()=>menu(true)),async p=>p.evaluate(()=>menu(false))],
 ...['gift','feat','hat','tale','log'].map(k=>['note-'+k,async p=>p.evaluate(k=>{showPage(k);$('gift').hidden=false},k),async p=>p.evaluate(()=>{$('gift').hidden=true})]),
 ['room-title',async p=>{await p.evaluate(room(3,'hunt'));await p.waitForTimeout(900)}],
 ['fight',async p=>{await p.waitForTimeout(4000);await p.evaluate(()=>{me.ult=100;me.cd=[0,now()+7,0];me.x=700})}],
 ['big',async p=>{await p.evaluate(()=>{$('toast').classList.remove('on');document.body.classList.add('big')})},async p=>p.evaluate(()=>document.body.classList.remove('big'))],
 ['toast',async p=>{await p.evaluate(()=>toast('길이 열렸어요. 오른쪽 끝에서 다음 방을 골라요'));await p.waitForTimeout(300)}],
 ['twin',async p=>{await p.evaluate(room(7,'twin'));await p.waitForTimeout(3200)}],
 ['walk',async p=>{await p.evaluate(room(6,'walk'));await p.waitForTimeout(3300);await p.evaluate(()=>{me.x=R.wx+60;me.y=ground(me.x)});await p.waitForTimeout(500)}],
 ['walk-far',async p=>{await p.evaluate(()=>{me.x=2300;me.y=ground(me.x)});await p.waitForTimeout(700)}],
 ['nest',async p=>{await p.evaluate(room(7,'nest'));await p.waitForTimeout(3300);await p.evaluate(()=>{me.x=nests()[0].x+120;me.y=ground(me.x)});await p.waitForTimeout(500)}],
 ['guard',async p=>{await p.evaluate(room(3,'guard'));await p.waitForTimeout(3300)}],
 ['rest',async p=>{await p.evaluate(room(11,'rest',"me.vr={1:0,2:0};me.picks=0;me.offer=null;$('bless').hidden=true;"));await p.waitForTimeout(3300);await p.evaluate(()=>{me.x=W/2-150;me.y=ground(me.x)});await p.waitForTimeout(700)}],
 ['spring',async p=>{await p.evaluate(room(6,'spring',"me.vr={1:0,2:0};me.picks=0;me.offer=null;$('bless').hidden=true;"));await p.waitForTimeout(3300);await p.evaluate(()=>{me.x=W/2-150;me.y=ground(me.x)});await p.waitForTimeout(700)}],
 ['gates',async p=>{await p.evaluate(()=>{R.d=5;goRoom('hunt');me.inv=1e9;me.vr={1:0,2:0}});await p.waitForTimeout(2600);await p.evaluate(()=>{me.picks=0;win(now(),1)});await p.waitForTimeout(400);await p.evaluate(()=>{R.paid=1;me.picks=0;me.offer=null;$('bless').hidden=true;me.x=(R.gates[0]?.x||W-300)-90;me.y=ground(me.x)});await p.waitForTimeout(900)}],
 ['enter-boss',async p=>{await p.evaluate(room(8,'boss'));await p.waitForTimeout(1200)}],
 ['boss',async p=>{await p.evaluate(room(64,'boss'));await p.waitForTimeout(3600);await p.evaluate(()=>{const e=$('bossH');if(!e.textContent)e.textContent='달빛 안으로 피하세요';e.classList.add('on');toast('서늘한 정예: 곁에 가면 걸음이 느려져요. 멀리서 싸우거나 기절시켜요')});await p.waitForTimeout(250)}],
 ['grit',async p=>{await p.evaluate(()=>{$('toast').classList.remove('on');for(const q of mobs)if(MOBS[q.k].boss){q.grit=gritMax(q)*.6;q.gritAt=now()+9}});await p.waitForTimeout(300)}],
 ['broken',async p=>{await p.evaluate(()=>{for(const q of mobs)if(MOBS[q.k].boss)crumble(q,GRIT.down)});await p.waitForTimeout(400)}],
 ['bless',async p=>{await p.evaluate(()=>{R.d=2;goRoom('hunt');me.inv=1e9;me.hp=maxHp(me);me.r='hunter';me.bl={burn:2,ember:0};delete me.bl.ember;save.n.run=3;R.clear=1;R.paid=1;me.vr={1:0,2:0};me.picks=2;const L=Object.keys(BLESS).filter(k=>!BLESS[k].j||BLESS[k].j===me.r).sort((a,b)=>linkText(b,1).length-linkText(a,1).length);me.offer=['burn',L[0],L[1]];R.k='hunt';askBless(true)});await p.waitForTimeout(200)}],
 ['bless5',async p=>{await p.evaluate(()=>{me.bet=null;const B=betNow;for(let i=0;i<200&&!(me.bet&&betOk(me.bet));i++){me.bet=betFor()}for(let i=0;i<400&&!oathNow();i++){me.oath=OATHS[i%OATHS.length]}askBless(true)});await p.waitForTimeout(900)}],
 ['forms',async p=>p.evaluate(()=>showForms(1)),async p=>p.evaluate(()=>{$('bless').hidden=true;me.picks=0;me.offer=null})],
 ['deals',async p=>p.evaluate(()=>{R.k='trade';me.deals=['sack','brew','chat'];showDeals()}),async p=>p.evaluate(()=>{me.deals=null;$('bless').hidden=true;R.k='hunt'})],
 ['down',async p=>{await p.evaluate(()=>{me.inv=0;me.down=12;me.hp=0});await p.waitForTimeout(300)}],
 ['end',async p=>{await p.evaluate(()=>{me.down=0;me.hp=50;Object.assign(tally,{t0:now()-1111,dmg:12345,kills:77,heal:456,rooms:11,links:23,seed:77});me.bl={edge:3,burn:2,haste:3,crit:1,ring:2};R.end=1;goRoom('camp',1)});await p.waitForTimeout(900)}],
];
/* 브라우저 안에서 재요. need: 노치 여백 */
const audit=ins=>{
 const bad=[],W=innerWidth,H=innerHeight,name=e=>(e.id?'#'+e.id:e.tagName.toLowerCase()+(e.dataset.r||e.dataset.k?`[${e.dataset.r||e.dataset.k}]`:''))+(e.textContent?` "${e.textContent.trim().slice(0,12)}"`:'');
 const vis=e=>{for(let q=e;q&&q!==document.body;q=q.parentElement){const s=getComputedStyle(q);if(s.display==='none'||s.visibility==='hidden'||+s.opacity<.05||q.inert)return false}const r=e.getBoundingClientRect();return r.width>1&&r.height>1};
 const cut=e=>{let r=e.getBoundingClientRect(),b={l:r.left,t:r.top,r:r.right,b:r.bottom};for(let q=e.parentElement;q&&q!==document.body;q=q.parentElement){const s=getComputedStyle(q);if(s.overflowY==='auto'||s.overflow==='hidden'){const c=q.getBoundingClientRect();b={l:Math.max(b.l,c.left),t:Math.max(b.t,c.top),r:Math.min(b.r,c.right),b:Math.min(b.b,c.bottom)}}}return b};
 const scr=e=>{for(let q=e;q&&q!==document.body;q=q.parentElement)if(getComputedStyle(q).overflowY==='auto')return q};
 const cover=document.querySelector('.panel:not([hidden]),#menu:not([hidden]),#tale:not([hidden]),#start:not([hidden]),#opening:not([hidden])'),inTop=e=>!cover||cover.contains(e);
 const btn=[...document.querySelectorAll('button,input')].filter(e=>vis(e)&&inTop(e));
 for(const e of btn){const r=e.getBoundingClientRect(),b=cut(e);if(Math.min(r.width,r.height)<43.5)bad.push(['작은 버튼',name(e),`${r.width|0}x${r.height|0}`]);
  if(!scr(e)&&(r.left<ins[3]-.5||r.right>W-ins[1]+.5||r.top<ins[0]-.5||r.bottom>H-ins[2]*.5+.5))bad.push(['가장자리에 가림',name(e),[r.left,r.top,W-r.right,H-r.bottom].map(v=>v|0).join()]);
  if(!scr(e)&&b.r>b.l&&b.b>b.t){const x=(b.l+b.r)/2,y=(b.t+b.b)/2,t=document.elementFromPoint(x,y);if(t&&t!==e&&!e.contains(t)&&!t.contains(e))bad.push(['다른 것에 덮임',name(e),name(t)])}}
 const seen=new Set();const tw=document.createTreeWalker(document.body,4);while(tw.nextNode()){const e=tw.currentNode.parentElement;if(!tw.currentNode.data.trim()||seen.has(e)||/SCRIPT|STYLE/.test(e.tagName)||!vis(e)||!inTop(e))continue;seen.add(e);const f=parseFloat(getComputedStyle(e).fontSize);if(f<12.5)bad.push(['작은 글자',name(e),f]);if(e.scrollWidth>e.clientWidth+1&&getComputedStyle(e).overflow==='hidden'&&!e.closest('#allies'))bad.push(['잘린 글자',name(e),`${e.clientWidth}/${e.scrollWidth}`])}
 /* 서로 닿으면 안 되는 덩어리들 */
 if(!cover){const G=['#party','#who','#says','#goal','#boss','#bossH','#tip','#toast','#zone b','#zone span','#me','#a0','#a1','#a2','#a4','#pJ','#cards','#blessN','#ring'].map(s=>document.querySelector(s)).filter(e=>e&&vis(e)&&e.getBoundingClientRect().width).map(e=>{let r=e.getBoundingClientRect();if(e.textContent.trim()&&!e.matches('button,#cards,#me,#boss,#party,#who,#says')){const q=document.createRange();q.selectNodeContents(e);r=q.getBoundingClientRect()}return[e,r]});
  const okPair=(a,b)=>a.contains(b)||b.contains(a);for(let i=0;i<G.length;i++)for(let j=i+1;j<G.length;j++){const[a,p]=G[i],[b,q]=G[j],w=Math.min(p.right,q.right)-Math.max(p.left,q.left),h=Math.min(p.bottom,q.bottom)-Math.max(p.top,q.top);if(w>2&&h>2&&!okPair(a,b)){const both=[a.id||a.tagName,b.id||b.tagName];if(both.includes('cards')&&both.some(k=>/^(a\d|pJ|ring|me)$/.test(k)))continue;bad.push(['겹침',both.join(' + '),`${w|0}x${h|0}`])}}
  for(const[e,r]of G)if(!scr(e)&&(r.left<ins[3]-.5||r.right>W-ins[1]+.5||r.top<ins[0]-.5||r.bottom>H+.5))bad.push(['가장자리에 가림',name(e),[r.left,r.top,W-r.right,H-r.bottom].map(v=>v|0).join()])}
 else{const box=cover.querySelector('.box,#sheet,#card');if(box&&box.scrollHeight>box.clientHeight+2)bad.push(['밀어서 봐야 함',name(box).slice(0,12),`${box.clientHeight}/${box.scrollHeight}`])}
 return bad};
(async()=>{const b=await chromium.launch({args:['--use-gl=swiftshader']});let total=0;
const Q=PHONES.filter(q=>q[0].includes(only)),work=async()=>{for(let q;q=Q.shift();){const[n,w,h,ins]=q;
 const c=await b.newContext({viewport:{width:w,height:h},hasTouch:true,isMobile:true,deviceScaleFactor:2}),p=await c.newPage();p.on('pageerror',e=>console.log('ERR',n,e.stack.split('\n').slice(0,3).join(' ')));
 await p.addInitScript(()=>{window.PEER_OPTS={};window.__solo=1});
 await p.route(/^https:/,async r=>{const u=r.request().url(),d=/fonts\.g/.test(u)&&font(u,r.request().headers()['user-agent']);d?r.fulfill({contentType:/css2/.test(u)?'text/css':'font/woff2',headers:{'access-control-allow-origin':'*'},body:d}):r.abort()});
 const cdp=await c.newCDPSession(p);await cdp.send('Emulation.setSafeAreaInsetsOverride',{insets:{top:ins[0],right:ins[1],bottom:ins[2],left:ins[3]}}).catch(e=>console.log(e.message));
 await p.goto('file://'+path.join(__dirname,'../index.html'));await p.waitForTimeout(400);
 for(const[s,go,back]of SCREENS){const shoot=!!s.match(pickS);if(pickS&&!shoot&&!/^(title|start|tale|camp|boss|walk)$/.test(s))continue;await go(p);if(shoot){await p.waitForTimeout(/bless|forms|deals/.test(s)?800:250);const L=await p.evaluate(audit,ins);total+=L.length;if(L.length)console.log(`\n${n} ${w}x${h} · ${s}\n`+L.map(q=>'  '+q.join(' | ')).join('\n'));if(out)await p.screenshot({path:`${out}/${n}-${s}.jpg`,type:'jpeg',quality:85})}if(back)await back(p)}
 await c.close()}};await Promise.all([work(),work(),work(),work()]);
console.log('\n모두',total);await b.close()})();
