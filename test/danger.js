// 다치는 것이 모두 붉은 표시를 달고 나오는지, 우리 편 그림에 붉은색과 분홍이 없는지: node danger.js (브라우저 없이 20초쯤)
// 규칙은 js/art-mobs.js의 '다치는 것의 표시'에 있어요
const fs=require('fs'),path=require('path'),ROOT=path.join(__dirname,'..');let bad=0;const fail=(...a)=>{bad++;console.log('FAIL',...a)};
/* 1. 우리 편 그림의 색 */
const hue=c=>{const[r,g,b]=[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)/255),M=Math.max(r,g,b),m=Math.min(r,g,b),d=M-m,l=(M+m)/2;if(!d)return[0,0,l];const u=M===r?((g-b)/d)%6:M===g?(b-r)/d+2:(r-g)/d+4;return[(u*60+360)%360,d/(1-Math.abs(2*l-1)),l]};
const red=c=>{const[h,s,l]=hue(c);return(h>=312||h<=27)&&s>.4&&l>.34&&l<.93};
const OURS='skills art-skills art-evolve evolve art-blows art-relic relic art-teamlamp teamlamp bless melt forms art-links links paths art-paths art-fx art-cast fx-guard fx-stone fx-hunter fx-shade fx-herb fx-bard'.split(' ');
const OK={'skills.js':['#ff9477']}; // 내가 맞은 숫자
for(const f of OURS){const p=path.join(ROOT,'js',f+'.js');if(!fs.existsSync(p))continue;fs.readFileSync(p,'utf8').split('\n').forEach((t,i)=>{for(const[c]of t.matchAll(/#[0-9a-fA-F]{6}/g))if(red(c)&&!/'#ff6b5c'/.test(`'${c}'`)&&!OK[f+'.js']?.includes(c))fail(`js/${f}.js:${i+1}`,c,'우리 편 그림에 붉은색이나 분홍')})}
/* 2. 적의 공격을 하나씩: 때리기 전에, 그리고 날아가는 동안 붉은 표시가 그려지는지 */
const w=require('./stage')({art:0,w:900,h:420});w.go(.2);w.join();w.go(.3);const run=w.run;
run(`globalThis.__red=0;{const o=g;for(const k of['strokeStyle','fillStyle']){let v='#000';Object.defineProperty(o,k,{configurable:true,get:()=>v,set:x=>{v=x;if(x===DNG)__red++}})}const d=o.drawImage;o.drawImage=(i,...a)=>{if(i===tellDisc||i===foeRing.c||i===glow(DNG))__red++;return d(i,...a)}}`);
/* 판정이 없는 것. 첫 공격은 화면이 막 켜질 때라 한 번 버리고 다시 재요 */
const SKIP=new Set(['carried','dropped']);
run('enterRoom([R.ep+1,77,2,"hunt",1,0,0],true)');w.go(.5);
const Z=[...run('KIND')].filter(k=>run(`MOBS['${k}'].acts.length`)),done=new Set();let n=0,warm=2;
for(const k of[Z[0],...Z]){warm--;const L=[...new Set([...run(`MOBS['${k}'].acts`),...run(`[...(COMBO['${k}']||[]),...(B2['${k}']?[B2['${k}'].scene]:[])].flat()`)])];
  for(const a of L){if(SKIP.has(a)||!run(`!!ACT['${a}']`)||done.has(k+a))continue;if(warm<1)done.add(k+a),n++;
    const z=run(`(()=>{for(let z=1;z<9;z++)if(BOSSES[z]?.includes('${k}'))return z;return 1})()`);
    run(`{const L=Array.from({length:lastOf()},(_,i)=>i+1).filter(d=>zoneOf(d)===${z});enterRoom([R.ep+1,77,L[MOBS['${k}'].boss?L.length-1:0],MOBS['${k}'].boss?'boss':'hunt',1,0,0],true);R.at=now()-5;mobs.length=0;shots.length=0;fx.length=0;R.ev='';brambles=[];vents=[];sacks=[];coals=[];webs=[];brier=[];drops2=[];me.x=W/2-150;me.y=ground(me.x);cam.x=me.x;const q=addMob(1,'${k}',W/2);q.max=9e6;q.f=-1;q.stage=9;q.awake=true;q.next=now()+99;q.mine=0;mobDo(q,'${a}',me.x,me.y,1)}`);
    const T=run(`ACT['${a}'].w`);let before=0;for(let t=0;t<Math.max(.1,T);t+=1/30){run('__red=0;me.hp=maxHp(me);me.down=0;if(mobs[0])mobs[0].next=now()+99');w.step(1000/30);before+=run('__red>0')}
    let shot=0,mark=0;for(let t=0;t<2.2;t+=1/30){run('__red=0;me.hp=maxHp(me);me.down=0;if(mobs[0])mobs[0].next=now()+99');w.step(1000/30);const s=run(`shots.some(s=>s.foe&&Math.abs(s.x-cam.x)<400)`);shot+=s;mark+=run('__red>0')}
    if(warm>0)continue;if(!before&&!mark)fail(k,a,'붉은 표시가 없음');else if(!before)console.log('살펴보기',k,a,'첫 예고에는 붉은 표시가 없음. 장면을 여는 공격이면 괜찮아요')}}
if(w.errs.length)fail('오류',w.errs.length,String(w.errs[0]?.stack||w.errs[0]).slice(0,300));
console.log(bad?`${bad}개 고쳐야 해요`:`OK 공격 ${n}가지 모두 붉은 표시가 있어요`);process.exit(bad?1:0);
