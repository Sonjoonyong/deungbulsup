/* ===== 빛가루와 꽃 ===== */
const bits=[];
const burst=(x,y,c,n)=>{for(let i=0;i<n;i++){const a=Math.random()*TAU,v=40+Math.random()*150;bits.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-50,c,l:.5+Math.random()*.6,m:1})}if(bits.length>260)bits.splice(0,bits.length-260)};
const flowers=[];
function plantFlowers(){const R0=rngOf(5+land.seed%9973);flowers.splice(0,999,...Array.from({length:Math.round(W/19)},()=>{const x=80+R0()*(W-160);return{x,y:ground(x)+2,h:9+R0()*17,c:['#fff2c4','#ffb09a','#bff3ff','#e3c8ff'][R0()*4|0],b:0}}))}
plantFlowers();
const petal=Object.fromEntries(['#fff2c4','#ffb09a','#bff3ff','#e3c8ff'].map(k=>{const c=mk(40,40),q=c.getContext('2d');q.scale(3,3);q.translate(6.67,6.67);q.fillStyle=k;for(let i=0;i<5;i++){const a=i/5*TAU-1.57;q.beginPath();q.ellipse(Math.cos(a)*3.1,Math.sin(a)*3.1,2.7,1.9,a,0,TAU);q.fill()}return[k,c]}));
const herbOf=(c0,c1,c2)=>{const c=mk(144,120),q=c.getContext('2d');q.scale(3,3);q.translate(24,38);for(const[dx,k]of[[-9,.7],[8,.6],[0,1]]){q.fillStyle=c0;q.beginPath();q.roundRect(dx-2.6*k,-18*k,5.2*k,18*k,2);q.fill();const d=q.createLinearGradient(0,-30*k,0,-14*k);d.addColorStop(0,c1);d.addColorStop(1,c2);q.fillStyle=d;q.beginPath();q.moveTo(dx-13*k,-15*k);q.bezierCurveTo(dx-12*k,-33*k,dx+12*k,-33*k,dx+13*k,-15*k);q.quadraticCurveTo(dx,-11*k,dx-13*k,-15*k);q.fill()}return c},herbArts=[['#d9fff2','#c5f6ff','#46b5ea'],['#d9fff2','#c5f6ff','#46b5ea'],['#ffe9fb','#ffd6f4','#d568c8'],['#e8e4d0','#f4ffc9','#8fae46']].map(a=>herbOf(...a)),herbArt=herbArts[0],HERB=['#7fdcff','#7fdcff','#ff9ae6','#d9f58a']; // 지역마다 다른 빛버섯
const spores=Array.from({length:calm?24:70},()=>({x:Math.random(),y:Math.random(),s:Math.random(),p:Math.random()*TAU}));

