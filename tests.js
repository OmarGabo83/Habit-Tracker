'use strict';
/* Thabat tests: node tests.js — pure logic + sanitize/merge/demo + DOM-stub smoke. */
const assert = require('assert');
const m = require('./app.js');
let passed = 0, failed = 0;
function test(name, fn) {
  try { fn(); passed++; console.log('ok -', name); }
  catch (e) { failed++; console.log('FAIL -', name, '::', e.message); }
}
let seq = 0; const idGen = () => 'id' + (++seq);
const TODAY = '2026-12-27'; // Sunday
function habit(over) {
  return Object.assign({ id: 'h1', name: 'H', icon: '🎯', color: '#8B5CF6', type: 'check',
    target: 1, unit: '', schedule: { kind: 'daily', days: [0,1,2,3,4,5,6], perWeek: 3 },
    reminder: '', archived: false, source: 'user', createdAt: '2026-11-01',
    anchorHabitId: '', anchorText: '', routineId: '' }, over || {});
}

/* regressions: streak/strength */
test('streak pending today does not break', () => {
  const e = { h1: { '2026-12-25': 1, '2026-12-26': 1 } };
  assert.strictEqual(m.currentStreak(habit(), e, TODAY), 2);
});
test('strength decays gently, never zero after long run + 1 miss', () => {
  const e = { h1: {} };
  for (let i = 1; i <= 30; i++) e.h1[m.addDaysISO(TODAY, -i - 1)] = 1; // miss yesterday only
  const s = m.habitStrength(habit({ createdAt: m.addDaysISO(TODAY, -31) }), e, TODAY);
  assert.ok(s > 0.75 && s < 1, 'strength ' + s);
});
test('perWeek streak in weeks', () => {
  const h = habit({ schedule: { kind: 'perWeek', days: [0,1,2,3,4,5,6], perWeek: 2 } });
  const e = { h1: { '2026-12-14': 1, '2026-12-16': 1, '2026-12-21': 1, '2026-12-23': 1 } };
  assert.strictEqual(m.currentStreak(h, e, TODAY), 2);
});

/* templates */
test('template pack creates habits+routine+anchors', () => {
  const st = m.defaultState();
  const r = m.applyTemplatePack(st, 'prayer', 'ar', TODAY, idGen);
  assert.strictEqual(r.added, 3); assert.strictEqual(st.habits.length, 3);
  assert.strictEqual(st.routines.length, 1);
  assert.strictEqual(st.routines[0].habitIds.length, 3);
  const quran = st.habits.find((h) => h.name === 'قراءة قرآن');
  const fajr = st.habits.find((h) => h.name === 'صلاة الفجر');
  assert.strictEqual(quran.anchorHabitId, fajr.id);
  assert.strictEqual(quran.routineId, st.routines[0].id);
});
test('template pack twice does not duplicate', () => {
  const st = m.defaultState();
  m.applyTemplatePack(st, 'fitness', 'ar', TODAY, idGen);
  const r2 = m.applyTemplatePack(st, 'fitness', 'ar', TODAY, idGen);
  assert.strictEqual(r2.added, 0); assert.strictEqual(r2.skipped, 3);
  assert.strictEqual(st.habits.length, 3); assert.strictEqual(st.routines.length, 1);
  assert.strictEqual(st.routines[0].habitIds.length, 3);
});
test('all 5 packs valid + sanitize round-trip', () => {
  const st = m.defaultState();
  for (const p of m.TEMPLATE_PACKS) m.applyTemplatePack(st, p.id, 'ar', TODAY, idGen);
  const clean = m.sanitizeState(JSON.parse(JSON.stringify(st)));
  assert.strictEqual(clean.habits.length, st.habits.length);
  assert.strictEqual(clean.routines.length, 5);
  for (const h of clean.habits) assert.ok(h.routineId, h.name + ' keeps routine');
});

/* routines */
test('routineGroups order + chain', () => {
  const st = m.defaultState();
  m.applyTemplatePack(st, 'prayer', 'ar', TODAY, idGen);
  const fajr = st.habits[0];
  st.entries[fajr.id] = { [TODAY]: 1 };
  const g = m.routineGroups(st, TODAY);
  assert.strictEqual(g.length, 1); assert.strictEqual(g[0].done, 1);
  assert.strictEqual(g[0].total, 3); assert.strictEqual(g[0].chainComplete, false);
  assert.deepStrictEqual(g[0].habits.map((h) => h.id), st.routines[0].habitIds);
});
test('moveInRoutine bounds', () => {
  const st = m.defaultState();
  m.applyTemplatePack(st, 'prayer', 'ar', TODAY, idGen);
  const r = st.routines[0];
  assert.strictEqual(m.moveInRoutine(st, r.id, r.habitIds[0], -1), false);
  assert.strictEqual(m.moveInRoutine(st, r.id, r.habitIds[0], 1), true);
  assert.strictEqual(m.moveInRoutine(st, 'nope', 'x', 1), false);
});
test('archived habit excluded from routineGroups', () => {
  const st = m.defaultState();
  m.applyTemplatePack(st, 'prayer', 'ar', TODAY, idGen);
  st.habits[0].archived = true;
  const g = m.routineGroups(st, TODAY);
  assert.strictEqual(g[0].total, 2);
});

/* challenges */
test('challenge encode/decode round-trip incl Arabic', () => {
  const h = habit({ name: 'قراءة', type: 'minutes', target: 20 });
  const code = m.encodeChallenge({ name: 'تحدي القراءة', days: 21 }, h);
  const d = m.decodeChallenge(code);
  assert.strictEqual(d.name, 'تحدي القراءة'); assert.strictEqual(d.days, 21);
  assert.strictEqual(d.habit.name, 'قراءة'); assert.strictEqual(d.habit.target, 20);
});
test('decodeChallenge rejects garbage', () => {
  assert.strictEqual(m.decodeChallenge('!!!'), null);
  assert.strictEqual(m.decodeChallenge('aGVsbG8'), null);
});
test('challengeProgress pace', () => {
  const h = habit();
  const ch = { name: 'C', days: 7, habitId: 'h1', startDate: '2026-12-21' };
  const e = { h1: { '2026-12-21': 1, '2026-12-22': 1, '2026-12-23': 1, '2026-12-24': 1,
    '2026-12-25': 1, '2026-12-26': 1, '2026-12-27': 1 } };
  const p = m.challengeProgress(ch, h, e, TODAY);
  assert.strictEqual(p.done, 7); assert.strictEqual(p.complete, true); assert.strictEqual(p.daysLeft, 0);
  const p2 = m.challengeProgress(ch, h, { h1: { '2026-12-21': 1 } }, TODAY);
  assert.strictEqual(p2.pace, 'behind');
  const p3 = m.challengeProgress({ name: 'C', days: 21, habitId: 'h1', startDate: TODAY }, h,
    { h1: { [TODAY]: 1 } }, TODAY);
  assert.strictEqual(p3.elapsed, 1); assert.strictEqual(p3.pace, 'on');
});

/* insights */
test('insights best/worst weekday + trend + miss pattern', () => {
  const st = m.defaultState();
  const h = habit({ createdAt: '2026-09-01' }); st.habits = [h]; st.entries = { h1: {} };
  for (let i = 1; i <= 84; i++) {
    const iso = m.addDaysISO(TODAY, -i);
    if (m.dayOfWeek(iso) === 6) continue; // always miss Saturday
    if (i > 7 && m.dayOfWeek(iso) === 3) continue; // Wednesdays missed in older period
    st.entries.h1[iso] = 1;
  }
  const ins = m.computeInsights(st, TODAY);
  assert.ok(ins.enough);
  assert.strictEqual(ins.worstWeekday.day, 6);
  assert.ok(ins.bestWeekday.rate > 0.9);
  assert.ok(ins.trend.last > ins.trend.prev, 'trend improving');
  assert.ok(ins.afterOneMiss > 0.8, 'bounce back after 1 miss: ' + ins.afterOneMiss);
});
test('insights thin data not enough; demo excluded', () => {
  const st = m.defaultState();
  st.habits = [habit({ source: 'demo', createdAt: '2026-09-01' })];
  st.entries = { h1: { '2026-12-26': 1 } };
  const ins = m.computeInsights(st, TODAY);
  assert.strictEqual(ins.enough, false); assert.strictEqual(ins.observations, 0);
});
test('insights best time bucket from checkedAt', () => {
  const st = m.defaultState();
  const h = habit({ createdAt: '2026-09-01' }); st.habits = [h];
  st.entries = { h1: {} }; st.checkedAt = { h1: {} };
  for (let i = 1; i <= 20; i++) {
    const iso = m.addDaysISO(TODAY, -i);
    st.entries.h1[iso] = 1;
    const d = new Date(iso + 'T07:30:00'); st.checkedAt.h1[iso] = d.getTime();
  }
  assert.strictEqual(m.computeInsights(st, TODAY).bestTimeBucket, 'morning');
});

/* focus */
test('focus state machine full cycle logs minutes', () => {
  let f = m.createFocus(1, 1);
  f = m.focusTransition(f, 'start');
  assert.strictEqual(f.phase, 'focus'); assert.strictEqual(f.running, true);
  for (let i = 0; i < 60; i++) f = m.focusTransition(f, 'tick');
  assert.strictEqual(f.phase, 'break'); assert.strictEqual(f.loggedMin, 1);
  for (let i = 0; i < 60; i++) f = m.focusTransition(f, 'tick');
  assert.strictEqual(f.phase, 'done'); assert.strictEqual(f.running, false);
});
test('focus pause blocks tick; finish-early logs elapsed whole minutes', () => {
  let f = m.focusTransition(m.createFocus(25, 5), 'start');
  f = m.focusTransition(f, 'pause');
  const before = f.remainingSec;
  f = m.focusTransition(f, 'tick');
  assert.strictEqual(f.remainingSec, before);
  f = m.focusTransition(f, 'start');
  for (let i = 0; i < 130; i++) f = m.focusTransition(f, 'tick');
  f = m.focusTransition(f, 'finish-early');
  assert.strictEqual(f.loggedMin, 2); assert.strictEqual(f.phase, 'done');
});

/* deep links + notifications */
test('parseDeepLink', () => {
  assert.deepStrictEqual(m.parseDeepLink('?view=today&action=add-habit', ''),
    { view: 'today', action: 'add-habit', habitId: null, challengeCode: null });
  const d = m.parseDeepLink('?view=bogus&action=done&habit=h9', '#challenge=AbC_123-xyz');
  assert.strictEqual(d.view, null); assert.strictEqual(d.action, 'done');
  assert.strictEqual(d.habitId, 'h9'); assert.strictEqual(d.challengeCode, 'AbC_123-xyz');
  assert.deepStrictEqual(m.parseDeepLink('', ''),
    { view: null, action: null, habitId: null, challengeCode: null });
});
test('dueNotifications respects snooze/notified/done/archived', () => {
  const now = new Date(2026, 11, 27, 9, 0);
  const h = habit({ reminder: '08:00' });
  assert.strictEqual(m.dueNotifications([h], {}, now, {}, {}).length, 1);
  assert.strictEqual(m.dueNotifications([h], {}, now, { h1: now.getTime() + 60000 }, {}).length, 0);
  assert.strictEqual(m.dueNotifications([h], {}, now, {}, { 'h1:2026-12-27': true }).length, 0);
  assert.strictEqual(m.dueNotifications([h], { h1: { '2026-12-27': 1 } }, now, {}, {}).length, 0);
  assert.strictEqual(m.dueNotifications([habit({ reminder: '08:00', archived: true })], {}, now, {}, {}).length, 0);
  assert.strictEqual(m.dueNotifications([habit({ reminder: '10:00' })], {}, now, {}, {}).length, 0);
});

/* backward compat + demo strip + merge */
test('old state (v1 shape) loads with defaults', () => {
  const old = { settings: { lang: 'ar', theme: 'dark' },
    habits: [{ id: 'a', name: 'Old', icon: '📚', color: '#8B5CF6', type: 'check', target: 1,
      schedule: { kind: 'daily', days: [0,1,2,3,4,5,6], perWeek: 3 }, reminder: '',
      archived: false, source: 'user', createdAt: '2026-12-01' }],
    entries: { a: { '2026-12-26': 1 } } };
  const s = m.sanitizeState(old);
  assert.strictEqual(s.habits.length, 1);
  assert.deepStrictEqual(s.routines, []); assert.deepStrictEqual(s.challenges, []);
  assert.deepStrictEqual(s.checkedAt, {}); assert.strictEqual(s.habits[0].anchorHabitId, '');
});
test('sanitize drops bad anchor/routine/challenge refs', () => {
  const s = m.sanitizeState({ habits: [habit({ anchorHabitId: 'ghost', routineId: 'ghost' })],
    entries: {}, routines: [{ id: 'r1', name: 'R', icon: '🎯', habitIds: ['ghost', 'h1', 'h1'] }],
    challenges: [{ id: 'c1', name: 'C', days: 99, habitId: 'ghost', startDate: 'x' },
                 { id: 'c2', name: 'C2', days: 7, habitId: 'h1', startDate: '2026-12-20' }] });
  assert.strictEqual(s.habits[0].anchorHabitId, '');
  assert.deepStrictEqual(s.routines[0].habitIds, ['h1']);
  assert.strictEqual(s.habits[0].routineId, 'r1');
  assert.strictEqual(s.challenges.length, 1); assert.strictEqual(s.challenges[0].days, 7);
});
test('stripDemo removes demo from routines/challenges/checkedAt', () => {
  const st = m.defaultState();
  st.habits = [habit({ id: 'd1', source: 'demo' }), habit({ id: 'u1', anchorHabitId: 'd1' })];
  st.entries = { d1: { '2026-12-26': 1 }, u1: { '2026-12-26': 1 } };
  st.checkedAt = { d1: { '2026-12-26': 5 }, u1: { '2026-12-26': 6 } };
  st.routines = [{ id: 'r1', name: 'R', icon: '🎯', habitIds: ['d1', 'u1'] }];
  st.challenges = [{ id: 'c1', name: 'C', days: 7, habitId: 'd1', startDate: TODAY, source: 'user' }];
  const c = m.stripDemo(st);
  assert.strictEqual(c.habits.length, 1);
  assert.deepStrictEqual(c.routines[0].habitIds, ['u1']);
  assert.strictEqual(c.challenges.length, 0);
  assert.strictEqual(c.checkedAt.d1, undefined);
  assert.strictEqual(c.habits[0].anchorHabitId, '');
});
test('merge unions routines/challenges/checkedAt, cloud wins, demo stripped', () => {
  const local = m.defaultState();
  local.habits = [habit({ id: 'a', name: 'A' }), habit({ id: 'd', name: 'D', source: 'demo' })];
  local.entries = { a: { '2026-12-25': 1 } };
  local.checkedAt = { a: { '2026-12-25': 100 } };
  local.routines = [{ id: 'r1', name: 'Local R', icon: '🎯', habitIds: ['a'] }];
  local.challenges = [{ id: 'c1', name: 'Local C', days: 7, habitId: 'a', startDate: TODAY, source: 'user' }];
  const cloud = m.defaultState();
  cloud.habits = [habit({ id: 'a', name: 'A cloud' }), habit({ id: 'b', name: 'B' })];
  cloud.entries = { a: { '2026-12-26': 1 } };
  cloud.checkedAt = { a: { '2026-12-25': 200 } };
  cloud.routines = [{ id: 'r1', name: 'Cloud R', icon: '🎯', habitIds: ['b'] }];
  const merged = m.mergeStates(local, cloud);
  assert.strictEqual(merged.habits.length, 2);
  assert.strictEqual(merged.habits.find((h) => h.id === 'a').name, 'A cloud');
  assert.strictEqual(merged.checkedAt.a['2026-12-25'], 200);
  assert.strictEqual(merged.challenges.length, 1);
  assert.deepStrictEqual(merged.routines[0].habitIds.sort(), ['a', 'b']);
});
test('export/import round-trip keeps new fields', () => {
  const st = m.defaultState();
  m.applyTemplatePack(st, 'english', 'ar', TODAY, idGen);
  st.challenges = [{ id: 'c9', name: 'X', days: 30, habitId: st.habits[0].id, startDate: TODAY, source: 'user' }];
  const back = m.sanitizeState(JSON.parse(JSON.stringify(st)));
  assert.strictEqual(back.challenges.length, 1);
  assert.strictEqual(back.routines.length, 1);
  assert.ok(back.habits[1].anchorHabitId);
});

console.log('\nunit: ' + passed + ' passed, ' + failed + ' failed');
if (failed) process.exit(1);

/* DOM-stub smoke: load app.js in a vm with minimal browser stubs */
const fs = require('fs'), vm = require('vm');
function domContext(search, hash, seedState) {
  const els = {};
  const mkEl = () => ({ innerHTML: '', textContent: '', value: '', dataset: {},
    classList: { add() {}, remove() {}, toggle() {}, contains: () => false },
    style: {}, addEventListener() {}, querySelector: () => null,
    firstChild: { textContent: '' }, click() {}, focus() {}, select() {} });
  const store = { 'thabat.seen': '1' };
  if (seedState) store['thabat.guest'] = JSON.stringify(seedState);
  let clickHandler = null;
  const sandbox = {
    console, setInterval: () => 0, clearInterval() {}, setTimeout, clearTimeout,
    URL, URLSearchParams, TextEncoder, TextDecoder, btoa, atob, Blob: class {}, File: class {},
    localStorage: { getItem: (k) => (k in store ? store[k] : null),
      setItem: (k, v) => { store[k] = String(v); }, removeItem: (k) => { delete store[k]; } },
    navigator: { userAgent: 'test', maxTouchPoints: 0 },
    location: { search: search || '', hash: hash || '', pathname: '/Habit-Tracker/', origin: 'https://x', href: 'https://x/' },
    history: { replaceState() {} },
    document: { documentElement: { dataset: {} }, title: '',
      querySelector: (sel) => (els[sel] = els[sel] || mkEl()),
      querySelectorAll: () => [], createElement: () => mkEl(),
      addEventListener: (ev, fn) => { if (ev === 'click') clickHandler = fn; } },
    module: undefined
  };
  sandbox.window = sandbox;
  sandbox.window.addEventListener = () => {};
  sandbox.window.matchMedia = () => ({ matches: false });
  vm.createContext(sandbox);
  vm.runInContext(fs.readFileSync(__dirname + '/app.js', 'utf8'), sandbox);
  return { sandbox, els, store, click: (action, dataset) =>
    clickHandler({ target: { closest: () => ({ dataset: Object.assign({ action }, dataset || {}) }) } }) };
}
let domPassed = 0, domFailed = 0;
function dtest(name, fn) {
  try { fn(); domPassed++; console.log('ok - DOM', name); }
  catch (e) { domFailed++; console.log('FAIL - DOM', name, '::', e.message); }
}
dtest('empty state shows templates', () => {
  const c = domContext();
  assert.ok(c.els['#app'].innerHTML.includes('قوالب جاهزة'));
  assert.ok(c.els['#app'].innerHTML.includes('صلاة وقرآن'));
});
dtest('use-pack click adds habits, second click no dup', () => {
  const c = domContext();
  c.click('use-pack', { id: 'prayer' });
  let saved = JSON.parse(c.store['thabat.guest']);
  assert.strictEqual(saved.habits.length, 3);
  assert.ok(c.els['#app'].innerHTML.includes('روتين روحاني'));
  assert.ok(c.els['#app'].innerHTML.includes('التحديات'));
  c.click('use-pack', { id: 'prayer' });
  saved = JSON.parse(c.store['thabat.guest']);
  assert.strictEqual(saved.habits.length, 3);
});
dtest('deep link action=add-habit opens form with anchor/routine selects', () => {
  const c = domContext('?view=today&action=add-habit', '');
  assert.ok(c.els['#modal-root'].innerHTML.includes('hf-anchor'));
  assert.ok(c.els['#modal-root'].innerHTML.includes('hf-routine'));
});
dtest('challenge hash opens join prompt; XSS in challenge name escaped', () => {
  const code = m.encodeChallenge({ name: '<script>alert(1)</script>', days: 7 },
    { name: 'قراءة', icon: '📚', color: '#8B5CF6', type: 'minutes', target: 20, unit: '',
      schedule: { kind: 'daily', days: [0,1,2,3,4,5,6], perWeek: 3 } });
  const c = domContext('', '#challenge=' + code);
  const html = c.els['#modal-root'].innerHTML;
  assert.ok(html.includes('دعوة تحدي'));
  assert.ok(!html.includes('<script>alert'), 'must escape');
  assert.ok(html.includes('&lt;script&gt;'));
});
dtest('stats view shows insights card', () => {
  const st = m.defaultState();
  st.habits = [{ id: 'h1', name: 'قراءة', icon: '📚', color: '#8B5CF6', type: 'check', target: 1,
    unit: '', schedule: { kind: 'daily', days: [0,1,2,3,4,5,6], perWeek: 3 }, reminder: '',
    archived: false, source: 'user', createdAt: '2026-11-01' }];
  st.entries = { h1: {} };
  for (let i = 1; i <= 30; i++) st.entries.h1[m.addDaysISO(m.todayISO(), -i)] = 1;
  const c = domContext('?view=stats', '', st);
  assert.ok(c.els['#app'].innerHTML.includes('رؤى من بياناتك'));
});
dtest('more view shows notification status + widget note', () => {
  const c = domContext('?view=more', '');
  assert.ok(c.els['#app'].innerHTML.includes('حالة الإشعارات'));
  assert.ok(c.els['#app'].innerHTML.includes('ودجت أندرويد اختصار'));
});
console.log('\nDOM: ' + domPassed + ' passed, ' + domFailed + ' failed');
if (domFailed) process.exit(1);
