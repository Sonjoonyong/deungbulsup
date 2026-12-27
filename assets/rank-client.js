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
    if(op!=='board') {
      const token = identity(op==='start'||op==='finish'&&data.mode==='quest'); // 모험은 출발을 알리지 않아서 끝날 때 처음 만들 수 있다
      if(!token) throw Object.assign(Error('no identity'),{code:'IDENTITY'});
      headers['X-Forest-Ticket']=token;
    }
    const controller=new AbortController(), timer=setTimeout(()=>controller.abort(),7000);
    try {
      const res=await fetch(endpoint,{method:'POST',headers,body:JSON.stringify({op,...data}),signal:controller.signal,
        referrerPolicy:'no-referrer',cache:'no-store',credentials:'omit',redirect:'error'});
      const json=await res.json();
      if(!res.ok) throw Object.assign(Error('rank'),{code:res.status<500?json.error:undefined});
      return json;
    } finally {clearTimeout(timer)}
  }
  const pending=()=>{try{return JSON.parse(load(queueKey)||'[]').filter(v=>v.deadline>Date.now())}catch{return []}};
  const about=v=>v.data.run||v.data.id+'/'+v.data.ep;
  function update(row,forget=false) {
    const rows=pending().filter(v=>about(v)!==about(row)||(v.op||'finish')!==row.op);
    if(!forget)rows.push(row);
    try{localStorage.setItem(queueKey,JSON.stringify(rows.slice(-16)))}catch{}
  }
  // finish: 결과 확인(비공개), share: 본인이 올리기를 눌렀을 때 이름과 직업 공개. 끊기면 마감 전까지 차례대로 다시 보낸다
  async function send(row) {
    update(row);
    try{const res=await request(row.op,row.data);update(row,true);return res}
    catch(err){if(err.code)update(row,true);throw err}
  }
  const retry=async()=>{if(!identity(false))return;for(const item of pending())try{await send({...item,op:item.op||'finish'})}catch{}};
  window.forestRank={request,finish:row=>send({...row,op:'finish'}),share:row=>send({...row,op:'share'}),known:()=>!!identity(false),retry};
  window.addEventListener('online',retry);
  if(load(queueKey))retry();
})();
