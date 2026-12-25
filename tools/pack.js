// 올릴 때만 쓰는 묶기. js 파일 전부를 pack/game.js 하나로, css를 index.html 안으로 넣어서 첫 화면을 빨리 띄워요. 설치할 것은 없어요.
//   node tools/pack.js        묶어요: pack/game.js, pack/index.src.html(묶기 전 index.html)을 만들고 index.html을 바꿔요
//   node tools/pack.js undo   묶기 전으로 그대로 되돌려요
//   node tools/pack.js check  묶은 것이 지금의 js, css와 맞는지만 봐요(test/names.js도 이것을 불러요)
// 개발은 늘 풀어 둔 채로 해요. main에 올릴 때: undo → 갈래 합치기 → node tools/ver.js → node tools/pack.js → 커밋.
// 주석과 들여쓰기만 빼고 이름과 코드는 그대로예요. 빼고 나서 문법이 이상하면 그 파일은 원본 그대로 넣어요.
const fs=require('fs'),path=require('path'),vm=require('vm'),ROOT=path.join(__dirname,'..'),at=f=>path.join(ROOT,f),read=f=>fs.readFileSync(at(f),'utf8');
const HTML='index.html',SRC='pack/index.src.html',GAME='pack/game.js',packed=()=>fs.existsSync(at(SRC));
const JS=/<script src="(js\/[^"?]+)[^"]*"><\/script>\n?/g,CSS=/<link rel="stylesheet" href="(css\/[^"?]+)[^"]*">\n?/g;

/* 주석과 줄 앞의 빈칸을 빼요. 문자열, 정규식, 템플릿 안은 건드리지 않아요. 줄바꿈은 뜻이 있을 수 있어서 남겨요 */
const WORD=/[\w$\u0080-\uffff]/,BEFORE_RE=new Set('return typeof case in of delete void throw new else do await yield instanceof'.split(' ')),HEADS=new Set(['if','while','for','with']);
function strip(s){
  let o='',i=0,prev='',gap='';const tpl=[],par=[];
  const put=t=>{if(gap){if(o)o+=gap;gap=''}o+=t},n=s.length;
  const template=()=>{let j=i;for(;;){const c=s[j];if(c===undefined)throw Error('끝나지 않은 `');if(c==='\\'){j+=2;continue}if(c==='`'){put(s.slice(i,j+1));i=j+1;prev=')';return}if(c==='$'&&s[j+1]==='{'){put(s.slice(i,j+2));i=j+2;tpl.push(0);prev='{';return}j++}};
  while(i<n){const c=s[i],d=s[i+1];
    if(/\s/.test(c)||c==='/'&&(d==='/'||d==='*')){let j=i;if(d==='/'&&c==='/'){while(j<n&&s[j]!=='\n')j++}else if(c==='/'){j=s.indexOf('*/',i+2)+2;if(j<2)throw Error('끝나지 않은 주석')}else while(j<n&&/\s/.test(s[j]))j++;
      gap=gap==='\n'||s.slice(i,j).includes('\n')?'\n':' ';i=j;continue}
    if(c==='"'||c==="'"){let j=i+1;while(s[j]!==c){if(s[j]==='\\')j++;if(s[j]===undefined||s[j]==='\n'&&s[j-1]!=='\\')throw Error('끝나지 않은 문자열');j++}put(s.slice(i,j+1));i=j+1;prev=')';continue}
    if(c==='`'){put('`');i++;template();continue}
    if(c==='/'&&(prev===''||prev==='(re'||BEFORE_RE.has(prev)||!WORD.test(prev[0])&&!')]}'.includes(prev))){let j=i+1,box=false;for(;s[j]!=='/'||box;j++){if(s[j]==='\\')j++;else if(s[j]==='[')box=true;else if(s[j]===']')box=false;if(s[j]===undefined||s[j]==='\n')throw Error('끝나지 않은 정규식')}j++;while(j<n&&WORD.test(s[j]))j++;put(s.slice(i,j));i=j;prev=')';continue}
    if(WORD.test(c)){let j=i;while(j<n&&WORD.test(s[j]))j++;const w=s.slice(i,j);put(w);i=j;prev=prev==='.'?'x':w;continue}
    if(c==='(')par.push(HEADS.has(prev));
    if(c==='{'&&tpl.length)tpl[tpl.length-1]++;
    if(c==='}'&&tpl.length&&!tpl[tpl.length-1]--){tpl.pop();put('}');i++;template();continue}
    put(c);i++;prev=c===')'&&par.pop()?'(re':c}
  return o+'\n'}
/* acorn이 있으면 뺀 뒤에도 낱말이 하나하나 똑같은지까지 봐요. 없으면 문법만 봐요 */
const acorn=(()=>{for(const d of[ROOT+'/test/node_modules',process.env.DBS_NODE,'/opt/node-tools/node_modules'].filter(Boolean))try{return require(d+'/acorn')}catch{}return null})();
const words=s=>{const L=[];for(const t of acorn.tokenizer(s,{ecmaVersion:'latest'}))L.push(t.type.label+'|'+(t.value instanceof RegExp?t.value:typeof t.value==='object'&&t.value?JSON.stringify(t.value):t.value));return L.join('\n')};
const kept=[];
function lean(f){const s=read(f);try{const o=strip(s);new vm.Script(o,{filename:f});if(acorn){let a,b;try{a=words(s);b=words(o)}catch{return o}if(a!==b)throw Error('낱말이 달라졌어요')}return o}catch(e){if(!kept.includes(f)){kept.push(f);console.log(`알림: ${f}은 줄이지 않고 넣어요 (${e.message})`)}return s}}
const leanCss=s=>s.replace(/("[^"]*"|'[^']*')|\/\*[\s\S]*?\*\//g,(m,q)=>q||'').replace(/^\s+/gm,'').replace(/url\(\.\.\//g,'url(');
/* 한 파일로 이으면 함수가 처음부터 다 보여요. 같은 이름의 함수가 두 파일에 있으면 따로 읽을 때와 달라질 수 있어서 막아요 */
function twins(L){const seen=new Map();for(const f of L)for(const[,n]of read(f).matchAll(/^(?:async )?function\*?\s*([\w$]+)/gm)){if(seen.has(n))throw Error(`함수 ${n}이 ${seen.get(n)}과 ${f} 두 곳에 있어요`);seen.set(n,f)}}
function build(src){
  const js=[...src.matchAll(JS)].map(m=>m[1]),css=[...src.matchAll(CSS)].map(m=>m[1]),v=/const VER=(\d+)/.exec(read('js/ver.js'))[1];if(!js.length||!css.length)throw Error('index.html에서 파일 목록을 못 찾았어요');twins(js);
  const game=`/* tools/pack.js가 묶은 파일이에요. 고치지 마세요. 원본은 js/ 폴더 */\n`+js.map(lean).join(';\n');new vm.Script(game,{filename:GAME});
  let a=0,b=0;
  /* 이미 올라간 버전들은 index.html에서 js/ver.js?v=번호 를 찾아 새 버전을 알아채요. 그래서 그 글자를 꼭 남겨요 */
  const tail=/const PATCH='(\d+\.[1-9]\d*)'/.exec(read('js/ver.js'))?.[1]||v; // 작은 고침이면 ?v=9.1처럼
  const html=src.replace('<meta charset="utf-8">',m=>`${m}\n<!-- 묶은 파일이에요. 원본은 ${SRC}. js/ver.js?v=${tail} -->`)
    .replace(CSS,()=>a++?'':`<style>\n${css.map(f=>leanCss(read(f))).join('')}</style>\n`).replace(JS,()=>b++?'':`<script src="${GAME}?v=${tail}"></script>\n`);
  if(/(src|href)="(js|css)\//.test(html)||!/js\/ver\.js\?v=\d/.test(html))throw Error('index.html을 다 바꾸지 못했어요');return{html,game,n:js.length+css.length}}
function pack(){const src=read(packed()?SRC:HTML);if(packed()){const e=edited();if(e)throw Error(e)}const r=build(src);fs.mkdirSync(at('pack'),{recursive:true});fs.writeFileSync(at(SRC),src);fs.writeFileSync(at(GAME),r.game);fs.writeFileSync(at(HTML),r.html);return r}
/* 묶은 뒤에 index.html을 손으로 고쳤으면 되돌릴 때 사라지니 알려요. css 부분은 원본에서 오니 빼고 봐요 */
const bare=s=>s.replace(/<style>[\s\S]*?<\/style>/,'').replace(/\?v=[\d.]+/g,'');
const edited=()=>bare(read(HTML))===bare(build(read(SRC)).html)?'':`묶은 뒤에 index.html이 바뀌었어요. 그 고침을 ${SRC}에 옮기고 다시 해 주세요`;
function undo(){if(!packed())return false;const e=edited();if(e)throw Error(e);fs.writeFileSync(at(HTML),read(SRC));fs.rmSync(at('pack'),{recursive:true});return true}
function check(){if(!packed())return'';const r=build(read(SRC));return r.html===read(HTML)&&fs.existsSync(at(GAME))&&r.game===read(GAME)?'':'묶은 파일이 지금의 js, css와 달라요. node tools/pack.js 를 다시 돌려 주세요'}
module.exports={pack,undo,check,packed,strip,source:()=>read(packed()?SRC:HTML)};
if(require.main===module){try{const a=process.argv[2],z=s=>Math.round(require('zlib').gzipSync(s).length/1024)+'KB';
  if(a==='undo')console.log(undo()?'되돌렸어요':'묶여 있지 않아요');
  else if(a==='check'){const e=check();console.log(e||(packed()?'묶은 파일 OK':'묶여 있지 않아요'));process.exit(e?1:0)}
  else if(a)throw Error('node tools/pack.js [undo|check]');
  else{const r=pack();console.log(`파일 ${r.n}개 → 1개. 압축하면 index.html ${z(r.html)}, ${GAME} ${z(r.game)}`)}
}catch(e){console.log('FAIL',e.message);process.exit(1)}}
