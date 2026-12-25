/* ===== 지역마다 다른 배경 =====
   큰 나무는 art-tools.js의 숲(backs)을 그대로 쓰고, 1지역은 그 위에 폭포와 돌문을 얹고, 2지역은 버섯 골짜기, 3지역은 불탄 숲을 따로 그려요.
   지역에 들어갈 때 한 번만 그려 두고, 캔버스는 다음 지역에서 다시 써요. */
/* sun=뒤에서 비치는 빛, ray=빛줄기, fog=층 사이 안개, mote=떠다니는 가루 [큰 것, 작은 것] */
const SCENE=[
  {sun:'#f4ffe0',ray:'230,255,214',fog:'#8fc4b4',fogA:.8,mote:['#fff2c4','#a9ecd9']},
  {sun:'#f4ffe0',ray:'230,255,214',fog:'#8fc4b4',fogA:.8,mote:['#fff2c4','#a9ecd9']},
  {sun:'#ffc9dc',ray:'255,214,240',fog:'#b878b0',fogA:.7,mote:['#ffc4f0','#9fe8ff']},
  {sun:'#ff8a4a',ray:'255,150,90',fog:'#c85a38',fogA:.7,mote:['#ffb45a','#ff6a3a']}];
const SKIES={1:[[0,'#051522'],[.17,'#0c3a4a'],[.33,'#2f7f80'],[.46,'#93cbb0'],[.58,'#dcedc6'],[1,'#dcedc6']],
  2:[[0,'#0c0926'],[.17,'#281b5c'],[.34,'#663d8e'],[.46,'#b56c9c'],[.58,'#e6ae9e'],[1,'#e6ae9e']],
  3:[[0,'#08050c'],[.16,'#240e1a'],[.32,'#5e1e20'],[.45,'#b4472a'],[.57,'#ee9a52'],[1,'#ee9a52']]};
const wrap=(x,f)=>{for(const o of[-LW,0,LW])f(x+o)};
/* 언덕: 이음매가 없도록 한 칸에 딱 맞는 물결만 써요 */
const hillAt=(x,h,s)=>BASE-h*(1+.42*Math.sin(x/LW*TAU*2+s)+.2*Math.sin(x/LW*TAU*5+s*2));
function hills(q,h,s,c0,c1){const d=q.createLinearGradient(0,BASE-h*1.6,0,BASE+60);d.addColorStop(0,c0);d.addColorStop(1,c1);q.fillStyle=d;q.beginPath();q.moveTo(0,LH);for(let x=0;x<=LW;x+=15)q.lineTo(x,hillAt(x,h,s));q.lineTo(LW,LH);q.fill()}
/* 큰 버섯 하나. shape 0=둥근 갓, 1=납작한 갓, 2=뾰족한 갓 */
function giant(q,x,base,H,w,r,c){
  const lean=(r()-.5)*H*.22,tx=x+lean,ty=base-H,sw=w*(.12+r()*.06),shape=r()*3|0,ch=w*[.86,.5,1.25][shape];
  const ft=Math.min(30,H*.12);ink(q,`M${x-sw*2.1} ${base+ft}C${x-sw} ${base-H*.3} ${tx-sw*1.1} ${base-H*.6} ${tx-sw*.8} ${ty+6}H${tx+sw*.8}C${tx+sw*1.1} ${base-H*.6} ${x+sw} ${base-H*.3} ${x+sw*2.1} ${base+ft}Z`,c.stem);
  ink(q,`M${x-sw*1.2} ${base+ft*.6}C${x-sw*.5} ${base-H*.3} ${tx-sw*.8} ${base-H*.6} ${tx-sw*.5} ${ty+8}`,null,c.lit,Math.max(1.2,sw*.22));
  if(c.gill){oval(q,tx,ty+2,w*.93,ch*.2,c.under);q.save();q.globalAlpha=.8;for(let i=-6;i<=6;i++)ink(q,`M${tx+i*sw*.12} ${ty+ch*.13}L${tx+i*w*.14} ${ty+ch*.02+Math.abs(i)*-.4}`,null,c.gill,1.1);q.restore()}
  const top=shape===2?`C${tx-w*.7} ${ty-ch*.35} ${tx-w*.25} ${ty-ch*1.1} ${tx} ${ty-ch}C${tx+w*.25} ${ty-ch*1.1} ${tx+w*.7} ${ty-ch*.35} ${tx+w} ${ty+4}`:`C${tx-w*.96} ${ty-ch*1.22} ${tx+w*.96} ${ty-ch*1.22} ${tx+w} ${ty+4}`;
  const d=q.createLinearGradient(0,ty-ch,0,ty+ch*.2);d.addColorStop(0,c.top);d.addColorStop(1,c.cap);
  ink(q,`M${tx-w} ${ty+4}${top}Q${tx} ${ty-ch*.16} ${tx-w} ${ty+4}Z`,d);
  ink(q,`M${tx-w*.9} ${ty-ch*.14}Q${tx-w*.72} ${ty-ch*(shape===2?.42:.74)} ${tx-w*.2} ${ty-ch*(shape===2?.84:.88)}`,null,c.lit,Math.max(1.2,w*.03));
  if(c.spot)for(let i=0;i<7;i++){const u=(r()-.5)*1.3,v=.2+r()*.5*(1-Math.abs(u)),s=w*(.03+r()*.06);oval(q,tx+u*w*(shape===2?1-v:1),ty-ch*v-3,s*1.3,s,c.spot)}
  if(c.gill&&c.glow)shine(q,c.glow,tx,ty+8,w*.9,.38);
  if(c.shelf)for(let j=0;j<c.shelf;j++){const u=(80+j*85+r()*40)/H,e=r()<.5?-1:1,X=x+lean*u*u*(3-2*u)+e*sw*.8;if(u<.85)shelf(q,X,base-u*H,sw*(1.1+r()*.9),e,{top:c.top,glow:j%2?'#ff9ade':'#7fe0ff'})}}
/* 줄기에 층층이 붙은 선반버섯 */
function shelf(q,x,y,w,s,c){ink(q,`M${x-s*w*.1} ${y-w*.1}Q${x+s*w*.7} ${y-w*.62} ${x+s*w} ${y}Q${x+s*w*.5} ${y+w*.3} ${x-s*w*.1} ${y+w*.16}Z`,c.top);ink(q,`M${x+s*w} ${y}Q${x+s*w*.5} ${y+w*.34} ${x-s*w*.1} ${y+w*.16}`,null,c.glow,Math.max(1.4,w*.06));shine(q,c.glow,x+s*w*.5,y+w*.1,w*.9,.35)}
const FUNGI=[
  {n:9,h:[60,190],w:[30,64],hill:46,c:{stem:'#c983bf',lit:'#ffd3e0',cap:'#c077bd',top:'#efa9cc',under:'#f7c0d6'},g:['#dd97c2','#b06fb8']},
  {n:7,h:[110,300],w:[54,104],hill:36,c:{stem:'#7f52b4',lit:'#c08be0',cap:'#6b3fa6',top:'#a462c8',under:'#d08fd6',gill:'#ffd0ee',glow:'#ff9ade',spot:'#e2a9e6'},g:['#8a57b8','#60409c']},
  {n:5,h:[170,380],w:[80,140],hill:26,c:{shelf:2,stem:'#503a9c',lit:'#8c78dc',cap:'#3c2b88',top:'#6d4fc0',under:'#6b7fe0',gill:'#a8f2ff',glow:'#5fd0ff',spot:'#93b6ff'},g:['#5440a0','#33257a']},
  {n:3,h:[330,760],w:[130,200],hill:12,c:{shelf:4,stem:'#2b2165',lit:'#5a4bb0',cap:'#231a58',top:'#3f3088',under:'#3f58b8',gill:'#7fe0ff',glow:'#4ac2ff'},g:['#33287a','#1b1448']}];
function fungiLayer(q,i){
  const z=FUNGI[i],r=rngOf(410+i*37),c=z.c;
  for(let k=0;k<z.n;k++){const x=(k+.15+r()*.7)*LW/z.n,s=r()*1e9|0,u=r(),H=lerp(z.h[0],z.h[1],u),w=lerp(z.w[0],z.w[1],.35*u+.65*r());
    wrap(x,X=>{const base=hillAt(((x%LW)+LW)%LW,z.hill,i)+8;giant(q,X,base,H,w,rngOf(s),c);})}
  hills(q,z.hill,i,...z.g);
  for(let k=0;k<(i>1?26:14);k++){const x=r()*LW,y=hillAt(x,z.hill,i)+7,s=6+r()*(8+i*7);wrap(x,X=>{giant(q,X,y,s*1.7,s,rngOf(k+i*99),{...c,gill:null,spot:null})})}
  if(i===3)for(let k=0;k<11;k++){const x=k*LW/11+r()*90,L=130+r()*190,y=BASE-470-r()*60;wrap(x,X=>{q.strokeStyle='#3a2f86';q.lineWidth=1.8;q.beginPath();q.moveTo(X,y-700);q.lineTo(X,y);q.quadraticCurveTo(X-12,y+L*.6,X,y+L);q.stroke();for(let n=.2;n<=1;n+=.2){shine(q,'#7fe0ff',X-24*n*(1-n),y+L*n,20,.75);oval(q,X-24*n*(1-n),y+L*n,2.4,3.4,'#d9fbff')}})}}
/* 불탄 나무: 가지가 갈라질수록 가늘어져요 */
function limb(q,x,y,a,len,w,d,r,c){
  const b=a+(r()-.5)*.35,X=x+Math.sin(a)*len*.5,Y=y-Math.cos(a)*len*.5,ex=X+Math.sin(b)*len*.5,ey=Y-Math.cos(b)*len*.5,k=d?.62:.12,nx=Math.cos(a),ny=Math.sin(a),mx=Math.cos(b),my=Math.sin(b);
  ink(q,`M${x-nx*w} ${y-ny*w}Q${X-nx*w*.8} ${Y-ny*w*.8} ${ex-mx*w*k} ${ey-my*w*k}L${ex+mx*w*k} ${ey+my*w*k}Q${X+nx*w*.8} ${Y+ny*w*.8} ${x+nx*w} ${y+ny*w}Z`,c.fill);
  if(c.rim&&w>2)ink(q,`M${x-nx*w*.8} ${y-ny*w*.8}Q${X-nx*w*.66} ${Y-ny*w*.66} ${ex-mx*w*k*.8} ${ey-my*w*k*.8}`,null,c.rim,Math.max(.8,w*.14));
  if(!d)return;const n=d>2?2:2+(r()<.4);for(let i=0;i<n;i++)limb(q,ex,ey,b+(i-(n-1)/2)*(.6+r()*.5)+(r()-.5)*.2,len*(.55+r()*.25),w*k*(i?.75:.95),d-1,r,c);
  if(d>1&&r()<.7)limb(q,X,Y,a+(r()<.5?-1:1)*(.8+r()*.4),len*.42,w*.34,d-2,r,c)}
function charred(q,x,base,H,w,r,c){
  ink(q,`M${x-w*2.4} ${base+26}Q${x-w} ${base-6} ${x-w*.98} ${base-H*.16}H${x+w*.98}Q${x+w*1.1} ${base-4} ${x+w*2.6} ${base+26}Z`,c.fill);
  limb(q,x,base-H*.1,(r()-.5)*.16,H*.42,w,3,r,c);
  if(c.ember)for(let j=0;j<2;j++){let X=x+(r()-.5)*w*.9,Y=base-20-r()*90,s=`M${X} ${Y}`;for(let i=0;i<4;i++){X+=(r()-.5)*w*.5;Y-=16+r()*16;s+=`L${X} ${Y}`}q.save();q.globalAlpha=.6;ink(q,s,null,c.ember,Math.max(1.2,w*.07));q.restore()}}
/* 꺼진 등불: 빛 없이 매달려 있어요 */
const deadLamp=tile(40,58,q=>{q.translate(20,29);ink(q,'M-5 -15Q-6 -26 0 -26Q6 -26 5 -15M0 13V24',null,'#2b1d28',2);ink(q,'M-9 -12Q-16 -2 -8 12L0 16 8 12Q16 -2 9 -12Z','#4a3440','#1b1019',1.5);ink(q,'M-13 -11L-6 -17H6L13 -11ZM-9 12H9L5 17H-5Z','#2c1c28','#6a4650',1.3);ink(q,'M-3 -8L2 -1 -2 4 3 10',null,'#1b1019',1.4)},1.6);
const ASHEN=[
  {n:20,h:[110,300],w:[4,9],hill:46,c:{fill:'#b04c3e'},g:['#c85c42','#8f3a38']},
  {n:9,h:[190,420],w:[9,16],hill:40,c:{fill:'#74303c',rim:'#c25a48'},g:['#7c343c','#56242f']},
  {n:5,h:[330,620],w:[16,26],hill:32,c:{fill:'#432234',rim:'#9a4244',ember:'#ff7a35'},g:['#4c2738','#301826']},
  {n:3,h:[760,1150],w:[36,50],hill:16,c:{fill:'#22151f',rim:'#6e3a44',ember:'#ff6a2a'},g:['#2b1a26','#170d16']}];
function ashenLayer(q,i){
  const z=ASHEN[i],r=rngOf(860+i*53);
  if(i===0){ // 먼 산과 아직 타는 능선
    const d=q.createLinearGradient(0,BASE-230,0,BASE);d.addColorStop(0,'#d0603f');d.addColorStop(1,'#ff9a55');q.fillStyle=d;q.beginPath();q.moveTo(0,LH);const m=rngOf(5),P=Array.from({length:13},()=>70+m()*130);P[12]=P[0];P.forEach((h,k)=>{q.lineTo(k*150,BASE-h);if(k<12)q.lineTo(k*150+75,BASE-(h+P[k+1])*.5+26+m()*34)});q.lineTo(LW,LH);q.fill()}
  for(let k=0;k<z.n;k++){const x=(k+.15+r()*.7)*LW/z.n,s=r()*1e9|0,H=lerp(...z.h,r()),w=lerp(...z.w,r()),base=hillAt(x,z.hill,i+3)+8;wrap(x,X=>{charred(q,X,base,H,w,rngOf(s),z.c);
    if(i>1&&k%2===0){const L=40+s%60,y=base-H*(i===3?.42:.5)*.8,o=(s%2?1:-1)*w*2.2;q.strokeStyle='#120a12';q.lineWidth=1.6;q.beginPath();q.moveTo(X+o,y-L);q.lineTo(X+o,y);q.stroke();q.drawImage(deadLamp,X+o-10,y-3,20,29)}})}
  hills(q,z.hill,i+3,...z.g);
  for(let k=0;k<(i?70:20);k++){const x=r()*LW,y=hillAt(x,z.hill,i+3)+6,h=(5+r()*16)*(1+i*.35);ink(q,`M${x-3} ${y}L${x+(r()-.5)*h} ${y-h}L${x+3} ${y}Z`,k%5||i<2?z.g[0]:'#ff7a35')}
  if(i>1)for(let k=0;k<16;k++){const x=r()*LW,y=hillAt(x,z.hill,i+3)+5+r()*14;shine(q,'#ff6a2a',x,y,16+r()*22,.6);oval(q,x,y,3+r()*4,1.4,'#ffc27a')}}
/* 하늘에 뜬 것: 2지역 큰 보름달, 3지역 가려진 해 */
const orbArt={2:tile(300,300,q=>{q.translate(150,150);shine(q,'#ffd9ec',0,0,150,.9);const d=q.createRadialGradient(-22,-26,8,0,0,82);d.addColorStop(0,'#ffeef2');d.addColorStop(.55,'#f7c9e8');d.addColorStop(1,'#c98ae0');oval(q,0,0,88,88,'#e9a8ea55');oval(q,0,0,78,78,d);const r=rngOf(31);for(let i=0;i<13;i++){const a=r()*TAU,e=62*Math.sqrt(r()),s=5+r()*13;oval(q,Math.cos(a)*e,Math.sin(a)*e,s,s*.86,'#b878cf40')}q.strokeStyle='#ffe3f255';q.lineWidth=1.5;for(const R of[100,122]){q.beginPath();q.arc(0,0,R,0,TAU);q.stroke()}}),
  3:tile(340,340,q=>{q.translate(170,170);shine(q,'#ff6a2a',0,0,170,1);shine(q,'#ffc27a',0,0,118,.95);for(let i=0;i<26;i++){q.save();q.rotate(i*TAU/26+(i%3)*.07);const h=88+(i*37%5)*11;ink(q,`M-7 -58Q-2 ${-h*.85} 3 ${-h}Q5 ${-h*.8} 7 -58Z`,'#ffb45a77');q.restore()}oval(q,0,0,63,63,'#ffe2a8');oval(q,1.5,1.5,60,60,'#1b0e18');oval(q,8,9,47,47,'#130912')})};
const zoneArt={zone:0,sky:null,backs:[],soon:null};
/* 1지역 이끼 숲: 늘 쓰던 숲 위에 폭포, 무너진 돌문, 이끼 폭포, 쓰러진 통나무를 얹어요 */
const vineAt=(q,x,y,L,c,lit)=>{q.strokeStyle=c;q.lineWidth=2;q.beginPath();q.moveTo(x,y);q.quadraticCurveTo(x+9,y+L*.5,x,y+L);q.stroke();for(let k=14;k<L;k+=13)oval(q,x+9*4*(k/L)*(1-k/L)*.5+(k%26<13?5:-5),y+k,6,2.8,k%3?c:lit,k%26<13?.7:-.7)};
/* 돌을 쌓은 둥근 문. 한쪽이 무너져 있어요 */
function ruinGate(q,x,y,R,c){const n=15;for(let i=0;i<n;i++){if(i===10||i===11)continue;const a=Math.PI+i/(n-1)*Math.PI,X=x+Math.cos(a)*R,Y=y-R*.9+Math.sin(a)*R;q.save();q.translate(X,Y);q.rotate(a+Math.PI/2);ink(q,`M${-R*.12} ${-R*.13}L${R*.12} ${-R*.15}L${R*.1} ${R*.13}L${-R*.1} ${R*.12}Z`,i%3?c.stone:c.stone2,c.line,2);q.restore()}
  for(const s of[-1,1])for(let j=0;j<6;j++){const Y=y-R*.9+j*R*.19,w=R*(.13+.012*j);if(s>0&&j===0)continue;ink(q,`M${x+s*R-w} ${Y}H${x+s*R+w}L${x+s*R+w*1.06} ${Y+R*.17}H${x+s*R-w*1.04}Z`,j%2?c.stone:c.stone2,c.line,2)}
  for(let i=0;i<9;i++){const a=Math.PI+i/8*Math.PI*.62;oval(q,x+Math.cos(a)*R*1.02,y-R*.9+Math.sin(a)*R*1.1,R*.16,R*.07,i%2?c.moss:c.moss2,a+Math.PI/2);if(i%2)vineAt(q,x+Math.cos(a)*R,y-R*.85+Math.sin(a)*R,R*(.35+i%3*.16),c.moss,c.moss2)}
  ink(q,`M${x+R*.35} ${y+4}l${R*.05} ${-R*.17} ${R*.24} ${-R*.03} ${R*.08} ${R*.2}Z`,c.stone2,c.line,2)}
function fallAt(q,x,y0,y1,w){const d=q.createLinearGradient(0,y0,0,y1);d.addColorStop(0,'#eafff400');d.addColorStop(.18,'#dffff0cc');d.addColorStop(1,'#f4fff8');ink(q,`M${x-w*.42} ${y0}C${x-w*.5} ${y0+90} ${x-w*.62} ${y1-60} ${x-w*.7} ${y1}H${x+w*.7}C${x+w*.6} ${y1-60} ${x+w*.5} ${y0+90} ${x+w*.42} ${y0}Z`,d);for(let i=-3;i<=3;i++)ink(q,`M${x+i*w*.12} ${y0+40+i*i*6}Q${x+i*w*.15} ${(y0+y1)/2} ${x+i*w*.19} ${y1-8}`,null,i%2?'#8fd8cc88':'#ffffffaa',2.4);for(let i=0;i<9;i++)oval(q,x+(i-4)*w*.24,y1+(i%2)*6,w*.3,w*.13,'#f4fff877')}
function mossLayer(q,i){
  q.drawImage(backs[i][0],0,0,LW,LH);const r=rngOf(900+i);
  if(i===0){for(const[x,w]of[[430,46],[1290,34]]){ink(q,`M${x-w*3.4} ${BASE+10}C${x-w*3} ${BASE-120} ${x-w*2} ${BASE-215} ${x-w*.9} ${BASE-232}Q${x} ${BASE-214} ${x+w*1.1} ${BASE-236}C${x+w*2.2} ${BASE-210} ${x+w*3} ${BASE-110} ${x+w*3.6} ${BASE+10}Z`,grad(q,BASE-236,BASE,'#5fb5ab','#8fdcc6'));for(let j=0;j<12;j++){const u=r()*2-1;oval(q,x+u*w*2.4,BASE-215+Math.abs(u)*110+r()*40,18+r()*16,6+r()*5,j%2?'#a5e8cc':'#7fd0bb')}fallAt(q,x,BASE-228,BASE-26,w);shine(q,'#f4fff8',x,BASE-34,w*2.4,.6)}}
  if(i===1){const c={stone:'#5fb0a6',stone2:'#74c2b3',line:'#3c918d',moss:'#4fae93',moss2:'#a5e6c0'};ruinGate(q,930,BASE-62,88,c);ink(q,`M250 ${BASE-68}V${BASE-206}L260 ${BASE-216} 280 ${BASE-210}V${BASE-68}ZM326 ${BASE-68}V${BASE-140}L340 ${BASE-151} 358 ${BASE-144}V${BASE-68}Z`,c.stone,c.line,2);for(const[x,y,w]of[[265,-212,34],[342,-148,30]])for(let j=0;j<6;j++)oval(q,x+(r()-.5)*w,BASE+y+r()*8,12,5,j%2?c.moss:c.moss2)}
  if(i===2){ruinGate(q,1310,BASE-38,80,{stone:'#2a7f82',stone2:'#358f8d',line:'#175a63',moss:'#3fae8b',moss2:'#8fe6b0'});for(let j=0;j<12;j++)vineAt(q,60+j*150+r()*60,BASE-560,150+r()*170,'#2b8a80','#8fe6bd')}
  if(i===3){const L='#0a3440';for(const[x,w]of[[420,170],[1330,140]]){const y=BASE-30;ink(q,`M${x-w} ${y-8}Q${x-w*.4} ${y-40} ${x+w} ${y-34}V${y+18}Q${x} ${y+22} ${x-w} ${y+26}Z`,grad(q,y-40,y+24,'#2f7d78','#154f59','#0a3440'),L,3);for(let j=0;j<4;j++)ink(q,`M${x-w*.8+j*w*.4} ${y-12+j%2*14}q${w*.16} -7 ${w*.32} -3`,null,'#0a3440',3);oval(q,x+w,y-8,12,27,'#5fb09a');oval(q,x+w,y-8,8,19,'#2a6d6a');oval(q,x+w,y-8,3.5,9,'#5fb09a');for(let j=0;j<12;j++)oval(q,x-w*.9+j*w*.15,y-14-Math.sin((j+2)/14*Math.PI)*19,16,5.5,j%3?'#3fa384':'#7fd6a0');for(const d of[-.5,-.38,.2])ink(q,`M${x+w*d-4} ${y-30}v-15M${x+w*d-15} ${y-43}Q${x+w*d-4} ${y-64} ${x+w*d+8} ${y-43}Z`,'#66d6d0','#9ff0e8',2),shine(q,'#7ff0e8',x+w*d-4,y-50,30,.5)}
    for(let j=0;j<9;j++){const x=100+j*195+r()*60;vineAt(q,x,BASE-600,170+r()*150,'#114a50','#2f8f7a')}}}
/* 지역마다 층을 그리는 손. late에 담은 빛은 층을 물들인 다음에 얹어서 창문과 등불이 흐려지지 않아요 */
const LAYERS={1:mossLayer,2:fungiLayer,3:ashenLayer},late=[];
function zoneBack(z,i,c){const k=touch?.7:1;c??=mk(LW*k,LH*k);const q=c.getContext('2d');q.setTransform(1,0,0,1,0,0);q.clearRect(0,0,c.width,c.height);q.setTransform(k,0,0,k,0,0);q.lineCap=q.lineJoin='round';late.length=0;LAYERS[z](q,i);wash(c,z,i);for(const a of late)typeof a==='function'?a(q):shine(q,...a);return c}
function zoneForest(z){ // 지역이 바뀔 때 한 번만 그려요
  if(land.camp||!SKIES[z]||zoneArt.zone===z)return;zoneArt.zone=z;
  zoneArt.sky??=mk(8,512);{const q=zoneArt.sky.getContext('2d'),d=q.createLinearGradient(0,0,0,512);SKIES[z].forEach(a=>d.addColorStop(...a));q.fillStyle=d;q.fillRect(0,0,8,512)}
  const ready=zoneArt.soon?.zone===z?zoneArt.soon.backs:[];if(!ready.length)zoneArt.soon?.backs.forEach(freeArt);zoneArt.soon=null;
  for(let i=0;i<4;i++){if(ready[i]){freeArt(zoneArt.backs[i]);zoneArt.backs[i]=ready[i]}else zoneArt.backs[i]=zoneBack(z,i,zoneArt.backs[i])}}
const own=()=>!land.camp&&SKIES[land.zone],skyNow=()=>own()?zoneArt.sky:SKY,backNow=i=>own()?zoneArt.backs[i]:backs[i][0];

/* ===== 지역마다 다른 땅 ===== */
const SOILS={},PLATS={}; // 땅과 발판을 따로 그리는 지역 (art-lands.js)
const SOIL={2:{g:['#5a45ad','#2b1f68','#120c36'],blob:['#20174f','#4a3a9a66'],rock:['#150f3a99','#7a68cc55'],edge:'#8ff0ff',grass:['#9df3ff','#c58cff','#5a4fc0'],moss:['#4a3fa8','#6b52c4','#8fe0f0'],vein:'#6fe3ff'},
  3:{g:['#54404a','#241822','#0d080d'],blob:['#1a1119','#5a3c4455'],rock:['#0f090f99','#8a6a6a44'],edge:'#e0cabb',grass:['#d8c2b4','#8a6a68','#4a343c'],moss:['#46343c','#6a5256','#b09a90'],vein:'#ff6a2a'}};
function soilChunk(g,x0,z,seed){
  const s=SOIL[z],r=rngOf(seed);
  g.beginPath();g.moveTo(x0-10,GD);for(let x=x0-10;x<=x0+CH+10;x+=8)g.lineTo(x,ground(x));g.lineTo(x0+CH+10,GD);g.closePath();
  const d=g.createLinearGradient(0,-40,0,300);d.addColorStop(0,s.g[0]);d.addColorStop(.2,s.g[1]);d.addColorStop(1,s.g[2]);g.fillStyle=d;g.fill();g.save();g.clip();
  for(let k=0;k<60;k++){const x=x0+62+r()*(CH-124);oval(g,x,ground(x)+30+r()*240,14+r()*46,6+r()*15,s.blob[r()<.5?0:1],(r()-.5)*.5)}
  for(let k=0;k<44;k++){const x=x0+29+r()*(CH-58),w=8+r()*20;g.save();g.translate(x,ground(x)+24+r()*150);g.scale(w,w*.5);ink(g,'M-1 0L-.64 -.67 .2 -.85 1 -.2 .73 .55-.1 .8-.9 .38Z',s.rock[0]);ink(g,'M-1 0L-.64 -.67 .2 -.85 1 -.2 .05 -.34Z',s.rock[1]);g.restore()}
  // 2지역은 빛나는 균사, 3지역은 식지 않은 틈
  for(let k=0;k<(z===2?13:9);k++){let x=x0+60+r()*(CH-120),y=ground(x)+(z===2?6:16+r()*30),a=1.57+(r()-.5)*1.2,p=`M${x} ${y}`;const n=5+r()*5|0;for(let i=0;i<n;i++){a+=(r()-.5)*1.1;if(x<x0+50||x>x0+CH-50)a=x<x0+50?.9:2.2;x+=Math.cos(a)*20;y+=Math.max(4,Math.sin(a)*20);const X=x,Y=y;x+=Math.cos(a)*11;y+=Math.max(3,Math.sin(a)*11);p+=z===2?`Q${X} ${Y} ${x} ${y}`:`L${X} ${Y}`}if(z===2)oval(g,x,y,2.2,2.2,'#d9fbff')
    g.globalAlpha=z===2?.42:.75;ink(g,p,null,z===2?'#3f6fd0':'#7a2418',z===2?4:7);ink(g,p,null,s.vein,z===2?1.4:2.6);if(z===3)ink(g,p,null,'#ffd08a',.9);g.globalAlpha=1;shine(g,s.vein,x,y-20,46,.3)}
  buried(g,x0,z,seed);g.restore();
  for(let k=0;k<48;k++){const x=x0+16+r()*(CH-32),y=ground(x);for(let i=0;i<9;i++)oval(g,x+(r()-.5)*28,y+5+r()*5,2+r()*6,2+r()*3,s.moss[r()<.5?0:1]);if(z===2&&k%4===0){const h=7+r()*9;giant(g,x,y+2,h*1.3,h*.8,r,{stem:'#a99be8',lit:'#d9d0ff',cap:'#6b4fd0',top:'#b48cf5',under:'#8fe0f0'})}
    if(z===3&&k%5===0){const h=8+r()*13;ink(g,`M${x-4} ${y+3}L${x-1+(r()-.5)*7} ${y-h}L${x+4} ${y+3}Z`,'#1a1018','#5a3c44',1);if(k%10===0)shine(g,'#ff6a2a',x,y+2,18,.6)}
    if(k%3===0){const Y=y+18+r()*22;shine(g,s.vein,x,Y,15,.34)}}
  bury(g,x0);g.strokeStyle=s.edge+'90';g.lineWidth=1.8;g.beginPath();for(let x=x0-10;x<=x0+CH+10;x+=8)g.lineTo(x,ground(x)+1);g.stroke();
  for(let x=x0;x<x0+CH;x+=z===2?6:7){const h=(z===2?5:4)+r()*(z===2?14:10),l=(r()-.5)*(z===2?12:16);g.strokeStyle=s.grass[r()<.3?0:r()<.5?1:2];g.lineWidth=1.7;g.beginPath();g.moveTo(x,ground(x)+3);g.quadraticCurveTo(x+l*.3,ground(x)-h*.6,x+l,ground(x)-h);g.stroke();if(z===2&&r()<.12)oval(g,x+l,ground(x)-h,1.9,1.9,'#d9fbff')}}
