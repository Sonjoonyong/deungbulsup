// 게임을 파일 하나로 묶어요. 내려받아 바로 열어 볼 수 있어요: node bundle.js 저장할파일.html
const fs=require('fs'),path=require('path'),ROOT=path.join(__dirname,'..'),read=f=>fs.readFileSync(path.join(ROOT,f.split('?')[0]),'utf8');
const s=read('index.html').replace(/<link rel="stylesheet" href="(css\/[^"]+)">/g,(m,f)=>`<style>${read(f)}</style>`).replace(/<script src="(js\/[^"]+)"><\/script>/g,(m,f)=>`<script>${read(f).replace(/<\/script/g,'<\\/script')}</script>`);
if(/(src|href)="(js|css)\//.test(s))throw Error('묶이지 않은 파일이 있어요');fs.writeFileSync(process.argv[2],s);console.log(process.argv[2],Math.round(s.length/1024)+'KB');
