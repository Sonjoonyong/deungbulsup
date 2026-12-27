// 하던 모험을 계정으로 이어 하기. portal/account.js가 부르고, tools/account.cjs의 TRIPS가 꺼져 있으면 배포본에 들어가지 않는다.
// 모험 하나는 한 기기에서만 이어 한다. 다른 기기의 모험은 기기에 섞어 적지 않고 타이틀에만 보여 주다가, 여기서 이어하기를 누르면 그때 가져온다.
// 오늘의 숲은 넣지 않는다. 친구의 모습과 방 코드도 올리지 않는다. 규칙과 까닭은 docs/LOGIN.md의 '하던 모험'.
// forest-trips = {계정: {모험: {sig, end}}}: sig는 마지막으로 올린 모습, end는 끝났지만 아직 서버에 알리지 못한 것
window.forestTrips = kit => {
  'use strict';
  const {get, put, json, sheet, shut, make, button, acts, para, note, uuid} = kit, KEY = 'forest-trips', NAME = 'forest-device';
  let DEV = get(NAME); if (!/^[0-9a-f-]{36}$/.test(DEV || '')) { DEV = uuid(); put(NAME, DEV); }
  const UA = navigator.userAgent, SEAT = /iPad|Tablet/i.test(UA) || /Macintosh/.test(UA) && navigator.maxTouchPoints > 1 || /Android/.test(UA) && !/Mobile/.test(UA) ? '태블릿' : /iPhone|iPod|Android/.test(UA) ? '휴대폰' : 'PC';
  const table = uid => json(KEY)?.[uid] || {}, write = (uid, t) => { const all = json(KEY) || {}; all[uid] = t; if (!put(KEY, JSON.stringify(all))) throw Error('store'); };
  let rows = [], look = true, twins = new Map(), quiet = false, paid = null, seen = '';
  const idOf = z => z.pid ? `${z.seed}.${z.pid}` : '', mine = () => runsNow().filter(z => !z.over && !dayOf(z.seed) && z.pid);
  const bare = z => z && {...z, crew: undefined, code: '', u: ''}, bodyOf = z => ({...bare(z), cp: bare(z.cp), team: z.code ? 1 : 0});
  // 3초마다 바뀌는 시간과 체력은 빼고 견준다
  const sig = z => { const s = kit.canon({...bodyOf(z), cp: 0, at: 0, sec: 0, hp: 0, ult: 0, tally: 0, x: {...z.x, quest: 0}}); let a = 7, b = 11; for (let i = 0; i < s.length; i++) { const c = s.charCodeAt(i); a = Math.imul(a ^ c, 2654435761); b = Math.imul(b ^ c, 1597334677); } return `${z.d}.${z.clear}.${s.length}.${(a >>> 0).toString(36)}${(b >>> 0).toString(36)}`; };
  const place = z => z.d * 2 + (z.clear ? 1 : 0), playing = z => me.in && !camp() && R.seed === z.seed && me.pid === z.pid;
  const from = r => r.dev === DEV ? '이 계정' : r.seat === SEAT ? '다른 ' + SEAT : r.seat;
  const act = async (a, id, body) => { const r = (await kit.ask1(kit.db().rpc('forest_trip', {p_act: a, p_run: id, p_dev: DEV, p_seat: SEAT, p_body: body ?? null})))[0]; if (!r) throw Error('server'); return {...r, rev: +r.rev}; };
  const setRow = (id, r) => { rows = [...rows.filter(q => q.run !== id), ...(r ? [{run: id, ...r}] : [])]; };
  const drop = z => { quiet = true; try { dropRun(runKey(z)); } finally { quiet = false; } };
  const mark = (id, s) => { const t = table(kit.uid()); t[id] = {...t[id], sig: s}; write(kit.uid(), t); };

  /* ----- 끝난 모험: 보상은 이 기기가 먼저 받고, 다른 기기가 이어 간 모험이었으면 그만큼 뺀다 ----- */
  const reward0 = reward; reward = function (end) { const was = save.light, r = reward0.apply(this, arguments); paid = {got: Math.max(0, save.light - was), quest: QST.id}; return r; };
  function ended(z, p) {
    const uid = kit.owner(), id = idOf(z); if (!uid || !id || dayOf(z.seed)) return;
    try { const t = table(uid); t[id] = {...t[id], end: {got: Math.max(t[id]?.end?.got || 0, p?.got || 0), quest: p?.quest || z.x?.quest?.id || ''}}; write(uid, t); } catch {}
    setRow(id); twins.delete(id); kit.soon();
  }
  runGone = L => { const p = paid; paid = null; if (!quiet) for (const z of L) ended(z, p); };
  const close0 = closeRun; closeRun = function (z) { paid = null; const r = close0.apply(this, arguments), got = paid?.got || 0; paid = null; ended(z, {got}); return r; };
  function undo(e) {
    if (e.got) { save.light = Math.max(0, save.light - e.got); keep(); toast('다른 기기에서 이어 간 모험이라 보상은 한 번만 받습니다'); } // 클리어 수나 해금은 줄이지 않는다. 줄이면 다른 기기가 옛 기록으로 여긴다(run.js의 older)
    const q = json('dbs_rank_retry_v1'); if (Array.isArray(q) && e.quest) put('dbs_rank_retry_v1', JSON.stringify(q.filter(v => v?.data?.id !== e.quest)));
  }

  /* ----- 맞추기: 계정의 기록을 맞춘 뒤 같은 자물쇠 안에서 부른다 ----- */
  async function step(ok) {
    const uid = kit.uid();
    if (look) { const L = await kit.ask1(kit.db().from('forest_trips').select('run,dev,seat,rev,done,body').order('updated_at', {ascending: false}).limit(230)); if (!ok()) return; rows = L; look = false; }
    for (const id of Object.keys(table(uid)).filter(k => table(uid)[k].end)) {
      const r = await act('end', id); if (!ok()) return;
      const t = table(uid), e = t[id].end; delete t[id]; write(uid, t);
      if (!r.ok) { undo(e); setRow(id, r); }
    }
    for (const z of mine()) {
      const id = idOf(z), row = rows.find(q => q.run === id), s = sig(z);
      if (row && (row.done || row.dev !== DEV)) { clash(z, row); continue; }
      if (table(uid)[id]?.sig === s) continue;
      const r = await act('put', id, bodyOf(z)); if (!ok()) return;
      if (r.ok || r.rev < 0) { mark(id, s); if (r.ok) setRow(id, {dev: DEV, seat: SEAT, rev: r.rev, done: false, body: bodyOf(z)}); }
      else { setRow(id, r); clash(z, {run: id, ...r}); }
    }
    if (!me.in) contButtons();
  }
  // 이 기기에 있는 모험을 다른 기기가 가져갔다. 더 멀리 간 쪽을 저절로 버리지 않는다
  function clash(z, row) {
    if (playing(z)) { lost(z, row); return; }
    const id = idOf(z), srv = !row.done && cleanRun(row.body);
    if (srv && place(z) > place(srv)) { twins.set(id, row); return; }
    twins.delete(id); drop(z); try { const t = table(kit.uid()); delete t[id]; write(kit.uid(), t); } catch {}
    if (row.done) toast('다른 기기에서 끝낸 모험을 이어하기에서 뺐습니다');
  }

  /* ----- 타이틀: 다른 기기의 모험을 이어하기에 함께 보여 준다 ----- */
  farRuns = () => { if (!kit.uid()) return []; const here = new Set(runsNow().map(z => z.seed)); return rows.filter(r => !r.done && r.body).map(r => { const z = cleanRun(r.body); return z && !here.has(z.seed) ? {...z, code: '', far: from(r), team: r.body.team ? 1 : 0, row: r} : null; }).filter(Boolean); };
  runHold = z => { if (z.far) { bring(z); return true; } const row = twins.get(idOf(z)); if (row && kit.uid()) { both(z, row); return true; } return false; };
  const spot = z => `${runText(z)} · ${JOBS[z.r].n}`;
  const busy = f => async () => { const B = [...document.querySelectorAll('#account button')]; for (const b of B) b.disabled = true; enableAudio(); note('모험을 가져오는 중…'); try { await f(); } catch (e) { note(e.message === 'store' ? '이 브라우저의 저장 공간이 부족해 가져오지 못했습니다.' : '지금은 연결이 안 돼 가져오지 못했습니다. 잠시 뒤 다시 눌러 주세요.'); } finally { for (const b of B) b.disabled = false; } };
  function bring(z) {
    const code = z.team ? make('input', {placeholder: '방 코드', maxLength: 5, autocomplete: 'off', spellcheck: false}) : null; if (code) { code.className = 'code'; code.setAttribute('autocapitalize', 'none'); code.setAttribute('aria-label', '방 코드'); }
    const go = busy(async () => { const c = (code?.value || '').trim().toLowerCase(); if (c && !/^[a-z0-9]{3,5}$/.test(c)) { note('방 코드는 영문과 숫자 3~5자리입니다.'); return; } await take(z.row, c); });
    sheet('trip', '여기서 이어할까요?', para(`${z.far}에서 하던 모험입니다. ${spot(z)}`), z.far !== '이 계정' && para('여기서 이어하면 그 기기에서는 멈춥니다. 하던 기록과 보상은 그대로 이어집니다.'),
      code && para('친구와 하던 모험입니다. 방 코드를 넣으면 친구들과 다시 만나고, 비워 두면 혼자 이어 합니다.'), code, acts(button('이어하기', go), button('취소', shut, 'no')));
  }
  async function take(row, code) {
    const id = row.run, r = await act('take', id);
    if (!r.ok) { setRow(id, r.done ? {...r} : null); note(r.done ? '다른 기기에서 이미 끝낸 모험입니다.' : '계정에서 이 모험을 찾지 못했습니다.'); contButtons(); return; }
    const z = cleanRun(r.body); if (!z) { note('모험을 읽지 못했습니다.'); return; }
    z.code = code; delete z.crew;
    const park = heldOf('dbs_park'); if (!put('dbs_park', JSON.stringify([z, ...(Array.isArray(park) ? park : [])]))) throw Error('store');
    const at = runsNow().find(q => idOf(q) === id); if (!at) throw Error('store');
    mark(id, sig(at)); setRow(id, {...r, body: bodyOf(at)}); twins.delete(id); shut(); contButtons(); resumeRun(at);
  }
  const cols = (z, srv, r) => make('div', {className: 'two'}, ...[['이 기기', z], [from(r), srv]].map(([t, q]) => make('section', {}, make('h3', {textContent: t}), para(runText(q)), para(`전투 시간 ${timeText(q.x?.quest?.t || 0)}`))));
  const keepMine = z => busy(async () => { const id = idOf(z), r = await act('take', id, bodyOf(z)); if (!r.ok) { setRow(id, {...r}); note('다른 기기에서 이미 끝낸 모험입니다.'); return; } mark(id, sig(z)); setRow(id, {...r, body: bodyOf(z)}); twins.delete(id); shut(); if (!me.in) resumeRun(z); });
  function both(z, row) {
    const srv = cleanRun(row.body); if (!srv) { twins.delete(row.run); resumeRun(z); return; }
    sheet('trip', '어느 진행으로 이어 할까요?', para('같은 모험을 두 기기에서 따로 진행했습니다. 고르지 않은 쪽은 사라집니다.'), cols(z, srv, row),
      acts(button('이 기기의 진행', keepMine(z)), button(`${from(row)}의 진행`, busy(async () => { const r = await act('take', row.run); if (!r.ok) { note('다른 기기에서 이미 끝낸 모험입니다.'); return; } drop(z); await take(row, z.code); }), 'no'), button('취소', shut, 'no')));
  }
  function lost(z, row) {
    const srv = !row.done && cleanRun(row.body), out = button('타이틀로 나가기', () => { stash(); location.reload(); });
    if (!srv) { sheet('trip', '다른 기기에서 끝낸 모험입니다', para('여기서 계속해도 보상은 다시 받을 수 없습니다.'), acts(out)); return; }
    sheet('trip', `${from(row)}에서 이어 하고 있습니다`, para('한 모험은 한 기기에서만 이어 할 수 있습니다. 여기서 다시 이어하면 이 기기의 진행을 씁니다.'), cols(z, srv, row), acts(out, button('여기서 다시 이어하기', () => { stash(); const q = mine().find(q => idOf(q) === idOf(z)) || z; keepMine(q)(); }, 'no')));
  }

  // 방에 들어가거나 클리어하면 조금 뒤 올린다
  setInterval(() => { if (!kit.uid() || !me.in || camp() || dayOf(R.seed)) return; const k = R.ep * 2 + (R.clear ? 1 : 0) + '/' + R.seed; if (k !== seen) { seen = k; kit.soon(); } }, 3000);
  return {step, again() { look = true; }, clear() { rows = []; look = true; twins.clear(); if (!me.in) contButtons(); }, forget(uid) { const all = json(KEY); if (all) { delete all[uid]; put(KEY, JSON.stringify(all)); } },
    dirty: () => mine().some(z => table(kit.uid())[idOf(z)]?.sig !== sig(z)) || Object.values(table(kit.uid())).some(v => v.end), get rows() { return rows; }, get dev() { return DEV; }};
};
