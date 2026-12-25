/* ===== 배경 음악 =====
   파일 없이 그 자리에서 연주해요. 곡마다 화음과 가락을 적어 두고, 싸움이 얼마나 급한지(heat 0~3)에 따라 악기가 한 박 안에 들고 나요.
   0 걷기: 화음, 잔잔한 분산화음, 가락 / 1 싸움: 저음과 북 / 2 몰림: 받쳐 주는 가락과 잔북 / 3 막판: 합창, 한 음 위로, 조금 더 빠르게
   모든 곡은 "등불 가락"(솔-도-레-미) 한 토막을 나눠 가져요. 보스도 원래 등불지기였으니까요.

   U=한 마디의 칸 수, beat=한 박의 칸 수, bpm=1분의 박 수, ch=화음(한 마디씩), tune=가락("음이름:칸 수", 마디는 |, 쉼은 -)
   form=부르는 순서. ~가 붙으면 가락 없이 쉬어 가요. arp와 low의 숫자는 화음의 몇 번째 음인지, 북은 x 세게 o 보통 . 쉼 */
const SONGS={
  camp:{root:62,mode:'maj',U:8,beat:2,bpm:72,lead:'kalimba',vol:0.84,form:'A A2 B B2 ~A ~B2',arp:['0.2.1.2.','02132132'],
    A:{ch:'Dadd9 Bm7 Gmaj7 Asus4',tune:'a4:1 d5:1 e5:1 f#5:3 e5:1 d5:1 | b4:3 d5:1 f#5:2 e5:2 | d5:3 b4:1 g4:2 b4:2 | a4:6 -:2'},
    A2:{ch:'Dadd9 Bm7 Em7 A',tune:'a4:1 d5:1 e5:1 f#5:3 a5:2 | f#5:3 e5:1 d5:2 b4:2 | g4:2 b4:2 e5:3 d5:1 | c#5:6 -:2'},
    B:{ch:'Gmaj7 A F#m7 Bm7',tune:'b4:2 d5:2 g5:3 f#5:1 | e5:4 c#5:2 e5:2 | f#5:3 e5:1 c#5:2 a4:2 | b4:6 -:2'},
    B2:{ch:'Gmaj7 A Dadd9 Dadd9',tune:'b4:2 d5:2 g5:2 a5:2 | e5:3 f#5:1 e5:2 c#5:2 | d5:8 | -:8'}},
  z1:{root:57,mode:'min',U:8,beat:2,bpm:90,lead:'kalimba',vol:0.69,form:'A A2 B B2 ~A A B B2 ~A2',arp:['0..2.1.2','02120212'],low:'0..0.2.0',kick:'x..o.x..',snare:'..x...x.',hat:'xoxoxoxo',
    A:{ch:'Am7 Fmaj7 C G',tune:'e4:1 a4:1 b4:1 c5:3 b4:1 a4:1 | c5:3 a4:1 f4:2 a4:2 | g4:3 c5:1 e5:2 d5:2 | b4:5 d5:1 b4:2'},
    A2:{ch:'Am7 Fmaj7 Dm7 Em7',tune:'e4:1 a4:1 b4:1 c5:3 e5:2 | f5:3 e5:1 c5:2 a4:2 | d5:3 c5:1 a4:2 f4:2 | g4:3 b4:1 e5:4'},
    B:{ch:'Dm7 Em7 Fmaj7 C',tune:'a4:2 d5:2 f5:3 e5:1 | d5:2 b4:2 g4:4 | a4:2 c5:2 f5:2 a5:2 | g5:5 e5:1 c5:2'},
    B2:{ch:'Dm7 G Am7 E',tune:'f5:3 e5:1 d5:2 a4:2 | b4:2 d5:2 g5:3 f5:1 | e5:4 c5:2 a4:2 | b4:3 g#4:1 b4:4'}},
  z2:{root:60,mode:'maj',U:6,beat:2,bpm:112,lead:'glass',vol:0.76,form:'A B ~A A B ~B',arp:['0.1.2.','021213'],low:'0...2.',kick:'x...o.',snare:'..x..o',hat:'.oxoxo',
    A:{ch:'Fmaj7 G Em7 Am7 Fmaj7 G C C',tune:'c5:2 e5:3 b4:1 | d5:4 b4:2 | g5:3 e5:1 b4:2 | c5:6 | a4:2 c5:2 e5:2 | d5:3 e5:1 d5:2 | g4:6 | -:6'},
    B:{ch:'Dm7 Am7 Fmaj7 Em7 Dm7 G Am7 Am7',tune:'f5:3 e5:1 d5:2 | c5:4 a4:2 | a5:3 g5:1 e5:2 | g5:6 | f5:2 d5:2 a4:2 | b4:3 c5:1 d5:2 | e5:6 | -:4 e5:2'}},
  z3:{root:60,mode:'min',U:8,beat:2,bpm:86,lead:'reed',vol:0.55,form:'A A2 B B2 ~A A2 ~B2',arp:['0...2...','0.120.12'],low:'0.0..00.',kick:'x..x..o.',snare:'....x..o',hat:'x.xox.xo',
    A:{ch:'Cm Ab Fm G',tune:'g4:1 c5:1 d5:1 eb5:5 | d5:2 c5:2 ab4:4 | f4:2 ab4:2 c5:3 d5:1 | b4:6 -:2'},
    A2:{ch:'Cm Ab Bb G',tune:'g4:1 c5:1 d5:1 eb5:3 g5:2 | ab5:3 g5:1 eb5:4 | f5:3 d5:1 bb4:4 | d5:3 c5:1 b4:4'},
    B:{ch:'Ab Bb Gm Cm',tune:'c5:4 eb5:4 | d5:3 eb5:1 f5:4 | d5:3 bb4:1 g4:4 | c5:6 -:2'},
    B2:{ch:'Fm Cm Dm7b5 G',tune:'ab4:2 c5:2 f5:4 | eb5:3 d5:1 c5:4 | f5:3 eb5:1 d5:2 ab4:2 | g4:8'}},
  /* 오래뿌리: 느리고 무거운 큰 걸음 */
  oldroot:{root:62,mode:'min',U:8,beat:2,bpm:104,lead:'horn',war:1,vol:0.58,form:'A A2 B A2 ~A B',arp:['0.2.1.2.','02120212'],low:'0..00.2.',kick:'x...x.o.',snare:'..x...xo',hat:'x.o.x.oo',
    A:{ch:'Dm Dm Bb A',tune:'d4:3 a4:1 d5:2 c5:2 | a4:6 f4:2 | bb4:3 d5:1 f5:2 d5:2 | c#5:4 a4:4'},
    A2:{ch:'Dm C Bb A',tune:'d4:3 a4:1 d5:2 e5:2 | e5:3 c5:1 g4:4 | f5:3 d5:1 bb4:2 d5:2 | e5:4 c#5:4'},
    B:{ch:'Gm Dm Gm A',tune:'g4:2 bb4:2 d5:4 | f5:3 e5:1 d5:2 a4:2 | bb4:2 d5:2 g5:3 f5:1 | e5:6 -:2'}},
  /* 돌등거북: 데굴데굴 구르는 셋잇단 */
  turtle:{root:67,mode:'min',U:6,beat:3,bpm:122,lead:'reed',war:1,vol:0.50,form:'A A2 B ~A A2 B',arp:['0.12.1','021021'],low:'0.00.2',kick:'x..x.o',snare:'...x..',hat:'xooxoo',
    A:{ch:'Gm Eb Cm D',tune:'g4:3 d5:2 g4:1 | bb4:2 g4:1 eb5:3 | c5:2 d5:1 eb5:2 c5:1 | d5:3 a4:3'},
    A2:{ch:'Gm F Eb D',tune:'g4:3 d5:2 g5:1 | f5:2 c5:1 a4:3 | g5:2 eb5:1 bb4:2 eb5:1 | d5:3 f#5:3'},
    B:{ch:'Eb F Gm Gm Eb F D D',tune:'bb4:3 eb5:3 | c5:3 f5:3 | d5:2 bb4:1 g5:3 | -:3 d5:3 | eb5:2 bb4:1 g5:3 | f5:2 c5:1 a5:3 | f#5:3 d5:3 | a4:6'}},
  /* 달나방 여왕: 달빛 아래의 빠른 왈츠 */
  queen:{root:59,mode:'min',U:6,beat:2,bpm:172,lead:'glass',war:1,vol:0.68,form:'A B ~A A B',arp:['0.1.2.','012321'],low:'0...2.',kick:'x...o.',snare:'..x.x.',hat:'..xoxo',
    A:{ch:'Bm G Em F#7 Bm G A F#',tune:'f#5:4 d5:2 | b4:4 d5:2 | e5:3 g5:1 b5:2 | a#5:6 | f#5:3 g5:1 f#5:2 | d5:4 b4:2 | c#5:2 e5:2 a5:2 | f#5:6'},
    B:{ch:'G A F#m Bm Em Bm F# F#',tune:'g5:4 d5:2 | e5:4 a5:2 | f#5:3 e5:1 c#5:2 | d5:6 | b4:2 e5:2 g5:2 | f#5:4 d5:2 | c#5:3 d5:1 c#5:2 | a#4:6'}},
  /* 포자 임금: 문을 걸어 잠근 채 혼자 여는 잔치 */
  king:{root:64,mode:'min',U:8,beat:2,bpm:132,lead:'pluck',war:1,vol:0.68,form:'A A2 B A2 ~A B',arp:['.1.2.1.2','01210121'],low:'0.2.0.2.',kick:'x..x..x.',snare:'..x...x.',hat:'.x.x.xox',
    A:{ch:'E F E Dm',tune:'e4:1 g#4:1 b4:1 e5:2 d5:1 c5:1 b4:1 | c5:2 a4:1 f4:1 a4:2 c5:2 | b4:1 c5:1 b4:1 g#4:2 e4:1 g#4:1 b4:1 | a4:2 f4:2 d4:4'},
    A2:{ch:'E F Dm E',tune:'e4:1 g#4:1 b4:1 e5:2 f5:1 e5:1 d5:1 | c5:2 f5:2 a4:2 c5:2 | d5:2 f5:1 e5:1 d5:1 c5:1 b4:1 a4:1 | g#4:3 b4:1 e5:4'},
    B:{ch:'Am G F E',tune:'a4:3 c5:1 e5:3 c5:1 | d5:3 b4:1 g4:2 d5:2 | c5:1 a4:1 c5:1 f5:3 e5:1 c5:1 | b4:4 g#4:4'}},
  /* 등불을 삼킨 자: 등불 가락이 단조로 달려요. 마지막 줄에서 한 번 밝아져요 */
  stag:{root:60,mode:'min',U:8,beat:2,bpm:140,lead:'horn',war:1,vol:0.50,form:'A A2 B B2 A A2 ~B B2',arp:['0.120.12','02120212'],low:'00.00.00',kick:'x..xx.x.',snare:'..x...xo',hat:'xoxoxoxo',
    A:{ch:'Cm Ab Fm G',tune:'g4:1 c5:1 d5:1 eb5:3 d5:1 c5:1 | c5:3 eb5:1 ab5:2 g5:2 | f5:3 c5:1 ab4:2 f5:2 | d5:4 b4:4'},
    A2:{ch:'Cm Bb Ab G',tune:'g4:1 c5:1 d5:1 eb5:3 g5:2 | f5:3 d5:1 bb4:4 | eb5:3 c5:1 ab5:2 g5:2 | g5:4 b5:4'},
    B:{ch:'Fm Cm Db G',tune:'ab4:2 c5:2 f5:3 g5:1 | eb5:3 d5:1 c5:4 | f5:3 db5:1 ab4:2 db5:2 | d5:3 eb5:1 d5:2 b4:2'},
    B2:{ch:'Ab Bb Cm C',tune:'c5:2 eb5:2 ab5:4 | bb5:3 ab5:1 f5:4 | g5:3 eb5:1 c5:4 | e5:6 -:2'}},
  /* 그믐 부엉이: 다섯 박이라 발이 어긋나는 밤 */
  owl:{root:65,mode:'min',U:10,beat:2,bpm:144,lead:'reed',war:1,vol:0.56,form:'A A2 B ~A A2 B',arp:['0..1..2.1.','0120121.2.'],low:'0..0..0.2.',kick:'x..x..x.o.',snare:'......x..o',hat:'x.ox.oxoxo',
    A:{ch:'Fm Db Gb C',tune:'c5:3 f5:3 ab5:2 g5:2 | f5:4 db5:4 ab4:2 | bb4:3 db5:3 gb5:4 | e5:6 g4:4'},
    A2:{ch:'Fm Db Bbm C',tune:'c5:3 f5:3 g5:2 ab5:2 | ab5:4 f5:4 db5:2 | f5:3 db5:3 bb4:4 | g5:4 e5:6'},
    B:{ch:'Db Eb Cm Fm',tune:'f5:6 ab5:4 | g5:6 bb4:4 | eb5:3 g5:3 c5:4 | ab4:10'}}};
SONGS.title={...SONGS.camp,bpm:60,lead:'glass',form:'~B2 A A2 B B2 ~A'};

/* 같은 지역의 둘째, 셋째 방은 같은 가락을 다른 악기, 다른 조, 다른 순서로 불러요. shift=옮길 반음 */
Object.assign(SONGS,{
  z1b:{...SONGS.z1,vol:0.55,lead:'reed',shift:3,bpm:94,form:'B B2 A A2 ~B A B B2',arp:['0.1.2...','01201201'],low:'0.0..02.',kick:'x..x..o.',snare:'..x...x.',hat:'.xoxoxox'},
  z1c:{...SONGS.z1,vol:0.77,lead:'glass',shift:-2,bpm:86,form:'A2 B2 ~A B A2 B2',arp:['2...1.0.','20102010'],low:'0...0.2.',kick:'x...x.o.',snare:'..x..ox.',hat:'x.oxx.ox'},
  z2b:{...SONGS.z2,lead:'kalimba',shift:2,bpm:120,form:'B A ~B A B',arp:['0..12.','012012'],low:'0..0..',kick:'x..o..',snare:'..xo.x',hat:'xoxoxo'},
  z2c:{...SONGS.z2,vol:0.62,lead:'reed',shift:-3,bpm:106,form:'A ~A B B A',arp:['2.1.0.','201201'],low:'0.0.2.',kick:'x....o',snare:'..o.x.',hat:'.xo.xo'},
  z3b:{...SONGS.z3,vol:0.76,lead:'glass',shift:-2,bpm:90,form:'B B2 ~A A A2 ~B2',arp:['0.2.1.2.','02120.12'],low:'0..00...',kick:'x.o.x..o',snare:'..x...x.',hat:'xo.xxo.x'},
  z3c:{...SONGS.z3,lead:'horn',shift:2,bpm:82,form:'A2 B2 A B ~A2',arp:['0..1..2.','012.012.'],low:'0.00..0.',kick:'x..xo...',snare:'....x...',hat:'x.o.x.ox'}});

/* 이야기와 끝맺음, 쉬어 가는 방. pro=처음 이야기, dawn=숲이 깨어남, dusk=밤의 이야기, ashes=졌을 때 결과 화면, rest·trade·spring=쉼터·상인·샘 */
Object.assign(SONGS,{
  pro:{root:62,mode:'min',U:8,beat:2,bpm:60,lead:'glass',vol:0.8,form:'A B ~A',arp:['0...1.2.','0.2.1.2.'],
    A:{ch:'Dm Bbmaj7 Gm A',tune:'a4:1 d5:1 e5:1 f5:5 | d5:3 c5:1 a4:4 | bb4:2 d5:2 g5:3 f5:1 | e5:6 -:2'},
    B:{ch:'Bbmaj7 F Gm A',tune:'d5:3 f5:1 a5:4 | g5:3 f5:1 c5:4 | bb4:3 a4:1 g4:4 | a4:8'}},
  dawn:{root:62,mode:'maj',U:8,beat:2,bpm:88,lead:'horn',vol:0.56,form:'A A2 B A2 ~A B B2',arp:['0.2.1.2.','02120212'],low:'0...0.2.',kick:'x...x...',snare:'....x..o',hat:'x.o.x.oo',
    A:{ch:'D A Bm G',tune:'a4:1 d5:1 e5:1 f#5:3 e5:1 d5:1 | c#5:3 e5:1 a5:4 | b5:3 a5:1 f#5:2 d5:2 | g5:3 f#5:1 e5:2 d5:2'},
    A2:{ch:'D A G D',tune:'a4:1 d5:1 e5:1 f#5:3 a5:2 | a5:3 g5:1 e5:4 | g5:2 b5:2 a5:2 g5:2 | f#5:6 -:2'},
    B:{ch:'G A F#m Bm',tune:'b4:2 d5:2 g5:4 | e5:3 f#5:1 a5:4 | a5:2 f#5:2 c#5:4 | d5:6 -:2'},
    B2:{ch:'G A D D',tune:'b4:2 d5:2 g5:2 b5:2 | a5:3 g5:1 e5:2 c#5:2 | d5:8 | -:8'}},
  dusk:{root:57,mode:'maj',U:8,beat:2,bpm:58,lead:'glass',vol:0.8,form:'A B ~A',arp:['0..1..2.','0.1.2.1.'],
    A:{ch:'Amaj7 F#m7 Dmaj7 E',tune:'e4:1 a4:1 b4:1 c#5:5 | a4:3 g#4:1 e4:4 | f#4:2 a4:2 c#5:4 | b4:6 -:2'},
    B:{ch:'Dmaj7 E C#m7 F#m7',tune:'f#4:2 a4:2 d5:4 | b4:3 c#5:1 e5:4 | g#4:3 b4:1 e5:4 | c#5:6 -:2'}},
  ashes:{root:62,mode:'min',U:8,beat:2,bpm:62,lead:'reed',vol:0.7,form:'A B ~A',arp:['0..2..1.','0.2.1.2.'],
    A:{ch:'Dm C Bb F',tune:'f5:3 e5:1 d5:4 | e5:3 d5:1 c5:4 | d5:3 c5:1 bb4:2 a4:2 | a4:6 -:2'},
    B:{ch:'Gm Dm Bb D',tune:'bb4:2 d5:2 g5:4 | f5:3 e5:1 d5:4 | d5:2 f5:2 bb5:4 | a5:3 f#5:1 d5:4'}},
  rest:{...SONGS.camp,lead:'reed',shift:-4,bpm:62,vol:0.7,form:'B B2 A A2 ~B',arp:['0...2.1.','0.2.1.2.']},
  trade:{...SONGS.camp,lead:'pluck',shift:3,bpm:98,form:'A2 B A B2 ~A',arp:['0.12.1.2','01210121']},
  dice:{...SONGS.camp,lead:'reed',shift:-2,bpm:112,form:'A B2 A2 ~B A',arp:['01210121','0.12.1.2']},
  spring:{root:64,mode:'min',U:8,beat:2,bpm:56,lead:'glass',vol:0.8,form:'A B ~A',arp:['0..2..1.','0.2.1.2.'],
    A:{ch:'Em7 Cmaj7 Am7 Bm7',tune:'b4:1 e5:1 f#5:1 g5:5 | e5:3 b4:1 g4:4 | c5:2 e5:2 a5:4 | f#5:6 -:2'},
    B:{ch:'Cmaj7 D Em7 Em7',tune:'g5:3 e5:1 c5:4 | a4:2 d5:2 f#5:4 | e5:8 | -:8'}}});

/* ===== 악보 읽기 ===== */
const PC={c:0,d:2,e:4,f:5,g:7,a:9,b:11},QUAL={'':[0,4,7],m:[0,3,7],maj7:[0,4,7,11],m7:[0,3,7,10],7:[0,4,7,10],add9:[0,4,7,14],sus4:[0,5,7],m7b5:[0,3,6,10]};
const acc=s=>s==='#'?1:s==='b'?-1:0,readNote=s=>{const m=/^([a-g])([#b]?)(\d)$/.exec(s);return 12*(+m[3]+1)+PC[m[1]]+acc(m[2])},readChord=s=>{const m=/^([A-G])([#b]?)(.*)$/.exec(s);return{pc:(PC[m[1].toLowerCase()]+acc(m[2])+12)%12,q:QUAL[m[3]]}};
function readSong(s){if(s.read)return s.read;const o={form:s.form.split(' ').map(k=>({mute:k[0]==='~',k:k.replace('~','')}))};
  for(const k of new Set(o.form.map(f=>f.k)))o[k]={ch:s[k].ch.split(' ').map(readChord),bars:s[k].tune.split('|').map(b=>{const L=[];let at=0;for(const w of b.trim().split(/\s+/)){const[n,d]=w.split(':');if(n!=='-')L.push({s:at,n:readNote(n),d:+d});at+=+d}L.len=at;return L})};
  return s.read=o}

/* ===== 연주 =====
   한 칸씩 악보를 보내요. st={heat, up=올려 부를 반음, fast=빠르기, bright=마을이 밝아진 정도 0~3} */
const MIXV={pad:.2,arp:.3,lead:.62,low:.72,kick:.7,snare:.36,hat:.2,tom:.5,choir:.2,second:.26};
class Band{
  constructor(mix){this.m=mix;this.name='';this.key={root:62,mode:'maj'};this.heat=0}
  tone(kind,n,t,d,v,o={}){const b0=Math.round(n/3)*3,T=TONES[kind],b=this.m.part(kind+b0);if(!b)return;
    const q=this.m.start(b,t,{v,rate:2**((n-b0)/12),to:this.deck,send:this.send,wet:.3,...o});if(d<T[0]*.95)q.g.gain.setTargetAtTime(0,t+d,.07),q.s.stop(t+d+.5);return q}
  drum(kind,t,v,o={}){const b=this.m.part(kind);if(b)this.m.start(b,t,{v,to:this.deck,...o})}
  hold(kind,n,t,d,v){const b=this.m.part(kind+n);if(!b)return;
    for(const s of[-1,1]){const q=this.m.start(b,t,{v:0,rate:1+s*.0016,pan:s*.55,to:this.deck,send:this.send,wet:.35,loop:true,off:s>0?.77:0}),g=q.g.gain;g.setValueAtTime(0,t);g.linearRampToValueAtTime(v,t+d*.3);g.setValueAtTime(v,t+d*.75);g.linearRampToValueAtTime(0,t+d*1.2);q.s.stop(t+d*1.2+.05)}}
  /* 새 곡 시작과, 하던 곡이 스르르 빠지기 */
  start(name,t){const c=this.m.c,v=SONGS[name].vol,G=()=>{const g=c.createGain();g.gain.setValueAtTime(0,t);g.gain.setTargetAtTime(v,t,.1);return g};
    this.deck=this.out=G();this.send=G();this.out.connect(this.m.music);this.send.connect(this.m.hallM);
    Object.assign(this,{name,i:0,bar:0,step:0,at:t,heat:0,up:0,fast:1,n:0})}
  hush(t){const L=[this.out,this.send];this.name='';for(const g of L){g.gain.cancelScheduledValues(t);g.gain.setTargetAtTime(0,t,.16)}setTimeout(()=>L.forEach(g=>g.disconnect()),4000)}
  /* 화음 음을 lo 위에서부터 차례로 */
  voices(ch,lo){return ch.q.map(k=>{let n=ch.pc+k%12;while(n<lo)n+=12;return n}).sort((a,b)=>a-b)}
  run(until,st){
    const s=SONGS[this.name],o=readSong(s),now0=this.m.c.currentTime;if(this.at<now0-.02){this.late=(this.late|0)+1;this.at=now0+.05} // 멈췄다 돌아오면 밀린 음은 버려요
    while(this.at<until){
      const f=o.form[this.i],sec=o[f.k],q=this.step,t=this.at;
      if(q===0){this.up=(st.up||0)+(s.shift||0);this.fast=st.fast||1}
      if(q%s.beat===0&&st.heat!==this.heat){if(st.heat>this.heat&&this.n)this.drum(st.heat>1?'gong':'tom',t,.32);this.heat=st.heat}
      const u=60/s.bpm/s.beat/this.fast,h=this.heat,up=this.up,ch=sec.ch[this.bar],last=this.bar===sec.ch.length-1,V=MIXV,r=rngOf(this.n*13+7),big=q%s.beat===0;this.key={root:s.root+up,mode:s.mode};
      if(q===0){const d=s.U*u;for(const n of this.voices(ch,s.war?50:53))this.hold('pad',n+up,t,d,V.pad*(s.war?.8:1)*(h>1?.8:1));if(h>2)for(const n of this.voices(ch,60).slice(0,3))this.hold('choir',n+up,t,d,V.choir)}
      if(!f.mute||h>1)for(const e of sec.bars[this.bar])if(e.s===q){const T=t+(r()-.5)*.01,v=V.lead*(big?1:.82)*(h?1.06:.9);this.tone(s.lead,e.n+up,T,e.d*u*1.02,v,{pan:-.08,wet:h?.25:.5});
          if(h>1&&e.d>1)this.tone(s.lead==='horn'?'reed':'horn',e.n+up-12,T,e.d*u,V.second*.8,{pan:.3,wet:.2})}
      const L=this.voices(ch,60),a=s.arp[h||st.bright>1?1:0][q],k=+a;if(a!=='.')this.tone(s.lead==='pluck'?'kalimba':'pluck',L[k%L.length]+12*(k/L.length|0)+up,t,u*2.2,V.arp*(big?1:.75)*(h?.85:.8),{pan:.28,wet:.35});
      if(!h&&s.root&&q===0)this.tone('bass',this.lowOf(ch)+up,t,u*s.U*.7,V.low*.4);
      if(!h&&st.bright>2&&q===s.beat&&this.bar%2)this.tone('glass',L[L.length-1]+12+up,t,1.4,V.arp*.5,{pan:-.4,wet:.8});
      if(h&&s.low){const b=s.low[q];if(b!=='.')this.tone('bass',this.lowOf(ch)+(b==='2'?7:0)+up,t,u*1.5,V.low);
        const fill=last&&q>=s.U-s.beat*1&&h>0,hit=(row,kind,v,o)=>{const x=row[q];if(x!=='.')this.drum(kind,t,v*(x==='x'?1:.6),o)};
        hit(s.kick,'kick',V.kick);if(!fill)hit(s.snare,'snare',V.snare,{pan:-.1});hit(s.hat,'hat',V.hat*(h>1?1.1:.8),{pan:.35});
        if(h>1)this.drum('hat',t+u/2,V.hat*.5,{pan:-.35});
        if(h>2&&!big)this.drum('tom',t,V.tom*.42,{pan:.2});
        if(fill)for(const z of h>1?[0,.5]:[0])this.drum('tom',t+z*u,V.tom*(.6+.4*(q-s.U+s.beat+z)/s.beat),{pan:z?.25:-.25})}
      this.at+=u;this.n++;if(++this.step>=s.U){this.step=0;if(++this.bar>=sec.ch.length){this.bar=0;this.i=(this.i+1)%o.form.length}}}}
  lowOf(ch){let n=ch.pc+24;while(n<33)n+=12;return n}
  /* 짧은 마무리: 이겼을 때, 졌을 때. 어느 조에도 맞게 셋째 음을 빼고, 그동안 곡은 잠깐 물러나요 */
  sting(kind,t){if(this.out&&this.name){const g=this.out.gain;g.setTargetAtTime(.3,t,.08);g.setTargetAtTime(SONGS[this.name].vol,t+1.3,.5)}
    const r=this.key.root+(this.key.root>64?-12:0),out=this.deck,send=this.send;this.deck=this.m.music;this.send=this.m.hallM;
    const L={win:[[0,7],[.13,12],[.26,14],[.39,19]],boss:[[0,7],[.18,12],[.36,14],[.54,19],[1.08,14],[1.26,19],[1.44,24]],lose:[[0,12],[.35,10],[.7,7],[1.2,0]]}[kind];
    for(const[a,n]of L){this.tone(kind==='lose'?'reed':'kalimba',r+n+(kind==='lose'?0:12),t+a,1.6,.55,{wet:.6});if(kind==='boss')this.tone('horn',r+n,t+a,a>1.4?2.4:.5,.4,{wet:.4,pan:.2})}
    if(kind==='boss'){this.drum('gong',t,.6);this.drum('gong',t+1.44,.5);for(const n of[0,7,12])this.hold('choir',r+n,t+1.2,2.6,.2)}this.deck=out;this.send=send}}

/* 이 곡에 쓰이는 악기 음 모두: 소리 없이 한 번 훑어서 모아요 */
const no=()=>{},mute1={gain:{setValueAtTime:no,linearRampToValueAtTime:no,setTargetAtTime:no}},ghostBand=got=>new Band({c:{currentTime:0},part:k=>{got.add(k);return 1},start:()=>({g:mute1,s:{stop:no}})}),partsMemo=new Map();
function songParts(name){if(partsMemo.has(name))return partsMemo.get(name);const got=new Set(),b=ghostBand(got),s=SONGS[name],o=readSong(s),len=o.form.reduce((a,f)=>a+o[f.k].ch.length,0)*s.U*60/s.bpm/s.beat;
  for(const st of s.war?[{heat:1},{heat:2},{heat:3,up:2}]:[{heat:0,bright:3},{heat:2}]){Object.assign(b,{name,i:0,bar:0,step:0,at:0,n:0,heat:0});b.run(len-.01,st)}const L=[...got];partsMemo.set(name,L);return L}
/* 마무리 가락은 음이 다 준비되면 바로 */
function playSting(kind,t){const got=new Set(),b=ghostBand(got);b.key=tune.key;b.sting(kind,0);mixer.when([...got],()=>{if(tune&&songOn&&soundOn()&&ac.currentTime<t+1.5)tune.sting(kind,Math.max(t,ac.currentTime+.02))})}

/* ===== 지금 무엇을 연주할지 ===== */
let tune=null,songOn=true;try{songOn=localStorage.dbs_song!=='0'}catch{}
const taleSong={pro:'pro',end:'dawn',night:'dusk'},calmSong={rest:'rest',trade:'trade',spring:'spring',dice:'dice'};
/* 아직 노래가 없는 지역과 보스는 닮은 곳의 노래를 빌려요 */
const songOf=(k,or)=>SONGS[k]?k:or,zoneSong=d=>{const s=['','b','c'][(stepOf(d)-1)%3],z=zoneOf(d);return songOf('z'+z+s,songOf('z'+z,'z'+likeOf(z)+s))};
const songNow=()=>{if(!me.in)return'title';if(typeof tale!=='undefined'&&tale)return taleSong[tale.k]||'camp';if(camp())return $('end').hidden?'camp':R.end===2?'dawn':'ashes';if(calmRoom())return calmSong[R.k]||'camp';if(R.k==='boss'&&R.clear&&R.d>=lastOf())return'dawn';if(R.k==='boss'&&!R.clear)return R.d>=lastOf()&&R.t>=6?'stag':songOf(bossOf(R.d),'king');return zoneSong(R.d)};
/* 다음에 나올 만한 곡 */
const songNext=()=>{if(!me.in)return'camp';if(camp())return'z1';const d=R.d+1;return d>lastOf()?'dawn':stepOf(d)<PER?zoneSong(d):songOf(bossOf(d),'king')};
/* 싸움이 얼마나 급한지 */
function moodNow(){
  const st={heat:0,up:0,fast:1,bright:0};if(!me.in){st.bright=0;return st}if(songNow()==='dawn'){st.heat=2;return st}if(camp()||calmRoom()){st.bright=camp()?save.lamps:0;return st}if(R.clear)return st;const L=alive();
  if(R.k==='boss'){if(now()-R.at<1.6)return st;const B=L.filter(q=>MOBS[q.k].boss),p=B.reduce((a,q)=>a+mobHp(q),0)/Math.max(1,B.reduce((a,q)=>a+q.max,0));st.heat=p>.66?1:p>.33?2:3;if(st.heat>2){st.up=2;st.fast=1.05}return st}
  const n=L.filter(q=>(q.awake||q.act||now()-q.hit<4)&&Math.abs(q.x-me.x)<1100).length,busy=['wave','guard','twin','walk'].includes(R.k);
  if(n||busy)st.heat=1;if(n>=5+R.n||R.k==='wave'&&R.wave>=3&&n||lampRoom()&&R.lamp<R.lampMax*.4||R.k==='guard'&&R.left>0&&R.left<10||R.k==='nest'&&n&&nests().length===1||L.some(q=>q.el&&(q.awake||q.act)&&Math.abs(q.x-me.x)<900))st.heat=2;return st}
/* 급해지는 것은 바로, 잔잔해지는 것은 잠깐 기다렸다가 */
let mood={heat:0},calmAt=0;
function moodSlow(t){const m=moodNow();if(m.heat<mood.heat&&tune.name===songNow()&&!R.clear){calmAt||=t;if(t-calmAt<2.5)return mood}calmAt=0;return mood=m}
/* 화면에 따로 알림이 없는 순간들: 궁극기가 찼을 때, 파도가 올 때, 등불이 위험할 때, 내 체력이 바닥일 때 */
const heard={};
function moments(t){const s=heard,ult=me.ult>=100,room=R.ep===s.ep;
  if(ult&&!s.ult&&room)sound('ready');if(room&&R.k==='wave'&&R.wave>s.wave)sound('wave');if(room&&me.picks<s.picks&&!me.down&&!toss)sound('bless');if(room&&s.down&&!me.down&&!camp())sound('revive');
  if(lampRoom()&&!R.clear&&R.lampMax&&R.lamp<R.lampMax*.35&&t>(s.alarm||0)){s.alarm=t+4;sound('alarm')}
  if(!me.down&&!camp()&&me.hp<maxHp(me)*.28&&t>(s.beat||0)){s.beat=t+1.1;sound('heart')}
  if(room&&R.clear&&!s.clear&&!calmRoom()&&R.clear!==2&&tune)songOn&&playSting(R.k==='boss'?'boss':'win',t+(R.k==='boss'?.92:.05));if(!room&&camp()&&R.end===1&&s.ep!==undefined&&tune&&songOn)playSting('lose',t+.05);
  if(!room&&R.k==='boss')bakeBoss();
  Object.assign(s,{ult,ep:R.ep,wave:R.wave,picks:me.picks,down:me.down,clear:R.clear})}
/* 지금 곡과 다음 곡의 악기 음만 들고 있어요. 나머지는 비워서 휴대폰 메모리를 아껴요 */
function readySongs(now1,next){const L=songParts(now1),N=songParts(next),all=new Set([...L,...N]),song=k=>!k.includes('/');for(const k of mixer.bufs.keys())if(song(k)&&!all.has(k))mixer.bufs.delete(k);
  mixer.kiln.drop(song);mixer.kiln.want(L,1);mixer.kiln.want(N)}
let readyFor='',readyAt=0;
let quietAt=0;
setInterval(()=>{
  if(!ac||ac.state!=='running')return;const t=ac.currentTime;if(soundOn())bakeAll();airTick(t);const on=(me.in||!cover.hidden)&&songOn&&soundOn();
  if(!on){if(tune?.name)tune.hush(t);if(me.in&&soundOn())moments(t);return}
  tune??=new Band(mix1());const next=songNow();
  if(tune.name&&tune.name!==next&&!quietAt){quietAt=t+(me.in&&R.clear&&!camp()&&!calmRoom()?R.k==='boss'?4:3.2:me.in&&camp()&&R.end===1?2.2:.5);tune.hush(t);readyFor=''}
  if(me.in)moments(t);
  /* 쉬는 동안 새 곡의 음을 만들어요. 다 되면 시작하고, 너무 오래 걸리면 있는 것만으로 시작해요 */
  if(!tune.name&&readyFor!==next){readyFor=next;readyAt=t;readySongs(next,songNext())}
  if(quietAt>t)return;
  if(tune.name!==next){if(t-readyAt<4&&songParts(next).some(k=>mixer.lacks(k)))return;quietAt=0;tune.start(next,t+.08);mood={heat:0}}
  mixer.dull.frequency.setTargetAtTime(me.in&&me.down?620:18000,t,.15);
  tune.run(t+.45,moodSlow(t))},100);
const songLabel=()=>{$('song').textContent=songOn?'음악 끄기':'음악 켜기'};songLabel();
$('song').onclick=()=>{songOn=!songOn;try{localStorage.dbs_song=songOn?'1':'0'}catch{}songLabel();$('song').blur()};
