'use strict';
// node test/gala-photo.js — 게임의 실제 무대로 PNG를 만들고 브라우저의 저장과 공유만 흉내 내요.
const assert=require('node:assert/strict');
const {File}=require('node:buffer');
const stage=require('./stage');

async function check(){
  const downloads=[],urls=new Map(),shared=[],text=[];
  class LocalURL extends URL{
    static createObjectURL(blob){const url='blob:'+urls.size;urls.set(url,blob);return url}
    static revokeObjectURL(url){urls.delete(url)}
  }
  const w=stage({art:1,touch:true,w:390,h:844,env:{URL:LocalURL,File}});
  const get=id=>w.doc.getElementById(id),create=w.doc.createElement,nav=w.env.navigator;
  let fail=false;
  w.doc.createElement=tag=>{
    const e=create(tag);
    if(tag==='a')e.click=()=>downloads.push([e.download,urls.get(e.href)]);
    if(tag==='canvas'){
      e.toBlob=(f,type)=>fail?f(null):e.real.toBlob(f,type);
      const ctx=e.getContext('2d'),fill=ctx.fillText.bind(ctx);
      ctx.fillText=(s,...args)=>{if(e.width===1920)text.push(s);fill(s,...args)}
    }
    return e
  };
  w.join({r:'hunter',name:'별',c:1});w.go(.5);
  w.run("awardNight(1,12,()=>{$('end').hidden=false})");
  assert.ok(get('galaSave').hidden);
  w.run(`const raw=['u1',[['u1','별','hunter',1,0],['u2','달','bard',2,1]],
    [[0,'quiz',2,1],[0,'just',4,1],[1,'help',1,1]]];
    galaTake(cleanRes(raw),raw);galaStep(1);galaWords();drawGala(now())`);
  assert.ok(get('galaSave').hidden);
  w.run('galaStep(galaLast());galaWords();drawGala(now())');
  const b=get('galaSave'),last=w.run('gala.step');
  assert.ok(!b.hidden);
  const saving=b.onclick();
  b.click();
  await saving;
  assert.equal(downloads.length,1);
  const [name,blob]=downloads[0],png=Buffer.from(await blob.arrayBuffer());
  assert.match(name,/^등불숲-.*-12번째방\.png$/);
  assert.equal(blob.type,'image/png');
  assert.equal(png.toString('ascii',1,4),'PNG');
  assert.deepEqual([png.readUInt32BE(16),png.readUInt32BE(20)],[1920,1080]);
  for(const s of ['별','달','퀴즈왕','종이 한 장 차이','구조대장'])assert.ok(text.includes(s),s);
  assert.ok(!text.includes('사진 저장')&&!text.includes('건너뛰기'));
  assert.equal(w.run('gala.step'),last);
  assert.equal(w.run('gala.skip'),0);
  nav.canShare=({files})=>files.length===1;
  nav.share=async({files})=>shared.push(files[0]);
  await b.onclick();
  assert.equal(shared[0].name,name);
  assert.equal(shared[0].type,'image/png');
  nav.share=async()=>{throw Object.assign(Error(),{name:'AbortError'})};
  await b.onclick();
  assert.equal(downloads.length,1);
  assert.ok(!b.disabled);
  // 건너뛰어 게임 그림이 사라진 뒤에도 결과 화면에서 같은 판을 저장할 수 있어요.
  w.run('galaSkip();galaTick()');
  assert.ok(get('gala').hidden&&!get('end').hidden);
  nav.canShare=()=>false;
  const end=get('endSave');
  fail=true;await end.onclick();
  assert.ok(!end.disabled&&end.textContent.includes('재시도'));
  fail=false;await end.onclick();
  assert.equal(downloads.length,2);
  assert.equal(downloads[1][0],name);
  assert.equal(w.errs.length,0);
  console.log('시상식 사진 OK — PNG, 이름과 복수 수상, 공유·취소, 재시도, 결과 화면');
}
check().catch(e=>{console.error(e);process.exitCode=1});
