// 작은 버전이 다른 사람을 알아보고 새로고침을 권하는지: node patch.js (브라우저 없이 10초쯤)
const fs=require('fs'),os=require('os'),path=require('path'),{execFileSync}=require('child_process'),ROOT=path.join(__dirname,'..'),TMP=fs.mkdtempSync(path.join(os.tmpdir(),'dbs-patch-')),fakenet=require('./fakenet');
let bad=0;const ok=(n,v,x)=>{if(FRESH&&/^(옛 화면인 친구|메뉴에 사람마다)/.test(n)){console.log('--  ',n,'(작은 버전이 0이라 더 낮은 친구가 없어요)');return}if(!v)bad++;console.log(v?'OK  ':'FAIL',n,v?'':JSON.stringify(x)??'')};
const NOW=/const PATCH='(\d+)\.(\d+)'/.exec(fs.readFileSync(ROOT+'/js/ver.js','utf8')),FRESH=+NOW[2]===0,up=NOW[1]+'.'+(+NOW[2]+1),kit=d=>{fs.mkdirSync(d+'/test',{recursive:true});for(const f of['stage.js','need.js'])fs.copyFileSync(path.join(__dirname,f),`${d}/test/${f}`);return d};
const next=path.join(TMP,'next');for(const f of['js','css'])fs.cpSync(path.join(ROOT,f),`${next}/${f}`,{recursive:true});fs.copyFileSync(fs.existsSync(ROOT+'/pack/index.src.html')?ROOT+'/pack/index.src.html':ROOT+'/index.html',next+'/index.html');fs.writeFileSync(next+'/js/ver.js',fs.readFileSync(next+'/js/ver.js','utf8').replace(/const PATCH='[^']*'/,`const PATCH='${up}'`));kit(next);
const old=path.join(TMP,'old');fs.cpSync(next,old,{recursive:true});fs.writeFileSync(old+'/js/me.js',fs.readFileSync(old+'/js/me.js','utf8').replace(',pv:PATCH','')); // 작은 버전을 알리기 전의 화면
const bar=w=>w.run("$('ver').hidden?'':$('ver').children[0].textContent+($('ver').children[1].hidden?'':' ['+$('ver').children[1].textContent+']')"),pals=w=>w.run('[...S.others.values()].map(o=>o.name).join()'),list=w=>w.run("$('verL').textContent");
(async()=>{const x=fakenet({}),a=x.add(ROOT,{name:'가'});await x.go(2);const b=x.add(ROOT,{r:'guard',name:'나'});await x.go(8);
ok('같은 버전이면 조용해요',!bar(a)&&!bar(b)&&!a.toasts.some(t=>/이전 버전/.test(t)),[bar(a),a.toasts]);ok('메뉴에 모두 같다고 나와요',/모두 같은 버전입니다$/.test(list(a)),list(a));
const o=x.add(old,{r:'bard',name:'옛'});await x.go(10);ok('작은 버전이 달라도 함께 놀아요',pals(o).split(',').length===2&&pals(a).split(',').length===2,[pals(o),pals(a)]);
for(const w of[a,b])ok('옛 화면인 친구를 한 번만 알려요',w.toasts.filter(t=>t==='옛님은 이전 버전입니다. 새로고침이 필요합니다').length===1,w.toasts);ok('나는 낮지 않으니 띠가 없어요',!bar(a),bar(a));ok('메뉴에 사람마다 나와요',/나 같음/.test(list(a))&&/옛 이전 버전/.test(list(a)),list(a));
const n=x.add(next,{r:'herb',name:'새'});await x.go(8);for(const w of[a,b])ok('낮은 쪽에 새로고침 띠',bar(w).startsWith(`새 버전(${up})`)&&/\[새로고침\]$/.test(bar(w)),bar(w));ok('높은 쪽에는 띠가 없어요',!bar(n),bar(n));ok('높은 쪽은 낮은 사람을 알아요',n.toasts.some(t=>/^가님은 이전 버전/.test(t)),n.toasts);
for(const w of[a,b])w.run("enterRoom([5,9001,2,'rest',2,0,0,1],true)");await x.go(20);ok('싸우는 동안에도 짧은 띠가 남아요',bar(a)===`새 버전 ${up} [새로고침]`,bar(a));
const go=()=>a.doc.getElementById('ver').children[1].click();go();ok('한 번은 물어봐요',!a.win.reloaded&&/한 번 더/.test(bar(a)),bar(a));go();ok('두 번 누르면 새로고침',a.win.reloaded===1,a.win.reloaded);
const k=a.run("sessionStorage.dbs_go||''");ok('하던 모험을 적어 둬요',k&&k===a.run('runsNow().map(runKey)[0]'),[k,a.run('runsNow().map(runKey)')]);
ok('화면에 버전이 적혀 있어요',a.run("[...document.querySelectorAll('.verNo')].map(e=>e.textContent)").every(t=>t===`버전 ${NOW[1]}.${NOW[2]}`));
ok('오류 없음',[a,b,o,n].every(w=>!w.errs.length),[a,b,o,n].map(w=>w.errs.map(String).slice(0,2)));fs.rmSync(TMP,{recursive:true,force:true});console.log(bad?bad+'개 고쳐야 해요':'모두 OK');process.exit(bad?1:0)})();
