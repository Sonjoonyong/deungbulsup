(() => {
  'use strict';
  const endpoint = window.forestAPI;
  if (!endpoint) return;
  const key = 'dbs_rank_key_v1', queueKey = 'dbs_rank_retry_v1';
  const load = id => {try{return localStorage.getItem(id)}catch{return null}};
  function identity(create) {
    let token = load(key);
    if(!token && create) {
      token = Array.from(crypto.getRandomValues(new Uint8Array(32)), x=>x.toString(16).padStart(2,'0')).join('');
      localStorage.setItem(key,token);
    }
    return token;
  }
  async function request(op,data={}) {
    const headers={'Content-Type':'application/json'};
    if(op!=='board'&&op!=='guilds') {
      const token = identity(op==='start'||op==='finish'&&data.mode==='quest'); // 모험은 출발을 알리지 않아서 끝날 때 처음 만들 수 있다
      if(!token) throw Object.assign(Error('no identity'),{code:'IDENTITY'});
      headers['X-Forest-Ticket']=token;
    }
    const controller=new AbortController(), timer=setTimeout(()=>controller.abort(),7000);
    try {
      const res=await fetch(endpoint,{method:'POST',headers,body:JSON.stringify({op,...data}),signal:controller.signal,keepalive:op==='finish'||op==='share',
        referrerPolicy:'no-referrer',cache:'no-store',credentials:'omit',redirect:'error'});
      const json=await res.json();
      if(!res.ok) throw Object.assign(Error('rank'),{code:res.status<500&&res.status!==429&&res.status!==408?json.error:undefined});
      return json;
    } catch(err){
      // 브라우저의 AbortError.code는 숫자 20이다. 서버의 영구 거절 코드로 오인하지 않는다.
      if(controller.signal.aborted||err.name==='AbortError')throw Error('rank timeout');
      throw err;
    } finally {clearTimeout(timer)}
  }
  const pending=()=>{try{return JSON.parse(load(queueKey)||'[]').filter(v=>v?.data&&v.deadline>Date.now()&&(!v.op||v.op==='finish'||v.op==='share'))}catch{return []}};
  const about=v=>v.data.run||v.data.id+'/'+v.data.ep;
  function update(row,forget=false) {
    const rows=pending().filter(v=>about(v)!==about(row)||(v.op||'finish')!==row.op);
    if(!forget)rows.push(row);
    try{localStorage.setItem(queueKey,JSON.stringify(rows.slice(-16)))}catch{}
  }
  // finish: 결과 확인(비공개), share: 본인이 올리기를 눌렀을 때 이름과 직업 공개. 끊기면 마감 전까지 차례대로 다시 보낸다
  const sending=new Map();
  let timer,delay=3000;
  function schedule(){
    if(!pending().length){clearTimeout(timer);timer=undefined;delay=3000;return}
    if(timer!==undefined||window.navigator?.onLine===false)return;
    timer=setTimeout(()=>{timer=undefined;delay=Math.min(60000,delay*2);return retry()},delay);
  }
  function send(row){
    const id=row.op+'/'+about(row);
    if(sending.has(id))return sending.get(id);
    update(row);
    const task=request(row.op,row.data).then(res=>{update(row,true);return res},err=>{
      if(typeof err.code==='string'&&err.code)update(row,true);
      throw err;
    }).finally(()=>{sending.delete(id);schedule()});
    sending.set(id,task);return task;
  }
  async function retry(){
    if(!identity(false))return;
    for(const item of pending()){
      const op=item.op||'finish';
      if(!pending().some(v=>about(v)===about(item)&&(v.op||'finish')===op))continue;
      try{await send({...item,op})}catch{}
    }
  }
  window.forestRank={request,finish:row=>send({...row,op:'finish'}),share:row=>send({...row,op:'share'}),known:()=>!!identity(false),retry};
  window.addEventListener('online',retry);
  window.addEventListener('pageshow',e=>{if(e.persisted)retry()});
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)retry()});
  if(load(queueKey))retry();
})();
