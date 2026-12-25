// 소리를 파일로 뽑아 재요. 귀로 듣는 것을 대신하지는 못하지만, 찢어짐·크기·끊김은 숫자로 알 수 있어요.
//   node sound.js score            악보 검사: 마디 길이, 화음과 부딪히는 음
//   node sound.js songs [폴더]     곡마다 heat 0~3을 차례로 연주해 WAV로 뽑고 크기를 재요
//   node sound.js sfx [폴더]       효과음 하나하나의 크기와 끝처리
//   node sound.js cues            휴대폰 스피커에서 예고가 구별되는지, 닮은 소리 찾기
//   node sound.js air [폴더]       숲의 배경 소리
//   node sound.js loops            이어 붙인 자리
//   node sound.js crowd [폴더]     test/crowd.json(crowd.js가 여섯 명 전투에서 받아 적은 것)을 다시 연주해요
const fs=require('fs'),path=require('path'),{chromium}=require('./need')('playwright');
const what=process.argv[2]||'score',dir=process.argv[3]||'/tmp/dbs-sound',SR=48000;fs.mkdirSync(dir,{recursive:true});
const db=x=>x>0?20*Math.log10(x):-120,f1=x=>x.toFixed(1).padStart(6);
/* K 가중(BS.1770, 48kHz)과 400ms 블록 */
const biq=(d,b0,b1,b2,a1,a2)=>{const o=new Float32Array(d.length);let x1=0,x2=0,y1=0,y2=0;for(let i=0;i<d.length;i++){const x=d[i],y=b0*x+b1*x1+b2*x2-a1*y1-a2*y2;x2=x1;x1=x;y2=y1;y1=y;o[i]=y}return o};
const kw=d=>biq(biq(d,1.53512485958697,-2.69169618940638,1.19839281085285,-1.69065929318241,.73248077421585),1,-2,1,-1.99004745483398,.99007225036621);
function loud(ch){const K=ch.map(kw),n=SR*.4,h=n/4,H=[],L=[];for(let i=0;i+h<=K[0].length;i+=h){let s=0;for(const d of K)for(let j=i;j<i+h;j++)s+=d[j]*d[j]/n;H.push(s)}for(let i=0;i+4<=H.length;i++)L.push(H[i]+H[i+1]+H[i+2]+H[i+3]);
  const m=a=>a.reduce((x,y)=>x+y,0)/(a.length||1),l=x=>-.691+10*Math.log10(x||1e-12);let g=L.filter(x=>l(x)>-70);g=g.filter(x=>l(x)>l(m(g))-10);return{lufs:l(m(g)),top:l(Math.max(...L,0))}}
/* 표본 사이까지 본 꼭대기(4배) */
function peak(d){let p=0;for(let i=2;i<d.length-3;i++){p=Math.max(p,Math.abs(d[i]));if(Math.abs(d[i])>.5)for(const t of[.25,.5,.75]){const a=d[i-1],b=d[i],c=d[i+1],e=d[i+2];p=Math.max(p,Math.abs(b+.5*t*(c-a+t*(2*a-5*b+4*c-e+t*(3*(b-c)+e-a)))))}}return p}
/* 딱 소리: 둘레보다 갑자기 튀는 한 칸 */
function clicks(d){let n=0,s=0,skip=0;const w=200,J=new Float32Array(d.length);for(let i=1;i<d.length-1;i++)J[i]=Math.abs(d[i+1]-2*d[i]+d[i-1]);
  for(let i=1;i<w;i++)s+=J[i];
  for(let i=w+1;i<d.length-1;i++){s+=J[i-1]-J[i-1-w];if(i<skip||J[i]<.12||J[i]<40*s/w+.05)continue;n++;skip=i+2000;if(process.env.WHERE)console.log('   딱',(i/SR-.006).toFixed(3),J[i].toFixed(3))}return n}
function wav(file,ch){const n=ch[0].length,b=Buffer.alloc(44+n*4);b.write('RIFF',0);b.writeUInt32LE(36+n*4,4);b.write('WAVEfmt ',8);b.writeUInt32LE(16,16);b.writeUInt16LE(1,20);b.writeUInt16LE(2,22);b.writeUInt32LE(SR,24);b.writeUInt32LE(SR*4,28);b.writeUInt16LE(4,32);b.writeUInt16LE(16,34);b.write('data',36);b.writeUInt32LE(n*4,40);for(let i=0;i<n;i++)for(let k=0;k<2;k++)b.writeInt16LE(Math.max(-1,Math.min(1,(ch[k]||ch[0])[i]))*32767|0,44+i*4+k*2);fs.writeFileSync(path.join(dir,file),b)}
const un=s=>{const b=Buffer.from(s,'base64');return new Float32Array(b.buffer.slice(b.byteOffset,b.byteOffset+b.length))};
const say=(n,ch,more='')=>{const l=loud(ch),p=Math.max(...ch.map(peak));console.log(n.padEnd(22),'LUFS',f1(l.lufs),' 가장 큰 0.4초',f1(l.top),' 꼭대기 dBTP',f1(db(p)),' 딱',ch.reduce((a,d)=>a+clicks(d),0),more);return{...l,p}};
(async()=>{const b=await chromium.launch(),p=await b.newPage();p.on('pageerror',e=>console.log('ERR',e.message));await p.route(/^https:/,r=>r.abort());await p.goto('file://'+path.join(__dirname,'../index.html'));await p.waitForTimeout(300);
await p.evaluate(()=>{window.b64=d=>{const u=new Uint8Array(d.buffer,d.byteOffset,d.byteLength);let s='';for(let i=0;i<u.length;i+=32768)s+=String.fromCharCode(...u.subarray(i,i+32768));return btoa(s)};
  window.studioOf=(sec,small)=>{const c=new OfflineAudioContext(2,48000*sec,48000);return{c,m:new Mixer(c,small)}};window.done=async c=>{const r=await c.startRendering();return[b64(r.getChannelData(0)),b64(r.getChannelData(1))]}});
if(what==='score'){const bad=await p.evaluate(()=>{const out=[];for(const[k,s]of Object.entries(SONGS)){const o=readSong(s);let hard=0,on=0;for(const S of new Set(o.form.map(f=>f.k))){if(o[S].ch.length!==o[S].bars.length)out.push(`${k} ${S}: 화음 ${o[S].ch.length}마디, 가락 ${o[S].bars.length}마디`);
  o[S].bars.forEach((b,i)=>{if(b.len!==s.U)out.push(`${k} ${S} ${i+1}마디: ${b.len}칸(맞는 수 ${s.U})`);const ch=o[S].ch[i],pcs=ch.q.map(q=>(ch.pc+q)%12);for(const e of b){const strong=e.d>=s.beat;if(!strong)continue;on++;const pc=e.n%12;if(!pcs.includes(pc)&&pcs.some(q=>(pc-q+12)%12===1)){hard++;out.push(`${k} ${S} ${i+1}마디 ${e.s}칸: 긴 음 ${e.n}이 화음 바로 위 반음`)}}})}
  for(const r of['kick','snare','hat','low'])if(s[r]&&s[r].length!==s.U)out.push(`${k} ${r} 길이 ${s[r].length}`);for(const a of s.arp)if(a.length!==s.U)out.push(`${k} arp 길이 ${a.length}`)}return out});console.log(bad.length?bad.join('\n'):'악보 이상 없음')}
if(what==='songs')for(const k of await p.evaluate(()=>Object.keys(SONGS))){if(process.argv[4]&&!process.argv[4].split(',').includes(k))continue;const q=await p.evaluate(async k=>{const s=SONGS[k],S=16,L=s.war?[1,2,3]:s.low?[0,1,2]:[0],{c,m}=studioOf(S*L.length+3);const b=new Band(m),t0=performance.now();b.start(k,.05);L.forEach((h,i)=>b.run(S*(i+1),{heat:h,up:h>2?2:0,fast:h>2?1.05:1,bright:2}));const ms=performance.now()-t0;return{L,S,ms,ch:await done(c)}},k);
  const ch=q.ch.map(un);wav(k+'.wav',ch);say(k,ch);if(q.L.length>1)q.L.forEach((h,i)=>say('  heat '+h,ch.map(d=>d.subarray((i*q.S+1)*SR,(i+1)*q.S*SR))))}
if(what==='sfx'){for(const k of await p.evaluate(()=>Object.keys(SFX))){const q=await p.evaluate(k=>{const S=SFX[k],w=S.len?0:k==='gather'?1.5:.8,t0=performance.now(),d=bake(S,w,0)(48000);return{ms:performance.now()-t0,lv:S.lv,d:b64(d)}},k),d=un(q.d);wav('sfx-'+k+'.wav',[d]);let e=0;for(let i=d.length-480;i<d.length;i++)e=Math.max(e,Math.abs(d[i]));say(k,[Float32Array.from([...d,...new Float32Array(Math.max(0,SR*.5-d.length))])],` 목표 ${q.lv} 길이 ${(d.length/SR).toFixed(2)} 끝 ${f1(db(e))} 처음 ${d[0].toFixed(4)} 만들기 ${q.ms.toFixed(0)}ms`)}}
if(what==='cues'){ // 저음이 잘린 스피커(550Hz 아래를 깎음)에서 예고의 음 높이가 들리는지, 짧은 소리끼리 너무 닮지 않았는지
  const hp=d=>{const w=2*Math.PI*550/SR,c=Math.cos(w),a=Math.sin(w)/1.414,n=1+a,f=[(1+c)/2/n,-(1+c)/n,(1+c)/2/n,-2*c/n,(1-a)/n];return biq(biq(d,...f),...f)};
  const pitch=(d,t)=>{let best=0,at=0;for(let f=350;f<2600;f*=1.0145){let a=0,b=0;for(let i=0;i<SR*.09;i++){const y=(d[(t*SR|0)+i]||0)*Math.sin(Math.PI*i/(SR*.09));a+=y*Math.cos(2*Math.PI*f*i/SR);b+=y*Math.sin(2*Math.PI*f*i/SR)}const p=a*a+b*b;if(p>best){best=p;at=f}}return Math.round(at)};
  const get=async(k,w,i)=>un(await p.evaluate(([k,w,i])=>b64(bake(SFX[k],w,i)(48000)),[k,w,i]));
  for(const k of['jump','move'])for(const i of[-5,0,6]){const d=await get(k,.8,i),q=hp(d),P=[0,.42,.74].map(x=>pitch(q,x*.8+.01)),up=P[0]<P[1]&&P[1]<P[2],down=P[0]>P[1]&&P[1]>P[2];console.log((k==='jump'?up:down)?'OK  ':'FAIL',k,'옮김',i,'작은 스피커에서 들리는 음',P.join(' → ')+'Hz','저음이 잘려 줄어든 크기',f1(loud([q]).top-loud([d]).top),'dB')}
  const names=await p.evaluate(()=>Object.keys(SFX).filter(k=>!/^(ult_|up$|land$|form$)/.test(k))),V=[];for(const k of names){const d=hp(await get(k,.8,0)),v=[];for(let t=0;t<12;t++)for(let b=0;b<12;b++){const f=500*2**(b*.36),n=SR*.06;let a=0,e=0;for(let i=0;i<n;i+=2){const y=d[(t*n|0)+i]||0;a+=y*Math.cos(2*Math.PI*f*i/SR);e+=y*Math.sin(2*Math.PI*f*i/SR)}v.push(Math.log10(1e-1+a*a+e*e))}const m=v.reduce((a,b)=>a+b)/v.length,z=v.map(x=>x-m),l=Math.hypot(...z);V.push([k,z.map(x=>x/l)])}
  const T=[];for(let i=0;i<V.length;i++)for(let j=0;j<i;j++)T.push([V[i][1].reduce((a,x,q)=>a+x*V[j][1][q],0),V[j][0],V[i][0]]);T.sort((a,b)=>b[0]-a[0]);console.log('가장 닮은 소리:',T.slice(0,10).map(q=>`${q[1]}~${q[2]} ${q[0].toFixed(2)}`).join(', '))}
if(what==='air')for(const k of await p.evaluate(()=>Object.keys(AIR))){const q=await p.evaluate(async k=>{const{c,m}=studioOf(20),a=new Air(m);a.go(k,.02);for(let t=.05;t<19;t+=.1)a.tick(t,1);const d=bedOf(...AIR[k].bed)(16000),n=d.length;let e=0;for(let i=1;i<n;i++)e=Math.max(e,Math.abs(d[i]-d[i-1]));return{seam:Math.abs(d[0]-d[n-1])/e,ch:await done(c)}},k),ch=q.ch.map(un);wav('air-'+k+'.wav',ch);say('배경 '+k,ch,' 이음새 '+q.seam.toFixed(2))}
if(what==='loops'){const r=await p.evaluate(()=>{const out=[];for(const kind of['pad','choir'])for(const n of[50,57,62,69]){const d=makeLoop(kind,midi(n),24000),N=d.length;let m=0;for(let i=1;i<N;i++)m=Math.max(m,Math.abs(d[i]-d[i-1]));out.push([kind+n,Math.abs(d[0]-d[N-1])/m,Math.max(...d)])}return out});for(const[k,a,q]of r)console.log(k.padEnd(10),'이음새에서 튀는 정도(1 아래면 다른 곳과 같음)',a.toFixed(2),'꼭대기',q.toFixed(2))}
if(what==='crowd'){const log=JSON.parse(fs.readFileSync(process.env.LOG||path.join(dir,'crowd.json')));const CUE=e=>['jump','move','gather'].includes(e.id);for(const e of log.sfx)if(CUE(e))e.o.rate=1;
  /* STACK=1: 예고마다 여섯 직업의 궁극기를 한꺼번에 겹쳐서 가장 나쁜 경우를 봐요 */
  if(process.env.STACK){for(const e of log.sfx.filter(CUE))['guard','stone','hunter','shade','herb','bard'].forEach((r,j)=>log.sfx.push({k:`ult_${r}/0/0`,id:'ult_'+r,i:0,w:0,t:Math.max(.01,e.t-.2+j*.06),o:{v:j?.7:1}}));log.sfx.sort((a,b)=>a.t-b.t)}
  const got={};for(const[small,only]of[[false,''],[true,''],[false,'cue'],[false,'rest']]){const q=await p.evaluate(async({log,small,only})=>{const sec=Math.ceil(log.sec)+3,{c,m}=studioOf(sec,small),b=new Band(m),cue=e=>['jump','move','gather'].includes(e.id);let kept=0,most=0;b.start(log.song,.05);window.setTimeout=()=>0;
  const mus=log.mood;let mi=0;if(only!=='cue')for(let t=0;t<log.sec;t+=.1){while(mi+1<mus.length&&mus[mi+1][0]<=t)mi++;b.run(t+.45,mus[mi]?.[1]||{heat:1})}
  for(const e of log.sfx){if(only==='cue'&&!cue(e))continue;const S=SFX[e.id],mk=bake(S,e.w,e.i),hush=only==='rest'&&cue(e);if(m.play(e.k,S,{...e.o,t:e.t,make:hush?sr=>mk(sr).fill(0):mk})){kept++;most=Math.max(most,m.live.length)}}return{all:log.sfx.length,kept,most,ch:await done(c)}},{log,small,only});
  const ch=q.ch.map(un);if(only){got[only]=ch.map(kw);continue}wav(`crowd${small?'-phone':''}.wav`,ch);say('여섯 명'+(small?' 휴대폰':''),ch,` 부른 소리 ${q.all} 난 소리 ${q.kept} 한꺼번에 ${q.most}`)}
  /* 예고의 세 번 북소리가 나머지 소리보다 얼마나 큰지(0.12초씩) */
  const thin=d=>{const w=2*Math.PI*550/SR,c=Math.cos(w),a=Math.sin(w)/1.414,n=1+a,f=[(1+c)/2/n,-(1+c)/n,(1+c)/2/n,-2*c/n,(1-a)/n];return biq(biq(d,...f),...f)};
  for(const how of['보통 스피커','휴대폰 스피커']){if(how[0]==='휴')for(const k in got)got[k]=got[k].map(thin);const pow=(K,t)=>{let s=0;for(const d of K)for(let i=t*SR|0;i<(t+.12)*SR&&i<d.length;i++)s+=d[i]*d[i];return 10*Math.log10(s+1e-9)},D=[];for(const e of log.sfx.filter(e=>['jump','move','gather'].includes(e.id)))D.push(Math.max(...[0,.42,.74].map(k=>k*e.w-(e.o.off||0)).filter(x=>x>=0).map(x=>pow(got.cue,e.t+x+.012)-pow(got.rest,e.t+x+.012))));
  if(D.length){D.sort((a,b)=>a-b);console.log(how,'보스 예고',D.length+'번, 나머지 소리보다 큰 정도(dB): 가장 묻힌 것',f1(D[0]),'가운데',f1(D[D.length>>1]))}}}
await b.close()})();
