// 이야기 장면을 그림으로 찍고 점검해요. 브라우저 없이 돌아요.
//   node --expose-gc cine.js 폴더 '장면 정규식' [초,초] [가로 세로]   컷마다 정한 초에 찍어요. TOUCH=1 휴대폰, CALM=1 움직임 줄이기, BOSS=turtle 그 등불지기로
//   node --expose-gc cine.js check [가로 세로]                       모든 컷을 세 때에 그려 보고 오류, 글자, 길이, 그림 메모리, 한 장 그리는 시간을 봐요
// 장면 이름: pro, in1~in8, note1~note8, free1~free8(3은 없음), end, night. 1분 안쪽
const fs=require('fs'),path=require('path'),A=process.argv.slice(2),check=A[0]==='check',[W,H]=(check?A.slice(1):A.slice(3)).map(Number),secs=check?[.6,3,5.8]:(A[2]||'2,5').split(',').map(Number),only=check?process.env.ONLY||'.*':A[1]||'.*';
const w=require('./stage')({art:1,w:W||1280,h:H||720,touch:!!process.env.TOUCH,calm:!!process.env.CALM}),run=w.run;w.join({r:process.env.R||'hunter'});run('window.dt0=drawTale;drawTale=()=>{}');
if(process.env.BOSS)run(`for(const z in BOSSES)if(BOSSES[z].includes('${process.env.BOSS}'))BOSSES[z]=['${process.env.BOSS}']`);
const view=()=>w.doc.getElementById('view').real,LONG=run('LONG'),KEYS=['pro',...LONG.flatMap(z=>['in','note','free'].map(k=>k+z)),'end','night'].filter(k=>run(`TALES['${k}']?.length>0`)&&new RegExp('^('+only+')$').test(k));
/* 글꼴에 들어 있는 글자 */
const have=new Set();{const c=fs.readFileSync(path.join(__dirname,'../css/font.css'),'utf8');for(const q of /Gowun Batang"[\s\S]*?unicode-range:([^}]*)}/.exec(c)[1].split(',')){const[a,b]=q.trim().slice(2).split('-').map(v=>parseInt(v,16));for(let i=a;i<=(b||a);i++)have.add(i)}}
let bad=0,top=0,topAt='',slow=0,slowAt='',cuts=0,sum=0;const ok=(v,s)=>{if(!v){bad++;console.log('FAIL',s)}};
const rest=()=>new Promise(r=>setImmediate(r)),dot=()=>{view().getContext('2d').getImageData(0,0,1,1);run('lg.getImageData(0,0,1,1)');global.gc?.()};
/* 이 붓은 큰 캔버스를 옮겨 그릴 때마다 통째로 베껴서 메모리가 금방 차요. 배경 네 겹은 그림으로 바꿔 둬요 */
const {loadImage}=require(require('./need').path('@napi-rs/canvas')),still=async L=>{for(let i=0;i<4;i++){const c=run(L+`[${i}]`),v=Array.isArray(c)?c[0]:c;if(!v?.getContext)continue;const m=await loadImage((v.real||v).toBuffer('image/png'));w.win.__im=m;run(Array.isArray(c)?`${L}[${i}][0]=window.__im`:`${L}[${i}]=window.__im`)}};
const stillPic=async()=>{for(const k of run("Object.keys(cineArt)")){const v=run(`cineArt['${k}']`);if(k==='amir'||!v?.getContext)continue;w.win.__im=await loadImage((v.real||v).toBuffer('image/png'));run(`cineArt['${k}']=window.__im`)}};
module.exports={w,run,still,stillPic,view};if(require.main===module)(async()=>{run('bakeUp(2)');await still('backs');for(const k of KEYS){const z=+k.slice(-1),d=z?LONG.indexOf(z)*8+1:0,kind=k.startsWith('free')?'boss':k.startsWith('note')?'chief':'hunt';run('if(zoneArt.zone){zoneArt.zone=0;zoneArt.backs.length=0}');if(z||k==='pro'){run(`R.d=${z?d-1+(kind==='boss'?7:kind==='chief'?3:0):0};goRoom('${kind}')`);w.go(.05)}else{run("goRoom('camp');stopTale()");w.go(.05)}if(d){run('zoneForest(land.zone)');await still('zoneArt.backs')}
  const L=run(`TALES['${k}'].length`);for(let i=0;i<L;i++){cuts++;const say=run(`sayOf(TALES['${k}'][${i}])`),long=run(`lineTime(TALES['${k}'][${i}])`);sum+=long;
    for(const c of say)if(c.trim()&&!have.has(c.codePointAt(0)))ok(0,`${k} ${i+1}컷: 글꼴에 없는 글자 '${c}'`);ok(say.length<=62,`${k} ${i+1}컷: 글이 길어요(${say.length}자)`);ok(long>=4&&long<=9,`${k} ${i+1}컷: ${long}초`);ok(long>=say.length*.1+1,`${k} ${i+1}컷: 읽기에 짧아요 ${long}초 ${say.length}자`);
    for(const q of secs){const n=w.errs.length,go=()=>run(`tale={k:'${k}',L:TALES['${k}'],i:${i},t0:now()-${q},ep:R.ep,shared:1};Object.assign(cineWas,{k:'${k}',i:${i},L:tale.L,at:0,first:${i===0},cued:99});window.dt0(performance.now()/1000)`);
      try{go()}catch(e){ok(0,`${k} ${i+1}컷 ${q}초: ${e.message} ${(e.stack||'').split('\n')[1]}`);continue}
      await stillPic();if(check&&q===secs[1]){dot();const a=process.hrtime.bigint();for(let j=0;j<4;j++){go();dot()}await rest();const ms=Number(process.hrtime.bigint()-a)/4e6;if(ms>slow){slow=ms;slowAt=k+' '+(i+1)}}
      dot();if(!check){const x=view().getContext('2d'),f=Math.max(17,view().height*.036);x.save();x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;x.globalCompositeOperation='source-over';x.font=f+'px "WenQuanYi Zen Hei"';x.textAlign='center';x.fillStyle='#fff2c4';const who=run(`whoOf(TALES['${k}'][${i}])||''`);x.fillText(who?`${who}  “${say}”`:say,view().width/2,view().height*.93);x.restore();fs.mkdirSync(A[0],{recursive:true});fs.writeFileSync(`${A[0]}/${k}_${i+1}_${q}.png`,view().toBuffer('image/png'))}
      ok(run('g.globalAlpha')===1&&run('g.globalCompositeOperation')==='source-over',`${k} ${i+1}컷 ${q}초: 붓을 되돌리지 않았어요`)}
    global.gc?.();await rest()}

  const mb=run('Object.values(cineArt).reduce((a,c)=>a+c.width*c.height*4,0)+(cineWas.c?cineWas.c.width*cineWas.c.height*4:0)')/1048576;if(mb>top){top=mb;topAt=k}run('tale=null;cineFree()');ok(run('Object.keys(cineArt).length')===0,k+': 장면이 끝나도 그림이 남아요')}
ok(!w.errs.length,'오류 '+w.errs[0]?.stack);
if(check)console.log(`컷 ${cuts}개, 모두 이어 보면 ${Math.round(sum/6)/10}분. 장면 그림 메모리 많아야 ${top.toFixed(1)}MB(${topAt}), 가장 오래 걸리는 한 장 ${slow.toFixed(0)}ms(${slowAt})`);console.log(bad?`실패 ${bad}`:'모두 OK');})();
