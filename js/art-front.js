/* ===== 화면의 깊이: 가장자리의 어둠과 맨 앞의 그림자 =====
   맨 앞 그림은 작게 그린 뒤 키워서 초점이 나간 것처럼 흐려요. 화면 가장자리에만 있어서 싸움을 가리지 않아요. */
/* 빛 지도의 가장자리를 어둡게. 작은 캔버스에 한 번 칠하는 것이라 비용이 거의 없어요 */
function frameDark(){const w=lm.width,h=lm.height,d=lg.createRadialGradient(w*.5,h*.5,h*.35,w*.5,h*.5,Math.hypot(w,h)*.56);d.addColorStop(0,'#04081600');d.addColorStop(.55,'#04081640');d.addColorStop(1,'#040816d8');lg.fillStyle=d;lg.fillRect(0,0,w,h)}
const FW=1500,FH=230,FS=touch?.22:.3,front={zone:-1,low:null,top:null};
const FRONT={
  1:{low(q,r){for(let i=0;i<30;i++){const x=i/30*FW+r()*40,h=70+r()*90*(.5+.5*Math.sin(i*.9));for(let j=-3;j<=3;j++)ink(q,`M${x} ${FH}Q${x+j*h*.16} ${FH-h*.9} ${x+j*h*.42} ${FH-h*(1-Math.abs(j)*.13)}Q${x+j*h*.24} ${FH-h*.6} ${x+7} ${FH}Z`,'#01080c')}},
    top(q,r){for(let i=0;i<70;i++){const x=r()*FW;oval(q,x,r()*34*(.4+Math.abs(Math.sin(x/FW*TAU*1.5))*1.4),26+r()*44,12+r()*16,'#01080c',r()-.5)}for(let i=0;i<11;i++)vineAt(q,i*FW/11+r()*90,10,50+r()*110,'#01080c','#01080c')}},
  2:{low(q,r){for(let i=0;i<16;i++){const x=i/16*FW+r()*50,h=50+r()*100,w=26+r()*34;ink(q,`M${x-5} ${FH}L${x-4} ${FH-h}H${x+4}L${x+7} ${FH}ZM${x-w} ${FH-h+8}Q${x-w*.8} ${FH-h-w*.9} ${x} ${FH-h-w*.9}Q${x+w*.8} ${FH-h-w*.9} ${x+w} ${FH-h+8}Q${x} ${FH-h-4} ${x-w} ${FH-h+8}Z`,'#04020f')}},
    top(q,r){for(let i=0;i<9;i++){const x=i/9*FW+r()*80,w=60+r()*70;ink(q,`M${x-w} -6Q${x} ${26+r()*50} ${x+w} -6Z`,'#04020f');for(let j=-2;j<=2;j++)ink(q,`M${x+j*w*.3} 0V${50+r()*90}`,null,'#04020f',3)}}},
  3:{low(q,r){for(let i=0;i<40;i++){const x=i/40*FW+r()*30,h=30+r()*110*(i%5===0?1:.45);ink(q,`M${x-9} ${FH}L${x+(r()-.5)*30} ${FH-h}L${x+10} ${FH}Z`,'#060204')}},
    top(q,r){for(let i=0;i<7;i++){let x=i/7*FW+r()*90;const f=r()<.5?-1:1;for(let j=0;j<4;j++)ink(q,`M${x} -8Q${x+f*(40+j*30)} ${20+j*10} ${x+f*(70+j*46)} ${70-j*22+r()*50}Q${x+f*(30+j*26)} ${34+j*8} ${x+f*18} -8Z`,'#060204')}}}};
const frontArt=()=>{const z=land.zone||1;if(front.zone===z)return;front.zone=z;for(const k of['low','top']){const old=front[k];front[k]=tile(FW,FH,q=>{const r=rngOf(z*17+k.length);for(const o of[0])FRONT[z][k](q,r)},FS);if(old)old.width=0}};
/* L, T는 화면 왼쪽 위의 숲 좌표. 앞에 있을수록 빨리 지나가요 */
function drawFront(L,T){if(quality<.6)return;frontArt();g.globalAlpha=.94;g.imageSmoothingQuality='medium';const s=1.15,w=FW*s,h=FH*s,x0=-(((L*1.45)%w)+w)%w,low=vh-h*.42,top=-h*.38-clamp((T+vh)*.05,-20,20);for(let x=x0;x<vw;x+=w){g.drawImage(front.low,x,low,w+1,h);g.drawImage(front.top,x,top,w+1,h)}g.globalAlpha=1}
