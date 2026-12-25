// 자라는 모습: node grow.js [그림을 둘 폴더] [직업,직업]
// 지역마다 모습이 맞는지, 보스를 이긴 뒤 다 함께 바뀌는지, 다시 켜기와 이어하기와 늦게 온 친구에게도 맞는지. 폴더를 적으면 단계별 그림도 그려요(node --expose-gc)
const dir=process.argv[2],JL=(process.argv[3]||'guard,stone,hunter,shade,herb,bard').split(',');
const w=require('./stage')({art:dir?1:0,w:900,h:500});w.join({r:'guard'});let bad=0;
const ok=(n,v,want)=>{const a=JSON.stringify(v),b=JSON.stringify(want);if(a!==b)bad++;console.log(a===b?'OK':'FAIL',n,a===b?'':a+' (바람: '+b+')')};
const room=(d,k,o='')=>w.run(`enterRoom([R.ep+1,${o||77},${d},'${k}',2,0,0,1],true)`),look=()=>w.run('lookOf(me).n');
ok('긴 숲의 여덟 지역',w.run('[1,9,17,25,33,41,49,57].map(d=>lookN(d,0,77))'),[0,1,2,3,4,5,6,7]);
ok('지역 안에서는 그대로',w.run('[1,4,8].map(d=>lookN(d,0,77)).concat([57,60,64].map(d=>lookN(d,0,77)))'),[0,0,0,7,7,7]);
ok('오늘의 숲 세 지역',w.run('[1,9,17].map(d=>lookN(d,0,DAY0+today()))'),[0,4,7]);
ok('세 모습',w.run('LOOKS.map(L=>L.f)'),[0,0,0,1,1,1,2,2]);
ok('단계마다 자람',w.run('LOOKS.slice(1).every((L,i)=>L.a>LOOKS[i].a&&L.m>=LOOKS[i].m&&L.leg>=LOOKS[i].leg)'),true);
ok('4단계와 7단계에서 가장 크게 바뀜',w.run('LOOKS.slice(1).map((L,i)=>L.a-LOOKS[i].a).map((v,i,A)=>i===2||i===5?v>.3:v<.1)'),Array(7).fill(true));
ok('처음과 마지막의 점의 수가 같음',w.run(`{const n=d=>d.match(NUM).length+d.replace(/[^A-Z]/g,'');const bad=[];for(const r in GWJOB){const J=GWJOB[r];for(const[k,A,B]of[['coat',GWA.coat,J.coat[0]],['cape',GWA.cape,J.cape[0]],['cap',J.capA||GWA.cap,J.cap?.[0]],['brim',J.brimA,J.brim?.[0]],['collar',GWA.collar,J.collar[2]?J.collar[0]:GWB.collar],['pad',GWA.pad,J.pad?.length>3?J.pad[0]:GWB.pad]])if(A&&B&&n(A)!==n(B))bad.push(r+' '+k)}for(const k in GWB)if(n(GWA[k])!==n(GWB[k]))bad.push(k);bad}`),[]);
{const src=require('fs').readFileSync(__dirname+'/../js/art-looks.js','utf8'),n=d=>d.match(/-?\d*\.?\d+/g).length+d.replace(/[^A-Z]/g,'');ok('이어지는 모양의 점의 수',[...src.matchAll(/gw(?:Shape|Fold|Trim|Rod|Feather|Path)\((?:[qz],)?'(M[^']+)','(M[^']+)'/g)].filter(m=>n(m[1])!==n(m[2])).map(m=>m[1].slice(0,24)),[])}
ok('완성형은 모든 직업에 있음',w.run("Object.keys(JOBS).filter(r=>!GWFORM[r]||!['cape','body','up','fo','boot','head','eyes','bud','arm'].every(p=>GWFORM[r][p]))"),[]);
ok('두 팔을 모두 구움',w.run("Object.keys(JOBS).every(r=>LOOKS.every(L=>{const s=growSet(r,L.n,1);return s.up&&s.fo&&s.up2&&s.fo2}))"),true);
ok('팔이 어깨에서 손까지 이어짐',w.run("{let far=0;const k=LK;for(const L of LOOKS){LK=L;for(const S of L.sh)for(let i=0;i<24;i++){const h=[S[0]+Math.cos(i)*30,S[1]+Math.sin(i)*30],[x,y,m]=elbow(S,h,L.arm);far=Math.max(far,Math.abs(Math.hypot(x-S[0],y-S[1])-L.arm[0]*m),Math.abs(Math.hypot(x-h[0],y-h[1])-L.arm[1]*m))}}LK=k;far<.5}"),true);
ok('직업마다 여덟 단계를 모두 구움',w.run("Object.keys(JOBS).every(r=>LOOKS.every(L=>{const s=growSet(r,L.n,1);return s.body&&s.head&&s.eyes&&s.arm&&s.boot&&s.cape&&s.bud}))&&GROWN.size<=28"),true);
ok('큰 나무에서는 처음 모습',look(),0);
room(16,'boss');w.go(1);ok('보스를 이기기 전',look(),1);w.run('win(now(),1)');w.go(1);ok('이긴 바로 뒤에는 아직',look(),1);
w.go(1.2);ok('바뀌는 중',w.run('growing(me)>0&&growing(me)<1'),true);w.go(1.5);ok('다 바뀜',[look(),w.run('growing(me)')],[2,0]);
w.run("S.others.set('uz1',body(me.x,{u:'uz1',r:'bard',c:2,ep:R.ep,at:performance.now()}))");ok('친구도 같은 모습',w.run("lookOf(S.others.get('uz1')).n"),2);w.run("S.others.clear()");
room(17,'hunt');w.go(.3);ok('다음 지역으로 가도 그대로',look(),2);
room(17,'hunt');ok('다시 켜도 그대로',look(),2);
room(24,'boss');w.go(.5);w.run('win(now(),2)');w.go(4);ok('이기지 못하고 끝난 방은 그대로',look(),2);
w.run("enterRoom([R.ep+5,4242,45,'hunt',3,0,0,1],false)");ok('늦게 온 사람',look(),5);
w.run("enterRoom([R.ep+1,4242,45,'halt',3,0,0,1,'hunt'],true)");ok('모닥불에서 다시 모일 때',look(),5);
ok('이름표 아래에 들어옴',w.run("Object.keys(JOBS).every(r=>LOOKS.every(L=>-hero(g,{r,c:0,vx:0,vy:0,f:1,g:true,seed:1,gw:L.n},.5).ly<114))"),true);
room(64,'boss');w.go(.5);w.run('win(now(),1)');w.go(2.2);ok('마지막 보스 뒤에는 연출이 없음',[look(),w.run('growing(me)')],[7,0]);
if(dir){const real=require(require('./need').path('@napi-rs/canvas')),S=2,cw=150,ch=150,C=real.createCanvas(8*cw*S,JL.length*ch*S),q=C.getContext('2d');q.fillStyle='#33525a';q.fillRect(0,0,C.width,C.height);w.win.__q=q;
  JL.forEach((r,y)=>{for(let n=0;n<8;n++){q.save();q.scale(S,S);q.translate((n+.5)*cw,(y+1)*ch-12);w.run(`hero(window.__q,{r:'${r}',c:${Math.max(0,['guard','stone','hunter','shade','herb','bard'].indexOf(r))},vx:0,vy:0,f:1,g:true,seed:1,gw:${n}},.5)`);q.restore()}});
  require('fs').mkdirSync(dir,{recursive:true});require('fs').writeFileSync(dir+'/grow.png',C.toBuffer('image/png'));console.log(dir+'/grow.png')}
if(w.errs.length){bad++;console.log('FAIL 오류',w.errs[0])}
console.log(bad?bad+'개 틀림':'모두 맞음');process.exit(bad?1:0);
