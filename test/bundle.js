// 게임을 파일 하나로 묶어요. 내려받아 바로 열어 볼 수 있어요: node bundle.js 저장할파일.html
const fs=require('fs'),path=require('path'),ROOT=path.join(__dirname,'..'),read=f=>fs.readFileSync(path.join(ROOT,f.split('?')[0]),'utf8');
/* 묶여 있으면(tools/pack.js) 묶기 전 목록을 봐요 */
const s=read(fs.existsSync(path.join(ROOT,'pack/index.src.html'))?'pack/index.src.html':'index.html').replace(/<link rel="stylesheet" href="(css\/[^"]+)">/g,(m,f)=>`<style>${read(f).replace(/url\(\.\.\/(fonts\/[^)]+)\)/g,(m,f)=>`url(data:font/woff2;base64,${fs.readFileSync(path.join(ROOT,f)).toString('base64')})`)}</style>`).replace(/<script src="(js\/[^"]+)"><\/script>/g,(m,f)=>`<script>${read(f).replace(/<\/script/g,'<\\/script')}</script>`);
if(/(src|href)="(js|css|fonts)\//.test(s))throw Error('묶이지 않은 파일이 있어요');fs.writeFileSync(process.argv[2],s);console.log(process.argv[2],Math.round(s.length/1024)+'KB');
