/* ===== 가시덤불 성의 미니게임: 가시벽 =====
   가시벽이 양쪽에서 밀려와요. 벽마다 한 층만 비어 있어서, 그 층에 올라서거나 뛰어서 지나가요. 밤송이쥐도 바닥과 층을 굴러다녀요 */
const THN={floor:420,w:30};
/* 층: 0 바닥, 1 양옆의 낮은 단, 2 가운데 높은 단. 빈 곳의 위와 아래 */
const THL=[[322,440],[204,330],[84,214]],THP=[[-262,302,270],[262,302,270],[0,188,270]];
const thX=(o,D)=>o.dir*(o.s-D)*(o.v||1),thFeet=[420,302,188];
function thornCourse(r){const O=[],P=[];let s=640,lv=0,last=-1;
  const wall=(s,k,dir)=>O.push({k:'w',s,o:k,dir,seed:r()*99|0}),low=(s,dir)=>O.push({k:'l',s,dir,seed:r()*99|0}),rat=(s,l,dir)=>O.push({k:'r',s,l,dir,v:1.35}),patch=(s,x)=>O.push({k:'t',s,x}),gem=(s,x,y)=>P.push([s,x,y]);
  const next=(far)=>{let k;do k=r()*3|0;while(k===last||!far&&Math.abs(k-Math.max(0,last))>1);return last=k};
  const put=(k,hard)=>{const dir=r()<.5?1:-1;if(k==='w'){const o=next(1);wall(s,o,dir);gem(s-170,o===1?dir*230:o===2?0:dir*140,thFeet[o]-46);s+=hard?430:470}
    else if(k==='l'){low(s,dir);gem(s-40,(r()-.5)*300,300);s+=390;last=last<0?0:last}else if(k==='r'){rat(s,0,dir);if(hard)rat(s+130,2,-dir);gem(s,(r()<.5?-1:1)*230,256);s+=300}
    else if(k==='ww'){const o=next(0);wall(s,o,1);wall(s+40,o,-1);s+=hard?500:540}else if(k==='t'){patch(s,(r()-.5)*420);patch(s+60,(r()-.5)*420);wall(s+150,last=r()<.5?1:2,dir);s+=520}};
  const sh=(...b)=>{for(let i=b.length;--i>0;){const j=r()*(i+1)|0;[b[i],b[j]]=[b[j],b[i]]}return b};
  wall(s,0,1);gem(s-150,150,374);last=0;s+=500;wall(s,1,-1);gem(s-150,-230,256);last=1;s+=500;for(const k of sh('l','w','r'))if(s<2250)put(k);s=3280;last=0;for(const k of['w',...sh('ww','l','w','r','w')])if(s<5450)put(k);s=6560;for(const k of['ww',...sh('t','w','ww','l','w','r','w')])if(s<9450)put(k,1);
  return{O,P:P.slice(0,28)}}
MINIS[5]={k:'thorn',n:'가시벽이 다가옵니다!',d:'벽의 빈 곳에 올라서서 지나가세요',c:'#e6e0a0',go:'버티기',gem:'들장미 등',win:'가시벽을 모두 지나왔습니다',laps:[0,2650,5900,9900],v:[205,232,262],wide:22,tall:.34,
  set:thornCourse,start(e,i){e.x=W/2+[-60,60,-150,150,-230,230][i%6];e.y=THN.floor-500;e.g=true;e.pf=0},
  solid:()=>THSOLID,
  bad(m,D,x,y,r){for(const o of m.O){if(o.k==='t'){const u=(D-o.s)/200;if(u>.45&&u<1.2&&Math.abs(x-o.x)<78+r*.5&&y>THN.floor-34)return'patch';continue}const X=thX(o,D);if(Math.abs(X)>600)continue;
      if(o.k==='r'){if(Math.hypot(X-x,thFeet[o.l]-20-y)<20+r&&(o.l!==2||Math.abs(X)<150))return'rat';continue}if(Math.abs(X-x)>THN.w+r)continue;if(o.k==='l'){if(y+r>352)return'low';continue}const[a,b]=THL[o.o];if(y-r+6<a||y+r-6>b)return'wall'}return''},
  /* 다음 벽의 빈 층으로 */
  goal(m,D,x,y){let best=null;for(const o of m.O){if(o.k!=='w')continue;const d=(o.s-D)*1-o.dir*x*-1*-1;const left=o.dir>0?o.s-D-x:o.s-D+x;if(left>-60&&(!best||left<best[0]))best=[left,o]}const p=m.P.find(([s],i)=>!(m.bits>>i&1)&&s-D<60&&s-D>-150);
    if(!best||best[0]>560)return p?[p[1],p[2]+40]:[clamp(x,-300,300),THN.floor];const k=best[1].o;return[k===2?0:k===1?(x<0?-250:250):clamp(x,-330,330),thFeet[k]]},
  need(m,X,Y,s){return s.g?0:14},
  pearls:m=>m.P.map(([s,x,y])=>[m.D>s-260&&m.D<s+250?W/2+x:-9e4,y-500]),
  tick(m,dt,t){for(const o of m.O)if((o.k==='w'||o.k==='l')&&!o.cry&&m.D>o.s-620){o.cry=1;sound('creak',{v:.45,x:W/2+o.dir*400})}else if(o.k==='t'&&!o.cry&&m.D>o.s+86){o.cry=1;sound('a_bramble',{v:.5,x:W/2+o.x})}},
  draw:(t,dt)=>drawThorn(t,dt),flood:(n,L,T)=>{if(mini.ph===0&&miniBakeOne()===0)thBakeOne();miniVeil(n,L,T,'#8f8a5a','#0d120c')},free:()=>miniFree()};
const THSOLID=[[0,THN.floor,1200,'f'],...THP.map(([x,y,w])=>[x,y,w,'b'])];
