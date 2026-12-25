/* ===== 지역마다 다른 땅: 이슬꽃과 불구멍 =====
   자리는 판의 숫자로 정해서 모두에게 같아요. 닿았는지는 각자 자기 화면에서 정해요. */
let dews=[],vents=[];
const VENT={every:4.6,warn:1,burn:.8};
function setTerrain(){
  dews=[];vents=[];if(camp()||calmRoom())return;const dry=R.t>=5;const r=rngOf(R.seed*3+R.d*29),z=zoneOf(R.d),n=R.k==='boss'?2:(z===1?3:2)*(omen('dewy')?2:1)*(dry?0:1);
  for(let i=0;i<n;i++){const x=R.k==='boss'?W*(i?.86:.14):520+(W-900)*(i+.2+r()*.6)/n;dews.push({x,y:ground(x),got:0})}
  if(z===3&&['hunt','elite','glow'].includes(R.k))for(let x=640+r()*160;x<W-420;x+=430+r()*220)if(!dews.some(q=>Math.abs(q.x-x)<90))vents.push({x,o:r()*VENT.every,on:0})}
const ventAt=q=>((now()-R.at+q.o)%VENT.every)-(VENT.every-VENT.warn-VENT.burn); // 0~warn 예고, 그 뒤 burn 동안 불기둥
function terrainTick(dt){landTick(dt);
  const t=now();
  for(const q of dews)if(!q.got)for(const e of mineL())if(!e.down&&e.hp<maxHp(e)-1&&Math.abs(e.x-q.x)<34&&e.y>q.y-60){q.got=t;heal(e,maxHp(e)*.18);ring(q.x,q.y-20,80,'#b9f29a',.5,5);break}
  if(R.clear)return;
  for(const q of vents){const p=ventAt(q);if(p<VENT.warn){q.on=0;continue}if(q.on)continue; // 한 번 솟을 때 한 번만 걸려요
    q.on=1;sound('ventfire',{x:q.x});for(const e of mineL())if(!e.down&&Math.abs(e.x-q.x)<44&&e.y>ground(q.x)-170)hurt(e,16);
    if(leads())for(const z of alive())if(!MOBS[z.k].boss&&Math.abs(z.x-q.x)<44+z.w&&z.y>ground(q.x)-170)harm(z,40,'#ff9477')}}
function drawTerrain(n,vis,lights){
  for(const q of dews){if(!vis(q.x,60))continue;const k=q.got?0:1,s=1+(calm?0:.05*Math.sin(n*2.5+q.x));g.save();g.translate(q.x,q.y+3);g.scale(s,s);put2(dewArt[k]);g.restore();if(k){shine(g,'#a9ffd0',q.x,q.y-34,34+5*Math.sin(n*3),.7);lights.push([q.x,q.y-30,130,'#a9ffd0',.8])}}
  for(const q of vents){if(!vis(q.x,120))continue;const y=ground(q.x),p=R.clear?-1:ventAt(q);put2At(ventArt,q.x,y+5);
    if(p>0&&p<VENT.warn){const k=p/VENT.warn;shine(g,'#ff8a3c',q.x,y-6,40+50*k,.9);spot(q.x,y,k);for(let i=0;i<4;i++){const u=(n*1.6+i/4)%1;shine(g,'#ffcf7a',q.x+Math.sin(i*2.3)*16,y-u*70*k,8*(1-u)+2,1-u)}}
    if(p>=VENT.warn){const u=(p-VENT.warn)/VENT.burn,h=185*Math.min(1,u*7)*(1-u**5),w=34*(1-u*.4);g.save();g.translate(q.x,y+4);shine(g,'#ff7a30',0,-h*.45,h*.8+20,.6);g.scale(w/15,1);flames([[-7,0],[7,0],[-3,0],[4,0],[0,0]],n*3,Math.max(10,h*.9),0);g.restore();if(h>40)for(const s of[-1,1])hazLine(q.x+s*44,y-h*.92,q.x+s*44,y,.85,3);hazArc(q.x,y,44,.9,4,.2);lights.push([q.x,y-80,260,'#ff9a4a',1])}else lights.push([q.x,y,70,'#ff7a3c',.6])}}
