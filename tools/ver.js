// 파일 번호를 한 번에 올려요. 새로 올리기(main에 합치기) 바로 전에 한 번만 돌려요.
//   node tools/ver.js        번호를 하나 올리고 index.html의 ?v=를 모두 맞춰요
//   node tools/ver.js 12     12로 맞춰요
//   node tools/ver.js same   번호는 그대로 두고 ?v=만 맞춰요(여러 갈래를 합친 뒤)
//   node tools/ver.js files  번호는 그대로 두고, 공개된 것과 달라진 파일의 꼬리만 ?v=8.1처럼 바꿔요. 하던 사람들과 계속 만날 수 있는 작은 고침에 써요
//   node tools/ver.js check  어긋난 곳만 봐요(test/names.js도 이것을 불러요)
// 묶여 있으면(tools/pack.js) 풀어서 맞추고 다시 묶어요.
// 번호가 다르면 서로 만나지 않으니, 공개된 게임이 바뀔 때마다 올려요.
const fs=require('fs'),path=require('path'),{execFileSync}=require('child_process'),ROOT=path.join(__dirname,'..'),JS=path.join(ROOT,'js/ver.js'),HTML=path.join(ROOT,'index.html'),PACK=require('./pack');
const NUM=/const VER=(\d+)/,LINK=/((?:src|href)="(?:js|css)\/[^"?]+)(?:\?v=(\d+)(?:\.(\d+))?)?"/g,read=f=>fs.readFileSync(f,'utf8'),now=()=>+NUM.exec(read(JS))[1];
const git=(...a)=>{try{return execFileSync('git',['-C',ROOT,...a],{encoding:'utf8',stdio:['ignore','pipe','ignore']})}catch{return null}};
function check(){const v=now(),bad=[...PACK.source().matchAll(LINK)].filter(m=>+m[2]!==v).map(m=>m[1].split('"')[1]);
  if(bad.length)return`index.html의 ?v=가 버전 ${v}와 달라요: ${bad.slice(0,4).join(', ')}${bad.length>4?` 등 ${bad.length}개`:''}. node tools/ver.js same`;
  const pub=git('show','origin/main:js/ver.js'),m=pub&&NUM.exec(pub),diff=m&&(git('diff','--name-only','origin/main','--','js','css')||(git('show','origin/main:pack/index.src.html')??git('show','origin/main:index.html'))!==PACK.source());
  if(m&&(+m[1]>v||+m[1]===v&&diff))console.log(`알림: 공개된 버전이 ${m[1]}인데 여기는 ${v}이고 내용이 달라요. 올리기 전에 node tools/ver.js ${+m[1]+1}`);return PACK.check()}
module.exports={check};
if(require.main===module){const a=process.argv[2];
  if(a==='files'){const v=now(),pub=git('show','origin/main:index.html');if(!pub){console.log('origin/main이 없어요. git fetch 먼저');process.exit(1)}
    const was=new Map([...pub.matchAll(LINK)].map(m=>[m[1],m[3]|0])),diff=new Set((git('diff','--name-only','origin/main','--','js','css')+(git('ls-files','-o','--exclude-standard','js','css')||'')).split('\n'));let n=0;
    fs.writeFileSync(HTML,read(HTML).replace(LINK,(m,a)=>{const k=was.get(a)|0,t=diff.has(a.split('"')[1])?k+1:k;n+=t>k;return`${a}?v=${v}${t?'.'+t:''}"`}));console.log('꼬리를 바꾼 파일',n+'개')}
  else if(a!=='check'){const v=a==='same'?now():a?+a:now()+1;if(!Number.isInteger(v)||v<now()){console.log('번호는 지금('+now()+')보다 작을 수 없어요');process.exit(1)}
    const was=PACK.undo();fs.writeFileSync(JS,read(JS).replace(NUM,`const VER=${v}`));fs.writeFileSync(HTML,read(HTML).replace(LINK,`$1?v=${v}"`));if(was)PACK.pack()}
  const e=check();console.log(e||`버전 ${now()} OK`);process.exit(e?1:0)}
