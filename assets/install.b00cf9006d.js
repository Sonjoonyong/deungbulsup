// 홈 화면에 설치: 홈페이지와 게임이 함께 쓴다. 설치할 수 있을 때만 단추를 보이고, 이미 앱으로 열었으면 아무것도 묻지 않는다.
// 안드로이드는 브라우저의 설치 창을 띄우고, 아이폰은 사파리가 설치 창을 주지 않아서 그림으로 안내한다.
// 아이폰의 홈 화면 앱은 사파리와 저장소가 따로다. 기록을 복사해 앱에서 붙여넣게 하고, 앱에 기록이 있으면 게임이 둘을 견줘 묻는다(js/keep.js).
// 서비스 워커는 두지 않는다. 설치에 필요 없고, 옛 버전이 남으면 친구와 번호가 어긋난다.
(() => {
  'use strict';
  const D = document, UA = navigator.userAgent, $ = id => D.getElementById(id), page = D.body.dataset.page || 'play', game = page === 'play';
  const read = (k, s = 'localStorage') => { try { return window[s].getItem(k); } catch { return null; } };
  const write = (k, v, s = 'localStorage') => { try { window[s].setItem(k, v); } catch {} };
  const ios = /iPhone|iPad|iPod/.test(UA) || /Macintosh/.test(UA) && navigator.maxTouchPoints > 1, android = /Android/.test(UA);
  const pad = ios && !/iPhone|iPod/.test(UA);
  const app = navigator.standalone === true || ['standalone', 'fullscreen', 'minimal-ui'].some(m => matchMedia('(display-mode:' + m + ')').matches);
  // 다른 앱 안에서 열린 창. 이름을 아는 것만 본다
  const IN = [['KAKAOTALK', '카카오톡'], ['Instagram', '인스타그램'], ['FBAN|FBAV|FB_IAB', '페이스북'], ['Barcelona', '스레드'], ['NAVER\\(inapp', '네이버 앱'], ['DaumApps', '다음 앱'], [' Line/', '라인'], ['BAND/', '밴드']];
  const inside = (ios || android) && !app ? IN.find(([k]) => new RegExp(k).test(UA))?.[1] : '';
  const kakao = inside === '카카오톡';

  /* ----- 기록 묶기: 게임의 '기록 옮기기'와 같은 모양(portal/move.js) ----- */
  const parse = k => { try { return JSON.parse(read(k) || 'null'); } catch { return null; } };
  const bundle = () => {
    const bare = z => z && typeof z === 'object' ? {...z, crew: undefined} : undefined, parked = parse('dbs_park');
    return {s: parse('dbs_save') || {}, m: parse('dbs_me') || {}, p: parse('dbs_tip') || [], r: bare(parse('dbs_run')), k: Array.isArray(parked) ? parked.map(bare).filter(Boolean) : []};
  };
  const played = (b = bundle()) => !!(b.s.light || b.s.wins || b.s.best || b.s.deep || Object.keys(b.s.n || {}).length || Object.keys(b.s.feats || {}).length || b.r || b.k.length);
  async function code() {
    let bytes = new TextEncoder().encode(JSON.stringify(bundle())), kind = 'a';
    if (window.CompressionStream) try { bytes = new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(new CompressionStream('deflate-raw'))).arrayBuffer()); kind = 'b'; } catch {}
    let s = ''; for (const b of bytes) s += String.fromCharCode(b);
    return kind + btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }
  const room = /^#[a-z0-9]{3,5}$/i.test(location.hash) ? location.hash.slice(1).toLowerCase() : '';
  const root = new URL(page === 'home' ? './' : '../', location.href), playUrl = new URL('play/', root);

  /* ----- 창 하나 ----- */
  const css = `#homeBox{position:fixed;inset:0;z-index:60;display:flex;align-items:flex-end;justify-content:center;background:#050c10b8;color:#f7ead2;font-size:16px;line-height:1.5;word-break:keep-all;text-align:left;-webkit-user-select:none;user-select:none}
#homeBox *{box-sizing:border-box}#homeBox>div{position:relative;width:min(560px,100%);max-height:100%;overflow-y:auto;overscroll-behavior:contain;touch-action:pan-y;background:#13242b;border-top:2px solid #ffd57e;padding:22px max(20px,env(safe-area-inset-right)) calc(18px + env(safe-area-inset-bottom)) max(20px,env(safe-area-inset-left))}
#homeBox h2{margin:0 52px 0 0;font-size:22px;line-height:1.35;color:#fff3d6;font-family:"Forest Batang","Gowun Batang",serif;font-weight:700}#homeBox p{margin:6px 0 0}#homeBox .sub{color:#c8d6d2;max-width:none}
#homeBox ol{list-style:none;margin:16px 0 0;padding:0;display:grid;gap:14px}#homeBox li{display:grid;grid-template-columns:132px minmax(0,1fr);gap:14px;align-items:center}#homeBox li b{color:#ffd57e;font-weight:700}
#homeBox .pic{height:92px;border-radius:8px;background:#e9edf2;color:#1b2430;font-size:11px;line-height:1.2;padding:6px 8px;display:flex;flex-direction:column;justify-content:center;gap:4px;overflow:hidden}
#homeBox .pic i{font-style:normal;display:flex;align-items:center;gap:5px;min-height:22px;padding:0 7px;border-radius:7px;background:#fff;white-space:nowrap}#homeBox .pic .bar{display:flex;gap:5px;align-items:center}#homeBox .pic .bar i{flex:1 1 auto;color:#66717f;font-size:10px}#homeBox .pic .bar .hit{flex:0 0 28px;min-height:28px;justify-content:center;padding:0;border-radius:14px}
#homeBox .pic .dim{color:#a7b0bb}#homeBox .pic .hit{background:#ffd57e;color:#2a120a;font-weight:700;box-shadow:0 0 0 2px #c0561d}#homeBox .pic svg{flex:none}#homeBox .pic img{width:22px;height:22px;border-radius:5px;flex:none}#homeBox .pic .top{align-self:flex-end}#homeBox .pic .on{margin-left:auto;width:24px;height:14px;border-radius:7px;background:#34a853;flex:none}
#homeBox button{font:inherit;cursor:pointer;min-height:48px;border-radius:4px;border:1px solid #ffd57e;background:none;color:#ffe6ae;padding:0 18px}#homeBox button.main{background:#ffd57e;color:#2a120a;font-weight:700}#homeBox .x{position:absolute;top:12px;right:12px;width:48px;padding:0;border:0;font-size:26px;line-height:1;color:#f7ead2}
#homeBox .row2{display:flex;flex-wrap:wrap;gap:10px;margin-top:16px}#homeBox .row2 button{flex:1 1 180px}#homeBox .plain{border-color:#57706f;color:#d5e2dd}#homeBox .copy{margin-top:14px;padding:12px 14px;border-left:3px solid #ffd57e;background:#ffffff0d}#homeBox .copy button{margin-top:10px;width:100%}
#homeBox input{width:100%;height:48px;margin-top:12px;border:1px solid #57706f;border-radius:4px;background:#0a171c;color:inherit;font:inherit;font-size:16px;padding:0 12px;-webkit-user-select:text;user-select:text}#homeBox [role=status]{min-height:0;color:#ffd57e}#homeBox [hidden]{display:none!important}
@media(orientation:landscape) and (max-height:500px){#homeBox{align-items:stretch}#homeBox>div{width:min(860px,100%);border-top:0;padding-top:14px}#homeBox h2{font-size:19px}#homeBox ol{grid-template-columns:repeat(3,minmax(0,1fr));margin-top:10px}#homeBox li{display:block;font-size:14px}#homeBox .pic{margin-bottom:6px}#homeBox .copy{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:4px 14px;align-items:center;margin-top:10px;padding:8px 12px;font-size:14px}#homeBox .copy p{margin:0}#homeBox .copy button{margin:0;width:auto}#homeBox .row2{margin-top:10px}#homeBox button{min-height:44px}}
#homeB{left:var(--el,12px);top:calc(var(--edge,12px) + var(--st,0px));font-size:14px;color:#ffe7a6}#opening #homeB{border:1px solid #fbe7c047;background:#0b151980}
#opening #bringB{top:69%;left:50%;transform:translate(-50%,-50%);flex-direction:column;gap:3px;height:auto;max-width:calc(100vw - 32px);padding:9px 26px 10px;border-radius:6px;border:1px solid var(--gold,#ffe2a0);background:var(--pane,#062630e6);color:#f3dca6}#bringB b{font-size:17px;line-height:1.3}#bringB span{font-size:14px;line-height:1.3;color:var(--mist,#a9ecd9)}#opening:has(#cont:not([hidden])) #bringB{display:none}
#opening #homeN{left:var(--el,12px);bottom:calc(var(--edge,12px) + var(--sb,0px)*.6 + 50px);flex-direction:column;align-items:flex-start;gap:3px;width:max-content;max-width:min(330px,calc(50% - 128px - var(--el,12px)));height:auto;padding:10px 40px 10px 14px;border-radius:6px;border:1px solid var(--gold,#ffe2a0);background:var(--pane,#062630e6);color:#fff3d6;text-align:left;white-space:normal;word-break:keep-all;text-wrap:balance;line-height:1.35}
#homeN b{font-size:16px}#homeN span{font-size:14px;color:var(--mist,#a9ecd9)}#homeN i{font-style:normal;font-size:14px;color:#ffe3a3;text-decoration:underline;text-underline-offset:3px}#homeN em{display:block;position:absolute;top:0;right:0;width:40px;height:40px;font:22px/40px sans-serif;text-align:center;color:#d5e2dd}#opening #cover:has(#noSave:not([hidden])) #homeN{bottom:calc(var(--edge,12px) + 74px)}
@media(max-height:500px){#opening #homeN{padding:7px 32px 7px 11px;gap:2px;line-height:1.3}#homeN b{font-size:14px}#homeN span,#homeN i{font-size:13px}#homeN em{width:34px;height:34px;line-height:34px}}
@media(max-height:500px){#opening #bringB{top:64%;padding:5px 20px 6px}#opening #homeB{font-size:13px}}`;
  let box = null, back = null;
  const make = (tag, props = {}, ...kids) => { const e = Object.assign(D.createElement(tag), props); e.append(...kids); return e; };
  const button = (text, fn, cls = '') => make('button', {type: 'button', textContent: text, className: cls, onclick: fn});
  const shut = () => { box?.remove(); box = null; back?.focus?.({preventScroll: true}); back = null; };
  function sheet(title, sub, ...kids) {
    if (!$('homeCss')) D.head.append(make('style', {id: 'homeCss', textContent: css}));
    const from = box ? back : D.activeElement; if (box) shut(); back = from;
    const x = button('×', shut, 'x'); x.setAttribute('aria-label', '닫기');
    const inner = make('div', {}, x, make('h2', {id: 'homeT', textContent: title}));
    if (sub) inner.append(make('p', {className: 'sub', textContent: sub}));
    inner.append(...kids.filter(Boolean));
    box = make('div', {id: 'homeBox'}, inner); box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-labelledby', 'homeT');
    box.onclick = e => { if (e.target === box) shut(); };
    box.onkeydown = e => { e.stopPropagation(); if (e.key === 'Escape') shut(); }; // 뒤의 게임이 키를 받지 않게
    D.body.append(box); x.focus({preventScroll: true});
  }
  async function copy(text, b, done) {
    const was = b.textContent;
    try { await navigator.clipboard.writeText(text); b.textContent = done; }
    catch { const i = make('input', {value: text, readOnly: true}); i.setAttribute('aria-label', '복사할 글자'); b.after(i); i.select(); b.textContent = '아래 글자를 길게 눌러 복사하세요'; }
    return was;
  }

  /* ----- 그림 안내 ----- */
  const svg = d => `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;
  const SHARE = svg('M12 15V3M8 6.500L12 2.500L16 6.500M8 10H5V21H19V10H16'), PLUS = svg('M4 4H20V20H4ZM12 8V16M8 12H16'), DOTS = svg('M5 12H5.010M12 12H12.010M19 12H19.010'), DOTV = svg('M12 5V5.010M12 12V12.010M12 19V19.010');
  const icon = `<img src="${new URL('assets/icon-192.png', root).href}" alt="">`;
  const addr = 'emberforest…', list = `<div class="pic"><i class="dim">책갈피 추가</i><i class="hit">${PLUS}홈 화면에 추가</i></div>`;
  const step = (pic, text) => { const li = make('li'); li.innerHTML = pic + `<p>${text}</p>`; li.firstElementChild.setAttribute('aria-hidden', 'true'); return li; };
  function steps(show) {
    const safari = ios && /Version\/(\d+)/.test(UA) && !/CriOS|FxiOS|EdgiOS|OPiOS|OPT\/|Whale|DuckDuckGo/.test(UA) ? +/Version\/(\d+)/.exec(UA)[1] : 0;
    const add = step(`<div class="pic"><i>${icon}엠버포레스트</i><i>웹 앱으로 열기<span class="on"></span></i><i class="hit top">추가</i></div>`, `<b>추가</b>를 누르세요. '웹 앱으로 열기'가 보이면 켜 두세요.`);
    const pick = step(list, `목록을 내려 <b>홈 화면에 추가</b>를 누르세요. 안 보이면 '더 보기'를 먼저 누르세요.`);
    if (show ? show === 'android' : !ios) return [
      step(`<div class="pic"><div class="bar"><i>${addr}</i><i class="hit">${DOTV}</i></div></div>`, `브라우저의 <b>메뉴</b>를 누르세요.`),
      step(`<div class="pic"><i class="dim">새 탭</i><i class="hit">${PLUS}홈 화면에 추가</i></div>`, `<b>홈 화면에 추가</b>나 <b>앱 설치</b>를 누르세요.`),
      step(`<div class="pic"><i>${icon}엠버포레스트</i><i class="hit top">설치</i></div>`, `<b>설치</b>를 누르세요.`)];
    if (pad && !show) return [step(`<div class="pic"><div class="bar"><i>${addr}</i><i class="hit">${SHARE}</i></div></div>`, `화면 위쪽의 <b>공유</b> 버튼을 누르세요.`), pick, add];
    if (show || safari >= 26) return [step(`<div class="pic"><div class="bar"><i>${addr}</i><i class="hit">${DOTS}</i></div><i class="hit">${SHARE}공유</i></div>`, `주소창의 <b>메뉴</b> 버튼을 누르고 <b>공유</b>를 누르세요. 공유 버튼이 바로 보이면 그것을 누르세요.`), pick, add];
    if (safari) return [step(`<div class="pic"><i class="dim">${addr}</i><div class="bar"><i></i><i class="hit">${SHARE}</i><i></i></div></div>`, `화면 아래 가운데의 <b>공유</b> 버튼을 누르세요.`), pick, add];
    return [step(`<div class="pic"><div class="bar"><i>${addr}</i><i class="hit">${SHARE}</i></div></div>`, `주소창 옆이나 메뉴의 <b>공유</b>를 누르세요. 없으면 사파리로 열어 주세요.`), pick, add];
  }
  // show: 다른 기기에서 순서만 볼 때(게임 안내 쪽의 단추)
  function guide(show, sorry) {
    const ol = make('ol', {}, ...steps(show)); let carry = null;
    if (ios && !inside && show !== 'android') {
      write('dbs_app', '1');
      if (played()) {
        let s = ''; const b = button('하던 기록 복사', async () => { await copy(s, b, '복사했습니다. 앱을 처음 열 때 붙여넣으세요'); }, 'main');
        b.disabled = true; code().then(c => { s = playUrl.href + '#save.' + c; b.disabled = false; });
        carry = make('div', {className: 'copy'}, make('p', {textContent: '홈 화면 앱은 기록을 따로 저장합니다. 먼저 하던 기록을 복사해 두세요.'}), b);
      }
    }
    const hide = game && !read('dbs_noapp') ? button('게임에서 이 버튼 숨기기', () => { write('dbs_noapp', '1'); shut(); refresh(); }, 'plain') : null;
    sheet('홈 화면에 추가해 전체 화면으로 하기', '아이콘으로 열면 주소창이 사라집니다.' + (sorry ? ' 아직 개발 중이라 직접 추가해 주셔야 하는 점 양해 부탁드립니다.' : ''), carry, ol, make('div', {className: 'row2'}, ...[hide, button('닫기', shut, 'plain')].filter(Boolean)));
  }

  /* ----- 설치 단추 ----- */
  let ask = null, got = false;
  // 크롬은 30초쯤 둘러본 뒤에야 설치 창을 허락한다. 그 전에 누르면 메뉴로 설치하는 길을 알려 준다
  const can = () => !app && !inside && !got && (!!ask || ios || android);
  async function install() {
    if (!ask) { guide(undefined, !game); return; }
    const e = ask; ask = null;
    try { await e.prompt(); await e.userChoice; } catch { guide(); }
    refresh();
  }
  window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); ask = e; refresh(); });
  window.addEventListener('appinstalled', () => { got = true; ask = null; if (box) shut(); refresh(); });
  navigator.getInstalledRelatedApps?.().then(L => { if (L.some(a => a.platform === 'webapp')) { got = true; refresh(); } }).catch(() => {});

  /* ----- 다른 앱 안에서 열렸을 때 ----- */
  async function leave(withSave) {
    const u = new URL(withSave ? playUrl : location.href); if (!withSave && window.forestFriendCode) u.hash = 'friend.' + window.forestFriendCode; if (withSave) u.hash = 'save.' + await code();
    let to = '';
    if (kakao) to = 'kakaotalk://web/openExternal?url=' + encodeURIComponent(u.href);
    else if (inside === '라인') { u.searchParams.set('openExternalBrowser', '1'); to = u.href; }
    else if (android) to = 'intent://' + u.href.replace(/^https?:\/\//, '') + '#Intent;scheme=https;action=android.intent.action.VIEW;category=android.intent.category.BROWSABLE;end';
    else if (!/인스타그램|페이스북|스레드/.test(inside)) to = u.href.replace(/^https/, 'x-safari-https');
    // 넘어갔으면 이 화면은 한 번 가려진다. 그대로 보이면 직접 여는 길을 알려 준다
    let gone = false; for (const [t, k] of [[D, 'visibilitychange'], [window, 'pagehide'], [window, 'blur']]) t.addEventListener(k, () => { gone = true; }, {once: true});
    if (to) location.href = to;
    setTimeout(() => { if (!gone && !D.hidden) stuck(u.href); }, to ? 2200 : 0);
  }
  function stuck(href) {
    const b = button('주소 복사', () => copy(href, b, '복사했습니다'), 'main');
    sheet((ios ? '사파리' : '크롬') + '로 직접 열기', `이 화면의 메뉴(⋯ 또는 ⋮)에서 '다른 브라우저로 열기'를 누르세요. 없으면 주소를 복사해 ${ios ? '사파리' : '크롬'}에 붙여넣으세요.`, make('div', {className: 'row2'}, b, button(game ? '여기서 하기' : '닫기', shut, 'plain')));
  }
  function outside() {
    write('dbs_in', '1', 'sessionStorage');
    const had = played(), kids = [];
    if (room || !had || window.forestFriendCode) kids.push(button('브라우저로 열기', () => leave(false), 'main'));
    if (had) kids.push(button('하던 기록 가지고 열기', () => leave(true), room ? '' : 'main'));
    kids.push(button('여기서 하기', shut, 'plain'));
    sheet(inside + ' 안에서 열려 있습니다', '사파리나 크롬으로 열면 화면을 넓게 쓰고 홈 화면에도 설치할 수 있습니다. 기록은 여기와 따로 저장됩니다.' + (room && ios ? ` 홈 화면에 엠버포레스트가 있으면 앱에서 방 코드 ${room}를 넣어도 됩니다.` : ''), make('div', {className: 'row2'}, ...kids));
  }

  /* ----- 아이폰: 홈 화면 앱에서 기록 받기, 사파리로 온 초대 ----- */
  async function take(text, say) {
    const q = typeof text === 'string' && text.length < 40000 ? await readCarry(text.trim()) : null;
    if (!q) { say?.('엠버포레스트 기록이 아닙니다. 사파리에서 다시 복사해 주세요.'); return false; }
    shut(); if (played()) askCarry(q); else putAll(q, null); return true;
  }
  function bring() {
    const note = make('p'); note.setAttribute('role', 'status');
    const i = make('input', {placeholder: '복사한 기록 붙여넣기', autocomplete: 'off'}); i.dataset.paste = ''; i.setAttribute('aria-label', '복사한 기록'); i.oninput = () => { if (i.value.length > 20) take(i.value, s => { note.textContent = s; }); };
    sheet('사파리 기록 가져오기', "사파리에서 엠버포레스트를 열고 '홈 화면에 설치'와 '하던 기록 복사'를 차례로 누른 뒤 여기로 돌아오세요.", make('div', {className: 'row2'}, button('붙여넣기', () => paste(s => { note.textContent = s; }), 'main')), i, note);
  }
  async function paste(say) {
    let text = ''; try { text = await navigator.clipboard.readText(); } catch {}
    if (!text) { if (say) say('붙여넣을 기록이 없습니다. 아래 칸을 길게 눌러 붙여넣어 보세요.'); else bring(); return; }
    if (!await take(text, say) && !say) bring();
  }
  function invited() {
    const b = button('방 코드 복사', () => copy(room, b, '복사했습니다. 홈 화면의 엠버포레스트를 여세요'), 'main');
    sheet('방 코드 ' + room, "홈 화면의 엠버포레스트에서 하려면, 앱을 열고 '게임 시작'을 누른 뒤 방 코드를 넣으세요. 여기서 하면 사파리에 저장된 기록으로 참여합니다.", make('div', {className: 'row2'}, b, button('여기서 하기', shut, 'plain')));
  }

  /* ----- 화면에 놓기 ----- */
  function refresh() {
    if (game) {
      const b = $('homeB'), n = $('homeN'); if (!b) return;
      // 안내를 닫기 전에는 안내 하나만, 닫은 뒤에는 작은 단추만 둔다
      const off = !!read('dbs_noapp'), closed = !!read('dbs_notip');
      n.hidden = off || closed || !(can() || got && !app && !inside); b.hidden = off || !closed || !can();
      const phone = ios || android, [why, how] = got ? [(phone ? '홈 화면' : '컴퓨터') + '에 설치한 엠버포레스트로 열면 더 쾌적합니다.', '확인']
        : phone ? ['홈 화면에 추가해 웹앱으로 열면 더 넓고 쾌적합니다.', ask ? '웹앱 설치하기' : '추가하는 방법 보기'] : ['웹앱으로 설치하면 더 넓고 쾌적합니다.', '웹앱 설치하기'];
      n.children[1].textContent = why; n.children[2].textContent = how;
      return;
    }
    const row = $('appRow'); if (!row) return;
    row.hidden = !(can() || inside);
    if (inside) { $('appText').textContent = `${inside} 안에서 열려 있어요. 전체 화면으로 하려면 먼저 브라우저로 열어 주세요.`; $('appButton').textContent = '브라우저로 열기'; }
    else if (!ios && !android) { $('appText').textContent = '앱처럼 따로 열 수 있어요.'; $('appButton').textContent = '설치'; }
    else $('appButton').textContent = ask ? '설치' : '방법 보기';
  }
  if (app) D.documentElement.classList.add('inApp');
  if (game) {
    if (!$('homeCss')) D.head.append(make('style', {id: 'homeCss', textContent: css}));
    $('cover').append(make('button', {id: 'homeB', type: 'button', textContent: '홈 화면에 설치', hidden: true, onclick: () => install()}));
    // 웹 브라우저로 하고 있다는 안내. 창으로 막지 않고 타이틀의 왼쪽 아래 빈자리에 둔다. ×를 누르면 다시 나오지 않는다
    const quit = () => { write('dbs_notip', '1'); refresh(); };
    const close = make('em', {textContent: '×', onclick: e => { e.stopPropagation(); quit(); }}); close.setAttribute('role', 'button'); close.setAttribute('aria-label', '안내 닫기');
    $('cover').append(make('button', {id: 'homeN', type: 'button', hidden: true, onclick: () => got ? quit() : install()}, make('b', {textContent: '웹 브라우저로 플레이 중입니다'}), make('span'), make('i'), close));
    if (app && ios && !played() && typeof readCarry === 'function') {
      const b = make('button', {id: 'bringB', type: 'button', onclick: () => paste()}); b.append(make('b', {textContent: '사파리 기록 가져오기'}), make('span', {textContent: '복사해 둔 기록을 붙여넣습니다'})); $('cover').append(b);
    }
    if (inside && !read('dbs_in', 'sessionStorage') && !/^#save\./.test(location.hash)) outside();
    else if (ios && !app && !inside && room && read('dbs_app') && !read('dbs_in', 'sessionStorage')) { write('dbs_in', '1', 'sessionStorage'); invited(); }
  } else if ($('appButton')) $('appButton').onclick = () => inside ? leave(played()) : install();
  // 지금 쓰는 휴대폰의 단추면 그 브라우저에 맞는 순서를, 아니면 대표 순서를 보여 준다
  for (const b of D.querySelectorAll('[data-app]')) b.onclick = () => guide((b.dataset.app === 'android' ? android : ios) ? undefined : b.dataset.app);
  if (android && $('wayAndroid')) $('wayIphone').before($('wayAndroid'));
  refresh();
})();
