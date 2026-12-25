// 화면에 그리는 글이 잘리거나 버튼에 가리지 않는지: node --expose-gc labels.js [그림 폴더] [폴더=다른 판]
// 함께 고르기, 퀴즈, 말풍선, 문, 부탁, 제단, 쓰러진 친구를 여덟 가지 화면 크기로 그려 보고 글자 하나하나의 자리를 재요. 글꼴은 실제와 조금 달라요
const path=require('path'),fs=require('fs'),[,,out,root=path.join(__dirname,'..')]=process.argv;
const SIZES=[['wide',1920,1080],['pc',1280,720],['low',1280,560],['narrow',900,800],['phone',844,390,1],['small',667,375,1],['tiny',568,320,1],['pad',1024,768,1]].filter(s=>!process.env.ONLY||process.env.ONLY.split(',').includes(s[0]));
let bad=0,seen=0,looks=0;const say=new Map();
for(const[name,w0,h0,touch]of SIZES){
  const w=require(path.join(root,'test/stage.js'))({art:1,w:w0,h:h0,touch,random:(()=>{let s=7;return()=>(s=s*16807%2147483647)/2147483647})()});w.go(.2);w.join({r:'guard',name:'준용'});w.go(.3);w.win.__solo=1;
  w.win.__L=[];w.run(`{const f=g.fillText;g.fillText=function(s,x,y,...a){if(window.__rec&&g.globalAlpha>.2&&String(s).trim()){const m=g.getTransform(),q=g.measureText(s),k=m.a/dpr,l=q.actualBoundingBoxLeft,r=q.actualBoundingBoxRight;window.__L.push([String(s),(m.a*x+m.c*y+m.e)/dpr-l*k,(m.b*x+m.d*y+m.f)/dpr-q.actualBoundingBoxAscent*k,(m.a*x+m.c*y+m.e)/dpr+r*k,(m.b*x+m.d*y+m.f)/dpr+q.actualBoundingBoxDescent*k])}return f.call(this,s,x,y,...a)}}
  globalThis.__open=(d,k,seed=77)=>{S.others.clear();bot=null;me.an=null;me.down=0;enterRoom([R.ep+1,seed,d,k,3,0,0],true);R.at=now()-9;mobs.length=0;R.clear=R.paid=1;R.clearAt=now()-6;me.picks=0;tale&&stopTale();$('bless').hidden=true;fates={seed:R.seed,m:{},b:{}};me.fd=[99,99,99,99,0];trace=null;cine.k=''};
  globalThis.__put=x=>{me.x=x;me.y=ground(x);me.vx=me.vy=0;me.g=true;me.f=1;me.on=null;lead=0;cam.x=clamp(quizCam(x),Math.min(vw/2,W/2),Math.max(W-vw/2,W/2));cam.y=me.y-70};
  globalThis.__pals=(x0,gap)=>['stone','hunter','shade','herb','bard'].forEach((r,i)=>{const o=body(x0+i*gap,{u:'z'+i,r,c:[0,2,3,4,5][i],name:'친구'+(i+1)});Object.assign(o,{at:Infinity,ex:0,ey:0,keys:{},ep:R.ep,g:true,cheer:0,ld:1});o.y=ground(o.x);S.others.set(o.u,o)});0`);
  /* 화면 위의 버튼과 막대: css에서 옮겨 적은 자리 */
  const flat=h0<=480,HUDS=touch?[...(flat?[['친구 목록',8,8,166,124],['윗줄 버튼',w0-170,8,w0-10,52]]:[]),['체력 막대',w0/2-Math.min(320,w0-(flat?524:420))/2,h0-54,w0/2+Math.min(320,w0-(flat?524:420))/2,h0-10]]:[['체력과 스킬',32,h0-128,332,h0-6]];
  const look=(what,x,shot,t=1.4)=>{w.run(`__put(${x})`);w.go(t);w.run(`{const c=cam.x;__put(${x});cam.x=c}`);w.run('$("bless").hidden=true;if(typeof dipTick==="function")for(let i=0;i<60;i++)dipTick(.05)');w.win.__rec=0;w.win.__L.length=0;w.win.__see=1;w.go(1/60);w.win.__rec=1;w.go(1/60);w.win.__rec=0;w.win.__see=0;w.doc.getElementById('view').real.toBuffer('image/jpeg',10);if(++looks%8===0)global.gc?.(); // 그림을 한 번 뽑아야 쌓인 붓질이 비워져요
    
    /* 사람 이름과 거리는 사람을 따라다녀서 세지 않아요 */
    for(const[s,l,t,r,b]of w.win.__L){if(r<2||l>w0-2||b<2||t>h0+70||/^친구\d$|^준용$|^\d+m$/.test(s))continue;seen++;const why=b>h0-1?'아래 잘림':t<0?'위 잘림':l<0||r>w0?'옆 잘림':HUDS.filter(q=>!(q[0]==='체력 막대'&&w.run('typeof boxOn==="function"&&boxOn()'))&&l<q[3]-2&&r>q[1]+2&&t<q[4]-2&&b>q[2]+2).map(q=>q[0]+'에 가림')[0];if(why){bad++;const k=`${name} ${why}`;if(!say.has(k))say.set(k,new Map());const m=say.get(k),z=`${what}: ${s}`;m.set(z,(m.get(z)||0)+1)}}
    if(out&&shot&&(!process.env.PICK||new RegExp(process.env.PICK).test(shot)))w.shot(path.join(out,`${name}_${shot}.png`),1)};
  for(const x of w.run('[...homes().map(q=>q.at),...R.gates.map(q=>q.x),G.x-150]'))look('마을',x,'',1);
  for(let z=1;z<=8;z++){const d=(z-1)*8+1;w.run(`__open(${d},'hunt')`);const k=w.run('choiceKey()');if(!k)continue;const X=w.run(`spotsX('${k}')`),L=X.length;w.run(`__pals(${X[0]}-30,70)`);X.forEach((x,i)=>look(`사람 ${k}`,x,z===5&&`npc${i}`));look(`사람 ${k} 말풍선`,X[0]-190,z===5&&'chat',1)}
  const keys=new Set();for(let s=70;s<100;s+=8)for(let d=1;d<64;d++){const k=w.run(`choiceKey(${d},${s})`);if(!k||k[0]==='n'&&k.length<3||keys.has(k)||w.run(`stepOf(${d})`)===1)continue;keys.add(k);w.run(`__open(${d},'hunt',${s})`);const X=w.run(`spotsX('${k}')`);w.run(`__pals(${X[0]}-30,90)`);X.forEach((x,i)=>look(`사건 ${k}`,x,(k==='burden'||k==='crack')&&`${k}${i}`))}
  for(const d of[3,19,43])for(const ph of['ask','show','wait'])for(const res of ph==='show'?[1,2]:[0]){w.run(`__open(${d},'hunt',${80+d})`);w.run(`__pals(quizX()-200,80)`);for(let j=0;j<2;j++)for(const i of ph==='wait'?[1]:[0,3]){w.run(`Object.assign(quiz,{ep:R.ep,seq:9,ph:'${ph}',j:${j},res:${res},t0:now(),h:0,at:[2,1,0,3],of:6});me.fd[4]=9999`);look(`퀴즈 ${ph}${res}`,w.run(`ansX(${i})`),j===0&&d===19&&`quiz_${ph}${res}${i}`,1)}}
  for(const d of[2,4,8,12,29])for(const k of['hunt','rest']){w.run(`__open(${d},'${k}')`);for(const[i,q]of w.run('R.gates.map(q=>[q.x,q.k])').entries())look(`문 ${q[1]}`,q[0],d===4&&k==='hunt'&&`gate${i}`)}
  for(const d of[3,7,15,23,31,39,47,55,63]){w.run(`__open(${d},'hunt')`);for(const q of w.run('folkHere().map(q=>[q.x,q.n])'))look(`말풍선 ${q[1]}`,q[0],d===7&&'talk',1)}
  w.run(`__open(12,'hunt');__pals(900,120);[...S.others.values()].slice(0,3).forEach(o=>{o.down=6;o.hp=0})`);look('쓰러진 친구',980,'down');
  w.run(`__open(12,'hunt');R.clear=0;R.ev='altar';R.altar=0`);w.run('mobs.length=0;R.at=now()+9');look('제단',w.run('altarX()'),'altar',.05); // 적의 이름은 적을 따라다녀서 세지 않아요
  /* 불꽃과 이펙트를 자리에 잔뜩 겹쳐도 번호와 고리, 상자는 그 위에 */
  w.run(`__open(41,'hunt');__pals(spotsX('n6')[0]-30,70);{const x=spotsX('n6')[0];for(let i=0;i<9;i++)burst(x-60+i*15,ground(x)-20,'#ff9a4a',9);ring(x,ground(x),150,'#ffd569',9,14)}`);look('이펙트',w.run("spotsX('n6')[0]"),'',.6);w.run(`{const x=spotsX('n6')[0];perform(me,4,x,me.y,1,false,'0*0');for(const o of S.others.values())perform(o,2,x,o.y,1,false,'0*0')}`);w.go(.25);if(out)w.shot(path.join(out,name+'_fire.png'),1);
  if(w.errs.length){bad++;console.log('오류',name,String(w.errs[0]?.stack||w.errs[0]).slice(0,500))}
}
for(const[k,m]of say)console.log(k,[...m.values()].reduce((a,b)=>a+b),'\n   '+[...m.keys()].slice(0,+process.env.ALL||6).join('\n   '));
console.log(bad?`FAIL 잘리거나 가린 글 ${bad} / ${seen}`:`모두 OK 글 ${seen}개`);process.exit(bad?1:0);
