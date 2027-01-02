(() => {
  'use strict';
  const $=id=>document.getElementById(id), all=q=>Array.from(document.querySelectorAll(q));
  const page=document.body.dataset.page;
  function choose(buttons,button) {for(const b of buttons)b.setAttribute('aria-pressed',String(b===button))}
  // 큰 배경은 선택한 한 장만 더 받아요. 늦게 도착한 그림이 다음 선택을 덮지 않게 해요.
  const views=all('[data-view]');
  function browse(list,move){
    list.forEach((button,i)=>button.addEventListener('keydown',e=>{
      if(e.metaKey||e.ctrlKey||e.altKey)return;
      const j={ArrowLeft:(i+list.length-1)%list.length,ArrowRight:(i+1)%list.length,Home:0,End:list.length-1}[e.key];
      if(!Number.isInteger(j))return;
      e.preventDefault();list[j].focus({preventScroll:true});move(list[j]);
    }));
  }
  function swipe(area,next){
    let start;
    area.addEventListener('touchstart',e=>{start=e.touches.length===1&&!e.target.closest('button,a,input')?e.touches[0]:null},{passive:true});
    area.addEventListener('touchcancel',()=>{start=null},{passive:true});
    area.addEventListener('touchend',e=>{
      if(!start)return;
      const t=e.changedTouches[0],dx=t.clientX-start.clientX,dy=t.clientY-start.clientY;
      start=null;
      if(Math.abs(dx)>48&&Math.abs(dx)>Math.abs(dy)*1.8)next(dx<0?1:-1);
    },{passive:true});
  }
  if(views.length){
    const header=$('forest-top'),first=$('firstView'),label=$('viewName');
    let current=views[0],wanted=current,ticket=0;
    async function change(b){
      const request=++ticket,{place,src,small,alt}=b.dataset;
      wanted=b;
      for(const v of views)v.classList.toggle('waiting',v===b&&current!==b);
      label.textContent=current.dataset.place;
      if(current===b)return;
      let pic;
      if(src){
        pic=new Image();pic.className='scenery';pic.alt=alt;
        pic.sizes='(max-width:760px) 100vw, max(100vw, 150vh)';pic.srcset=small+' 1440w, '+src+' 2240w';pic.src=src;
        try{await pic.decode()}catch{
          if(request===ticket){b.classList.remove('waiting');wanted=current;label.textContent='다시 시도해 주세요'}
          return;
        }
        if(request!==ticket)return;
      }
      header.querySelector('.scenery')?.remove();
      if(pic)first.after(pic);
      first.hidden=!!pic;header.dataset.scene=b.dataset.view;
      current=b;b.classList.remove('waiting');choose(views,b);label.textContent=place;
    }
    for(const b of views)b.onclick=()=>change(b);
    browse(views,change);
    swipe(header,dir=>change(views[(views.indexOf(wanted)+dir+views.length)%views.length]));
  }
  const heroes=all('[data-hero]'),looks=all('[data-look]');
  for (const hero of heroes) hero.onclick=()=>{
    choose(heroes,hero);
    all('.bio').forEach((el,i)=>el.hidden=i!==Number(hero.dataset.hero));
    const rail=hero.parentElement;
    if(rail.scrollWidth>rail.clientWidth){
      const x=hero.getBoundingClientRect().left-rail.getBoundingClientRect().left;
      rail.scrollLeft+=x+(hero.offsetWidth-rail.clientWidth)/2;
    }
  };
  if(looks.length){
    for(const button of looks)button.onclick=()=>{
      choose(looks,button);
      const grown=button.dataset.look==='growth';
      for(const panel of all('.act')){
        panel.firstElementChild.hidden=grown;
        panel.querySelector('.portrait').hidden=!grown;
      }
    };
    browse(heroes,b=>b.click());browse(looks,b=>b.click());
    swipe($('guardians').querySelector('.stage'),dir=>{
      const i=heroes.findIndex(b=>b.getAttribute('aria-pressed')==='true');
      heroes[(i+dir+heroes.length)%heroes.length].click();
    });
  }
  // 여덟 등불: 누른 등불은 켜진 채로 남는다. 다음 숲의 그림은 그때 받는다
  const lamps=all('[data-land]');
  for(const lamp of lamps)lamp.onclick=()=>{
    choose(lamps,lamp);lamp.classList.add('lit');
    all('.land').forEach((el,i)=>el.hidden=i!==Number(lamp.dataset.land));
    const n=lamps.filter(b=>b.classList.contains('lit')).length;
    $('lampCount').textContent=n<8?'켜진 등불 '+n+'개, 남은 등불 '+(8-n)+'개':'여덟 등불이 모두 켜졌어요. 이제 진짜 숲에서 켜 주세요.';
  };
  if(lamps.length)browse(lamps,b=>b.click());
  // 레이드: 천년뿌리의 앞면과 뒷면을 밀어서 견준다
  if($('cut')){const cut=$('cut'),two=cut.parentElement,move=()=>two.style.setProperty('--cut',cut.value+'%');cut.oninput=move;move()}
  // 위쪽 줄: 첫 화면의 단추가 지나가면 이름과 게임 시작이 따라온다
  if($('bar')&&window.IntersectionObserver)new IntersectionObserver(([e])=>$('bar').classList.toggle('on',!e.isIntersecting&&e.boundingClientRect.top<0)).observe($('playButton'));
  // 첫 화면의 불티. 보일 때만 그리고, 동작 줄이기를 켰으면 그리지 않는다
  if($('embers')&&window.IntersectionObserver&&!matchMedia('(prefers-reduced-motion:reduce)').matches) {
    const cv=$('embers'),g=cv.getContext('2d'),bits=Array.from({length:innerWidth>760?44:22},()=>({x:Math.random(),y:Math.random(),v:.025+Math.random()*.05,r:.8+Math.random()*1.7,p:Math.random()*6.3}));
    let on=false,last=0,w=0,h=0;
    // 부드러운 불티만 CSS 픽셀당 한 점까지 그린다. 배경과 글자의 해상도는 그대로다.
    const size=()=>{const k=Math.min(1,devicePixelRatio||1);w=cv.clientWidth;h=cv.clientHeight;cv.width=w*k;cv.height=h*k;g.setTransform(k,0,0,k,0,0)};
    const paint=t=>{if(!on)return;requestAnimationFrame(paint);const dt=Math.min(.05,(t-last)/1000);last=t;g.clearRect(0,0,w,h);
      for(const b of bits){b.y-=b.v*dt;b.p+=dt;if(b.y<.04){b.y=.92;b.x=Math.random()}const a=Math.min(1,(b.y-.04)*4,(.92-b.y)*8)*(.55+.45*Math.sin(b.p*2.3)),x=b.x*w+Math.sin(b.p)*12,y=b.y*h;
        g.fillStyle='rgba(255,190,92,'+a*.16+')';g.beginPath();g.arc(x,y,b.r*4,0,7);g.fill();g.fillStyle='rgba(255,226,160,'+a+')';g.beginPath();g.arc(x,y,b.r,0,7);g.fill()}};
    addEventListener('resize',size,{passive:true});size();
    new IntersectionObserver(([e])=>{const was=on;on=e.isIntersecting;if(on&&!was){last=performance.now();requestAnimationFrame(paint)}}).observe(cv);
  }
  if($('join')) {
    const box=$('joinBox');
    const say=text=>{$('error').textContent=text;$('room').setAttribute('aria-invalid',String(!!text));if(text)$('room').focus()};
    $('join').onclick=()=>{ say('');box.showModal();$('room').focus() };
    $('room').oninput=()=>say('');
    $('close').onclick=()=>box.close();
    $('joinForm').onsubmit=ev=>{
      ev.preventDefault();
      const code=$('room').value.trim().toLowerCase();
      if(!code)return say('방 코드를 입력해 주세요.');
      if(!/^[a-z0-9]{3,5}$/.test(code)||code==='perf')return say('방 코드는 영문과 숫자 3~5자리예요. 다시 확인해 주세요.');
      location.assign($('playButton').href+'#'+code);
    };
    try{if(['dbs_run','dbs_park'].some(k=>{const v=JSON.parse(localStorage.getItem(k)||'null');return (Array.isArray(v)?v:[v]).some(x=>x?.d&&!x.over)})){$('playButton').textContent='이어하기';if($('barPlay'))$('barPlay').textContent='이어하기';$('saved').hidden=false;$('fresh').hidden=true}}catch{}
  }
  // 게임 파일을 미리 받아 둔다: 시작 단추에 손이 가면 바로, 하던 모험이 있는 사람은 첫 화면이 다 뜬 뒤 한가할 때. 데이터를 아끼는 설정이면 하지 않는다
  if($('playButton')&&window.forestGame&&!navigator.connection?.saveData) {
    let did=false;const early=()=>{if(did)return;did=true;const l=document.createElement('link');l.rel='prefetch';l.as='script';l.href=window.forestGame;document.head.append(l)};
    for(const el of [$('playButton'),$('join'),$('barPlay')])if(el)for(const k of ['pointerenter','pointerdown','focus'])el.addEventListener(k,early,{passive:true});
    if(!$('saved').hidden)addEventListener('load',()=>setTimeout(early,1200));
  }
  // 실제 플레이 영상: 화면에 들어올 때 받아서 틀고, 멈춤 단추를 둔다. 조각 요청을 받지 않는 서버에서도 사파리가 틀 수 있게 통째로 받아 넘긴다
  if($('film')) {
    const film=$('film'),button=$('filmButton');
    let asked=matchMedia('(prefers-reduced-motion:reduce)').matches||navigator.connection?.saveData?false:null,loading;
    const load=()=>loading??=fetch(innerWidth>1000&&film.dataset.wide||film.dataset.src).then(r=>{if(!r.ok)throw r;return r.blob()}).then(b=>{film.src=URL.createObjectURL(b)}).catch(()=>{loading=null;button.textContent='영상 재생';throw 0});
    const start=()=>load().then(()=>film.play()).catch(()=>{});
    film.onplay=()=>button.textContent='영상 멈춤';
    film.onpause=()=>button.textContent='영상 재생';
    button.onclick=()=>{asked=film.paused;if(asked)start();else film.pause()};
    new IntersectionObserver(([e])=>{if(!e.isIntersecting)film.pause();else if(asked!==false)start()},{threshold:.35}).observe(film);
  }
  // 소식: 다섯 개씩 끊어 쪽 번호로 넘긴다. 쪽 수는 글 수에서 나오니 글을 더해도 손댈 것이 없다. ?page=2는 그 쪽을, #v11.5는 그 글이 있는 쪽을 연다
  if($('pager')) {
    const EACH=5,SHOW=5,items=all('.articles li'),bar=$('pager'),last=Math.ceil(items.length/EACH);
    const draw=()=>{
      const aim=items.findIndex(el=>'#'+el.id===location.hash),asked=Number(new URLSearchParams(location.search).get('page'));
      const now=aim>=0?Math.floor(aim/EACH)+1:Math.min(last,Math.max(1,Math.floor(asked)||1));
      items.forEach((el,i)=>el.hidden=Math.floor(i/EACH)+1!==now);
      const from=Math.max(1,Math.min(now-(SHOW>>1),last-SHOW+1));
      const link=(n,text,label)=>{const a=document.createElement('a');a.textContent=text;a.href='?page='+n;a.setAttribute('aria-label',label);if(text===String(now))a.setAttribute('aria-current','page');
        a.onclick=e=>{if(e.ctrlKey||e.metaKey||e.shiftKey)return;e.preventDefault();history.pushState(null,'',a.href);draw();document.querySelector('.articles').scrollIntoView();bar.querySelector('[aria-current]').focus({preventScroll:true})};return a};
      const row=[];for(let n=from;n<=Math.min(last,from+SHOW-1);n++)row.push(link(n,String(n),n+'쪽'));
      if(now>1)row.unshift(link(now-1,'이전','이전 쪽'));if(now<last)row.push(link(now+1,'다음','다음 쪽'));
      bar.replaceChildren(...row);bar.hidden=last<2;
      if(aim>=0)items[aim].scrollIntoView();
    };
    draw();window.addEventListener('popstate',draw);
  }
  if(!$('board'))return;
  const api=window.forestRank;
  const roles={hunter:'사냥꾼',guard:'수호자',herb:'약초꾼',stone:'바위지기',shade:'달그림자',bard:'노래꾼',sword:'새벽지기',fist:'싸움꾼',clock:'태엽지기',knot:'매듭지기'};
  const input=$('dateFilter'),search=$('search'),tabs=all('[data-n]'),modes=all('[data-mode]');
  const pad=x=>String(x).padStart(2,'0'), ms=86400000, kst=32400000, today=()=>Math.floor((Date.now()+kst)/ms);
  // logic.mjs의 weekOf와 같다: 한국 시간 토요일 18:00에 여는 주를 그 토요일의 날짜 번호로 부른다
  const thisWeek=()=>{const d=Math.floor((Date.now()+kst-64800000)/ms);return d-(d+5)%7};
  const date=d=>new Date(d*ms).toISOString().slice(0,10);
  const stamp=d=>date(d).slice(5).replace('-','.');
  const period=d=>date(d).replaceAll('-','.')+' 토 18:00 – '+(date(d+7).slice(0,4)===date(d).slice(0,4)?stamp(d+7):date(d+7).replaceAll('-','.'))+' 토 17:59';
  const points=n=>Number(n).toLocaleString('ko-KR')+'점';
  const el=(tag,str)=>{const node=document.createElement(tag);node.textContent=str;return node};
  const fromGame=page==='rank'&&location.search?new URLSearchParams(location.search):null;
  const party=tabs.find(b=>b.dataset.n===fromGame?.get('size'))||tabs.find(b=>b.dataset.n==='2');
  if(party)choose(tabs,party);
  let day=0,week=0,size=party?Number(party.dataset.n):2,seq=0,rows=[],refreshed='',activeDay=0;
  // 게임의 결과 화면에서 온 링크(?size=)에 이름표가 없으면 모험이다. 그냥 열면 모험단부터 보여 준다
  let mode=page!=='rank'?'guild':{'#guild':'guild','#quest':'quest','#daily':'day','#trial':'trial'}[location.hash]||(fromGame?.has('size')?'quest':'guild');
  const quest=()=>mode==='quest',trial=()=>mode==='trial',guild=()=>mode==='guild',teamSize=()=>trial()?1:size;
  // [불꽃] 모험단 [달이] 님. 이름이 '불꽃 모험단'이어도 모험단을 두 번 적지 않는다. guild가 없는 답은 서버가 바뀌기 전의 것
  const crew=g=>'['+(g.replace(/\s*모험단$/,'')||g)+'] 모험단';
  const called=p=>p.guild?crew(p.guild)+' ['+p.name+'] 님':p.name;
  const temp=(node,p)=>{if(p.temp)node.append(el('i','임시 이름'));return node};
  const span=s=>(s>=3600?Math.floor(s/3600)+'시간 ':'')+Math.floor(s/60)%60+'분 '+pad(s%60)+'초';
  // 서버에는 숫자로 온다: 0 노말, 6 하드. 1~5는 단계가 둘로 나뉘기 전(12.06까지)의 기록
  const tier=n=>n>=6?'하드':n>=1?'이전 깊이 '+n:'노말';
  // 숲의 도전 상대: 게임 속 팀. 실제 기록이 아니고 순위 숫자에도 넣지 않는다. 이번 주에만 보이고, 같은 인원의 실제 팀이 MANY팀이 되면 숨긴다
  const MANY=10,far=(rooms,fight,name)=>({rival:true,name,rooms,win:rooms===64,deep:0,fight}),got=(score,name,how)=>({rival:true,name,score,how});
  const rivals={
    quest:[far(16,960,'버섯 바구니 소풍단'),far(32,1980,'가시덤불 길잡이들'),far(48,3120,'서리 발자국 원정대'),far(64,4500,'새벽 등불 순찰대')],
    day:[got(600,'도토리 줍는 아이들','12개 방 통과'),got(1000,'반딧불 배달부','20개 방 통과'),got(2300,'별똥별 달리기단','24개 방 완주 · 50분 00초'),got(2900,'보름달 순찰대','24개 방 완주 · 40분 00초')]
  };
  // 모험은 멀리, 단계(노말과 하드), 짧은 전투 시간 차례. logic.mjs의 byFar, byScore와 같다
  const order=(a,b)=>quest()?b.rooms-a.rooms||b.deep-a.deep||a.fight-b.fight:b.score-a.score;
  const reach=r=>r.win?'완주':Math.ceil(r.rooms/8)+'지역 · '+r.rooms+'개 방';
  function withRivals(real,room){
    if(!rivals[mode]||activeDay!==week||rows.length>=MANY)return real;
    // 자리가 모자라면(첫 화면) 실제 팀이 먼저, 남는 자리에는 넘기 쉬운 상대부터
    const some=rivals[mode].slice(0,Math.max(0,room-real.length));
    return [...real,...some].sort((a,b)=>order(a,b)||!!a.rival-!!b.rival);
  }
  function tick(){
    if(document.hidden)return;
    const d=today(),w=thisWeek();
    if(d!==day||w!==week){
      const wanted=Number(fromGame?.get('week'));
      const selected=!week&&wanted<=w&&wanted>=w-21&&(w-wanted)%7===0?wanted:Number(input?.value);
      const follow=!selected||selected===week;
      day=d;week=w;
      if(input){
        input.replaceChildren();
        for(let i=0;i<4;i++){
          const start=week-7*i;
          const option=el('option',(i===0?'이번 주':i===1?'지난주':i+'주 전')+' · '+stamp(start)+' – '+stamp(start+7));
          option.value=String(start);input.append(option);
        }
        input.value=String(!follow&&selected>=week-21?selected:week);
      }
      // js/route.js, js/surprise.js, js/daily.js와 같은 한국 날짜와 경로를 사용한다.
      const places=['','이끼 숲','버섯 골짜기','꺼진 숲','안개 호수','가시덤불 성','수정 동굴','서리 숲','별이 지는 언덕'];
      const omens=['보름달 밤','바람 부는 밤','이슬 맺힌 밤','금빛 밤','들뜬 밤','축복의 밤','별이 지는 밤'];
      const first=((5000000+d)*2654435761>>>8)%omens.length,second=(first+1+d*7919%6)%7;
      $('date').textContent=date(d).slice(5).replace('-','.')+' · 한국 시간';
      $('omens').textContent=omens[first]+' · '+omens[second];
      $('route').textContent=[1+d%2,4+d%5,3].map(z=>places[z]).join(' → ')+'  ·  24개 방';
      if($('scenes'))[1+d%2,4+d%5,3].forEach((z,i)=>{const im=$('scenes').children[i].firstElementChild;im.srcset=im.srcset.replace(/keeper-\d/g,'keeper-'+z);im.src=im.src.replace(/keeper-\d/,'keeper-'+z)});
      refresh();
    }
    const left=Math.ceil(((day+1)*ms-Date.now()-kst)/1000);
    $('time').textContent=[Math.floor(left/3600),Math.floor(left/60)%60,left%60].map(pad).join(':');
  }
  function personal(){
    const p=$('personal');p.hidden=true;
    try{
      const record=JSON.parse(localStorage.getItem('dbs_save'))?.day;
      if(mode==='day'&&record?.d===day&&activeDay===week&&Number.isFinite(record.s)){
        p.textContent='이 기기의 오늘 최고 기록  ·  '+points(record.s)+'  /  '+Number(record.r)+'개 방  ·  '+tier(Number(record.t));p.hidden=false;
      }
    }catch{}
  }
  // 모험단: 판마다 성적만큼 쌓이는 누적 점수. 주와 상관없다. 셈은 logic.mjs에 있다
  function guildRow(r){
    const entry=el('details',''),title=el('summary',''),who=el('span',''),name=el('span',r.temp?called(r):crew(r.guild)),parts=[['모험','quest'],['오늘의 숲','day'],['시련의 숲','trial']];
    name.className='mate';temp(name,r);
    who.append(name,el('small',(r.rank<4?['금','은','동'][r.rank-1]+' 트로피 · ':r.rank<=10?'메달 · ':'')+(r.level==null?'':'모닥불 레벨 '+Number(r.level)+' · ')+'캐릭터 '+(r.jobs.filter(j=>roles[j.job]).length||1)+'명'));
    title.append(el('b',r.rank+'위'),who,el('strong',points(r.score)));
    entry.append(title);
    if(r.mine)entry.className='mine';
    for(const j of [...r.jobs].sort((a,b)=>b.points-a.points)){
      const line=el('p',(roles[j.job]||'캐릭터')+'  ·  '+points(j.points));
      line.append(el('small',parts.filter(([,k])=>j[k]).map(([n,k])=>n+' '+Number(j[k]).toLocaleString('ko-KR')).join(' + ')));entry.append(line);
    }
    return entry;
  }
  // 내 모험단에 표시하려고 이 브라우저의 모험단 번호를 함께 묻는다. 답에는 번호가 들어 있지 않다
  const guildId=()=>{try{const id=JSON.parse(localStorage.getItem('dbs_save'))?.nm?.i,v=Array.isArray(id)?id[0]:id;return typeof v==='string'&&v?{gid:v}:{}}catch{return {}}};
  function show(){
    const list=$('board');list.replaceChildren();
    const query=(search?.value||'').normalize().trim().toLowerCase();
    const has=t=>(t||'').normalize().toLowerCase().includes(query);
    let shown=rows.filter(r=>guild()?has(r.name)||has(crew(r.guild)):r.players.some(p=>has(p.name)||p.guild&&has(crew(p.guild))));
    if(page==='home')shown=shown.slice(0,3);
    const real=shown.length;
    if(!query)shown=withRivals(shown,page==='home'?3:99);
    if(guild())for(const r of shown)list.append(guildRow(r));
    else for(const r of shown){
      const entry=el(r.rival?'div':'details',''),title=el(r.rival?'div':'summary',''),who=el('span',r.rival?r.name:'');
      if(!r.rival)who.append(...r.players.map(p=>{const line=el('span',called(p));line.className='mate';return temp(line,p)}));
      const as=trial()?r.stage+'단계'+(roles[r.players[0].job]?' · '+roles[r.players[0].job]:''):'';
      const more=trial()?as:quest()?tier(r.deep)+' · 전투 '+span(r.fight):r.how;
      if(r.rival){entry.className='rival';title.className='line1';who.prepend(el('em','숲의 도전 상대'))}
      if(more)who.append(el('small',more));
      const mark=el('strong',quest()?reach(r):points(r.score));if(quest()&&r.win)mark.className='done';
      title.append(el('b',r.rival?'':r.rank+'위'),who,mark);
      entry.append(title);
      if(trial())entry.append(el('p',stamp(r.day)+' 출발 · '+as));
      else if(!r.rival)entry.append(el('p',stamp(r.day)+(quest()?'에 끝남':'')+'  ·  '+r.players.map(p=>p.name+(p.job?' ('+roles[p.job]+')':'')).join(' · ')+' / '+r.rooms+'개 방 '+(r.win?'완주':'통과')+' · '+
        (quest()?'전투 시간 '+span(r.fight)+' · '+tier(r.deep)+' · 재시작 '+r.relit+'회'+(r.old?' · 이전 버전에서 한 부분은 플레이 시간으로 셈했어요':''):Math.floor(r.seconds/60)+'분 '+pad(r.seconds%60)+'초 · '+tier(r.deep)+' · 재시작 '+r.relit+'회')));
      list.append(entry);
    }
    // 오늘의 숲은 출발한 날의 다음 날 새벽 2시까지, 모험은 끝난 뒤 하루 동안 올릴 수 있다
    const gathering=Date.now()<(activeDay+8)*ms-kst+(mode==='day'?7200000:64800000);
    if(guild())$('standing').textContent=real?'지금까지 쌓은 점수 · 모험단 '+real+'곳 · '+refreshed+' 갱신':
      query?'일치하는 모험단이 없어요.':'아직 점수를 쌓은 모험단이 없어요.';
    else $('standing').textContent=real?(gathering?'집계 중':'집계 완료')+' · '+teamSize()+'인 · '+refreshed+' 갱신':
      query?'일치하는 참가자가 없어요.':gathering?'이번 주 '+teamSize()+'인 기록이 아직 없어요.':'이 주에는 공개된 '+teamSize()+'인 기록이 없어요.';
    if($('first'))$('first').hidden=!!(real||query||activeDay!==week);
  }
  const kind=()=>mode==='day'?{}:{mode};
  function pickMode(b){mode=b.dataset.mode;choose(modes,b);if($('partyLabel'))$('partyLabel').parentElement.hidden=trial()||guild();all('[data-about]').forEach(e=>e.hidden=e.dataset.about!==mode)}
  let lastRead=-Infinity;
  async function refresh(){
    lastRead=Date.now();
    const id=++seq;
    activeDay=Number(input?.value)||week;
    $('week').textContent=guild()?'주가 바뀌어도 이어지는 누적 점수':period(activeDay)+'  ·  한국 시간';{const pick=input?.parentElement;if(pick)pick.hidden=guild()}
    rows=[];refreshed='';$('board').replaceChildren();$('mine')?.replaceChildren();$('retry').hidden=true;if($('first'))$('first').hidden=true;
    personal();
    if(!api){
      $('standing').textContent='주간 순위는 준비 중이에요. 기록은 이 브라우저에 보관돼요.';
      return;
    }
    $('standing').textContent='기록을 불러오고 있어요.';
    try{
      const q=guild()?await api.request('guilds',{day:week,...guildId()}):await api.request('board',{day:activeDay,size:teamSize(),...kind()});
      if(id!==seq)return;
      rows=q.rows;refreshed=new Date().toLocaleTimeString('ko-KR',{hour:'2-digit',minute:'2-digit',hour12:false});show();
      if($('mine')&&api.known()&&!guild())await mine(id);
    }catch{
      if(id!==seq)return;
      $('standing').textContent='순위 서버에 연결하지 못했어요. 게임은 그대로 시작할 수 있어요.';$('retry').hidden=false;
    }
  }
  async function mine(id){
    const box=$('mine');
    try{
      const data=await api.request('mine',{day:activeDay,...kind()});if(id!==seq)return;
      if(data.rows.length)box.append(el('h3','내 공개 기록'),el('small','내린 뒤에 새로 플레이하면 그 기록은 다시 자동으로 올라가요.'));
      for(const row of data.rows){
        const p=el('p',row.players.map(called).join(' · ')+'  /  '+(trial()?row.stage+'단계'+(roles[row.players[0].job]?' · '+roles[row.players[0].job]:'')+' · '+points(row.score):quest()?reach(row)+' · 전투 '+span(row.fight):points(row.score)));
        const b=el('button','공개 철회');b.className='textBtn';
        b.onclick=async()=>{
          if(!confirm(trial()?'이 주의 시련 기록을 모두 순위에서 내릴까요?':'이 팀의 해당 주 기록을 모두 순위에서 내릴까요?'))return;
          b.disabled=true;
          try{await api.request('remove',{day:activeDay,run:row.run,...kind()});refresh()}
          catch{b.textContent='철회 다시 시도';b.disabled=false}
        };
        p.append(b);box.append(p);
      }
    }catch{if(id!==seq)return;box.textContent='내 공개 기록을 조회하지 못했어요.';$('retry').hidden=false}
  }
  for(const b of modes){b.onclick=()=>{pickMode(b);refresh()};if(b.dataset.mode===mode)pickMode(b)}
  for(const tab of tabs)tab.onclick=()=>{choose(tabs,tab);size=Number(tab.dataset.n);refresh()};
  $('retry').onclick=refresh;
  if(input)input.onchange=refresh;
  if(search)search.oninput=()=>{if(refreshed)show()};
  tick();setInterval(tick,1000);
  // 돌아올 때 날짜 변경, visibilitychange, pageshow가 겹쳐도 같은 순위는 한 번만 받아요.
  function resume(){
    if(document.hidden)return;
    tick();
    const elapsed=Date.now()-lastRead;
    if(elapsed<0||elapsed>=500)refresh();
  }
  window.addEventListener('pageshow',e=>{if(e.persisted)resume()});
  document.addEventListener('visibilitychange',resume);
})();
