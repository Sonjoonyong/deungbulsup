(() => {
  'use strict';
  const $=id=>document.getElementById(id), all=q=>Array.from(document.querySelectorAll(q));
  const page=document.body.dataset.page;
  function choose(buttons,button) {for(const b of buttons)b.setAttribute('aria-pressed',String(b===button))}
  const heroes=all('[data-hero]');
  for (const hero of heroes) hero.onclick=()=>{
    choose(heroes,hero);
    all('.bio').forEach((el,i)=>el.hidden=i!==Number(hero.dataset.hero));
  };
  if($('join')) {
    const box=$('joinBox');
    $('join').onclick=()=>{ $('error').textContent='';box.showModal();$('room').focus() };
    $('close').onclick=()=>box.close();
    $('joinForm').onsubmit=ev=>{
      ev.preventDefault();
      const code=$('room').value.trim().toLowerCase();
      if(!/^[a-z0-9]{3,5}$/.test(code)||code==='perf') {
        $('error').textContent='영문과 숫자로 된 3~5자리 코드를 확인해 주세요.';$('room').focus();return;
      }
      location.assign($('playButton').href+'#'+code);
    };
    try{if(['dbs_run','dbs_park'].some(k=>{const v=JSON.parse(localStorage.getItem(k)||'null');return (Array.isArray(v)?v:[v]).some(x=>x?.d&&!x.over)}))$('playButton').textContent='이어하기 · 시작'}catch{}
  }
  if(!$('board'))return;
  const api=window.forestRank;
  const roles={hunter:'사냥꾼',guard:'수호자',herb:'약초꾼',stone:'바위지기',shade:'달그림자',bard:'노래꾼',sword:'새벽지기'};
  const input=$('dateFilter'),search=$('search'),tabs=all('[data-n]');
  const pad=x=>String(x).padStart(2,'0'), ms=86400000, kst=32400000, today=()=>Math.floor((Date.now()+kst)/ms);
  // logic.mjs의 weekOf와 같다: 한국 시간 토요일 18:00에 여는 주를 그 토요일의 날짜 번호로 부른다
  const thisWeek=()=>{const d=Math.floor((Date.now()+kst-64800000)/ms);return d-(d+5)%7};
  const date=d=>new Date(d*ms).toISOString().slice(0,10);
  const stamp=d=>date(d).slice(5).replace('-','.');
  const period=d=>date(d).replaceAll('-','.')+' 토 18:00 – '+(date(d+7).slice(0,4)===date(d).slice(0,4)?stamp(d+7):date(d+7).replaceAll('-','.'))+' 토 17:59';
  const points=n=>Number(n).toLocaleString('ko-KR')+'점';
  const el=(tag,str)=>{const node=document.createElement(tag);node.textContent=str;return node};
  let day=0,week=0,size=2,seq=0,rows=[],refreshed='',activeDay=0;
  function tick(){
    const d=today(),w=thisWeek();
    if(d!==day||w!==week){
      const selected=Number(input?.value),follow=!selected||selected===week;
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
      refresh();
    }
    const left=Math.ceil(((day+1)*ms-Date.now()-kst)/1000);
    $('time').textContent=[Math.floor(left/3600),Math.floor(left/60)%60,left%60].map(pad).join(':');
  }
  function personal(){
    const p=$('personal');p.hidden=true;
    try{
      const record=JSON.parse(localStorage.getItem('dbs_save'))?.day;
      if(record?.d===day&&activeDay===week&&Number.isFinite(record.s)){
        p.textContent='이 기기의 오늘 최고 기록  ·  '+points(record.s)+'  /  '+Number(record.r)+'개 방  ·  깊이 '+Number(record.t);p.hidden=false;
      }
    }catch{}
  }
  function show(){
    const list=$('board');list.replaceChildren();
    const query=(search?.value||'').normalize().trim().toLowerCase();
    let shown=rows.filter(r=>r.players.some(p=>p.name.normalize().toLowerCase().includes(query)));
    if(page==='home')shown=shown.slice(0,3);
    for(const r of shown){
      const entry=el('details',''),title=el('summary','');
      title.append(el('b',r.rank+'위'),el('span',r.players.map(p=>p.name).join(' · ')),el('strong',points(r.score)));
      entry.append(title,el('p',stamp(r.day)+'  ·  '+r.players.map(p=>p.job?p.name+' ('+roles[p.job]+')':p.name).join(' · ')+' / '+r.rooms+'개 방 '+(r.win?'완주':'통과')+' · '+Math.floor(r.seconds/60)+'분 '+pad(r.seconds%60)+'초 · 깊이 '+r.deep+' · 재시작 '+r.relit+'회'));
      list.append(entry);
    }
    const gathering=Date.now()<(activeDay+8)*ms-kst+7200000;
    $('standing').textContent=shown.length?(gathering?'집계 중':'집계 완료')+' · '+size+'인 · '+refreshed+' 갱신':
      query?'일치하는 참가자가 없어요.':gathering?'아직 '+size+'인 공개 기록이 없어요. 첫 기록에 도전해 보세요.':'이 주에는 공개된 '+size+'인 기록이 없어요.';
  }
  async function refresh(){
    const id=++seq;
    activeDay=Number(input?.value)||week;
    $('week').textContent=period(activeDay)+'  ·  한국 시간';
    rows=[];refreshed='';$('board').replaceChildren();$('mine')?.replaceChildren();$('retry').hidden=true;
    personal();
    if(!api){
      $('standing').textContent='주간 순위는 준비 중이에요. 오늘의 숲 기록은 이 브라우저에 보관돼요.';
      return;
    }
    $('standing').textContent='기록을 불러오고 있어요.';
    try{
      const q=await api.request('board',{day:activeDay,size});
      if(id!==seq)return;
      rows=q.rows;refreshed=new Date().toLocaleTimeString('ko-KR',{hour:'2-digit',minute:'2-digit',hour12:false});show();
      if($('mine')&&api.known())await mine(id);
    }catch{
      if(id!==seq)return;
      $('standing').textContent='순위 서버에 연결하지 못했어요. 게임은 그대로 시작할 수 있어요.';$('retry').hidden=false;
    }
  }
  async function mine(id){
    const box=$('mine');
    try{
      const data=await api.request('mine',{day:activeDay});if(id!==seq)return;
      if(data.rows.length)box.append(el('h3','내 공개 기록'));
      for(const row of data.rows){
        const p=el('p',row.players.map(q=>q.name).join(' · ')+'  /  '+points(row.score));
        const b=el('button','공개 철회');b.className='textBtn';
        b.onclick=async()=>{
          if(!confirm('이 팀의 해당 주 기록을 모두 순위에서 내릴까요?'))return;
          b.disabled=true;
          try{await api.request('remove',{day:activeDay,run:row.run});refresh()}
          catch{b.textContent='철회 다시 시도';b.disabled=false}
        };
        p.append(b);box.append(p);
      }
    }catch{box.textContent='내 공개 기록을 조회하지 못했어요.';$('retry').hidden=false}
  }
  for(const tab of tabs)tab.onclick=()=>{choose(tabs,tab);size=Number(tab.dataset.n);refresh()};
  $('retry').onclick=refresh;
  if(input)input.onchange=refresh;
  if(search)search.oninput=()=>{if(refreshed)show()};
  tick();setInterval(tick,1000);
  window.addEventListener('pageshow',e=>{if(e.persisted){tick();refresh()}});
  document.addEventListener('visibilitychange',()=>{if(!document.hidden){tick();refresh()}});
})();
