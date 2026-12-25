// 멀티 연결 없이 친구 n명이 곁에 있는 것처럼 보이게 해요 (page.evaluate로 넣어요)
module.exports=n=>{clearInterval(window.__pals);const L=[['ua1','달빛토끼','guard'],['ua2','이끼나그네','bard'],['ua3','숲속의고양이친구들','shade'],['ua4','별','herb'],['ua5','모닥불','stone']].slice(0,n);
 const say=()=>L.forEach(([u,name,r],i)=>{const x=me.x+(i-2)*70+30;hear({u,name,r,c:i,x,y:ground(x),vx:0,vy:0,f:1,g:1,k:0,lf:i===1?30:90,ko:i===3?1:0,bf:i===2?32:0,ld:0,rn:tellRoom(),ty:[1234+i*300,20+i,i*210,1]})});say();window.__pals=setInterval(say,150)};
