// 느려지면 이펙트가 저절로 가벼워지는지: node lean.js (브라우저 없이 10초쯤)
const w=require('./stage')({art:0,w:844,h:390,touch:1}),run=w.run;let bad=0;const ok=(n,v,...a)=>{if(!v)bad++;console.log(v?'OK  ':'FAIL',n,...a)};
w.go(.2);w.join({r:'shade'});w.go(.3);
run(`globalThis.__n=0;{const d=g.drawImage;g.drawImage=(...a)=>{__n++;return d.apply(g,a)}}enterRoom([R.ep+1,77,24,'hunt',1,0,0],true);R.at=now()-5;mobs.length=0;
  ['guard','stone','hunter','herb','bard'].forEach((r,i)=>{const o=body(W/2-300+i*85,{u:'z'+i,r,c:i,name:'친구'+i});Object.assign(o,{at:Infinity,ex:0,ey:0,keys:{},ep:R.ep,g:true,cheer:0});S.others.set(o.u,o)});me.x=W/2;me.y=ground(me.x);cam.x=me.x`);
const feel=(gap,n)=>run(`{fxPace.last=0;fxPace.avg=.016;window.__solo=0;let t=1000;fxLean=0;fxPace.at=0;fxLoad=0;const L=[];for(let i=0;i<${n};i++){t+=${gap};fxFeel(t);L.push(fxLean)}window.__solo=1;L.join('')}`);
ok('초당 60장이면 그대로',/^0+$/.test(feel(1/60,120)));
const s30=feel(1/30,40);ok('초당 30장이면 곧 줄여요',s30.indexOf('1')>=0&&s30.indexOf('1')<20,s30);
const s15=feel(1/15,40);ok('초당 15장이면 더 줄여요',s15.endsWith('2'),s15);
const back=run(`{window.__solo=0;fxLoad=0;let t=fxPace.last,k=0;while(fxLean&&k<900){t+=1/60;fxFeel(t);k++}window.__solo=1;k/60}`);ok('빨라지면 몇 초 뒤 되돌려요',back>2&&back<9,back.toFixed(1)+'초');
run(`fxPace.avg=.016;fxLean=0;me.ult=100;me.cd=[0,0,0];for(const o of S.others.values())perform(o,4,o.x,o.y,1,false,'0*0');cast(me,4)`);w.go(.7);
const count=q=>run(`quality=${q};__n=0;draw(now(),1/60);[__n,fxLean]`);
const A=count(1),B=count(.65);ok('가볍게 하면 그리는 조각이 줄어요',B[0]<A[0],A+' → '+B);
if(w.errs.length)ok('오류 없음',false,String(w.errs[0]?.stack||w.errs[0]).slice(0,300));console.log(bad?bad+'개 고쳐야 해요':'모두 OK');process.exit(bad?1:0);
