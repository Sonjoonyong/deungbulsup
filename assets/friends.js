// 친구 추가: 친구 코드나 링크로 요청하고, 수락하면 목록에서 접속 여부를 보고 서로 부른다. 규칙과 까닭은 docs/FRIENDS.md.
// 로그인한 사람이 '친구 기능 시작하기'를 눌러야 서버에 무엇이든 남는다. 서버가 안 돼도 게임과 방 코드는 그대로다.
// portal/account.js가 로그인과 서버 길을 넘겨준다(X). 남의 이름은 언제나 textContent로만 넣는다.
window.forestFriends = X => {
  'use strict';
  const D = document, HOLD = 'forest-friend-add', CODE = /^[a-hjkmnp-z02-9]{8}$/, PLACES = {title: '타이틀', camp: '대기 숲', quest: '모험 중', day: '오늘의 숲', trial: '시련의 숲', raid: '영원의 숲'};
  const {make, button, para, get, put, del, json} = X, demo = /[?&]friends=demo(&|$)/.test(location.search);
  const neat = s => String(s || '').toLowerCase().replace(/^.*#friend\./, '').replace(/[^a-z0-9]/g, '').replace(/o/g, '0'), show = c => (c.slice(0, 4) + '-' + c.slice(4)).toUpperCase();
  let st = null, bad = false, last = -1e9, busy = null, fast = 0, note = '', noteAt = 0, open = '', want = false, drawn = '', seenCalls = new Set(), near = '', fails = 0;
  const T = () => performance.now(), on = () => !!st?.on, ready = () => demo || !!(X.db() && X.uid());

  /* ----- 서버 ----- */
  const place = () => !me.in ? 'title' : camp() ? 'camp' : inTrial() ? 'trial' : inRaid() ? 'raid' : dayOf(R.seed) ? 'day' : 'quest';
  const room = () => (me.in || LOB.on) && NET.kind === 'code' && /^[a-z0-9]{3,5}$/.test(NET.code || '') ? NET.code : '';
  const people = () => [...S.others.values()].filter(o => o.r && o.u !== GHOST);
  const nearCodes = () => people().map(o => o.fc).filter(c => CODE.test(c || '')).slice(0, 8);
  const nameNow = () => guildName() || (me.in || LOB.on ? me.name : json('dbs_me')?.name) || '나그네';
  const DEMO = {on: true, code: 'm8kd27xq', friends: [{id: 'a', name: '달래', on: true, place: 'camp', room: 'ab3d'}, {id: 'b', name: '솔방울', on: true, place: 'raid'}, {id: 'c', name: '밤하늘', on: false}], asks: [{id: 'd', name: '도토리'}], sent: [{id: 'e', name: '이슬'}], blocks: [], calls: [{id: 'f', name: '달래', room: 'ab3d'}], near: {}};
  function sync() {
    if (busy) return busy;
    if (!ready()) return Promise.resolve();
    const who = X.uid(); near = nearCodes().join(); last = T();
    busy = (demo ? Promise.resolve(DEMO) : X.ask1(X.db().rpc('forest_friends', {p_name: nameNow(), p_place: place(), p_room: room() || null, p_near: nearCodes()})))
      .then(r => { if (!r || typeof r !== 'object') throw Error('server'); if (X.uid() !== who) return; st = r; bad = false; fails = 0; window.forestFriendTag = r.on ? r.code : undefined; heard(); }, () => { bad = true; fails++; })
      .finally(() => { busy = null; paint(); });
    return busy;
  }
  const WHY = {none: '그런 친구 코드가 없습니다. 다시 확인해 주세요', self: '내 친구 코드입니다. 친구에게 보내 주세요', wait: '너무 자주 했습니다. 10분 뒤에 다시 해 주세요', full: '친구는 50명까지입니다', many: '보낸 요청이 많습니다. 몇 개를 취소하고 다시 해 주세요', theirs: '상대의 친구나 요청이 가득 찼습니다', soon: '방금 불렀습니다. 잠시 뒤에 다시 부를 수 있습니다', gone: '이미 바뀐 요청입니다. 목록을 새로 읽었습니다', off: '친구 기능을 먼저 시작해 주세요', busy: '잠시 뒤에 다시 해 주세요'};
  async function act(p_act, p_arg = null, p_room = null) {
    if (demo) { say('예시 화면입니다'); return {ok: false}; }
    let r = null; try { r = await X.ask1(X.db().rpc('forest_friend', {p_act, p_arg, p_room})); } catch {}
    if (!r) { say('지금은 서버에 연결하지 못했습니다. 잠시 뒤 다시 해 주세요'); return {ok: false}; }
    if (!r.ok) say(r.why === 'already' ? `${r.name ? r.name + '님과는 ' : ''}이미 친구입니다` : r.why === 'blocked' ? `${r.name}님은 차단한 사람입니다. 먼저 차단을 풀어 주세요` : WHY[r.why] || WHY.busy);
    fast = T() + 120000; if (busy) await busy; await sync(); return r;
  }
  function say(t) { note = t; noteAt = T(); const v = shown(); paint(); if (!v) toast(t); }
  async function add(raw) {
    const c = neat(raw);
    if (/^[a-z0-9]{3,5}$/.test(c)) { say("방 코드는 '방 코드 입력'에 넣어 주세요. 친구 코드는 여덟 글자입니다"); return false; }
    if (!CODE.test(c)) { say('친구 코드 여덟 글자를 확인해 주세요'); return false; }
    const r = await act('add', c); if (r.ok) say(r.why === 'friend' ? `${r.name}님과 친구가 되었습니다` : `${r.name}님에게 친구 요청을 보냈습니다`); return r.ok;
  }
  async function begin() { const r = await act('start', nameNow()); if (r.ok) { say('친구 코드를 만들었습니다'); follow(); } }
  /* 친구 링크로 왔으면: 로그인과 시작을 마칠 때까지 한 시간 들고 있다가, 보낼지 묻는다 */
  if (CODE.test(window.forestFriendCode || '')) put(HOLD, JSON.stringify({t: Date.now(), c: window.forestFriendCode}));
  const held = () => { const q = json(HOLD); return q && Date.now() - q.t < 36e5 && CODE.test(q.c) ? q.c : ''; };
  let asked = false;
  function follow() {
    const c = held(); if (!c || !me.in || !camp() || asked && !on()) return;
    if (!$('menu').hidden && tabNow === 'pals') { paint(); return; }
    if (!asked && !waitingForest.busy()) { asked = true; openTab(); }
  }
  const openTab = () => { if (!me.in) return; menu(true); showTab('pals'); };

  /* ----- 부르기와 함께하기 ----- */
  async function call(f) {
    if (!room()) { if (!camp() || !me.in) return; const h = $('menu').hidden; if (!h) menu(false); $('forestCall').onclick(); } // 대기 숲에서 방을 연다. 초대 창이 함께 떠서 방 코드도 보인다
    const c = room(); if (!c) { say('방을 열지 못했습니다. 잠시 뒤 다시 해 주세요'); return; }
    const r = await act('call', f.id, c); if (r.ok) say(`${f.name}님을 불렀습니다`);
  }
  function go(code) { // 방 코드 입력과 같은 길. 하던 모험이 있거나 함께 있는 사람이 있으면 창에서 한 번 더 누른다
    if (!me.in || !/^[a-z0-9]{3,5}$/.test(code)) return;
    if (demo) { say('예시 화면입니다'); return; }
    menu(false); $('menuJoin').onclick(); if ($('forestInvite').hidden) return;
    $('forestInput').value = code; if (camp() && !people().length) $('forestJoin').onsubmit({preventDefault() {}});
  }
  const callable = f => f.on && f.place !== 'trial' && !(room() && f.room === room()) && (room() || camp()) && !inTrial();
  const joinable = f => f.on && !!f.room && ['camp', 'quest', 'day'].includes(f.place) && f.room !== room();

  /* ----- 불렀다는 알림: 대기 숲에서는 위에 작게, 싸우는 중에는 한 줄만 ----- */
  let bar = null;
  function heard() {
    const L = (st.calls || []).filter(c => c.room !== room()), q = L.find(c => !seenCalls.has(c.id));
    if (q && me.in && !camp() && !seenCalls.has('t' + q.id)) { seenCalls.add('t' + q.id); toast(`${q.name}님이 부릅니다. 메뉴의 친구에서 볼 수 있습니다`); }
    ring(q && me.in && camp() && !shown() ? q : null);
  }
  function ring(q) {
    if (bar?.q === q?.id) return; bar?.remove(); bar = null; if (!q) return;
    const off = () => { seenCalls.add(q.id); ring(null); act('drop', q.id); };
    bar = make('div', {id: 'friendBar'}, make('p', {}, make('b', {textContent: q.name}), '님이 부릅니다'), button('함께하기', () => { seenCalls.add(q.id); ring(null); go(q.room); }, 'main'), button('나중에', off));
    bar.q = q.id; bar.setAttribute('role', 'status'); $('stage').append(bar);
  }

  /* ----- 친구 탭 ----- */
  const css = `#m_pals.fr{display:flex;flex-direction:column;gap:0;overflow-y:auto;overscroll-behavior:contain;touch-action:pan-y;scrollbar-width:thin}#m_pals.fr>*{flex:none}#m_pals.fr #pals{overflow:visible;margin-top:8px}#m_pals.fr.alone #friends{margin-top:4px}#m_pals.fr.alone #pals{order:3;margin-top:14px}.flat #m_pals.fr.alone #pals{display:none}
#friends{margin:14px 0 4px;padding-top:14px;border-top:1px solid #7fbfae40}#friends h4{margin:14px 0 6px;color:#fff3d6}#friends h4 small{display:inline;margin-left:10px;font:13px "Forest Sans",sans-serif;letter-spacing:0;color:#97e6cf}#friends p{font-size:15px;line-height:1.5}#friends small{display:block;font-size:13px;line-height:1.45;color:#a9cfc2}
#friends [role=status]{color:#ffe3a3}#friends [role=status]:empty{display:none}
#hud #sheet #friends button{min-height:44px;padding:0 14px;font-size:14.5px;border-color:#7fbfae66}#hud #sheet #friends button.main{border-color:#ffd57e;background:#ffd57e;color:#2a120a;font-weight:700}#hud #sheet #friends button.main:is(:hover,:focus-visible){background:#ffe6ae}
#hud #sheet #friends button.bare{border:0;background:none;color:#a9cfc2;font-size:13.5px;padding:0 10px;text-decoration:underline;text-underline-offset:3px}
#frTop{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}#frTop>div,#frAdd{padding:10px 14px 12px;border-radius:10px;background:#04191c66;box-shadow:inset 0 0 0 1px #7fbfae2e}#frTop label,#frTop span{display:block;font-size:13.5px;color:#a9cfc2}
#frTop .line{display:flex;gap:8px;align-items:center;margin-top:4px}#frTop b{flex:1;font-size:20px;letter-spacing:.08em;color:#ffe3a3;-webkit-user-select:text;user-select:text;white-space:nowrap}#frTop input{flex:1;min-width:0;height:44px;padding:0 12px;border:1px solid #7fbfae66;border-radius:6px;background:#04191c80;color:#fff3d6;font:inherit;font-size:16px;box-sizing:border-box}
#friends>div:last-child>.frRow:first-child{margin-top:12px;border-top:0}.frRow{display:grid;grid-template-columns:30px minmax(0,1fr) auto;gap:4px 10px;align-items:center;min-height:52px;padding:4px 0;border-top:1px solid #ffffff12}.frRow svg{width:26px;height:34px;opacity:.5}.frRow.on svg{opacity:1}.frRow b{display:block;font-size:16px;color:#fff3d6;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.frRow i{display:block;font-style:normal;font-size:13px;color:#a9cfc2}.frRow.on i{color:#97e6cf}
.frActs{display:flex;flex-wrap:wrap;gap:6px;justify-content:flex-end}.frRow .more{grid-column:1/-1;justify-content:flex-end;padding-bottom:4px}#frEnd{display:flex;flex-wrap:wrap;justify-content:flex-end;margin-top:12px}
#hud #more.frNew::after,#hud #tab_pals.frNew::after{content:"";display:inline-block;width:9px;height:9px;margin-left:6px;border-radius:50%;background:#ffd57e;vertical-align:middle}
#hud #sheet #pals button{min-height:44px;margin-top:6px;padding:0 12px;font-size:13.5px}
#frCall{margin:12px 0 0;padding-top:10px;border-top:1px solid #7fbfae40}#frCall p{margin:0 0 6px;font-size:14px}#frCall .frActs{justify-content:flex-start}
#friendBar{position:absolute;z-index:7;left:50%;top:calc(64px + env(safe-area-inset-top));transform:translateX(-50%);display:flex;align-items:center;gap:8px;max-width:calc(100% - 24px);box-sizing:border-box;padding:8px 10px 8px 18px;border-radius:14px;background:linear-gradient(170deg,#103a3c,#0a2729 46%,#071c1f);box-shadow:0 0 0 1px #3d7a72,0 10px 30px #020b0ccc;color:#fff3d6;font-size:15px;pointer-events:auto;word-break:keep-all}
#friendBar p{margin:0 6px 0 0}#friendBar b{color:#ffe3a3}#friendBar button{min-height:44px;padding:0 14px;border:1px solid #7fbfae66;border-radius:6px;background:none;color:#fff3d6;font:inherit;font-size:14.5px;white-space:nowrap;cursor:pointer}#friendBar .main{border-color:#ffd57e;background:#ffd57e;color:#2a120a;font-weight:700}
.flat #friends{margin-top:8px;padding-top:8px}.flat #frTop{gap:8px}.flat #frTop>div{padding:6px 10px 8px}.flat #frTop b{font-size:17px}.thin #frTop{grid-template-columns:minmax(0,1fr)}.thin .frRow{grid-template-columns:30px minmax(0,1fr)}.thin .frRow .frActs{grid-column:1/-1}`;
  D.head.append(make('style', {textContent: css}));
  const lamp = lit => { const e = make('span'); e.setAttribute('aria-hidden', 'true'); e.innerHTML = `<svg viewBox="0 0 26 34"><path d="M13 2v5" stroke="#c98a4e" stroke-width="2"/><path d="M8 7h10l3 7-3 15H8L5 14z" fill="${lit ? '#ffd57e' : '#143f41'}" stroke="${lit ? '#fff3d6' : '#7fbfae'}" stroke-width="1.5"/><path d="M8 7h10M8 29h10" stroke="#c98a4e" stroke-width="2.4" stroke-linecap="round"/></svg>`; return e; };
  const acts = (...L) => make('div', {className: 'frActs'}, ...L.filter(Boolean));
  const row = (lit, name, sub, ...L) => make('div', {className: 'frRow' + (lit ? ' on' : '')}, lamp(lit), make('div', {}, make('b', {textContent: name}), make('i', {textContent: sub})), acts(...L));
  const box = make('div', {id: 'friends'}), head = make('div'), said = make('p'), list = make('div'); said.setAttribute('role', 'status'); box.append(head, said, list);
  $('m_pals').classList.add('fr'); $('m_pals').append(box);
  const shown = () => me.in && !$('menu').hidden && tabNow === 'pals';
  const input = make('input', {id: 'frInput', placeholder: '친구 코드 여덟 글자', autocomplete: 'off', spellcheck: false, maxLength: 80}); input.setAttribute('autocapitalize', 'characters'); input.setAttribute('enterkeyhint', 'send');
  const send = async () => { const v = input.value; if (!v.trim()) { input.focus(); return; } if (await add(v)) input.value = ''; };
  input.onkeydown = e => { if (e.key === 'Escape') return; e.stopPropagation(); if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); send(); } };
  async function share() {
    const url = location.origin + '/play/#friend.' + st.code, text = `엠버포레스트에서 친구 해요. 친구 코드 ${show(st.code)}`;
    if (touch && navigator.share) try { await navigator.share({title: '엠버포레스트', text, url}); return; } catch (e) { if (e.name === 'AbortError') return; }
    try { await navigator.clipboard.writeText(url); say('친구 링크를 복사했습니다. 친구에게 보내 주세요'); } catch { say(`친구 코드 ${show(st.code)}를 보내 주세요`); }
  }
  let mode = '';
  function top() { // 입력하던 글이 지워지지 않게 상태가 바뀔 때만 새로 만든다
    const m = !ready() && !X.uid() ? 'out' : bad && !st ? 'bad' : !st ? 'wait' : !st.on ? 'new' : 'on:' + st.code; if (m === mode) return; mode = m; const c = held();
    head.replaceChildren(...(m === 'out' ? [make('h4', {textContent: '친구'}), para((c ? '친구 요청을 보내려면 먼저 로그인하세요. ' : '') + '로그인하면 친구를 추가해 두고, 방 코드를 주고받지 않아도 바로 함께할 수 있습니다.'), acts(button('로그인', X.login, 'main'))]
      : m === 'bad' ? [para('친구 목록을 불러오지 못했습니다. 방 코드로는 그대로 함께할 수 있습니다.'), acts(button('다시 시도', sync))] : m === 'wait' ? [para('친구 목록을 불러오는 중입니다…')]
      : m === 'new' ? [make('h4', {textContent: '친구'}), para('친구 코드를 만들면 친구를 추가하고, 접속한 친구를 바로 부를 수 있습니다.'), make('p', {}, make('small', {}, '서버에 저장하는 것: 친구 코드, 게임에서 쓰는 이름, 친구와 요청과 차단 목록. 친구에게는 이름과 접속 여부, 지금 있는 곳이 보이고, 접속 표시는 게임을 나가면 곧 지워집니다. ', make('a', {href: '../privacy/', target: '_blank', rel: 'noopener', textContent: '개인정보처리방침', style: 'color:#ffd57e'}))), acts(button('친구 기능 시작하기', begin, 'main'))]
      : [make('div', {id: 'frTop'}, make('div', {}, make('span', {textContent: '내 친구 코드'}), make('div', {className: 'line'}, make('b', {textContent: show(st.code)}), button('링크 보내기', share))), make('div', {}, make('label', {htmlFor: 'frInput', textContent: '친구 추가'}), make('div', {className: 'line'}, input, button('요청', send))))]));
  }
  const flip = (k, f) => () => { open = open === k ? '' : k; paint(); f?.(); };
  function body() {
    const L = [], c = held(), calls = (st.calls || []).filter(q => q.room !== room());
    if (c && c === st.code) del(HOLD); else if (c) L.push(row(true, '친구 링크로 왔습니다', `친구 코드 ${show(c)}`, button('친구 요청 보내기', async () => { del(HOLD); await add(c); }, 'main'), button('취소', () => { del(HOLD); paint(); })));
    for (const q of calls) L.push(row(true, `${q.name}님이 부릅니다`, `방 코드 ${q.room}`, button('함께하기', () => go(q.room), 'main'), button('나중에', () => { seenCalls.add(q.id); act('drop', q.id); })));
    for (const q of st.asks) L.push(row(true, q.name, '친구 요청이 왔습니다', button('수락', async () => { if ((await act('accept', q.id)).ok) say(`${q.name}님과 친구가 되었습니다`); }, 'main'), button('거절', () => act('decline', q.id)), button('차단', () => act('block', q.id))));
    const n = st.friends.filter(f => f.on).length;
    L.push(make('h4', {}, `내 친구 ${st.friends.length}명`, n ? make('small', {textContent: `${n}명 접속 중`}) : ''));
    if (!st.friends.length) L.push(para('아직 친구가 없습니다. 내 친구 코드를 보내거나 친구의 코드를 넣어 보세요. 상대가 수락하면 친구가 됩니다.'));
    for (const f of st.friends) {
      const r = row(f.on, f.name, !f.on ? '접속하지 않음' : room() && f.room === room() ? '같은 방에 있음' : PLACES[f.place] || '접속 중', joinable(f) && button('함께하기', () => go(f.room), 'main'), callable(f) && button('부르기', () => call(f)), button(open === f.id ? '접기' : '관리', flip(f.id)));
      if (open === f.id) { const m = acts(button('친구 끊기', async () => { if (confirm(`${f.name}님과 친구를 끊을까요?`) && (await act('cut', f.id)).ok) say(`${f.name}님과 친구를 끊었습니다`); }), button('차단', async () => { if (confirm(`${f.name}님을 차단할까요? 친구가 끊어지고, 다시 요청해도 보이지 않습니다.`) && (await act('block', f.id)).ok) say(`${f.name}님을 차단했습니다`); })); m.classList.add('more'); r.append(m); }
      L.push(r);
    }
    if (st.sent.length) L.push(make('h4', {textContent: '보낸 요청'}), ...st.sent.map(q => row(false, q.name, '수락을 기다리는 중', button('취소', () => act('cancel', q.id)))));
    if (st.blocks.length) L.push(make('h4', {textContent: '차단한 사람'}), ...st.blocks.map(q => row(false, q.name, '요청과 부르기가 보이지 않음', button('차단 풀기', () => act('unblock', q.id)))));
    L.push(make('div', {id: 'frEnd'}, button('친구 코드 바꾸기', async () => { if (confirm('새 친구 코드를 만들까요? 전에 보낸 코드와 링크로는 더 이상 요청할 수 없습니다. 지금 친구는 그대로입니다.') && (await act('code')).ok) say('새 친구 코드를 만들었습니다'); }, 'bare'),
      button('친구 기능 끄기', async () => { if (confirm('친구 기능을 끌까요? 친구 코드와 친구, 요청, 차단 목록을 서버에서 모두 지웁니다. 되돌릴 수 없습니다.') && (await act('quit')).ok) { say('친구 기능을 끄고 모두 지웠습니다'); } }, 'bare')));
    return L;
  }
  function paint() {
    const dot = on() && (st.asks.length > 0 || (st.calls || []).some(c => !seenCalls.has(c.id) && c.room !== room()));
    for (const e of [$('more'), $('tab_pals')]) e.classList.toggle('frNew', !!dot);
    calls(); if (!shown()) { drawn = ''; return; }
    $('m_pals').classList.toggle('alone', !people().length); top(); const t = T() - noteAt < 8000 ? note : bad && st ? '서버에 연결하지 못했습니다. 다시 시도하는 중입니다' : ''; if (said.textContent !== t) said.textContent = t;
    const k = on() ? JSON.stringify([st, open, room(), place(), held(), people().length]) : ''; if (k === drawn) return; drawn = k; list.replaceChildren(...(k ? body() : []));
  }
  /* 같은 방에 있는 사람 옆의 '친구 요청'. 상대도 친구 기능을 쓸 때만 코드(fc)가 온다 */
  function marks() {
    if (!on()) return; const P = people(), rows = [...$('pals').children];
    P.forEach((o, i) => { const e = rows[i + 1]; if (!e || !CODE.test(o.fc || '') || o.fc === st.code) return; const is = st.near?.[o.fc] || '', old = e.frMark; if (old?.is === is && old.c === o.fc) return; old?.remove();
      const m = is ? make('span', {textContent: is === 'friend' ? '친구' : '친구 요청을 보냄'}) : button('친구 요청', () => add(o.fc)); m.is = is; m.c = o.fc; e.frMark = m; (e.children[1] || e).append(m); });
  }
  const pals0 = showPals;
  showPals = function () { const r = pals0.apply(this, arguments); if (!want) { want = true; sync(); } marks(); paint(); return r; };

  /* ----- '친구 부르기' 창에서도 접속한 친구를 바로 ----- */
  const callBox = make('div', {id: 'frCall'}); callBox.hidden = true; $('forestSend').after(callBox); let callKey = '';
  function calls() {
    const up = !$('forestInvite').hidden && !$('forestSend').hidden; if (!up) { callKey = ''; if (!callBox.hidden) callBox.hidden = true; return; }
    const L = on() ? st.friends.filter(callable) : [], t = T() - noteAt < 8000 ? note : '', k = JSON.stringify([L, t, on()]); if (k === callKey) return; callKey = k; callBox.hidden = false;
    callBox.replaceChildren(para(t || (L.length ? '접속한 친구 부르기' : on() ? '지금 부를 수 있는 친구가 없습니다.' : '친구를 추가해 두면 다음부터 코드 없이 바로 부를 수 있습니다.')), acts(...L.slice(0, 8).map(f => button(f.name, () => call(f))), button('친구 목록', () => { $('forestClose').onclick(); openTab(); })));
  }
  const call0 = $('forestCall').onclick; $('forestCall').onclick = function () { const r = call0.apply(this, arguments); if (on() && T() - last > 5000) sync(); calls(); return r; };

  /* ----- 때맞춰: 화면이 보일 때만. 시작하지 않은 사람은 처음 한 번만 묻는다 ----- */
  function tick() {
    const s = shown(); if (!s) want = false; if (s || bar || !$('forestInvite').hidden) paint(); follow(); if (on()) heard(); // 타이틀에서 이미 받은 부르기도 대기 숲에 들어서면 바로 보인다
    if (bar && (!me.in || !camp() || s)) ring(null);
    if (D.hidden || !ready() || busy) return;
    const gap = !st ? 0 : !st.on ? 1e12 : s || T() < fast || !$('forestInvite').hidden ? 10000 : !me.in || camp() ? 30000 : 60000;
    if (T() - last > Math.max(gap, Math.min(300000, fails * 20000)) || on() && T() - last > 3000 && nearCodes().join() !== near) sync();
  }
  setInterval(tick, 1000);
  D.addEventListener('visibilitychange', () => { if (!D.hidden && on() && T() - last > 10000) sync(); });
  return {sync, act, add, open: openTab, get state() { return st; }, get code() { return held(); },
    clear() { st = null; bad = false; fails = 0; last = -1e9; window.forestFriendTag = undefined; ring(null); mode = drawn = ''; seenCalls = new Set(); paint(); },
    async away() { if (on() && !demo) { try { await X.ask1(X.db().rpc('forest_friend', {p_act: 'away'})); } catch {} } }};
};
