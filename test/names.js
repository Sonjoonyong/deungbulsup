// js 파일들이 같은 이름을 두 번 만들지 않았는지 1초 만에 봐요. 겹치면 그 파일이 통째로 안 돌아가요. 합친 뒤 꼭 돌려요: node names.js
const fs=require('fs'),path=require('path'),vm=require('vm'),ROOT=path.join(__dirname,'..'),L=[...fs.readFileSync(path.join(ROOT,'index.html'),'utf8').matchAll(/<script src="([^"?]+)/g)].map(m=>m[1]);
try{new vm.Script(L.map(f=>fs.readFileSync(path.join(ROOT,f),'utf8')).join('\n;'));console.log('모두 OK',L.length+'개 파일')}catch(e){console.log('FAIL',e.message);process.exit(1)}
// 파일을 차례대로 하나씩 읽어도 되는지. 브라우저 없이 봐요
try{require('./stage')({apart:1});console.log('차례 OK')}catch(e){console.log('차례 FAIL',(e.stack||'').split('\n').slice(0,6).join(' | '));process.exit(1)}
// 파일 번호가 모두 같은지, 묶었으면(tools/pack.js) 지금의 코드와 맞는지
{const e=require('../tools/ver').check();console.log(e?'번호 FAIL '+e:'번호 OK');if(e)process.exit(1)}
