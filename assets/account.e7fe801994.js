// 로그인과 계정 저장. 서버 설정이 없거나 Claude 안, 파일로 열었을 때는 아무 일도 하지 않는다. 로그인은 선택이고 기기에 먼저 적는다.
// 합치기는 게임의 mixSave를 그대로 쓴다. 규칙과 까닭은 docs/LOGIN.md의 3번.
// dbs_sync = {uid, rev, gen, base, pend}: base는 서버와 마지막으로 같았던 묶음, pend는 보냈지만 답을 못 받은 것(보내기 전에 적는다)
// dbs_shelf = 이 기기에서 놀던 다른 계정의 기록. 그 계정으로 다시 로그인하면 이어 쓴다
(() => {
  'use strict';
  const set = window.forestAccountSet;
  if (!set || inClaude || !/^https?:$/.test(location.protocol) || window.forestMoved) return;
  const D = document, UA = navigator.userAgent, SESSION = 'forest-login', LAST = 'forest-login-last', SAY = 'forest-login-say', BACK = 'forest-login-back', HINT = 'forest-login-hint', TRY = 'forest-login-try';
  const WAYS = {kakao: {id: 'custom:kakao', name: '카카오'}, google: {id: 'google', name: '구글'}};
  // 구글은 다른 앱 안의 브라우저에서 로그인을 막는다
  const inApp = /KAKAOTALK|Instagram|FBAN|FBAV|FB_IAB|Barcelona|NAVER\(inapp|DaumApps| Line\/|BAND\//.test(UA);
  const ways = set.ways.filter(k => WAYS[k] && !(k === 'google' && inApp));
  const get = (k, s = 'localStorage') => { try { return window[s].getItem(k); } catch { return null; } };
  const put = (k, v, s = 'localStorage') => { try { window[s].setItem(k, v); return true; } catch { return false; } };
  const del = (k, s = 'localStorage') => { try { window[s].removeItem(k); } catch {} };
  const json = k => { try { const q = JSON.parse(get(k) || 'null'); return q && typeof q === 'object' ? q : null; } catch { return null; } };

  if (set.quiet) { // 시험하는 동안에는 play/?login=1로 연 브라우저에만 보인다
    if (/[?&]login=1(&|$)/.test(location.search)) { put(TRY, '1'); try { history.replaceState(null, '', location.pathname + location.hash); } catch {} }
    if (!get(TRY)) return;
  }
  let db = null, uid = '', way = '', state = '', choice = null, savedAt = 0, box = null;

  /* ----- 묶음: 게임이 아는 값만 남긴 {s, m, p}. 하던 모험과 랭킹 참가 키는 넣지 않는다 ----- */
  const clean = q => { const z = cleanAll(q && typeof q === 'object' ? {s: q.s || {}, m: q.m, p: q.p} : {s: {}}); return {s: tidySave(z.s), m: z.m, p: z.p}; };
  const bodyNow = () => clean({s: save, m: json('dbs_me') || {}, p: tipped});
  const canon = v => Array.isArray(v) ? '[' + v.map(canon) + ']' : v && typeof v === 'object' ? '{' + Object.keys(v).filter(k => v[k] !== undefined && v[k] !== null).sort().map(k => k + ':' + canon(v[k])) + '}' : JSON.stringify(v ?? null);
  const same = (a, b) => canon(a) === canon(b);
  const lived = s => !!(s.light || s.wins || s.best || s.deep || Object.keys(s.n || {}).length || Object.keys(s.feats || {}).length);
  const readSync = () => { const S = json('dbs_sync'); return S && typeof S.uid === 'string' && S.uid ? S : null; };
  const writeSync = S => { if (!put('dbs_sync', JSON.stringify(S))) throw Error('store'); };
  const fresh = (rev = 0, base = null) => ({uid, rev, gen: genNow(), base, pend: null});

  /* ----- 서버 ----- */
  async function client() {
    if (db) return db;
    if (!window.supabase) await new Promise((ok, no) => { const s = D.createElement('script'); s.src = set.lib; s.onload = ok; s.onerror = () => { s.remove(); no(Error('lib')); }; D.head.append(s); });
    const slow = (u, o = {}) => { const c = new AbortController(), t = setTimeout(() => c.abort(), 12000); return fetch(u, {...o, signal: c.signal}).finally(() => clearTimeout(t)); };
    db ??= window.supabase.createClient(set.url || location.origin, set.key, {auth: {flowType: 'pkce', detectSessionInUrl: false, persistSession: true, autoRefreshToken: true, storageKey: SESSION}, global: {fetch: slow}});
    db.auth.onAuthStateChange((e, s) => { // 다른 창에서 로그인하거나 로그아웃한 것도 여기로 온다. 이 안에서 서버를 부르면 멈출 수 있어 나중에 부른다
      const was = uid; uid = s?.user?.id || ''; way = s ? wayOf(s.user) : '';
      if (uid !== was) { state = ''; choice = null; seen = -1; trips?.clear(); friends?.clear(); if (uid) setTimeout(sync, 0); paint(); }
    });
    return db;
  }
  const wayOf = u => Object.keys(WAYS).find(k => WAYS[k].id === u?.app_metadata?.provider || k === u?.app_metadata?.provider) || '';
  const ask1 = async q => { const {data, error, status} = await q; if (error) throw Object.assign(Error(error.message || 'server'), {code: String(error.code || ''), status}); return data; };
  // 계정의 기록. not=이미 가진 번호: 같으면 null, 줄이 아예 없으면 'none'(다른 기기에서 계정을 지운 것). 둘을 가리지 않으면 지워진 계정에 저장했다고 말하게 된다
  const rowOf = async (not = 0) => { if (not) { const r = (await ask1(db.from('forest_saves').select('rev')))[0]; if (!r) return 'none'; if (+r.rev === not) return null; } return (await ask1(db.from('forest_saves').select('rev,body')))[0] || (not ? 'none' : null); };
  const send = async p => { const r = (await ask1(db.rpc('forest_put', {p_rev: p.rev, p_op: p.op, p_body: p.body})))[0]; if (!r) throw Error('server'); return {...r, rev: +r.rev}; };

  /* ----- 맞추기. 한 번에 한 창만 ----- */
  let busy = null, again = false, seen = -1; // seen=이 창이 새것이 없다고 확인한 번호
  async function locked(f) {
    if (navigator.locks?.request) return navigator.locks.request('forest-sync', {ifAvailable: true}, l => l ? f() : 'later');
    const k = 'forest-sync-at', me1 = Math.random().toString(36).slice(2), at = json(k);
    if (at && Date.now() - at.t < 30000) return 'later';
    put(k, JSON.stringify({t: Date.now(), id: me1})); await new Promise(ok => setTimeout(ok, 60)); if (json(k)?.id !== me1) return 'later';
    try { return await f(); } finally { del(k); }
  }
  function sync() {
    if (busy) { again = true; return busy; }
    if (!db || !uid) return Promise.resolve();
    again = false;
    busy = locked(work).then(r => { if (r === 'later') setTimeout(sync, 4000); }, fail).finally(() => { busy = null; paint(); if (again) sync(); });
    paint(); return busy;
  }
  function fail(e) {
    if (e.message === 'store') state = 'store';
    else if (e.code === '23503' || e.status === 401 || /^PGRST30[1-3]$/.test(e.code)) { // 지워진 계정이거나 로그인이 풀림
      const gone = e.code === '23503', done = () => { if (!gone) return; const t = '이 계정은 지워져 로그아웃했습니다. 기록은 이 기기에 그대로 있습니다.'; if (me.in) toast(t); else showLogin(t); };
      state = 'out'; if (gone) { trips?.forget(uid); del('dbs_sync'); } // 지워진 계정의 기록은 이제 이 기기의 것이다. 두면 다음 로그인에서 남의 기록으로 여긴다
      db.auth.signOut({scope: 'local'}).then(done, done);
    }
    else state = 'off';
  }
  // 기다리는 사이 기록이 통째로 바뀌었거나 다른 계정이 됐으면 그만둔다
  const guard = () => { const g = genNow(), u = uid; return () => !frozen && genNow() === g && uid === u; };
  async function work() {
    if (frozen || swapped()) return;
    const ok = guard();
    let S = readSync();
    const shelf = json('dbs_shelf') || {};
    if (S && S.uid === uid && S.gen !== genNow()) S = fresh(), writeSync(S); // 가져오기나 되돌리기로 통째로 바뀐 기록은 처음 로그인으로 다룬다
    if (S && S.uid === uid && S.next) { followSave(); const n = S.next; apply(mixSave(tidySave({}), n.base.s, clean({s: save}).s, true), S, n.base); S = fresh(n.rev, n.base); writeSync(S); } // 적다가 끊긴 것. 더하지 않고 큰 쪽을 고른다
    if (!S || S.uid !== uid || !S.base && !S.pend) {
      const row = await rowOf(); if (!ok()) return;
      followSave();
      const other = S && S.uid !== uid, had = lived(save) || runsNow().length > 0;
      if (shelf[uid] && (other || !had)) return swap(row, S, shelf);
      if (other && had) { const first = !choice; choice = {row, srv: row && clean(row.body), other: true}; state = 'ask'; if (!me.in && (first || kind === 'ask')) showAsk(); return; } // 지워진 계정이거나 남의 기록. 저절로 섞거나 치우지 않는다
      if (!row) writeSync(fresh());
      else {
        const srv = clean(row.body), mine = clean({s: save}).s, both = mixSave(tidySave({}), srv.s, mine, true);
        if (lived(mine) && lived(srv.s) && !same(clean({s: both}).s, srv.s)) { const first = !choice; choice = {row, srv}; state = 'ask'; if (!me.in && (first || kind === 'ask')) showAsk(); return; }
        take(both, fresh(), srv, +row.rev);
      }
    }
    for (let i = 0; i < 8; i++) {
      if (!ok()) return;
      followSave(); S = readSync(); if (!S || S.uid !== uid) return;
      if (!S.pend) {
        keep(); if (!canSave) throw Error('store'); // 기기에 먼저 적은 것만 올린다
        const body = bodyNow();
        if (S.base && same(body, S.base)) {
          const row = seen === S.rev ? null : await rowOf(S.rev); if (!ok()) return;
          if (row === 'none') { writeSync(fresh()); continue; } // 통째로 다시 올려 본다. 계정이 지워졌으면 서버가 거절하고(23503) fail에서 로그인을 푼다
          if (!row) { if (seen !== S.rev) savedAt = Date.now(); seen = S.rev; await trips?.step(ok); if (!ok()) return; state = 'ok'; return; }
          followSave(); const srv = clean(row.body); take(mixSave(S.base.s, srv.s, clean({s: save}).s), S, srv, +row.rev); continue;
        }
        S.pend = {op: crypto.randomUUID?.() || uuid(), rev: S.rev, body}; writeSync(S);
      }
      const r = await send(S.pend); if (!ok()) return;
      if (r.ok) { writeSync(fresh(r.rev, S.pend.body)); seen = r.rev; savedAt = Date.now(); continue; }
      if (r.seen) S.base = S.pend.body; // 전에 보낸 것이 이미 들어가 있다
      if (!r.body) { writeSync(fresh()); if (r.rev) throw Error('server'); again = true; return; } // 계정의 기록이 없어졌다. 기기의 것을 통째로 다시 올린다(빈 것과 섞으면 빛조각이 줄어든다)
      if (!S.base) { writeSync(fresh()); again = true; return; } // 처음 올리는 사이 다른 기기가 먼저 만들었다. 처음 로그인부터 다시
      followSave(); const srv = clean(r.body); take(mixSave(S.base.s, srv.s, clean({s: save}).s), S, srv, r.rev);
    }
    state = 'off';
  }
  const uuid = () => '10000000-1000-4000-8000-100000000000'.replace(/[018]/g, c => (c ^ crypto.getRandomValues(new Uint8Array(1))[0] & 15 >> c / 4).toString(16));
  // 합친 것을 기기에 적고 base를 옮긴다. 두 군데를 적는 사이 꺼져도 두 번 더해지지 않게 next를 먼저 적는다
  function take(s, S, srv, rev) { writeSync({...S, uid, gen: genNow(), next: {base: srv, rev}}); apply(s, S, srv); writeSync(fresh(rev, srv)); }
  function apply(s, S, srv) {
    Object.assign(save, s); mark = markNow(); keep(); if (!canSave) throw Error('store');
    // 빌드를 바꾸지 않고 레벨이나 끼운 힘만 올렸으면 kitSig가 같아도 대기 숲에서 다시 읽어요.
    if (me.in && camp() && Object.hasOwn(JOBS, me.r) && (me.lv !== lvOf() ||
        Object.keys(me.po || {}).some(k => me.po[k] !== poGrade(k) || !!me.woke?.[k] !== poWoke(k)))) {
      kitLoad(); lvSeen = {r: me.r, l: me.lv};
    }
    const mine = json('dbs_me'), kept = clean({s: {}, m: mine || {}}).m;
    if (srv.m.name && (!mine || S.base && same(kept, S.base.m) && !same(srv.m, kept))) { put('dbs_me', JSON.stringify(srv.m)); if (!me.in) { Object.assign(me, {name: srv.m.name, r: srv.m.r, c: srv.m.c}); } }
    nameNew(); // 계정에서 온 모험단과 캐릭터 이름
    const more = srv.p.filter(k => !tipped.includes(k)); if (more.length) { tipped.push(...more); put('dbs_tip', JSON.stringify(tipped)); }
    if (!me.in) { contButtons(); if (!$('start').hidden) pick(); }
  }

  /* ----- 기록을 통째로 바꾸기: 다른 창과 섞이지 않게 이름표를 바꾸고 새로 연다 ----- */
  const RAW = ['dbs_save', 'dbs_me', 'dbs_tip', 'dbs_run', 'dbs_park'];
  const RANK = ['dbs_rank_key_v1', 'dbs_rank_retry_v1', 'dbs_rank_named']; // 랭킹 참가 키도 계정마다 따로. 함께 쓰면 한 브라우저에서 번갈아 로그인한 두 사람의 점수가 섞인다
  function reopen(say) { put(SAY, say, 'sessionStorage'); location.reload(); }
  function swap(row, S, shelf) { // 이 기기의 것은 다른 계정의 기록이다. 그 계정 몫으로 따로 두고 이 계정의 것을 연다
    if (me.in) { state = 'wait'; return; } // 노는 중에는 바꾸지 않는다
    const had = lived(save) || runsNow().length > 0, mine = shelf[uid], old = JSON.stringify(allNow());
    delete shelf[uid];
    if (S && S.uid !== uid && had) shelf[S.uid] = {at: Date.now(), done: !S.pend && !!S.base && S.gen === genNow() && same(bodyNow().s, S.base.s) && !runsNow().length, fit: S.gen === genNow(), raw: Object.fromEntries([...RAW, ...RANK].map(k => [k, get(k)])), sync: S};
    const ids = Object.keys(shelf).sort((a, b) => !!shelf[a].done - !!shelf[b].done || shelf[b].at - shelf[a].at);
    for (const k of ids.slice(6)) if (shelf[k].done) delete shelf[k]; // 서버에 모두 올라간 것만 치운다
    if (!put('dbs_shelf', JSON.stringify(shelf))) { state = 'store'; return; }
    if (had) put('dbs_old', old);
    frozen = true; newGen();
    const keys = S && S.uid !== uid && had ? [...RAW, ...RANK] : RAW;
    for (const k of keys) del(k);
    if (mine) { for (const k of [...RAW, ...RANK]) if (typeof mine.raw?.[k] === 'string') put(k, mine.raw[k]); writeSync({...mine.sync, uid, gen: mine.fit ? genNow() : '-'}); }
    else if (row) { const srv = clean(row.body); put('dbs_save', JSON.stringify(srv.s)); if (srv.m.name) put('dbs_me', JSON.stringify(srv.m)); put('dbs_tip', JSON.stringify(srv.p)); writeSync(fresh(+row.rev, srv)); }
    else writeSync(fresh());
    reopen(had ? '이 계정의 기록을 열었습니다. 이 기기에 있던 다른 계정의 기록은 따로 보관했고, 그 계정으로 로그인하면 돌아옵니다' : '');
  }
  // 이 기기의 기록이 다른 계정으로 로그인했을 때의 것이면 고른 뒤에야 이 계정의 것이 된다
  function chooseMix() {
    const {row, srv} = choice; if (!guard()()) return;
    if (!srv) { choice = null; state = ''; shut(); writeSync(fresh()); sync().then(() => { if (state === 'ok') toast('이 기기의 기록을 계정에 저장했습니다'); }); return; }
    followSave(); if (!put('dbs_old', JSON.stringify(allNow()))) { state = 'store'; paint(); return; }
    choice = null; state = ''; shut();
    try { take(mixSave(tidySave({}), srv.s, clean({s: save}).s, true), fresh(), srv, +row.rev); } catch (e) { fail(e); }
    sync().then(() => { if (state === 'ok') toast('두 기록을 합쳐 계정에 저장했습니다'); });
  }
  function chooseServer() {
    const {row, srv, other} = choice;
    if (other) { swap(row, readSync(), json('dbs_shelf') || {}); paint(); return; }
    if (!put('dbs_old', JSON.stringify(allNow()))) { state = 'store'; paint(); return; }
    frozen = true; newGen(); put('dbs_save', JSON.stringify(srv.s)); if (srv.m.name) put('dbs_me', JSON.stringify(srv.m)); put('dbs_tip', JSON.stringify(srv.p)); writeSync(fresh(+row.rev, srv));
    reopen("계정 기록을 열었습니다. 큰 나무의 '나무의 선물 → 기록'에서 되돌릴 수 있습니다");
  }

  /* ----- 로그인, 로그아웃, 계정 지우기 ----- */
  async function login(k) {
    try {
      stash(); const h = NET.kind === 'code' && NET.code ? NET.code : location.hash.slice(1);
      put(BACK, JSON.stringify({t: Date.now(), room: /^[a-z0-9]{3,5}$/.test(h) ? h : ''}));
      await client(); put(LAST, k); put(HINT, '1');
      await ask1(db.auth.signInWithOAuth({provider: WAYS[k].id, options: {redirectTo: new URL('/play/', location.href).href}}));
    } catch { note('로그인 화면을 열지 못했습니다. 인터넷을 확인하고 다시 눌러 주세요.'); }
  }
  async function logout() {
    note('계정에 저장하는 중…'); seen = -1; await friends?.away(); await sync();
    const S = readSync(), left = !S || S.uid !== uid || S.pend || !S.base || !same(bodyNow(), S.base);
    await db.auth.signOut({scope: 'local'}).catch(() => {}); del(SESSION); uid = ''; state = ''; choice = null; trips?.clear(); friends?.clear(); shut(); paint();
    toast(left ? '로그아웃했습니다. 아직 올리지 못한 기록이 있어 이 기기에 남겨 두었습니다. 같은 계정으로 로그인하면 올라갑니다' : '로그아웃했습니다. 기록은 이 기기에도 남아 있습니다');
  }
  async function leave(wipe) {
    note('계정을 지우는 중…'); await window.forestForget?.().catch(() => {});
    let r = null; try { const {data} = await db.auth.getSession(); const q = await fetch((set.url || '') + '/functions/v1/forest-account', {method: 'POST', headers: {'Content-Type': 'application/json', apikey: set.key, Authorization: 'Bearer ' + data.session.access_token}, body: '{"op":"delete"}'}); r = q.ok ? await q.json() : null; } catch {}
    if (!r?.deleted) { note('지금은 계정을 지우지 못했습니다. 아무것도 지우지 않았으니 잠시 뒤 다시 눌러 주세요.'); return; }
    const gone = uid, shelf = json('dbs_shelf'); await db.auth.signOut({scope: 'local'}).catch(() => {}); del(SESSION); del(LAST); uid = ''; state = ''; choice = null; del('dbs_sync'); trips?.forget(gone); trips?.clear(); friends?.clear();
    if (shelf) { delete shelf[gone]; put('dbs_shelf', JSON.stringify(shelf)); }
    if (wipe) { frozen = true; newGen(); for (const k of [...RAW, 'dbs_old']) del(k); reopen('계정과 이 기기의 기록을 모두 지웠습니다'); return; }
    shut(); paint(); toast('계정과 계정의 기록을 지웠습니다. 이 기기의 기록은 그대로입니다');
  }

  /* ----- 화면 ----- */
  const css = `#account{position:fixed;inset:0;z-index:30;display:grid;place-items:center;overflow-y:auto;padding:14px;background:#020b0ccc;color:var(--ink,#e8efe6);word-break:keep-all;text-align:left}
#account>div{width:min(560px,100%);box-sizing:border-box;background:var(--pane,#062630);border:1px solid var(--line,#7fbfae65);border-radius:6px;padding:18px 22px 20px}
#account h2{font:700 23px/1.25 var(--serif,"Gowun Batang",serif);letter-spacing:.06em;margin:0;color:#fff3d6}#account h3{margin:0 0 4px;font-size:15px;color:var(--gold,#ffe2a0)}#account p{margin:8px 0 0;font-size:15px;line-height:1.5}#account small{display:block;font-size:13.5px;line-height:1.45;color:var(--mist,#a9c0bb)}
#account .two{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:12px 0 0}#account section{background:#ffffff08;border-left:2px solid var(--line,#7fbfae65);padding:8px 14px}#account section p{margin:3px 0}
#account button{min-height:46px;padding:6px 20px;margin:0;border:1px solid var(--gold,#ffe2a0);border-radius:6px;background:#173f3f;color:#ffe3a3;font:inherit;cursor:pointer}#account button:disabled{opacity:.45;cursor:default}#account .no{border-color:var(--line,#408589);background:none;color:inherit}
#account .acts{display:flex;flex-wrap:wrap;gap:8px;margin-top:14px}#account .kakao{background:#fee500;border-color:#fee500;color:#191919;font-weight:700}#account .google{background:#fff;border-color:#fff;color:#1f1f1f;font-weight:700}
#account label{display:flex;gap:10px;align-items:center;min-height:44px;margin-top:8px;cursor:pointer}#account input.code{width:9em;height:46px;margin-top:8px;padding:0 12px;font:inherit;font-size:16px;color:inherit;background:#061c1e;border:1px solid var(--line,#408589);border-radius:6px;box-sizing:border-box}#account input[type=checkbox]{width:22px;height:22px;margin:0;flex:none;accent-color:#ffd57e}#account a{color:#ffd57e}#account [role=status]:empty{display:none}#account [role=status]{color:#ffd0a6}
#opening #loginB{left:var(--el,12px);top:calc(var(--edge,12px) + var(--st,0px));font-size:14px;color:#ffe7a6;border:1px solid #fbe7c047;background:#0b151980}#opening #homeB:not([hidden])~#loginB:not(.big){top:calc(var(--edge,12px) + var(--st,0px) + 50px)}#opening #loginB.hint{border-color:var(--gold,#ffe2a0)}
#opening #loginB.big{top:69%;left:50%;transform:translate(-50%,-50%);max-width:calc(100vw - 32px);height:auto;min-height:44px;padding:8px 22px;border-color:var(--gold,#ffe2a0);background:var(--pane,#062630e6);color:#ffe3a3}
@media(max-height:500px){#account>div{padding:10px 18px 12px;width:min(680px,100%)}#account h2{font-size:19px}#account p{margin-top:4px;font-size:14px;line-height:1.35}#account button{min-height:44px}#account .acts{margin-top:8px}#account label{margin-top:2px}#opening #loginB.big{top:64%;padding:5px 18px}}`;
  const make = (tag, props = {}, ...kids) => { const e = Object.assign(D.createElement(tag), props); e.append(...kids.filter(Boolean)); return e; };
  const button = (text, fn, cls = '') => make('button', {type: 'button', textContent: text, className: cls, onclick: fn});
  const acts = (...L) => make('div', {className: 'acts'}, ...L), para = text => make('p', {textContent: text});
  let status = null, back = null, kind = '';
  const note = text => { if (status) status.textContent = text; };
  function shut() { box?.remove(); box = status = null; kind = ''; back?.focus?.({preventScroll: true}); back = null; }
  function sheet(k, title, ...kids) {
    const from = box ? back : D.activeElement; if (box) { back = null; shut(); } back = from; kind = k;
    status = make('p'); status.setAttribute('role', 'status');
    const inner = make('div', {}, make('h2', {id: 'accountT', textContent: title}), ...kids, status);
    box = make('div', {id: 'account'}, inner); box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-labelledby', 'accountT');
    box.onkeydown = e => { e.stopPropagation(); if (e.key === 'Escape') shut(); if (e.key === 'Tab') { const L = [...box.querySelectorAll('button:not(:disabled),input,a')], i = L.indexOf(D.activeElement); if (L.length) { e.preventDefault(); L[(i + (e.shiftKey ? -1 : 1) + L.length) % L.length].focus(); } } };
    D.body.append(box); box.querySelector('button:not(:disabled),input')?.focus({preventScroll: true});
  }
  function showLogin(say = '', auto) {
    const last = get(LAST), L = ways.map(k => button(WAYS[k].name + ' 로그인' + (ways.length > 1 && last === k ? ' · 지난번에 사용' : ''), () => login(k), k));
    const age = make('input', {type: 'checkbox', onchange: () => { for (const b of L) b.disabled = !age.checked; }}); for (const b of L) b.disabled = true;
    const more = make('small', {}, '저장하는 것: 로그인 서비스가 준 계정 번호, 게임에서 쓰는 이름과 기록. ', make('a', {href: '../privacy/', target: '_blank', rel: 'noopener', textContent: '개인정보처리방침'}));
    const p = make('p', {}, more);
    // 앱 안의 브라우저에서 로그인이 막히면 나갈 길. 기록은 브라우저마다 따로라서 함께 알린다
    const kakao = /KAKAOTALK/i.test(UA), away = inApp && button(kakao ? '다른 브라우저로 열기' : '주소 복사', async () => {
      const url = location.origin + '/play/' + (/^#[a-z0-9]{3,5}$/.test(location.hash) ? location.hash : friends?.code ? '#friend.' + friends.code : ''); stash();
      if (kakao) { location.href = 'kakaotalk://web/openExternal?url=' + encodeURIComponent(url); note("열리지 않으면 화면의 메뉴에서 '다른 브라우저로 열기'를 고르세요."); return; }
      try { await navigator.clipboard.writeText(url); note('주소를 복사했습니다. 크롬이나 사파리에 붙여 넣으세요.'); } catch { note('이 앱의 메뉴에서 크롬이나 사파리로 여세요.'); }
    }, 'no');
    sheet('login', '기록을 계정에 보관하기', para(`로그인하면 해금, 빛조각, 도전 과제가 계정에도 저장되어 다른 기기에서 이어집니다. ${set.trips ? '하던 모험도 다른 기기에서 이어 할 수 있습니다. 오늘의 숲은 지금 쓰는 기기에만 남습니다.' : '하던 모험은 지금 쓰는 기기에만 남습니다.'} 로그인하지 않아도 모두 플레이할 수 있습니다.`), inApp && para(`지금은 ${kakao ? '카카오톡' : '다른 앱'} 안에서 열려 있습니다. 로그인이 안 되면 크롬이나 사파리로 여세요. 여기서 하던 기록은 지워지지 않지만, 옮기려면 큰 나무의 '나무의 선물 → 기록'에서 링크를 보내세요.`), make('label', {}, age, '만 14세 이상입니다'), p, acts(...L, away, button(auto ? '로그인 없이 하기' : '닫기', shut, 'no')));
    if (say) note(say);
  }
  const ago = t => { const m = Math.floor((Date.now() - t) / 60000); return m < 1 ? '방금' : m < 60 ? m + '분 전' : Math.floor(m / 60) + '시간 전'; };
  const SAYS = {off: '지금은 계정에 연결하지 못했습니다. 기록은 이 기기에 저장되고, 연결되면 올라갑니다.', store: '이 브라우저의 저장 공간이 부족해 계정과 맞추지 못했습니다.', ask: '이 기기와 계정에 서로 다른 기록이 있습니다. 어느 기록으로 이어 할지 고르세요.', wait: '이 기기에 다른 계정의 기록이 있습니다. 타이틀로 나가면 이 계정의 기록으로 바뀝니다.'};
  const stateText = () => busy ? '계정과 맞추는 중…' : state === 'ok' ? `계정에 저장했습니다 · ${ago(savedAt)}` : SAYS[state] || '계정을 확인하는 중…';
  function showMine() {
    const p = para(stateText()); p.id = 'accountS';
    sheet('mine', (way ? WAYS[way].name + ' 계정' : '내 계정'), p, make('p', {}, make('small', {textContent: set.trips ? '하던 모험도 계정에 저장됩니다. 오늘의 숲은 이 기기에만 저장됩니다.' : '하던 모험은 이 기기에만 저장됩니다.'})),
      acts(state === 'ask' && button('기록 고르기', showAsk), button('지금 맞추기', () => { seen = -1; trips?.again(); sync(); }, 'no'), button('로그아웃', logout, 'no'), button('계정 지우기', showLeave, 'no'), button('닫기', shut, 'no')));
  }
  function showLeave() {
    const lock = f => () => { for (const b of box.querySelectorAll('button')) b.disabled = true; f().finally(() => { if (box) for (const b of box.querySelectorAll('button')) b.disabled = false; }); };
    sheet('leave', '계정을 지울까요?', para('계정과 계정에 저장된 기록, 지난 기록을 모두 지웁니다. 되돌릴 수 없습니다. 이주의 순위에 올린 기록은 홈페이지에서 따로 내릴 수 있습니다.'),
      acts(button('계정만 지우기', lock(() => leave(false))), button('이 기기의 기록까지 지우기', lock(() => leave(true))), button('취소', showMine, 'no')));
  }
  function showAsk() {
    if (!choice) return;
    if (choice.other) { showOther(); return; }
    const mine = allNow(), col = (t, z, run) => make('section', {}, make('h3', {textContent: t}), ...sumUp(z).slice(0, run ? 4 : 3).map(para)), a = save.light | 0, b = choice.srv.s.light | 0;
    sheet('ask', '어느 기록으로 이어 할까요?', make('div', {className: 'two'}, col('이 기기', mine, 1), col('계정', {...choice.srv, r: null})),
      para(`합치면 양쪽의 해금, 하드 단계, 도전 과제가 모두 남고, 빛조각은 더하지 않고 많은 쪽인 ${Math.max(a, b)}개가 됩니다.`),
      make('p', {}, make('small', {textContent: "계정 기록만 쓰면 이 기기의 기록은 큰 나무의 '나무의 선물 → 기록'에서 되돌릴 수 있습니다."})), acts(button('합치기', chooseMix), button('계정 기록만 쓰기', chooseServer, 'no'), button('나중에', shut, 'no')));
  }
  function showOther() {
    const {srv} = choice, col = (t, z, n) => make('section', {}, make('h3', {textContent: t}), ...sumUp(z).slice(0, n).map(para));
    sheet('ask', '이 기기에 다른 계정의 기록이 있습니다', make('div', {className: 'two'}, col('이 기기', allNow(), 4), srv ? col('이 계정', {...srv, r: null}, 3) : make('section', {}, make('h3', {textContent: '이 계정'}), para('저장된 기록 없음'))),
      para(srv ? '내 기록이면 합칠 수 있습니다. 해금은 모두 남고, 빛조각은 더하지 않고 많은 쪽이 됩니다.' : '계정을 지웠다가 다시 로그인했거나 내 기록이면 이 계정에 저장하세요.'),
      make('p', {}, make('small', {textContent: '다른 사람의 기록이면 따로 두세요. 이 브라우저에 보관했다가 그 계정으로 로그인하면 돌아옵니다.'})),
      acts(button(srv ? '내 기록과 합치기' : '이 계정에 저장하기', chooseMix, srv ? 'no' : ''), button(srv ? '이 계정의 기록 열기' : '따로 두고 새로 시작하기', chooseServer, srv ? '' : 'no'), button('나중에', shut, 'no')));
  }
  const open = () => { if (!uid) showLogin(); else if (state === 'ask') showAsk(); else { showMine(); if (state === 'ok') { seen = -1; sync(); } } }; // 열 때마다 서버에 있는지 다시 본다
  const bare = () => !lived(save) && !runsNow().length;
  let corner = null;
  function paint() {
    if (corner) {
      const hint = !uid && !get(HINT) && save.n.part8 > 0, big = !uid && bare() && $('cont').hidden && !$('bringB');
      corner.className = big ? 'big' : hint ? 'hint' : '';
      corner.textContent = uid ? state === 'ask' ? '기록 고르기' : `${way ? WAYS[way].name + ' 계정' : '내 계정'}${state === 'off' || state === 'store' ? ' · 연결 끊김' : ''}` : big ? '로그인하고 기록 불러오기' : hint ? '로그인하고 기록 보관하기' : '로그인';
    }
    const p = $('accountS'); if (p && kind === 'mine') p.textContent = stateText();
  }
  let soonT = 0;
  const trips = set.trips && window.forestTrips ? window.forestTrips({get, put, json, sheet, shut, make, button, acts, para, note: t => note(t), uuid: () => crypto.randomUUID?.() || uuid(), canon, ask1, db: () => db, uid: () => uid, owner: () => uid || readSync()?.uid || '',
    soon() { if (uid && !soonT) soonT = setTimeout(() => { soonT = 0; sync(); }, 1500); }}) : null;
  const friends = set.friends && window.forestFriends ? window.forestFriends({get, put, del, json, make, button, para, ask1, db: () => db, uid: () => uid, login: () => open()}) : null;
  D.head.append(make('style', {textContent: css}));
  if (ways.length || get(SESSION)) { corner = button('', () => { put(HINT, '1'); open(); }); corner.id = 'loginB'; $('cover').append(corner); }
  const homeB = $('homeB'); if (homeB && corner) homeB.after(corner);
  // 큰 나무의 기록 쪽 아래에도 둔다
  const carry0 = carryBox;
  carryBox = function () {
    const e = carry0.apply(this, arguments), p = e.querySelector('p');
    if (uid && p) p.textContent = set.trips ? '해금, 빛조각, 하던 모험은 계정에도 저장됩니다. 로그인하지 않은 기기로 옮기려면 링크를 나에게 보내세요.' : '해금과 빛조각은 계정에도 저장됩니다. 하던 모험까지 옮기려면 링크를 나에게 보내 새 기기에서 여세요.';
    e.prepend(make('h3', {textContent: '계정'}), para(uid ? stateText() : '로그인하면 기록이 계정에도 저장되어 다른 기기에서 이어집니다.'), make('div', {className: 'replay'}, button(uid ? '계정 보기' : '로그인', open)));
    return e;
  };

  /* ----- 언제 맞추는지: 빛조각, 클리어, 지역 보스, 성장 기록이 달라지면 조금 뒤, 화면을 떠날 때, 돌아왔을 때 ----- */
  const markNow = () => [save.light, save.wins, save.deep, JSON.stringify(save.kit), JSON.stringify(save.gear || 0),
    ...Object.keys(save.n).filter(k => /^(part|[xbgaeij]_|g[mzhop]_|ev_|oil$|forest(Best|Stage)$)/.test(k)).map(k => k + '=' + save.n[k])].join();
  let mark = markNow(), due = 0, hid = 0;
  const keep0 = keep;
  keep = function () { const r = keep0.apply(this, arguments); if (uid && !due && markNow() !== mark) due = setTimeout(() => { due = 0; mark = markNow(); sync(); }, 5000); return r; };
  D.addEventListener('visibilitychange', () => { if (!uid) return; if (D.hidden) { hid = Date.now(); if (!same(bodyNow(), readSync()?.base) || trips?.dirty()) sync(); } else if (state !== 'ok' || Date.now() - hid > (trips ? 60000 : 300000)) { seen = -1; trips?.again(); sync(); } });
  window.addEventListener('online', () => { if (uid) sync(); });

  /* ----- 접속해서 타이틀이 처음 보이면 로그인 창을 한 번 띄운다. 로그인했거나, 카카오에서 막 돌아왔거나, 초대 링크로 대기 숲에 바로 가면 띄우지 않는다 ----- */
  let greetDue = ways.length > 0 && !window.forestReturn, checking = true, greetT = 0;
  function greet() {
    clearTimeout(greetT);
    if (!greetDue || checking || $('opening').hidden || $('cover').hidden) return;
    if (uid || get(SESSION)) { greetDue = false; return; }
    if (box || namesOpen() || $('homeBox') || $('carry') || /^#save\./.test(location.hash)) { greetT = setTimeout(greet, 400); return; } // 다른 창을 닫은 뒤에
    greetDue = false; showLogin('', true);
  }
  const title0 = showTitle;
  showTitle = function () { const r = title0.apply(this, arguments); greet(); return r; };
  // 창 밖을 눌러 초점이 빠져도 엔터가 창 뒤의 게임을 시작하지 않게 한다
  window.addEventListener('keydown', e => { if (!box || me.in || box.contains(e.target) || e.ctrlKey || e.metaKey || /^F\d/.test(e.key)) return; e.stopImmediatePropagation(); if (e.key === 'Escape') shut(); else if (e.key === 'Tab') { e.preventDefault(); box.querySelector('button:not(:disabled),input')?.focus(); } }, true);

  async function start() {
    const said = get(SAY, 'sessionStorage'); del(SAY, 'sessionStorage'); if (said) setTimeout(() => toast(said), 1200);
    const ret = window.forestReturn; paint();
    if (!ret && !get(SESSION)) return;
    if (ret?.bad || ret && !ret.code) { if (ret.bad !== 'access_denied') showLogin('로그인하지 못했습니다. 다시 눌러 주세요.'); if (!get(SESSION)) return; }
    try {
      await client();
      if (ret?.code) {
        const {error} = await db.auth.exchangeCodeForSession(ret.code);
        if (error) { showLogin('로그인을 마치지 못했습니다. 로그인을 시작한 브라우저에서 다시 눌러 주세요.'); return; }
        toast('로그인했습니다');
      }
      const {data} = await db.auth.getSession(); uid = data.session?.user?.id || ''; way = data.session ? wayOf(data.session.user) : '';
      if (uid) { greetDue = false; await sync(); }
    } catch { state = 'off'; if (ret?.code) showLogin('로그인을 마치지 못했습니다. 인터넷을 확인하고 다시 눌러 주세요.'); }
    paint();
  }
  window.forestAccount = {open, sync, paint, friends, get state() { return {uid, way, state, busy: !!busy}; }};
  start().finally(() => { checking = false; greet(); });
})();
