/* 타이틀에서는 중앙 등불이 항상 같은 높이에 오도록 숲을 한 번만 그린다. */
let glade=null;
function* titleForest(w,k,img=mk(w*k,640*k)){
  const r=rngOf(327),q=img.getContext('2d');
  q.scale(k,k);q.lineCap='round';q.lineJoin='round';{
    q.drawImage(SKY,0,0,w,640);
    for(const [im,f] of backs){
      const offset=(TX-w/2)*f;
      for(let x=-((offset%LW+LW)%LW);x<w;x+=LW)q.drawImage(im,x,530-BASE,LW,LH);
      q.fillStyle='#94f0d51a';q.fillRect(0,0,w,640);yield
    }
    q.fillStyle='#06243768';q.fillRect(0,0,w,640);yield;
    q.save();q.translate(w/2,530);
    // 나뭇잎 사이로 들어오는 빛
    const ray=q.createLinearGradient(0,-470,0,-20);
    ray.addColorStop(0,'#cfffc900');ray.addColorStop(.54,'#b5ffdb25');ray.addColorStop(1,'#b5ffdb00');
    q.fillStyle=ray;
    for(let i=0;i<12;i++){
      const x=(r()-.5)*w+100;
      q.beginPath();q.moveTo(x,-500);q.lineTo(x+r()*46,-500);
      q.lineTo(x-160,-10);q.lineTo(x-176-r()*72,-10);q.fill()
    }
    yield;q.drawImage(treeArt,-480,-860,960,900);yield;
    chunks.forEach((_,i)=>q.drawImage(chunkAt(i),i*CH-TX,-GT,CH+.6,GT+GD));
    for(const h of herbs)if(h.y>-75&&Math.abs(h.x-TX)<w/2+60){
      q.drawImage(herbArt,h.x-TX-24*h.s,h.y+1-38*h.s,48*h.s,40*h.s);
      shine(q,'#00d8ec',h.x-TX,h.y-15,90,.42)
    }
    q.restore();yield;
    const shade=q.createRadialGradient(w/2,363,42,w/2,313,Math.max(360,w*.59));
    shade.addColorStop(0,'#00182900');shade.addColorStop(.54,'#03213945');shade.addColorStop(1,'#001322ed');
    q.fillStyle=shade;q.fillRect(0,0,w,640);
    for(const side of [-1,1]){
      q.save();q.translate(side===1?0:w,0);q.scale(side*Math.min(1,w/850),1);
      // 가장자리 덩굴과 나뭇잎
      ink(q,'M-5 500Q80 250 12 30Q152 100 295 -6H-5Z','#031d2a');
      for(let j=0;j<14;j++){
        const x=r()*272,y=30+r()*65+160*(1-x/272);
        q.beginPath();q.moveTo(x,-3);q.quadraticCurveTo(x-22,y*.65,x,y);q.lineWidth=1+r()*2;q.strokeStyle='#082b32';q.stroke();
        for(let k=0;k<7;k++)oval(q,x-7+r()*12,y-k*13,9+r()*7,4.5,'#092e36',k%2?.86:2.45)
      }
      for(let i=0;i<66;i++){
        const x=r()*330,y=r()*(137-.36*x);
        oval(q,x,y,17+r()*48,9+r()*15,i%4?'#051f2b':'#093239',r()*1.6-.7)
      }
      ink(q,'M0 400Q125 591 420 620V641H0Z','#031c26');
      for(let i=0;i<68;i++){
        const x=r()*400;
        sprig(q,x,471+Math.sqrt(x)*8,20+r()*87,r()*1.5-.4,'#031e29',i%3?'#052531':'#094046')
      }
      for(let i=0;i<38;i++){
        const x=r()*395;oval(q,x,514+Math.sqrt(x)*6+r()*45,40+r()*30,13,'#021722',r()*1.8-1.3)
      }
      q.restore();yield
    }
  }
  return img
}
/* 다 그리기 전에 화면 크기가 바뀌면 버리고, 타이틀이 뜰 때 다시 그려요 */
function* titleArt(){const w=cv.width,h=cv.height,k=h/640,c=yield* titleForest(w/k,k);if(cv.width===w&&cv.height===h)glade??=c}
bakeSoon(0,function*(){if(me.in)return;yield* titleArt();if(me.in)glade=null});
function drawTitle(t){
  const k=cv.height/640,w=cv.width/k;
  if(!glade){bakeUp(0);if(!glade)for(const _ of titleArt());}
  g.setTransform(1,0,0,1,0,0);g.drawImage(glade,0,0);
  g.setTransform(k,0,0,k,0,0);
  titleLights(g,t,w)
}
function titleLights(g,t,w){
  if(calm)t=0;
  // 큰 등과 작은 등이 서로 다른 주기로 흔들린다.
  for(const [x,y,s,p] of [[.114,249,1.1,0],[.193,147,.63,3],[.83,213,.86,1],[.915,314,1.24,2]]){
    if(w<700&&(x===.193||x===.83))continue;
    g.save();g.translate(x*w,0);g.rotate(.023*Math.sin(t*1.1+p));g.translate(0,w<700&&x===.114?y+45:y);
    g.scale(s*Math.min(1,w/620),s*Math.min(1,w/620));
    ink(g,'M0 -650V-25M0 -69L4 -60 0 -51-4 -60Z','#ffe398','#b59559',1.3);
    shine(g,'#ffc043',0,0,94,.43);g.drawImage(lanternArt,-20,-29,40,58);
    g.globalCompositeOperation='lighter';shine(g,'#ff9c21',0,0,134,.52+.13*Math.sin(t*2+p));
    g.restore()
  }
  g.globalCompositeOperation='lighter';
  shine(g,'#ffab27',w/2,399,155,.56+.12*Math.sin(t*2));
  for(const s of spores){
    const x=s.x*w+Math.sin(t*.45+s.p)*18,y=640-((s.y*640+t*(5+s.s*14))%680);
    const a=.52+.43*Math.sin(t*1.5+s.p),c=s.s>.48?'#ffdf83':'#9cffd6';
    shine(g,c,x,y,7+s.s*16,a*.6);g.globalAlpha=a;
    oval(g,x,y,.6+1.35*s.s,.6+1.35*s.s,c);
    if(s.s>.86)glint(g,x,y,8*a);g.globalAlpha=1
  }
  g.globalCompositeOperation='source-over'
}

