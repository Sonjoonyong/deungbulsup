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
      const token = identity(op==='start');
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
  function update(row,forget=false) {
    const rows=pending().filter(v=>v.data.run!==row.data.run);
    if(!forget)rows.push(row);
    try{localStorage.setItem(queueKey,JSON.stringify(rows.slice(-8)))}catch{}
  }
  async function finish(row) {
    update(row);
    try{const res=await request('finish',row.data);update(row,true);return res}
    catch(err){if(err.code)update(row,true);throw err}
  }
  const retry=async()=>{if(!identity(false))return;for(const item of pending())try{await finish(item)}catch{}};
  window.forestRank={request,finish,known:()=>!!identity(false),retry};
  window.addEventListener('online',retry);
  if(load(queueKey))retry();
})();
