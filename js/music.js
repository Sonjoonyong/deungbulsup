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

/* ===== 긴 모험의 새 지역 =====
   지역마다 박자, 악기, 빠르기를 다르게 해서 두 시간을 이어 들어도 같은 곳에 있는 것 같지 않게 해요. 모두 첫 마디에서 등불 가락(솔-도-레-미)을 불러요.
   pick=분산화음 악기, second=받치는 악기, kit=북 바꾸기, oct=가락을 올릴 반음, mel=가락의 크기, pedal=저음이 으뜸음에 머묾, dark=같은 가락을 단조로 */
Object.assign(SONGS,{
  /* 안개 호수: 노 젓는 여섯 박. 안개 너머의 피리 */
  z4:{root:65,mode:'maj',U:6,beat:3,bpm:66,lead:'flute',second:'reed',kit:{hat:'shaker'},vol:.56,mel:.85,form:'A A2 B B2 ~C A A2 C B2 ~B',arp:['0.12.1','012321'],low:'0....2',kick:'x....o',snare:'...x..',hat:'x.ox.o',
    A:{ch:'Fmaj7 C Dm7 Bbmaj7',tune:'c5:1 f5:1 g5:1 a5:3 | g5:3 e5:2 c5:1 | d5:2 f5:1 a5:3 | a5:2 f5:1 d5:3'},
    A2:{ch:'Fmaj7 Am7 Gm7 C',tune:'c5:1 f5:1 g5:1 a5:2 c6:1 | c6:3 g5:2 e5:1 | bb5:2 a5:1 g5:2 d5:1 | g5:6'},
    B:{ch:'Bbmaj7 Am7 Gm7 Fmaj7',tune:'d5:3 f5:2 a5:1 | g5:3 e5:2 c5:1 | bb4:2 d5:1 g5:2 f5:1 | a5:3 c5:3'},
    B2:{ch:'Bbmaj7 C F F',tune:'d5:3 f5:3 | e5:2 g5:1 c6:3 | a5:6 | -:6'},
    C:{ch:'Dm7 Am7 Bbmaj7 Csus4',tune:'f5:5 e5:1 | c5:6 | d5:2 f5:1 a5:3 | g5:6'}},
  /* 가시덤불 성: 비어 있는 큰 방의 옛 춤곡 */
  z5:{root:64,mode:'min',U:8,beat:2,bpm:98,lead:'cembalo',second:'reed',kit:{snare:'tabor'},vol:.76,form:'A A2 B C ~A A B2 C A2 ~B',arp:['0.1.2.1.','02120212'],low:'0...0.2.',kick:'x.....x.',snare:'..xo..xo',hat:'o...o...',
    A:{ch:'Em D C B',tune:'b4:1 e5:1 f#5:1 g5:2 f#5:1 e5:2 | f#5:3 d5:1 a4:2 d5:2 | e5:1 g5:1 c6:2 b5:1 a5:1 g5:2 | f#5:3 d#5:1 b4:4'},
    A2:{ch:'Em Am D G',tune:'b4:1 e5:1 f#5:1 g5:2 a5:1 b5:2 | c6:2 b5:1 a5:1 e5:2 a5:2 | a5:1 g5:1 f#5:2 d5:2 f#5:2 | g5:4 b4:4'},
    B:{ch:'C F#m7b5 B Em',tune:'e5:2 g5:2 c6:2 b5:1 a5:1 | a5:2 f#5:1 e5:1 c5:4 | b4:1 d#5:1 f#5:2 a5:2 f#5:1 d#5:1 | e5:6 -:2'},
    B2:{ch:'Am Em F#m7b5 B',tune:'c5:2 e5:2 a5:3 g5:1 | g5:2 e5:2 b4:4 | a4:2 c5:2 f#5:2 e5:2 | d#5:3 f#5:1 b5:4'},
    C:{ch:'G D Em C',tune:'d5:3 b4:1 g5:4 | f#5:3 e5:1 d5:4 | e5:3 f#5:1 g5:2 b5:2 | c6:4 g5:4'}},
  /* 수정 동굴: 일곱 박. 메아리가 늘 한 박 늦게 돌아와요 */
  z6:{root:64,mode:'maj',U:7,beat:2,bpm:122,lead:'glass',pick:'kalimba',vol:.66,form:'A B C ~A A C B ~C',arp:['0.1.2.1','0121021'],low:'0..0..2',kick:'x...o..',snare:'..x..x.',hat:'x.x.xoo',
    A:{ch:'Emaj7 F#m7 Emaj7 C#m7 Amaj7 B C#m7 C#m7',tune:'b4:1 e5:1 f#5:2 g#5:3 | a5:2 f#5:2 e5:3 | g#5:4 b4:3 | e5:2 d#5:2 c#5:3 | c#5:2 e5:2 a5:3 | b5:2 a5:2 f#5:3 | g#5:7 | -:7'},
    B:{ch:'Amaj7 G#m7 F#m7 B Amaj7 G#m7 F#m7 B',tune:'e5:2 g#5:2 c#6:3 | b5:4 f#5:3 | a5:2 f#5:2 c#5:3 | d#5:4 f#5:3 | e5:2 a5:2 c#6:3 | b5:2 g#5:2 d#5:3 | e5:2 f#5:2 a5:3 | f#5:7'},
    C:{ch:'C#m7 Amaj7 F#m7 G#m7',tune:'g#5:4 e5:3 | c#5:4 e5:3 | a5:2 f#5:2 e5:3 | d#5:7'}},
  /* 서리 숲: 음과 음 사이가 넓은 얼음 종 */
  z7:{root:66,mode:'min',U:8,beat:2,bpm:78,lead:'celesta',pick:'glass',second:'strings',kit:{hat:'sleigh'},vol:.94,form:'A A2 ~C B B2 A C ~B A2 B2',arp:['0...2...','0.2.1.2.'],low:'0....0..',kick:'x....o..',snare:'....x...',hat:'x.o.x.o.',
    A:{ch:'F#m Dmaj7 A E',tune:'c#5:1 f#5:1 g#5:1 a5:5 | c#6:3 a5:1 f#5:4 | e5:2 a5:2 c#6:3 b5:1 | b5:4 g#5:4'},
    A2:{ch:'F#m Dmaj7 Bm7 C#7',tune:'c#5:1 f#5:1 g#5:1 a5:3 c#6:2 | d6:3 c#6:1 a5:4 | b5:2 a5:2 f#5:2 d5:2 | g#5:4 f5:4'},
    B:{ch:'Dmaj7 E C#m7 F#m',tune:'f#5:3 a5:1 c#6:4 | b5:3 g#5:1 e5:4 | e5:2 g#5:2 b5:2 g#5:2 | a5:6 -:2'},
    B2:{ch:'Bm7 F#m Dmaj7 C#sus4',tune:'d5:2 f#5:2 b5:4 | a5:3 g#5:1 f#5:4 | f#5:2 e5:2 c#5:4 | c#5:4 f#5:4'},
    C:{ch:'A E Bm7 F#m',tune:'c#6:6 b5:2 | g#5:8 | d6:4 b5:4 | c#6:6 -:2'}},
  /* 별이 지는 언덕: 멀리까지 트인 하늘. C는 별이 하나씩 떨어지는 대목 */
  z8:{root:68,mode:'maj',U:8,beat:2,bpm:92,lead:'strings',pick:'glass',second:'horn',vol:.74,form:'A A2 B B2 C ~A A B2 ~C',arp:['0.2.1.2.','01210121'],low:'0.0...2.',kick:'x...x.o.',snare:'..x...x.',hat:'x.oxx.ox',
    A:{ch:'Ab Eb Fm7 Dbmaj7',tune:'eb4:1 ab4:1 bb4:1 c5:5 | bb4:3 g4:1 eb4:4 | ab4:2 c5:2 eb5:3 c5:1 | c5:3 ab4:1 f4:4'},
    A2:{ch:'Ab Cm Dbmaj7 Ebsus4',tune:'eb4:1 ab4:1 bb4:1 c5:3 eb5:2 | eb5:3 d5:1 g4:4 | f5:3 eb5:1 c5:2 ab4:2 | bb4:5 ab4:1 eb4:2'},
    B:{ch:'Dbmaj7 Eb Cm7 Fm7',tune:'ab4:2 c5:2 f5:4 | g5:3 f5:1 eb5:2 bb4:2 | eb5:3 d5:1 c5:2 g4:2 | ab4:6 -:2'},
    B2:{ch:'Dbmaj7 Eb Ab Ab',tune:'ab4:2 c5:2 f5:2 ab5:2 | g5:3 eb5:1 bb4:2 g4:2 | ab4:8 | -:8'},
    C:{ch:'Fm7 Db Ab Eb',tune:'eb5:1 c5:1 ab4:1 f4:5 | f5:1 db5:1 ab4:1 f4:5 | eb5:1 c5:1 ab4:1 eb4:5 | bb4:4 g4:4'}},

  /* 초롱아귀: 깊은 물. 느리게 다가오는 큰 것과 그 앞의 작은 불빛 */
  angler:{root:56,mode:'min',U:12,beat:3,bpm:88,lead:'horn',pick:'glass',second:'strings',kit:{kick:'timp'},war:1,vol:.59,form:'A A2 B A2 ~A B',arp:['0..2..1..2..','0..2.10..2.1'],low:'0..0.00..0.2',kick:'x..o..x..o.o',snare:'......x.....',hat:'o.xo.xo.xo.x',
    A:{ch:'G#m G#m E D#',tune:'d#4:1 g#4:1 a#4:1 b4:6 a#4:3 | g#4:9 d#4:3 | e4:3 g#4:3 b4:3 c#5:3 | a#4:6 g4:6'},
    A2:{ch:'G#m F# E D#',tune:'d#4:1 g#4:1 a#4:1 b4:6 d#5:3 | c#5:6 a#4:3 f#4:3 | b4:6 g#4:3 e4:3 | g4:6 a#4:6'},
    B:{ch:'C#m G#m A D#',tune:'e4:3 g#4:3 c#5:6 | b4:6 g#4:3 d#4:3 | c#5:3 a4:3 e4:6 | d#4:3 g4:3 a#4:6'}},
  /* 가시 기사: 예의를 차린 결투 */
  knight:{root:57,mode:'min',U:8,beat:2,bpm:148,lead:'cembalo',pick:'pluck',second:'horn',kit:{snare:'tabor'},war:1,vol:.6,form:'A A2 B B2 A A2 ~A B B2',arp:['0.2.1.2.','02120212'],low:'0.00.00.',kick:'x..ox..o',snare:'..xo..xo',hat:'x...x...',
    A:{ch:'Am Dm G C',tune:'e4:1 a4:1 b4:1 c5:2 b4:1 a4:2 | d5:3 c5:1 a4:2 f4:2 | b4:1 d5:1 g5:2 f5:1 e5:1 d5:2 | e5:5 c5:1 g4:2'},
    A2:{ch:'Am F Dm E',tune:'e4:1 a4:1 b4:1 c5:2 d5:1 e5:2 | f5:3 e5:1 c5:2 a4:2 | d5:1 f5:1 a5:2 g5:1 f5:1 d5:2 | e5:3 b4:1 g#4:4'},
    B:{ch:'F G Am E',tune:'a4:2 c5:2 f5:2 a5:2 | g5:3 f5:1 d5:4 | e5:1 c5:1 a4:2 c5:2 e5:2 | d5:2 b4:2 g#4:4'},
    B2:{ch:'Dm Am Bb E',tune:'f5:3 d5:1 a4:4 | e5:3 c5:1 a4:4 | d5:2 f5:2 bb5:3 a5:1 | g#5:4 b5:4'}},
  /* 수정 거미: 여덟 발로 추는 타란텔라 */
  spider:{root:61,mode:'min',U:6,beat:3,bpm:144,lead:'pluck',pick:'celesta',second:'reed',war:1,vol:.57,form:'A B A ~B A B',arp:['0.1.2.','012021'],low:'0..2.0',kick:'x..x..',snare:'..x..x',hat:'xoxxox',
    A:{ch:'C#m C#m G# G# C#m A G# C#m',tune:'g#4:1 c#5:1 d#5:1 e5:2 c#5:1 | e5:1 d#5:1 c#5:1 g#4:3 | c5:1 d#5:1 g#5:1 f#5:2 d#5:1 | c5:3 g#4:3 | g#4:1 c#5:1 d#5:1 e5:2 g#5:1 | a5:2 g#5:1 e5:2 c#5:1 | d#5:1 e5:1 d#5:1 c5:2 d#5:1 | c#5:6'},
    B:{ch:'F#m C#m G# C#m F#m C#m D G#',tune:'a5:3 f#5:2 c#5:1 | g#5:3 e5:2 c#5:1 | f#5:1 d#5:1 c5:1 g#4:3 | e5:3 c#5:3 | a5:1 g#5:1 f#5:1 c#5:3 | g#5:1 f#5:1 e5:1 c#5:3 | d5:2 f#5:1 a5:3 | g#5:6'}},
  /* 서리 곰: 큰 걸음 셋에 땅이 울려요 */
  bear:{root:58,mode:'min',U:12,beat:4,bpm:86,lead:'horn',pick:'celesta',second:'strings',kit:{kick:'timp',hat:'sleigh'},war:1,vol:.57,form:'A A2 B B2 A2 ~A B B2',arp:['0...2...1...','0.2.1.2.0.2.'],low:'0...0.0.2...',kick:'x.......o.x.',snare:'....x...x...',hat:'x.o.x.o.x.o.',
    A:{ch:'Bbm Bbm Gb F',tune:'f4:2 bb4:2 c5:2 db5:6 | c5:4 bb4:4 f4:4 | gb4:4 bb4:4 db5:4 | c5:8 a4:4'},
    A2:{ch:'Bbm Ab Gb F',tune:'f4:2 bb4:2 c5:2 db5:4 f5:2 | eb5:6 c5:2 ab4:4 | db5:6 bb4:2 gb4:4 | a4:4 c5:4 f5:4'},
    B:{ch:'Ebm Bbm Gb F',tune:'gb4:4 bb4:4 eb5:4 | db5:6 c5:2 bb4:4 | bb4:4 db5:2 eb5:2 gb5:4 | f5:6 eb5:2 c5:4'},
    B2:{ch:'Gb Ab Bbm Bb',tune:'bb4:4 db5:4 gb5:4 | ab5:6 gb5:2 eb5:4 | f5:6 db5:2 bb4:4 | d5:8 -:4'}},
  /* 별 먹는 나방: 길게 나는 가락 아래로 별빛이 쉬지 않고 흘러요 */
  moth:{root:63,mode:'min',U:16,beat:4,bpm:118,lead:'flute',pick:'pluck',second:'strings',war:1,vol:.53,form:'A A2 B B2 A ~A2 B B2',arp:['0.1.2.1.0.1.2.1.','0121021201210212'],low:'0..0..0.0..0..2.',kick:'x...x...x...x...',snare:'....x.......x..o',hat:'..x...x...x...x.',
    A:{ch:'Ebm B Gb Db',tune:'bb4:2 eb5:2 f5:2 gb5:10 | gb5:6 f5:2 eb5:4 b4:4 | db5:6 eb5:2 f5:4 bb5:4 | ab5:10 f5:6'},
    A2:{ch:'Ebm B Abm Bb',tune:'bb4:2 eb5:2 f5:2 gb5:6 bb5:4 | b5:8 gb5:4 eb5:4 | ab5:6 gb5:2 eb5:4 b4:4 | d5:6 f5:2 bb5:8'},
    B:{ch:'B Db Bbm Ebm',tune:'eb5:4 gb5:4 b5:8 | ab5:6 gb5:2 f5:8 | f5:4 db5:4 bb4:8 | eb5:16'},
    B2:{ch:'Abm Ebm B Bb',tune:'ab5:4 b5:4 eb6:8 | db6:4 bb5:4 gb5:8 | gb5:4 ab5:2 gb5:2 eb5:8 | f5:8 d5:8'}}});
Object.assign(SONGS,{
  z4b:{...SONGS.z4,vol:.8,lead:'glass',second:'horn',shift:-3,bpm:60,form:'B B2 C A ~A2 B A B2',arp:['0..2.1','021012'],low:'0..2..',kick:'x..o..',snare:'....x.',hat:'x.xo.x'},
  z4c:{...SONGS.z4,vol:.54,mel:.92,lead:'reed',pick:'kalimba',second:'flute',shift:2,bpm:72,form:'A2 C B A ~C B B2',arp:['2.10.1','210121'],low:'0.0..2',kick:'x.o...',snare:'...x.o',hat:'.xo.xo'},
  z5b:{...SONGS.z5,vol:.56,mel:.9,lead:'horn',pick:'cembalo',shift:3,bpm:88,form:'C B A ~C A2 B2 A',arp:['0..1..2.','01210121'],low:'0..0..2.',kick:'x...o...',snare:'....x..o',hat:'x.o.x.o.'},
  z5c:{...SONGS.z5,vol:.55,mel:.88,lead:'reed',pick:'kalimba',second:'strings',shift:-2,bpm:106,form:'A2 B2 ~A C A B',arp:['2.1.0.1.','20102010'],low:'0.0.2...',kick:'x..x..x.',snare:'..x...xo',hat:'.o.o.o.o'},
  z6b:{...SONGS.z6,vol:.7,mel:1.3,lead:'kalimba',pick:'glass',shift:5,oct:-12,bpm:114,form:'B A ~C B C A',arp:['0..2..1','0210212'],low:'0...0.2',kick:'x..o...',snare:'...x..o',hat:'xo.xo.x'},
  z6c:{...SONGS.z6,vol:.52,lead:'flute',pick:'celesta',second:'reed',shift:-4,bpm:130,form:'C A ~B A B C',arp:['2.0.1.0','2012101'],low:'0.0.2..',kick:'x.o.x..',snare:'....x.o',hat:'.xx.x.x'},
  z7b:{...SONGS.z7,vol:.57,lead:'reed',pick:'celesta',shift:-4,oct:-12,bpm:84,form:'B B2 A ~A2 C A B',arp:['0..2..1.','02.102.1'],low:'0..0..2.',kick:'x..o....',snare:'....x..o',hat:'xoxoxoxo'},
  z7c:{...SONGS.z7,vol:.84,lead:'glass',pick:'kalimba',second:'flute',shift:3,oct:-12,bpm:70,form:'C A A2 ~B C B2',arp:['0.....2.','2.1.0.1.'],low:'0.....0.',kick:'x.....o.',snare:'...x....',hat:'..x...x.'},
  z8b:{...SONGS.z8,vol:.54,mel:.84,lead:'flute',pick:'pluck',second:'strings',shift:2,oct:12,bpm:100,form:'B B2 A C ~B A2 B2',arp:['0.12.1.2','02120212'],low:'0..0..2.',kick:'x..x..o.',snare:'..x...xo',hat:'xoxoxoxo'},
  z8c:{...SONGS.z8,vol:.86,lead:'glass',pick:'kalimba',shift:-3,oct:12,bpm:84,form:'C A ~A2 B C B2',arp:['2..1..0.','21012101'],low:'0...0...',kick:'x...o...',snare:'....x...',hat:'x.ox.oxo'}});

/* 우두머리 방: 그 지역의 가락을 더 빠르고 어둡게. 저음이 한곳에 머물러서 마음이 놓이지 않아요 */
const CHIEF_ROW={6:{low:'00.0.0',kick:'x.ox.o',snare:'...x..',hat:'xoxoxo'},7:{low:'00.00.0',kick:'x..x.x.',snare:'..x...x',hat:'xoxoxxo'},8:{low:'00.00.0.',kick:'x..x..xo',snare:'..x...x.',hat:'xoxoxoxo'}};
for(const[z,o]of Object.entries({1:{lead:'horn',vol:.52},2:{lead:'reed',vol:.46},3:{lead:'strings',vol:.62},4:{lead:'horn',pick:'glass',oct:-12,vol:.53},5:{lead:'horn',pick:'cembalo',oct:-12,vol:.52},6:{lead:'pluck',pick:'celesta',mel:1.4,vol:.57},7:{lead:'strings',pick:'celesta',oct:-12,vol:.7},8:{lead:'horn',vol:.55}})){
  const s=SONGS['z'+z];SONGS['z'+z+'x']={...s,...CHIEF_ROW[s.U],war:1,pedal:1,dark:+(s.mode==='maj'),mode:'min',bpm:Math.round(s.bpm*1.16),form:s.form.replaceAll('~','').split(' ').reverse().join(' '),...o}}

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
function readSong(s){if(s.read)return s.read;
  /* dark: 장조의 셋째, 여섯째, 일곱째 음을 반음 내려서 같은 가락을 단조로 */
  const low=n=>n-(s.dark&&[4,9,11].includes(((n-s.root)%12+12)%12)?1:0),shade=c=>{const pc=low(c.pc+60)-60;return{pc:(pc+12)%12,q:c.q.map(k=>low(c.pc+60+k)-60-pc)}};
  const o={form:s.form.split(' ').map(k=>({mute:k[0]==='~',k:k.replace('~','')}))};
  for(const k of new Set(o.form.map(f=>f.k)))o[k]={ch:s[k].ch.split(' ').map(c=>shade(readChord(c))),bars:s[k].tune.split('|').map(b=>{const L=[];let at=0;for(const w of b.trim().split(/\s+/)){const[n,d]=w.split(':');if(n!=='-')L.push({s:at,n:low(readNote(n))+(s.oct||0),d:+d});at+=+d}L.len=at;return L})};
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
  start(name,t,half){const c=this.m.c,v=SONGS[name].vol,G=()=>{const g=c.createGain();g.gain.setValueAtTime(0,t);g.gain.setTargetAtTime(v,t,.1);return g};
    this.deck=this.out=G();this.send=G();this.out.connect(this.m.music);this.send.connect(this.m.hallM);
    Object.assign(this,{name,i:half?SONGS[name].form.split(' ').length>>1:0,bar:0,step:0,at:t,heat:0,up:0,fast:1,n:0})}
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
      if(!f.mute||h>1)for(const e of sec.bars[this.bar])if(e.s===q){const T=t+(r()-.5)*.01,v=V.lead*(s.mel||1)*(big?1:.82)*(h?1.06:.9);this.tone(s.lead,e.n+up,T,e.d*u*1.02,v,{pan:-.08,wet:h?.25:.5});
          if(h>1&&e.d>1)this.tone(s.second||(s.lead==='horn'?'reed':'horn'),e.n+up-12,T,e.d*u,V.second*.8,{pan:.3,wet:.2})}
      const L=this.voices(ch,60),a=s.arp[h||st.bright>1?1:0][q],k=+a;if(a!=='.')this.tone(s.pick||(s.lead==='pluck'?'kalimba':'pluck'),L[k%L.length]+12*(k/L.length|0)+up,t,u*2.2,V.arp*(big?1:.75)*(h?.85:.8),{pan:.28,wet:.35});
      if(!h&&s.root&&q===0)this.tone('bass',this.lowOf(ch)+up,t,u*s.U*.7,V.low*.4);
      if(!h&&st.bright>2&&q===s.beat&&this.bar%2)this.tone('glass',L[L.length-1]+12+up,t,1.4,V.arp*.5,{pan:-.4,wet:.8});
      if(h&&s.low){const b=s.low[q];if(b!=='.')this.tone('bass',this.lowOf(s.pedal?{pc:s.root%12}:ch)+(b==='2'?7:0)+up,t,u*1.5,V.low);
        const fill=last&&q>=s.U-s.beat*1&&h>0,hit=(row,kind,v,o)=>{const x=row[q];if(x!=='.')this.drum(kind,t,v*(x==='x'?1:.6),o)};
        const K=s.kit||{},hat=K.hat||'hat';hit(s.kick,K.kick||'kick',V.kick);if(!fill)hit(s.snare,K.snare||'snare',V.snare,{pan:-.1});hit(s.hat,hat,V.hat*(h>1?1.1:.8),{pan:.35});
        if(h>1&&u>.16)this.drum(hat,t+u/2,V.hat*.5,{pan:-.35});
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
const taleSong={pro:'pro',end:'dawn',night:'dusk'},calmSong={halt:'rest',rest:'rest',trade:'trade',spring:'spring',dice:'dice'};
/* 아직 노래가 없는 지역과 보스는 닮은 곳의 노래를 빌려요 */
const songOf=(k,or)=>SONGS[k]?k:or,zoneSong=d=>{const s=['','b','c'][(stepOf(d)-1)%3],z=zoneOf(d);return songOf('z'+z+s,songOf('z'+z,'z'+soundLike(z)+s))};
const songNow=()=>{if(!me.in)return'title';if(typeof tale!=='undefined'&&tale&&camp())return taleSong[tale.k]||'camp';if(camp())return $('end').hidden&&!gala?.on?'camp':R.end===2?'dawn':'ashes';if(calmRoom())return calmSong[R.k]||'camp';if(R.k==='boss'&&R.clear&&R.d>=lastOf())return'dawn';if(R.k==='chief'&&!R.clear)return'z'+zoneOf(R.d)+'x';if(R.k==='boss'&&!R.clear)return R.d>=lastOf()&&R.t>=6?'stag':songOf(bossOf(R.d),'king');return zoneSong(R.d)};
/* 다음에 나올 만한 곡 */
/* 보스와 우두머리 방은 예고와 공격 소리가 많아서, 이긴 뒤에 다음 곡을 만들어요(이기고 4초 동안 만들 틈이 있어요) */
const songNext=()=>{if(!me.in)return'camp';if(camp())return'z1';if((R.k==='boss'||R.k==='chief')&&!R.clear)return songNow();const d=R.d+1;return d>lastOf()?'dawn':stepOf(d)===4?'z'+zoneOf(d)+'x':stepOf(d)<PER?zoneSong(d):songOf(bossOf(d),'king')};
/* 싸움이 얼마나 급한지 */
function moodNow(){
  const st={heat:0,up:0,fast:1,bright:0};if(!me.in){st.bright=0;return st}if(songNow()==='dawn'){st.heat=2;return st}if(camp()||calmRoom()){st.bright=camp()?save.lamps:0;return st}if(R.clear)return st;if(miniHere()){st.heat=mini.ph===1?mini.lap>1?3:2:1;return st}const L=alive();
  if(R.k==='boss'){if(now()-R.at<1.6)return st;const B=L.filter(q=>MOBS[q.k].boss),p=B.reduce((a,q)=>a+mobHp(q),0)/Math.max(1,B.reduce((a,q)=>a+q.max,0));st.heat=p>.66?1:p>.33?2:3;if(st.heat>2){st.up=2;st.fast=1.05}return st}
  /* 우두머리: 만나기 전에는 숨죽이고, 싸우면 몰리고, 거의 다 쓰러지면 막판 */
  if(R.k==='chief'){const q=L.find(q=>q.chief),p=q?mobHp(q)/q.max:1;st.heat=!q||!q.awake?1:p>.35?2:3;if(st.heat>2)st.up=2;return st}
  const n=L.filter(q=>(q.awake||q.act||now()-q.hit<4)&&Math.abs(q.x-me.x)<1100).length,busy=['wave','guard','twin','walk','horde'].includes(R.k);
  if(n||busy)st.heat=1;if(n>=5+R.n||R.k==='wave'&&R.wave>=3&&n||R.k==='horde'&&R.wave>0||lampRoom()&&R.lamp<R.lampMax*.4||R.k==='guard'&&R.left>0&&R.left<10||R.k==='nest'&&n&&nests().length===1||L.some(q=>q.el&&(q.awake||q.act)&&Math.abs(q.x-me.x)<900))st.heat=2;return st}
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
  if(!room&&(R.k==='boss'||R.k==='chief'))bakeBoss();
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
  if(tune.name!==next){if(t-readyAt<4&&songParts(next).some(k=>mixer.lacks(k)))return;quietAt=0;tune.start(next,t+.08,me.in&&!camp()&&stepOf(R.d)>4&&/^z/.test(next));mood={heat:0}}
  mixer.dull.frequency.setTargetAtTime(me.in&&me.down?620:18000,t,.15);
  tune.run(t+.45,moodSlow(t))},100);
const songLabel=()=>{knob('song','음악',songOn?'켜짐':'꺼짐')};songLabel();
$('song').onclick=()=>{songOn=!songOn;try{localStorage.dbs_song=songOn?'1':'0'}catch{}songLabel();$('song').blur()};
