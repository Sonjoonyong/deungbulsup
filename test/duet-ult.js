'use strict';
// node test/duet-ult.js — 합동 궁극기의 시간, 버튼, 중복 발동을 여러 화면에서 확인해요.
const assert = require('node:assert/strict');
const stage = require('./stage');
const { rngOf } = require('./fast');

// OLD에 11.0의 pack/game.js 경로를 주면 두 버전이 섞인 방도 시험해요.
const oldJS = process.env.OLD && require('node:fs').readFileSync(process.env.OLD, 'utf8');
function run({ size, gap, responders = 1, delay = 50, tie = false, old = [] }) {
  const random = rngOf(11);
  // 회복 스킬이 없는 조합으로 고정합니다. 체력 비교에서는 인원과 지연 시간도 맞춥니다.
  const roles = ['guard', 'hunter', 'shade', 'stone', 'hunter', 'shade'];
  const clients = roles.slice(0, size).map((r, i) => {
    const w = stage({ code:old.includes(i)?oldJS:undefined, random, w: i ? 844 : 1280, h: i ? 390 : 720, touch: i > 0 });
    w.join({ r, name: 'P' + i, c: i });
    w.run("draw=drawTitle=warmTick=()=>{}; save.n.run=save.n.t_pro=1; NET.kind='test'; NET.put=()=>{}");
    return { w, read: w.run, hear: w.run('hear'), send: w.run('()=>JSON.stringify(mine(true))') };
  });
  // 합동 피해를 실제로 계산하는 화면은 하나뿐이어야 해요.
  for (const c of clients)
    c.read("const hitDuet=duet;window.ownsDuet=0;duet=(x,e,own)=>{if(own)window.ownsDuet++;hitDuet(x,e,own)}");
  // 25ms마다 게임을 진행하고 50ms마다 상태를 보냅니다. delay는 편도 지연입니다.
  const queue = [];
  let time = 0;
  function advance(ms) {
    const stop = time + ms;
    while (time < stop) {
      time += 25;
      while (queue.length && queue[0].at <= time) {
        const { from, data } = queue.shift();
        for (const c of clients) if (c !== from) c.hear(JSON.parse(data));
      }
      for (const c of clients) c.w.step(25);
      if (time % 50 === 0)
        for (const c of clients) queue.push({ at: time + delay, from: c, data: c.send() });
    }
  }
  advance(700);
  for (const c of clients) {
    c.read(`enterRoom([1,77,8,'boss',${size},0,0,0],true); me.inv=1e9; me.ult=100; TL.p[3]=${tie ? 55 : 0}`);
  }
  advance(4000);
  for (const c of clients) {
    assert.equal(c.read('R.d'), 8);
    assert.equal(c.read('partyN()'), size);
    assert.equal(c.read('duetSpan()'), tie ? 8 : 5);
    assert.equal(c.read('cnt("duet")'), 0);
  }
  const button = () => clients[1].read("$('a4').getAttribute('data-duet')");
  const before = button();
  assert.ok(clients[0].read('cast(me,4)'), '첫 궁극기를 사용할 수 없습니다.');
  advance(gap);
  const after = button();
  for (const c of clients) c.read('me.hp=40');
  // 같은 프레임에 응답합니다. 각 사람의 개인 궁극기는 정상적으로 나가야 합니다.
  for (let i = 1; i <= responders; i++)
    assert.ok(clients[i].read('cast(me,4)'), '이어 쓸 궁극기를 사용할 수 없습니다.');
  advance(1400);
  for (const c of clients) {
    if (c.w.errs.length) throw c.w.errs[0];
    assert.ok(c.read('R.d===8 && !R.clear'), '시험 도중 전투가 끝났습니다.');
  }
  return {
    owners: clients.reduce((n,c) => n+c.read('window.ownsDuet'), 0),
    count: clients.map(c => c.read('cnt("duet")')),
    hp: clients.map(c => c.read('me.hp')),
    fx: clients.map(c => c.read('fx.filter(q=>q.k==="dawn"&&q.d===2.2).length')),
    before, after, end:button()
  };
}

function test(params, expected) {
  const r = run(params);
  const counts = Array(params.size).fill(expected);
  assert.equal(r.owners, expected, '합동 피해를 계산한 화면 수');
  assert.deepEqual(r.count, counts, '합동 궁극기 횟수');
  assert.deepEqual(r.fx, counts, '연꽃 연출 횟수');
  assert.equal(r.before, null);
  if (expected) assert.match(r.after, /^합동 [1-8]$/);
  else assert.equal(r.after, null, '연결 시간 만료');
  assert.equal(r.end, null, '궁극기 사용 후 버튼 복원');
  return r;
}

for (const [gap, tie, expected] of [[4000,false,1],[6000,false,0],[6000,true,1],[9000,true,0]])
  test({ size:2, gap, tie }, expected);
for (const [size, delay] of [[3,50],[6,50],[6,200]]) {
  const base = { size, delay, gap:2000 };
  const one = test(base, 1);
  const two = test({ ...base, responders:2 }, 1);
  two.hp.forEach((hp,i) => assert.ok(Math.abs(hp-one.hp[i]) < .01, '동시 응답 시 중복 회복'));
}
console.log('합동 궁극기 10개 조건 통과');

if (oldJS) {
  for (const [size,old] of [[2,[0]],[2,[1]],[3,[0]],[3,[1]],[3,[2]],[3,[0,2]],[3,[1,2]]]) {
    const r = run({ size, old, gap:2000 });
    assert.equal(r.owners, 1);
    assert.deepEqual(r.count, Array(size).fill(1));
    assert.deepEqual(r.fx, Array(size).fill(1));
  }
  console.log('11.0 혼합 방 7개 조건 통과');
}
