'use strict';
/* ثبات | Thabat — habit tracker. Vanilla JS, no build step.
   Data: state.habits[] + state.entries {habitId: {'YYYY-MM-DD': value}}.
   Demo habits carry source:'demo' and are stripped from cloud sync/merge. */

const I18N = {
  ar: {
    appName: 'ثبات | Thabat', tagline: 'عاداتك يوم بيوم',
    today: 'اليوم', habits: 'العادات', stats: 'إحصائيات', more: 'المزيد',
    todayProgress: 'إنجاز اليوم', ofHabits: 'من عادات النهاردة',
    allDone: 'خلصت كل عادات النهاردة 🎉', keepGoing: 'كمّل، خطوة صغيرة كل يوم',
    noHabitsToday: 'مفيش عادات مجدولة النهاردة',
    emptyTitle: 'لسه مفيش عادات', emptyHint: 'ابدأ بعادة واحدة صغيرة تقدر تكررها كل يوم، أو جرّب البيانات التجريبية عشان تشوف التطبيق بيشتغل إزاي.',
    demo: 'جرّب بيانات تجريبية', demoBadge: 'تجريبي',
    removeDemo: '🧹 مسح البيانات التجريبية بس', demoRemoved: 'اتمسحت البيانات التجريبية، بياناتك زي ما هي ✅',
    addHabit: '➕ عادة جديدة', editHabit: 'تعديل العادة', newHabit: 'عادة جديدة',
    habitName: 'اسم العادة', habitNamePh: 'مثال: قراءة، رياضة، شرب مية',
    icon: 'الأيقونة', color: 'اللون', type: 'النوع',
    typeCheck: '✔️ نعم / لا', typeCount: '🔢 عدد', typeMinutes: '⏱️ دقائق',
    target: 'الهدف اليومي', unit: 'الوحدة', unitPh: 'مثال: كوباية، صفحة، مرة',
    schedule: 'الجدول', schedDaily: 'كل يوم', schedWeekdays: 'أيام معينة', schedPerWeek: 'مرات في الأسبوع',
    perWeek: 'عدد المرات أسبوعيًا', reminder: 'وقت التذكير (اختياري)',
    save: 'حفظ', cancel: 'إلغاء', del: 'حذف', edit: 'تعديل', archive: 'أرشفة', unarchive: 'إلغاء الأرشفة',
    archived: 'المؤرشفة', activeHabits: 'عاداتك النشطة',
    confirmDelete: 'متأكد إنك عايز تحذف العادة دي وكل سجلها؟', yesDelete: 'أيوه، احذف',
    streak: 'سلسلة', bestStreak: 'أفضل سلسلة', strength: 'قوة العادة', days: 'يوم', weeks: 'أسبوع',
    thisWeek: 'الأسبوع ده', last7: 'آخر ٧ أيام', last30: 'آخر ٣٠ يوم', consistency: 'الالتزام العام',
    bestHabit: 'أقوى عادة', weakestHabit: 'محتاجة اهتمام', totalCheckins: 'إجمالي التسجيلات',
    yearGrid: 'سجل السنة', noStats: 'سجّل أول عادة عشان تشوف إحصائياتك هنا.',
    dueReminders: '⏰ تذكيرات مستحقة', reminderAt: 'تذكير',
    enableNotif: 'فعّل إشعارات المتصفح', notifOn: 'الإشعارات مفعّلة ✅',
    notifHint: 'الإشعارات بتشتغل بس والتطبيق مفتوح أو مثبّت على الشاشة الرئيسية؛ المتصفح مش بيبعت تنبيهات والتطبيق مقفول تمامًا.',
    settings: 'الإعدادات', language: 'اللغة', theme: 'المظهر', dark: 'داكن', light: 'فاتح',
    account: 'الحساب والمزامنة', signedInAs: 'مسجل دخول بـ', guestMode: '👤 وضع الضيف: البيانات في متصفحك فقط',
    signOut: 'تسجيل الخروج', deleteCloud: 'مسح بيانات السحابة', deleteAccount: 'حذف الحساب نهائيًا',
    confirmDeleteCloud: 'هتمسح نسخة بياناتك من السحابة؟ بيانات الجهاز هتفضل.', confirmDeleteAccount: 'هتحذف حسابك وبيانات السحابة نهائيًا؟',
    syncSoon: 'المزامنة والحسابات هتتفعل بعد إعداد Firebase (شوف FIREBASE_SETUP.md). لحد وقتها التطبيق شغال بالكامل كضيف وبياناتك في متصفحك.',
    loginTitle: 'أهلًا بيك في ثبات', loginSub: 'سجّل دخولك عشان عاداتك تتزامن بين أجهزتك، أو كمّل كضيف وبياناتك هتفضل في متصفحك بس.',
    google: 'الدخول بـ Google', or: 'أو', email: 'البريد الإلكتروني', password: 'كلمة المرور',
    signIn: 'دخول', createAccount: 'إنشاء حساب', forgot: 'نسيت كلمة المرور؟', guest: 'كمّل كضيف',
    inAppBrowser: 'الدخول بـ Google لا يعمل داخل متصفح فيسبوك/إنستجرام. استخدم البريد وكلمة المرور هنا، أو افتح الرابط في متصفح عادي.',
    authError: 'حصلت مشكلة في تسجيل الدخول', resetSent: 'اتبعت رابط إعادة تعيين كلمة المرور لبريدك ✅',
    exportJson: 'تصدير نسخة احتياطية JSON', importJson: 'استيراد نسخة احتياطية', exportCsv: 'تصدير CSV',
    resetAll: 'مسح كل البيانات', confirmReset: 'هتمسح كل العادات والسجل من الجهاز ده؟',
    importOk: 'تم الاستيراد ✅', importBad: 'الملف غير صالح أو كبير جدًا.',
    privacy: 'الخصوصية', privacyText: 'بياناتك بتاعتك: كضيف بتفضل في متصفحك، ولو سجلت دخول بتتزامن لحسابك بس. مفيش تتبّع ولا إعلانات.',
    installTitle: '📲 ثبّت ثبات على موبايلك', installHint: 'ثبّته على الشاشة الرئيسية عشان تفتحه بسرعة ويشتغل أوفلاين.',
    installBtn: 'ثبّت التطبيق', apkBtn: '🤖 حمّل نسخة أندرويد (APK)', installDismiss: 'مش دلوقتي', installDone: 'اتثبّت ثبات ✅',
    installHelpTitle: 'إزاي تثبّت ثبات', copyLink: 'انسخ الرابط', linkCopied: 'اتنسخ الرابط ✅', copyFail: 'انسخ الرابط يدويًا من شريط العنوان',
    installIos: 'افتح الرابط في Safari\nدوس زرار المشاركة ⬆️\nاختار «إضافة إلى الشاشة الرئيسية»',
    installAndroid: 'افتح قائمة المتصفح ⋮\nاختار «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية»',
    installDesktop: 'دوس أيقونة التثبيت في شريط العنوان\nأو من قائمة المتصفح اختار «تثبيت ثبات»',
    installInApp: 'المتصفح ده جوه تطبيق تاني ومش بيدعم التثبيت.\nانسخ الرابط وافتحه في Chrome أو Safari وبعدين ثبّته.',
    saved: 'اتحفظ ✅', syncFail: 'تعذّرت المزامنة، بياناتك محفوظة على الجهاز وهتتزامن لما النت يرجع',
    minShort: 'دقيقة', timesWeek: 'مرات/أسبوع', daily: 'يوميًا',
    weekDaysShort: ['أحد', 'اتنين', 'تلات', 'أربع', 'خميس', 'جمعة', 'سبت'],
    strengthHint: 'قوة العادة بتزيد مع التكرار وبتنقص بهدوء لو فوت يوم — مش بتتصفر.',
    habitDetail: 'تفاصيل العادة', lastDays: 'آخر أيام (دوس للتسجيل أو الإلغاء)'
  },
  en: {
    appName: 'ثبات | Thabat', tagline: 'Your habits, day by day',
    today: 'Today', habits: 'Habits', stats: 'Stats', more: 'More',
    todayProgress: "Today's progress", ofHabits: "of today's habits",
    allDone: 'All of today\'s habits done 🎉', keepGoing: 'Keep going — one small step a day',
    noHabitsToday: 'No habits scheduled today',
    emptyTitle: 'No habits yet', emptyHint: 'Start with one small habit you can repeat daily, or load demo data to see how it works.',
    demo: 'Load demo data', demoBadge: 'demo',
    removeDemo: '🧹 Remove demo data only', demoRemoved: 'Demo data removed; your data is untouched ✅',
    addHabit: '➕ New habit', editHabit: 'Edit habit', newHabit: 'New habit',
    habitName: 'Habit name', habitNamePh: 'e.g. Reading, Exercise, Drink water',
    icon: 'Icon', color: 'Color', type: 'Type',
    typeCheck: '✔️ Yes / No', typeCount: '🔢 Count', typeMinutes: '⏱️ Minutes',
    target: 'Daily target', unit: 'Unit', unitPh: 'e.g. glasses, pages, times',
    schedule: 'Schedule', schedDaily: 'Every day', schedWeekdays: 'Specific days', schedPerWeek: 'Times per week',
    perWeek: 'Times per week', reminder: 'Reminder time (optional)',
    save: 'Save', cancel: 'Cancel', del: 'Delete', edit: 'Edit', archive: 'Archive', unarchive: 'Unarchive',
    archived: 'Archived', activeHabits: 'Your active habits',
    confirmDelete: 'Delete this habit and its whole history?', yesDelete: 'Yes, delete',
    streak: 'Streak', bestStreak: 'Best streak', strength: 'Habit strength', days: 'days', weeks: 'weeks',
    thisWeek: 'This week', last7: 'Last 7 days', last30: 'Last 30 days', consistency: 'Overall consistency',
    bestHabit: 'Strongest habit', weakestHabit: 'Needs attention', totalCheckins: 'Total check-ins',
    yearGrid: 'Year history', noStats: 'Check in your first habit to see stats here.',
    dueReminders: '⏰ Due reminders', reminderAt: 'Reminder',
    enableNotif: 'Enable browser notifications', notifOn: 'Notifications on ✅',
    notifHint: 'Notifications only fire while the app is open or installed; the browser cannot send them while the app is fully closed.',
    settings: 'Settings', language: 'Language', theme: 'Theme', dark: 'Dark', light: 'Light',
    account: 'Account & sync', signedInAs: 'Signed in as', guestMode: '👤 Guest mode: data stays in your browser',
    signOut: 'Sign out', deleteCloud: 'Delete cloud data', deleteAccount: 'Delete account permanently',
    confirmDeleteCloud: 'Delete your cloud copy? Device data stays.', confirmDeleteAccount: 'Delete your account and cloud data permanently?',
    syncSoon: 'Accounts/sync activate after Firebase setup (see FIREBASE_SETUP.md). Until then the app works fully as guest with data in your browser.',
    loginTitle: 'Welcome to Thabat', loginSub: 'Sign in to sync your habits across devices, or continue as guest and keep data in this browser only.',
    google: 'Continue with Google', or: 'or', email: 'Email', password: 'Password',
    signIn: 'Sign in', createAccount: 'Create account', forgot: 'Forgot password?', guest: 'Continue as guest',
    inAppBrowser: 'Google sign-in does not work inside the Facebook/Instagram browser. Use email and password here, or open the link in a regular browser.',
    authError: 'Sign-in problem', resetSent: 'Password reset link sent to your email ✅',
    exportJson: 'Export JSON backup', importJson: 'Import backup', exportCsv: 'Export CSV',
    resetAll: 'Erase all data', confirmReset: 'Erase all habits and history on this device?',
    importOk: 'Imported ✅', importBad: 'Invalid or oversized file.',
    privacy: 'Privacy', privacyText: 'Your data is yours: as guest it stays in your browser; signed in it syncs to your account only. No tracking, no ads.',
    installTitle: '📲 Install Thabat on your phone', installHint: 'Install it on your home screen for quick access and offline use.',
    installBtn: 'Install app', apkBtn: '🤖 Download Android app (APK)', installDismiss: 'Not now', installDone: 'Thabat installed ✅',
    installHelpTitle: 'How to install Thabat', copyLink: 'Copy link', linkCopied: 'Link copied ✅', copyFail: 'Copy the link manually from the address bar',
    installIos: 'Open the link in Safari\nTap the Share button ⬆️\nChoose "Add to Home Screen"',
    installAndroid: 'Open the browser menu ⋮\nChoose "Install app" or "Add to Home screen"',
    installDesktop: 'Click the install icon in the address bar\nOr choose "Install Thabat" from the browser menu',
    installInApp: 'This in-app browser cannot install apps.\nCopy the link, open it in Chrome or Safari, then install.',
    saved: 'Saved ✅', syncFail: 'Sync failed; data is saved on this device and will sync when back online',
    minShort: 'min', timesWeek: 'times/week', daily: 'Daily',
    weekDaysShort: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
    strengthHint: 'Strength grows with repetition and decays gently on a miss — it never resets to zero.',
    habitDetail: 'Habit details', lastDays: 'Recent days (tap to toggle)'
  }
};

const HABIT_ICONS = ['📚', '🏃', '💧', '🧘', '💪', '✍️', '🎯', '🌅', '🛏️', '🥗', '🚭', '💰', '🧠', '🎸', '🧹', '🙏'];
const HABIT_COLORS = ['#8B5CF6', '#F59E0B', '#2DD4BF', '#38BDF8', '#F472B6', '#A3E635', '#FB7185', '#FACC15'];

/* ---------- pure date / habit logic (unit-tested) ---------- */
function pad2(n) { return String(n).padStart(2, '0'); }
function dateISO(d) { return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate()); }
function todayISO(now) { return dateISO(now || new Date()); }
function parseISO(s) { const p = String(s).split('-').map(Number); return new Date(p[0], (p[1] || 1) - 1, p[2] || 1); }
function addDaysISO(s, n) { const d = parseISO(s); d.setDate(d.getDate() + n); return dateISO(d); }
function dayOfWeek(s) { return parseISO(s).getDay(); } // 0=Sunday
function weekStartISO(s) { return addDaysISO(s, -dayOfWeek(s)); } // weeks start Sunday

function isScheduled(habit, iso) {
  const sc = habit.schedule || { kind: 'daily' };
  if (sc.kind === 'weekdays') return (sc.days || []).includes(dayOfWeek(iso));
  return true; // daily and perWeek can be done any day
}
function targetOf(habit) { return habit.type === 'check' ? 1 : Math.max(1, Number(habit.target) || 1); }
function valueOn(entries, habitId, iso) {
  const m = entries && entries[habitId];
  const v = m ? Number(m[iso]) : 0;
  return isFinite(v) && v > 0 ? v : 0;
}
function ratioOn(habit, entries, iso) { return Math.min(1, valueOn(entries, habit.id, iso) / targetOf(habit)); }
function isDoneOn(habit, entries, iso) { return ratioOn(habit, entries, iso) >= 1; }

function doneInWeek(habit, entries, anyIsoInWeek) {
  const start = weekStartISO(anyIsoInWeek);
  let n = 0;
  for (let i = 0; i < 7; i++) if (isDoneOn(habit, entries, addDaysISO(start, i))) n++;
  return n;
}
function weekMet(habit, entries, anyIsoInWeek) {
  return doneInWeek(habit, entries, anyIsoInWeek) >= Math.max(1, Number(habit.schedule.perWeek) || 1);
}

/* Streak: consecutive scheduled days done. Today still pending does not break it.
   perWeek habits: consecutive weeks meeting the weekly target (current week pending ok). */
function currentStreak(habit, entries, today) {
  today = today || todayISO();
  if (habit.schedule && habit.schedule.kind === 'perWeek') {
    let streak = 0, cursor = today;
    if (!weekMet(habit, entries, cursor)) cursor = addDaysISO(cursor, -7);
    while (weekMet(habit, entries, cursor)) { streak++; cursor = addDaysISO(cursor, -7); if (streak > 520) break; }
    return streak;
  }
  let streak = 0, cursor = today;
  if (isScheduled(habit, cursor) && !isDoneOn(habit, entries, cursor)) cursor = addDaysISO(cursor, -1);
  for (let i = 0; i < 3650; i++) {
    if (isScheduled(habit, cursor)) {
      if (isDoneOn(habit, entries, cursor)) streak++;
      else break;
    }
    cursor = addDaysISO(cursor, -1);
  }
  return streak;
}
function bestStreak(habit, entries, today) {
  today = today || todayISO();
  const dates = Object.keys((entries && entries[habit.id]) || {}).sort();
  if (!dates.length) return 0;
  if (habit.schedule && habit.schedule.kind === 'perWeek') {
    let best = 0, run = 0, cursor = weekStartISO(dates[0]);
    const end = weekStartISO(today);
    while (cursor <= end) {
      if (weekMet(habit, entries, cursor)) { run++; best = Math.max(best, run); } else run = 0;
      cursor = addDaysISO(cursor, 7);
    }
    return best;
  }
  let best = 0, run = 0, cursor = dates[0];
  while (cursor <= today) {
    if (isScheduled(habit, cursor)) {
      if (isDoneOn(habit, entries, cursor)) { run++; best = Math.max(best, run); } else run = 0;
    }
    cursor = addDaysISO(cursor, 1);
  }
  return best;
}

/* Loop-style strength 0..1: rises toward 1 with each done day, decays gently
   (x0.96) on a missed scheduled day, partial credit for count/minutes. */
function habitStrength(habit, entries, today) {
  today = today || todayISO();
  const dates = Object.keys((entries && entries[habit.id]) || {}).sort();
  const start = habit.createdAt && habit.createdAt <= today ? habit.createdAt : (dates[0] || today);
  let s = 0, cursor = start;
  while (cursor <= today) {
    if (habit.schedule && habit.schedule.kind === 'perWeek') {
      // evaluate per finished day against weekly pace: credit done days, decay only
      // when the week ends unmet (handled at Saturday), gentle otherwise.
      const r = ratioOn(habit, entries, cursor);
      if (r > 0) s += (1 - s) * 0.09 * r;
      else if (dayOfWeek(cursor) === 6 && cursor < today && !weekMet(habit, entries, cursor)) s *= 0.94;
    } else if (isScheduled(habit, cursor)) {
      const r = ratioOn(habit, entries, cursor);
      if (r > 0) s += (1 - s) * 0.09 * r;
      else if (cursor < today) s *= 0.96; // today pending: no decay yet
    }
    cursor = addDaysISO(cursor, 1);
  }
  return Math.max(0, Math.min(1, s));
}

/* Completion % over the last N days (scheduled days only; perWeek: done/target capped). */
function completionRate(habit, entries, days, today) {
  today = today || todayISO();
  if (habit.schedule && habit.schedule.kind === 'perWeek') {
    let done = 0;
    for (let i = 0; i < days; i++) if (isDoneOn(habit, entries, addDaysISO(today, -i))) done++;
    const expected = Math.max(1, (Number(habit.schedule.perWeek) || 1) * days / 7);
    return Math.min(1, done / expected);
  }
  let scheduled = 0, score = 0;
  for (let i = 0; i < days; i++) {
    const iso = addDaysISO(today, -i);
    if (iso === today && !isDoneOn(habit, entries, iso)) continue; // today pending excluded
    if (!isScheduled(habit, iso)) continue;
    scheduled++; score += ratioOn(habit, entries, iso);
  }
  return scheduled ? score / scheduled : 0;
}

function todayProgress(habits, entries, today) {
  today = today || todayISO();
  const due = habits.filter((h) => !h.archived && isScheduled(h, today) &&
    !(h.schedule && h.schedule.kind === 'perWeek' && weekMet(h, entries, today) && !isDoneOn(h, entries, today)));
  const done = due.filter((h) => isDoneOn(h, entries, today)).length;
  return { due: due.length, done, pct: due.length ? done / due.length : 0 };
}

function csvCell(v) {
  let s = String(v == null ? '' : v);
  if (/^[=+\-@\t\r]/.test(s)) s = "'" + s; // neutralize spreadsheet formula injection
  return '"' + s.replace(/"/g, '""') + '"';
}
function installPlatform(ua, maxTouchPoints) {
  ua = String(ua || '');
  if (/FBAN|FBAV|Instagram|Line\//i.test(ua)) return 'inapp';
  if (/iPhone|iPad|iPod/i.test(ua) || (/Macintosh/i.test(ua) && maxTouchPoints > 1)) return 'ios';
  if (/Android/i.test(ua)) return 'android';
  return 'desktop';
}
function isStandaloneDisplay(mediaMatches, navStandalone) { return !!(mediaMatches || navStandalone); }
function installSnoozed(until, now) { return Number(until) > (now || Date.now()); }

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { dateISO, todayISO, addDaysISO, dayOfWeek, weekStartISO, isScheduled, targetOf,
    valueOn, ratioOn, isDoneOn, doneInWeek, weekMet, currentStreak, bestStreak, habitStrength,
    completionRate, todayProgress, csvCell, installPlatform, isStandaloneDisplay, installSnoozed };
}

/* ---------- state, sanitizing, storage ---------- */
const GUEST_KEY = 'thabat.guest';
const SEEN_KEY = 'thabat.seen';
let state = null;
let view = 'today';
let authUser = null;
let firebaseCtx = null;
let syncTimer = null;
let detailHabitId = null;

function uid() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 9); }
function esc(s) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, (c) =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}
function $(sel) { return document.querySelector(sel); }
function defaultState() {
  return { settings: { lang: 'ar', theme: 'dark' }, habits: [], entries: {} };
}
function str(v, max) { return typeof v === 'string' ? v.slice(0, max) : ''; }
function sanitizeHabit(h) {
  if (!h || typeof h !== 'object' || !str(h.id, 80) || !str(h.name, 80).trim()) return null;
  const type = ['check', 'count', 'minutes'].includes(h.type) ? h.type : 'check';
  const sc = h.schedule && typeof h.schedule === 'object' ? h.schedule : {};
  const kind = ['daily', 'weekdays', 'perWeek'].includes(sc.kind) ? sc.kind : 'daily';
  const days = Array.isArray(sc.days) ? [...new Set(sc.days.map(Number).filter((d) => d >= 0 && d <= 6))] : [];
  return {
    id: str(h.id, 80), name: str(h.name, 80).trim(),
    icon: HABIT_ICONS.includes(h.icon) ? h.icon : '🎯',
    color: HABIT_COLORS.includes(h.color) ? h.color : HABIT_COLORS[0],
    type, target: Math.min(100000, Math.max(1, Number(h.target) || 1)),
    unit: str(h.unit, 30),
    schedule: { kind, days: kind === 'weekdays' && days.length ? days : [0, 1, 2, 3, 4, 5, 6],
      perWeek: Math.min(7, Math.max(1, Number(sc.perWeek) || 3)) },
    reminder: /^\d{2}:\d{2}$/.test(h.reminder || '') ? h.reminder : '',
    archived: !!h.archived,
    source: h.source === 'demo' ? 'demo' : 'user',
    createdAt: /^\d{4}-\d{2}-\d{2}$/.test(h.createdAt || '') ? h.createdAt : todayISO()
  };
}
function sanitizeState(raw) {
  if (!raw || typeof raw !== 'object') return null;
  const s = defaultState();
  if (raw.settings && typeof raw.settings === 'object') {
    s.settings.lang = raw.settings.lang === 'en' ? 'en' : 'ar';
    s.settings.theme = raw.settings.theme === 'light' ? 'light' : 'dark';
  }
  s.habits = (Array.isArray(raw.habits) ? raw.habits : []).slice(0, 500).map(sanitizeHabit).filter(Boolean);
  const ids = new Set(s.habits.map((h) => h.id));
  s.entries = {};
  if (raw.entries && typeof raw.entries === 'object') {
    for (const [hid, map] of Object.entries(raw.entries).slice(0, 500)) {
      if (!ids.has(hid) || !map || typeof map !== 'object') continue;
      const out = {};
      for (const [iso, v] of Object.entries(map).slice(0, 4000)) {
        const n = Number(v);
        if (/^\d{4}-\d{2}-\d{2}$/.test(iso) && isFinite(n) && n > 0 && n <= 100000) out[iso] = n;
      }
      if (Object.keys(out).length) s.entries[hid] = out;
    }
  }
  return s;
}
function loadLocal(key) {
  try { const raw = localStorage.getItem(key); return raw ? sanitizeState(JSON.parse(raw)) : null; }
  catch (e) { return null; }
}
function currentKey() { return authUser ? 'thabat.synced.' + authUser.uid : GUEST_KEY; }
function save() {
  try { localStorage.setItem(currentKey(), JSON.stringify(state)); } catch (e) { /* storage full */ }
  if (authUser && firebaseCtx) { clearTimeout(syncTimer); syncTimer = setTimeout(syncToCloud, 800); }
}
/* Demo data NEVER reaches the cloud or an account merge (Hesabak lesson). */
function stripDemo(st) {
  const c = JSON.parse(JSON.stringify(st));
  const demoIds = new Set(c.habits.filter((h) => h.source === 'demo').map((h) => h.id));
  c.habits = c.habits.filter((h) => h.source !== 'demo');
  for (const id of demoIds) delete c.entries[id];
  return c;
}
async function syncToCloud() {
  if (!authUser || !firebaseCtx) return;
  try {
    const { db, doc, setDoc } = firebaseCtx;
    await setDoc(doc(db, 'users', authUser.uid, 'data', 'state'),
      { state: stripDemo(state), updatedAt: Date.now() });
  } catch (e) { toast(t('syncFail')); }
}
function mergeStates(local, cloud) {
  // Union by id, cloud wins; entries union per habit/date, cloud wins; demo stripped.
  if (!cloud) return local ? sanitizeState(stripDemo(local)) : null;
  if (!local) return sanitizeState(stripDemo(cloud));
  const l = stripDemo(local), c = stripDemo(cloud);
  const habitMap = new Map();
  l.habits.forEach((h) => habitMap.set(h.id, h));
  c.habits.forEach((h) => habitMap.set(h.id, h));
  const entries = {};
  for (const src of [l.entries, c.entries]) {
    for (const [hid, map] of Object.entries(src || {})) {
      entries[hid] = Object.assign({}, entries[hid] || {}, map);
    }
  }
  return sanitizeState({
    settings: c.habits.length ? c.settings : l.settings,
    habits: [...habitMap.values()], entries
  });
}
const t = (k) => (I18N[state.settings.lang] || I18N.ar)[k] || I18N.ar[k] || k;
const lang = () => state.settings.lang;
function toast(msg) {
  const el = $('#toast'); if (!el) return;
  el.innerHTML = '<span></span>'; el.firstChild.textContent = msg;
  el.classList.add('show'); setTimeout(() => el.classList.remove('show'), 2600);
}
function applyThemeLang() {
  document.documentElement.lang = lang();
  document.documentElement.dir = lang() === 'ar' ? 'rtl' : 'ltr';
  document.documentElement.dataset.theme = state.settings.theme;
  document.title = t('appName') + ' — ' + t('tagline');
}
function activeHabits() { return state.habits.filter((h) => !h.archived); }
function setValue(habitId, iso, value) {
  if (!state.entries[habitId]) state.entries[habitId] = {};
  if (value > 0) state.entries[habitId][iso] = Math.min(100000, value);
  else delete state.entries[habitId][iso];
  if (!Object.keys(state.entries[habitId]).length) delete state.entries[habitId];
  save(); render();
}

/* ---------- demo data (clearly labeled, never synced) ---------- */
function loadDemo() {
  const today = todayISO();
  const mk = (name, icon, color, type, target, unit, schedule, pattern) => {
    const h = { id: uid(), name, icon, color, type, target, unit, schedule,
      reminder: '', archived: false, source: 'demo', createdAt: addDaysISO(today, -41) };
    state.habits.push(h);
    state.entries[h.id] = {};
    for (let i = 41; i >= 0; i--) {
      const iso = addDaysISO(today, -i);
      if (!isScheduled(h, iso)) continue;
      const v = pattern(i, iso);
      if (v > 0) state.entries[h.id][iso] = v;
    }
  };
  const ar = lang() === 'ar';
  mk(ar ? 'قراءة (تجريبي)' : 'Reading (demo)', '📚', HABIT_COLORS[0], 'minutes', 20, '',
    { kind: 'daily', days: [0, 1, 2, 3, 4, 5, 6], perWeek: 3 },
    (i) => (i % 7 === 3 ? 0 : 15 + (i % 4) * 5));
  mk(ar ? 'شرب مية (تجريبي)' : 'Drink water (demo)', '💧', HABIT_COLORS[3], 'count', 8, ar ? 'كوباية' : 'glasses',
    { kind: 'daily', days: [0, 1, 2, 3, 4, 5, 6], perWeek: 3 },
    (i) => (i % 9 === 5 ? 4 : 8));
  mk(ar ? 'رياضة (تجريبي)' : 'Exercise (demo)', '🏃', HABIT_COLORS[1], 'check', 1, '',
    { kind: 'weekdays', days: [0, 2, 4], perWeek: 3 },
    (i) => (i % 11 === 6 ? 0 : 1));
  save(); render();
}
function removeDemo() {
  state = sanitizeState(stripDemo(state)) || defaultState();
  save(); render(); toast(t('demoRemoved'));
}
function hasDemo() { return state.habits.some((h) => h.source === 'demo'); }

/* ---------- rendering ---------- */
function scheduleLabel(h) {
  const sc = h.schedule;
  if (sc.kind === 'daily') return t('daily');
  if (sc.kind === 'perWeek') return sc.perWeek + ' ' + t('timesWeek');
  return sc.days.map((d) => t('weekDaysShort')[d]).join(' · ');
}
function streakLabel(h) {
  const n = currentStreak(h, state.entries);
  const unit = h.schedule.kind === 'perWeek' ? t('weeks') : t('days');
  return '🔥 ' + n + ' ' + unit;
}
function habitMeta(h) {
  const parts = [streakLabel(h), t('strength') + ' ' + Math.round(habitStrength(h, state.entries) * 100) + '٪', scheduleLabel(h)];
  if (h.reminder) parts.push('⏰ ' + h.reminder);
  return parts.join(' · ');
}
function weekDots(h) {
  const today = todayISO(), start = weekStartISO(today);
  let out = '<div class="week-dots" aria-hidden="true">';
  for (let i = 0; i < 7; i++) {
    const iso = addDaysISO(start, i);
    const done = isDoneOn(h, state.entries, iso);
    out += '<i class="' + (done ? 'on' : '') + (iso === today ? ' today' : '') + '"' +
      (done ? ' style="background:' + h.color + '"' : '') + '>' + esc(t('weekDaysShort')[i].slice(0, 2)) + '</i>';
  }
  return out + '</div>';
}
function habitRow(h, withControls) {
  const today = todayISO();
  const val = valueOn(state.entries, h.id, today);
  const done = isDoneOn(h, state.entries, today);
  let control = '';
  if (withControls) {
    if (h.type === 'check') {
      control = '<button class="check' + (done ? ' on' : '') + '" data-action="toggle-today" data-id="' + esc(h.id) + '"' +
        (done ? ' style="background:' + h.color + '"' : '') + ' aria-label="' + esc(h.name) + '">✓</button>';
    } else {
      const step = h.type === 'minutes' ? 5 : 1;
      const unit = h.type === 'minutes' ? t('minShort') : (h.unit || '');
      control = '<div class="stepper"><button data-action="step" data-id="' + esc(h.id) + '" data-delta="' + (-step) + '" aria-label="-">−</button>' +
        '<span class="val">' + val + '/' + targetOf(h) + ' ' + esc(unit) + '</span>' +
        '<button data-action="step" data-id="' + esc(h.id) + '" data-delta="' + step + '" aria-label="+">+</button></div>';
    }
  }
  const pct = Math.round(ratioOn(h, state.entries, today) * 100);
  return '<div class="habit' + (done ? ' done' : '') + '">' +
    '<div class="ic" style="background:' + h.color + '">' + esc(h.icon) + '</div>' +
    '<div class="main"><div class="name">' + esc(h.name) +
    (h.source === 'demo' ? ' <span class="badge demo">' + esc(t('demoBadge')) + '</span>' : '') + '</div>' +
    '<div class="meta">' + esc(habitMeta(h)) + '</div>' +
    (h.type !== 'check' && withControls ? '<div class="bar"><div style="width:' + pct + '%;background:' + h.color + '"></div></div>' : '') +
    weekDots(h) +
    '<div class="row" style="margin-top:8px"><button class="btn ghost small-btn" data-action="detail" data-id="' + esc(h.id) + '">' + esc(t('habitDetail')) + '</button></div>' +
    '</div>' + control + '</div>';
}
function ringHtml(pct) {
  const r = 52, c = 2 * Math.PI * r, off = c * (1 - pct);
  return '<svg class="ring" width="128" height="128" viewBox="0 0 128 128" role="img" aria-label="' + Math.round(pct * 100) + '%">' +
    '<circle cx="64" cy="64" r="' + r + '" fill="none" stroke="rgba(255,255,255,.25)" stroke-width="12"/>' +
    '<circle cx="64" cy="64" r="' + r + '" fill="none" stroke="#F59E0B" stroke-width="12" stroke-linecap="round"' +
    ' stroke-dasharray="' + c.toFixed(1) + '" stroke-dashoffset="' + off.toFixed(1) + '" transform="rotate(-90 64 64)"/>' +
    '<text x="64" y="72" text-anchor="middle" fill="#fff" class="pct">' + Math.round(pct * 100) + '٪</text></svg>';
}
function dueReminders() {
  const now = new Date();
  const hhmm = pad2(now.getHours()) + ':' + pad2(now.getMinutes());
  const today = todayISO();
  return activeHabits().filter((h) => h.reminder && h.reminder <= hhmm &&
    isScheduled(h, today) && !isDoneOn(h, state.entries, today));
}
function viewToday() {
  const today = todayISO();
  const prog = todayProgress(state.habits, state.entries, today);
  const due = activeHabits().filter((h) => isScheduled(h, today));
  const rest = activeHabits().filter((h) => !isScheduled(h, today));
  let h = '<section class="card hero"><div class="hero-flex">' + ringHtml(prog.pct) +
    '<div><h2 style="margin:0">' + esc(t('todayProgress')) + '</h2>' +
    '<p style="margin:6px 0;font-size:1.1rem;font-weight:800">' + prog.done + ' / ' + prog.due + ' ' + esc(t('ofHabits')) + '</p>' +
    '<p class="muted" style="margin:0">' + esc(prog.due && prog.done === prog.due ? t('allDone') : t('keepGoing')) + '</p></div></div></section>';
  h += installCardHtml('home');
  const reminders = dueReminders();
  if (reminders.length) {
    h += '<section class="card"><h2>' + esc(t('dueReminders')) + '</h2>' +
      reminders.map((x) => '<div class="row"><span>' + esc(x.icon) + ' <strong>' + esc(x.name) + '</strong></span>' +
        '<span class="badge">⏰ ' + esc(x.reminder) + '</span></div>').join('') + '</section>';
  }
  if (!state.habits.length) {
    h += '<section class="card empty"><div class="big">🌱</div><h2>' + esc(t('emptyTitle')) + '</h2><p>' + esc(t('emptyHint')) + '</p>' +
      '<div class="row" style="justify-content:center"><button class="btn" data-action="add-habit">' + esc(t('addHabit')) + '</button>' +
      '<button class="btn secondary" data-action="demo">' + esc(t('demo')) + '</button></div></section>';
    return h;
  }
  h += '<section class="card"><h2>' + esc(t('today')) + '</h2>' +
    (due.length ? due.map((x) => habitRow(x, true)).join('') : '<p class="muted">' + esc(t('noHabitsToday')) + '</p>') + '</section>';
  if (rest.length) {
    h += '<section class="card"><h2 class="muted">' + esc(t('habits')) + '</h2>' +
      rest.map((x) => habitRow(x, false)).join('') + '</section>';
  }
  h += '<button class="btn" data-action="add-habit" style="width:100%">' + esc(t('addHabit')) + '</button>';
  return h;
}
function viewHabits() {
  const act = activeHabits(), arc = state.habits.filter((x) => x.archived);
  let h = '<section class="card"><h2>' + esc(t('activeHabits')) + '</h2>' +
    (act.length ? act.map((x) => habitRow(x, true)).join('') : '<p class="muted">' + esc(t('emptyTitle')) + '</p>') + '</section>';
  if (arc.length) {
    h += '<section class="card"><h2>' + esc(t('archived')) + '</h2>' + arc.map((x) =>
      '<div class="habit"><div class="ic" style="background:' + x.color + '">' + esc(x.icon) + '</div>' +
      '<div class="main"><div class="name">' + esc(x.name) + '</div><div class="meta">' + esc(scheduleLabel(x)) + '</div></div>' +
      '<button class="btn secondary small-btn" data-action="unarchive" data-id="' + esc(x.id) + '">' + esc(t('unarchive')) + '</button></div>').join('') + '</section>';
  }
  h += '<button class="btn" data-action="add-habit" style="width:100%">' + esc(t('addHabit')) + '</button>';
  return h;
}
function heatmapHtml(h) {
  const today = todayISO();
  const start = weekStartISO(addDaysISO(today, -364));
  let cells = '';
  for (let i = 0; i < 371; i++) {
    const iso = addDaysISO(start, i);
    if (iso > today) { cells += '<i class="future"></i>'; continue; }
    const r = ratioOn(h, state.entries, iso);
    if (r >= 1) cells += '<i title="' + iso + '" style="background:' + h.color + '"></i>';
    else if (r > 0) cells += '<i class="partial" title="' + iso + '" style="background:' + h.color + '"></i>';
    else cells += '<i title="' + iso + '"></i>';
  }
  return '<div class="heat">' + cells + '</div>';
}
function viewStats() {
  const act = activeHabits();
  if (!act.length) return '<section class="card empty"><div class="big">📊</div><p>' + esc(t('noStats')) + '</p></section>';
  const today = todayISO();
  const total = act.reduce((n, h) => n + Object.keys(state.entries[h.id] || {}).length, 0);
  const consistency = act.reduce((n, h) => n + completionRate(h, state.entries, 30, today), 0) / act.length;
  const byStrength = [...act].sort((a, b) => habitStrength(b, state.entries, today) - habitStrength(a, state.entries, today));
  let h = '<section class="card"><div class="stat-grid">' +
    '<div class="stat"><div class="label">' + esc(t('consistency')) + ' (' + esc(t('last30')) + ')</div><div class="value">' + Math.round(consistency * 100) + '٪</div></div>' +
    '<div class="stat"><div class="label">' + esc(t('totalCheckins')) + '</div><div class="value">' + total + '</div></div>' +
    '<div class="stat"><div class="label">' + esc(t('bestHabit')) + '</div><div class="value" style="font-size:1.05rem">' + esc(byStrength[0].icon + ' ' + byStrength[0].name) + '</div></div>' +
    '<div class="stat"><div class="label">' + esc(t('weakestHabit')) + '</div><div class="value" style="font-size:1.05rem">' + esc(byStrength[byStrength.length - 1].icon + ' ' + byStrength[byStrength.length - 1].name) + '</div></div>' +
    '</div><p class="muted small">' + esc(t('strengthHint')) + '</p></section>';
  for (const habit of act) {
    const unit = habit.schedule.kind === 'perWeek' ? t('weeks') : t('days');
    h += '<section class="card"><h2>' + esc(habit.icon + ' ' + habit.name) +
      (habit.source === 'demo' ? ' <span class="badge demo">' + esc(t('demoBadge')) + '</span>' : '') + '</h2>' +
      '<div class="stat-grid">' +
      '<div class="stat"><div class="label">🔥 ' + esc(t('streak')) + '</div><div class="value">' + currentStreak(habit, state.entries, today) + ' ' + esc(unit) + '</div></div>' +
      '<div class="stat"><div class="label">🏆 ' + esc(t('bestStreak')) + '</div><div class="value">' + bestStreak(habit, state.entries, today) + ' ' + esc(unit) + '</div></div>' +
      '<div class="stat"><div class="label">💪 ' + esc(t('strength')) + '</div><div class="value">' + Math.round(habitStrength(habit, state.entries, today) * 100) + '٪</div></div>' +
      '<div class="stat"><div class="label">' + esc(t('last7')) + ' / ' + esc(t('last30')) + '</div><div class="value">' +
      Math.round(completionRate(habit, state.entries, 7, today) * 100) + '٪ / ' +
      Math.round(completionRate(habit, state.entries, 30, today) * 100) + '٪</div></div></div>' +
      '<h3>' + esc(t('yearGrid')) + '</h3>' + heatmapHtml(habit) + '</section>';
  }
  return h;
}
function viewMore() {
  const configured = firebaseConfigured();
  let h = installCardHtml('settings');
  h += '<section class="card"><h2>' + esc(t('account')) + '</h2>' +
    '<div class="notice">' + (authUser
      ? '☁️ ' + esc(t('signedInAs')) + ' <strong>' + esc(authUser.email || '') + '</strong>'
      : esc(t('guestMode'))) + '</div>' +
    (!configured && !authUser ? '<p class="muted small">' + esc(t('syncSoon')) + '</p>' : '') +
    (authUser
      ? '<div class="row"><button class="btn secondary" data-action="sign-out">' + esc(t('signOut')) + '</button>' +
        '<button class="btn ghost" data-action="delete-cloud">' + esc(t('deleteCloud')) + '</button>' +
        '<button class="btn danger" data-action="delete-account">' + esc(t('deleteAccount')) + '</button></div>'
      : (configured ? '<button class="btn" data-action="show-login">' + esc(t('signIn')) + '</button>' : '')) +
    '</section>';
  h += '<section class="card"><h2>' + esc(t('settings')) + '</h2>' +
    '<div class="row"><span style="flex:1">' + esc(t('language')) + '</span>' +
    '<button class="btn secondary small-btn" data-action="toggle-lang">' + (lang() === 'ar' ? 'English' : 'العربية') + '</button></div>' +
    '<div class="row" style="margin-top:10px"><span style="flex:1">' + esc(t('theme')) + '</span>' +
    '<button class="btn secondary small-btn" data-action="toggle-theme">' + esc(state.settings.theme === 'dark' ? t('light') : t('dark')) + '</button></div>' +
    '<div class="row" style="margin-top:14px"><button class="btn secondary" data-action="enable-notif">' + esc(t('enableNotif')) + '</button></div>' +
    '<p class="muted small">' + esc(t('notifHint')) + '</p></section>';
  h += '<section class="card"><h2>' + esc(t('privacy')) + '</h2><p class="muted">' + esc(t('privacyText')) + '</p>' +
    '<div class="row"><button class="btn secondary" data-action="export-json">' + esc(t('exportJson')) + '</button>' +
    '<button class="btn secondary" data-action="export-csv">' + esc(t('exportCsv')) + '</button>' +
    '<label class="btn secondary" style="display:inline-flex;align-items:center;margin:0" for="import-file">' + esc(t('importJson')) + '</label>' +
    '<input type="file" id="import-file" accept="application/json" hidden></div>' +
    (hasDemo() ? '<div class="row" style="margin-top:14px"><button class="btn secondary" data-action="remove-demo">' + esc(t('removeDemo')) + '</button></div>' : '') +
    '<div class="row" style="margin-top:14px"><button class="btn danger" data-action="reset-all">' + esc(t('resetAll')) + '</button></div></section>';
  return h;
}
function render() {
  applyThemeLang();
  const views = { today: viewToday, habits: viewHabits, stats: viewStats, more: viewMore };
  const nav = [['today', '🌅'], ['habits', '🎯'], ['stats', '📊'], ['more', '⚙️']];
  $('#app').innerHTML = '<div class="wrap"><header class="top"><img class="logo" src="icon.svg" alt="">' +
    '<div><h1>' + esc(t('appName')) + '</h1><p class="sub">' + esc(t('tagline')) + '</p></div>' +
    '<div class="spacer"></div>' +
    '<button class="icon-btn" data-action="toggle-lang" aria-label="Language">' + (lang() === 'ar' ? 'EN' : 'ع') + '</button>' +
    '<button class="icon-btn" data-action="toggle-theme" aria-label="Theme">' + (state.settings.theme === 'dark' ? '☀️' : '🌙') + '</button></header>' +
    (views[view] || viewToday)() + '</div>' +
    '<nav class="bottom">' + nav.map(([v, ic]) =>
      '<button data-action="nav" data-view="' + v + '" class="' + (view === v ? 'active' : '') + '">' +
      '<span class="ic">' + ic + '</span>' + esc(t(v)) + '</button>').join('') + '</nav>';
  const imp = $('#import-file');
  if (imp) imp.addEventListener('change', importFile);
}

/* ---------- modal, habit form, detail ---------- */
function openModal(html) {
  $('#modal-root').innerHTML = '<div class="modal-back" data-action="modal-back"><div class="modal" role="dialog" aria-modal="true">' + html + '</div></div>';
}
function closeModal() { $('#modal-root').innerHTML = ''; detailHabitId = null; }
function confirmDialog(message, actionLabel, onYes) {
  openModal('<h2>' + esc(message) + '</h2><div class="row" style="margin-top:16px">' +
    '<button class="btn danger" id="confirm-yes" style="flex:1">' + esc(actionLabel) + '</button>' +
    '<button class="btn secondary" data-action="close-modal">' + esc(t('cancel')) + '</button></div>');
  $('#confirm-yes').addEventListener('click', () => { closeModal(); onYes(); });
}
let formDraft = null;
function habitForm(habit) {
  formDraft = habit ? JSON.parse(JSON.stringify(habit)) : {
    id: '', name: '', icon: HABIT_ICONS[0], color: HABIT_COLORS[0], type: 'check',
    target: 1, unit: '', schedule: { kind: 'daily', days: [0, 1, 2, 3, 4, 5, 6], perWeek: 3 },
    reminder: '', archived: false, source: 'user', createdAt: todayISO()
  };
  renderHabitForm();
}
function renderHabitForm() {
  const d = formDraft;
  const typeChips = [['check', t('typeCheck')], ['count', t('typeCount')], ['minutes', t('typeMinutes')]]
    .map(([v, label]) => '<button type="button" class="chip' + (d.type === v ? ' active' : '') + '" data-action="form-type" data-value="' + v + '">' + esc(label) + '</button>').join('');
  const schedChips = [['daily', t('schedDaily')], ['weekdays', t('schedWeekdays')], ['perWeek', t('schedPerWeek')]]
    .map(([v, label]) => '<button type="button" class="chip' + (d.schedule.kind === v ? ' active' : '') + '" data-action="form-sched" data-value="' + v + '">' + esc(label) + '</button>').join('');
  openModal('<h2>' + esc(d.id ? t('editHabit') : t('newHabit')) + '</h2><form id="habit-form">' +
    '<label for="hf-name">' + esc(t('habitName')) + '</label>' +
    '<input type="text" id="hf-name" maxlength="80" required placeholder="' + esc(t('habitNamePh')) + '" value="' + esc(d.name) + '">' +
    '<label>' + esc(t('icon')) + '</label><div class="pick-row">' +
    HABIT_ICONS.map((ic) => '<button type="button" class="pick' + (d.icon === ic ? ' active' : '') + '" data-action="form-icon" data-value="' + esc(ic) + '">' + esc(ic) + '</button>').join('') + '</div>' +
    '<label>' + esc(t('color')) + '</label><div class="pick-row">' +
    HABIT_COLORS.map((c) => '<button type="button" class="swatch' + (d.color === c ? ' active' : '') + '" data-action="form-color" data-value="' + c + '" style="background:' + c + '" aria-label="' + c + '"></button>').join('') + '</div>' +
    '<label>' + esc(t('type')) + '</label><div class="chips">' + typeChips + '</div>' +
    (d.type !== 'check'
      ? '<label for="hf-target">' + esc(t('target')) + (d.type === 'minutes' ? ' (' + esc(t('minShort')) + ')' : '') + '</label>' +
        '<input type="number" id="hf-target" min="1" max="100000" step="1" value="' + esc(d.target) + '">' +
        (d.type === 'count' ? '<label for="hf-unit">' + esc(t('unit')) + '</label><input type="text" id="hf-unit" maxlength="30" placeholder="' + esc(t('unitPh')) + '" value="' + esc(d.unit) + '">' : '')
      : '') +
    '<label>' + esc(t('schedule')) + '</label><div class="chips">' + schedChips + '</div>' +
    (d.schedule.kind === 'weekdays'
      ? '<div class="pick-row">' + t('weekDaysShort').map((label, i) =>
          '<button type="button" class="chip day-chip' + (d.schedule.days.includes(i) ? ' active' : '') + '" data-action="form-day" data-value="' + i + '">' + esc(label) + '</button>').join('') + '</div>'
      : '') +
    (d.schedule.kind === 'perWeek'
      ? '<label for="hf-perweek">' + esc(t('perWeek')) + '</label><input type="number" id="hf-perweek" min="1" max="7" step="1" value="' + esc(d.schedule.perWeek) + '">'
      : '') +
    '<label for="hf-reminder">' + esc(t('reminder')) + '</label>' +
    '<input type="time" id="hf-reminder" value="' + esc(d.reminder) + '">' +
    '<div class="row" style="margin-top:18px"><button class="btn" type="submit" style="flex:1">' + esc(t('save')) + '</button>' +
    '<button class="btn secondary" type="button" data-action="close-modal">' + esc(t('cancel')) + '</button></div></form>');
  $('#habit-form').addEventListener('submit', (e) => {
    e.preventDefault();
    readFormDraft();
    const clean = sanitizeHabit(Object.assign({}, formDraft, { id: formDraft.id || uid() }));
    if (!clean) return;
    const idx = state.habits.findIndex((h) => h.id === clean.id);
    if (idx >= 0) state.habits[idx] = clean; else state.habits.push(clean);
    formDraft = null; closeModal(); save(); render(); toast(t('saved'));
  });
}
function readFormDraft() {
  if (!formDraft) return;
  const name = $('#hf-name'); if (name) formDraft.name = name.value.trim();
  const target = $('#hf-target'); if (target) formDraft.target = Number(target.value) || 1;
  const unit = $('#hf-unit'); if (unit) formDraft.unit = unit.value.trim();
  const perWeek = $('#hf-perweek'); if (perWeek) formDraft.schedule.perWeek = Number(perWeek.value) || 3;
  const reminder = $('#hf-reminder'); if (reminder) formDraft.reminder = reminder.value;
}
function habitDetail(h) {
  detailHabitId = h.id;
  const today = todayISO();
  const unit = h.schedule.kind === 'perWeek' ? t('weeks') : t('days');
  let lastDays = '<div class="pick-row">';
  for (let i = 6; i >= 0; i--) {
    const iso = addDaysISO(today, -i);
    const done = isDoneOn(h, state.entries, iso);
    lastDays += '<button type="button" class="chip day-chip' + (done ? ' active' : '') + '" data-action="toggle-day" data-id="' + esc(h.id) + '" data-date="' + iso + '"' +
      (done ? ' style="background:' + h.color + ';border-color:' + h.color + '"' : '') + ' title="' + iso + '">' +
      esc(t('weekDaysShort')[dayOfWeek(iso)].slice(0, 2)) + '</button>';
  }
  lastDays += '</div>';
  openModal('<h2>' + esc(h.icon + ' ' + h.name) +
    (h.source === 'demo' ? ' <span class="badge demo">' + esc(t('demoBadge')) + '</span>' : '') + '</h2>' +
    '<p class="muted">' + esc(habitMeta(h)) + '</p>' +
    '<div class="stat-grid">' +
    '<div class="stat"><div class="label">🔥 ' + esc(t('streak')) + '</div><div class="value">' + currentStreak(h, state.entries, today) + ' ' + esc(unit) + '</div></div>' +
    '<div class="stat"><div class="label">🏆 ' + esc(t('bestStreak')) + '</div><div class="value">' + bestStreak(h, state.entries, today) + ' ' + esc(unit) + '</div></div>' +
    '<div class="stat"><div class="label">💪 ' + esc(t('strength')) + '</div><div class="value">' + Math.round(habitStrength(h, state.entries, today) * 100) + '٪</div></div>' +
    '<div class="stat"><div class="label">' + esc(t('last30')) + '</div><div class="value">' + Math.round(completionRate(h, state.entries, 30, today) * 100) + '٪</div></div></div>' +
    '<h3>' + esc(t('lastDays')) + '</h3>' + lastDays +
    '<h3>' + esc(t('yearGrid')) + '</h3>' + heatmapHtml(h) +
    '<div class="row" style="margin-top:16px">' +
    '<button class="btn secondary" data-action="edit-habit" data-id="' + esc(h.id) + '">' + esc(t('edit')) + '</button>' +
    '<button class="btn secondary" data-action="' + (h.archived ? 'unarchive' : 'archive') + '" data-id="' + esc(h.id) + '">' + esc(h.archived ? t('unarchive') : t('archive')) + '</button>' +
    '<button class="btn danger" data-action="del-habit" data-id="' + esc(h.id) + '">' + esc(t('del')) + '</button>' +
    '<button class="btn ghost" data-action="close-modal">' + esc(t('cancel')) + '</button></div>');
}

/* ---------- PWA install UI ---------- */
let deferredInstallPrompt = null;
let installAccepted = false;
function isStandalone() {
  const media = typeof window !== 'undefined' && window.matchMedia
    ? window.matchMedia('(display-mode: standalone)').matches : false;
  return isStandaloneDisplay(media, typeof navigator !== 'undefined' ? navigator.standalone : false);
}
function installCardHtml(context) {
  if (isStandalone() || installAccepted) return '';
  if (context === 'home') {
    let snooze = 0;
    try { snooze = Number(localStorage.getItem('thabat.installSnoozeUntil')) || 0; } catch (e) { /* ignore */ }
    if (installSnoozed(snooze)) return '';
  }
  return '<section class="card install-card"><h2>' + esc(t('installTitle')) + '</h2>' +
    '<p class="muted">' + esc(t('installHint')) + '</p><div class="row">' +
    '<button class="btn" data-action="install-app">' + esc(t('installBtn')) + '</button>' +
    '<a class="btn secondary" href="https://github.com/OmarGabo83/Habit-Tracker/releases/download/v1.0.0/Thabat.apk">' + esc(t('apkBtn')) + '</a>' +
    (context === 'home' ? '<button class="btn ghost" data-action="install-dismiss">' + esc(t('installDismiss')) + '</button>' : '') +
    '</div></section>';
}
function openInstallHelp() {
  const platform = installPlatform(navigator.userAgent, navigator.maxTouchPoints);
  const key = platform === 'ios' ? 'installIos' : platform === 'android' ? 'installAndroid'
    : platform === 'inapp' ? 'installInApp' : 'installDesktop';
  const steps = t(key).split('\n').map((line) => '<p>• ' + esc(line) + '</p>').join('');
  openModal('<h2>' + esc(t('installHelpTitle')) + '</h2>' + steps +
    '<label for="install-link">' + esc(t('copyLink')) + '</label>' +
    '<input type="text" id="install-link" readonly value="' + esc(location.href) + '">' +
    '<div class="row" style="margin-top:14px"><button class="btn" data-action="install-copy">' + esc(t('copyLink')) + '</button>' +
    '<button class="btn secondary" data-action="close-modal">' + esc(t('cancel')) + '</button></div>');
}
async function installApp() {
  if (deferredInstallPrompt) {
    const promptEvent = deferredInstallPrompt;
    deferredInstallPrompt = null;
    try {
      promptEvent.prompt();
      const choice = await promptEvent.userChoice;
      if (choice && choice.outcome === 'accepted') { installAccepted = true; render(); }
      else openInstallHelp();
    } catch (e) { openInstallHelp(); }
    return;
  }
  openInstallHelp();
}
async function copyInstallLink() {
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) await navigator.clipboard.writeText(location.href);
    else throw new Error('no clipboard');
    toast(t('linkCopied'));
  } catch (e) {
    const input = $('#install-link');
    if (input) { input.focus(); input.select(); }
    toast(t('copyFail'));
  }
}
if (typeof window !== 'undefined') {
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault(); deferredInstallPrompt = e;
    if (state && localStorage.getItem(SEEN_KEY)) render();
  });
  window.addEventListener('appinstalled', () => {
    deferredInstallPrompt = null; installAccepted = true; toast(t('installDone'));
    if (state && localStorage.getItem(SEEN_KEY)) render();
  });
}

/* ---------- export / import ---------- */
function download(name, content, type) {
  const url = URL.createObjectURL(new Blob([content], { type }));
  const a = document.createElement('a'); a.href = url; a.download = name; a.click();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}
function exportJson() { download('thabat-backup.json', JSON.stringify(state, null, 2), 'application/json'); }
function exportCsv() {
  const rows = [['habit', 'date', 'value', 'target', 'done']];
  for (const h of state.habits) {
    for (const [iso, v] of Object.entries(state.entries[h.id] || {}).sort()) {
      rows.push([h.name, iso, v, targetOf(h), v >= targetOf(h) ? 'yes' : 'no']);
    }
  }
  download('thabat.csv', rows.map((r) => r.map(csvCell).join(',')).join('\n'), 'text/csv');
}
function importFile(e) {
  const file = e.target.files && e.target.files[0];
  if (!file) return;
  if (file.size > 2 * 1024 * 1024) { toast(t('importBad')); return; }
  file.text().then((text) => {
    let parsed = null;
    try { parsed = JSON.parse(text); } catch (err) { /* invalid */ }
    const clean = parsed && sanitizeState(parsed);
    if (!clean) { toast(t('importBad')); return; }
    state = clean; save(); render(); toast(t('importOk'));
  }).catch(() => toast(t('importBad')));
}

/* ---------- Firebase auth + Firestore sync (optional; guest works without) ---------- */
function firebaseConfigured() {
  const c = typeof window !== 'undefined' ? window.FIREBASE_CONFIG : null;
  return !!(c && c.apiKey && !String(c.apiKey).startsWith('YOUR_') && c.projectId && !String(c.projectId).startsWith('YOUR_'));
}
function inAppBrowser() { return /FBAN|FBAV|Instagram|Line\//i.test(navigator.userAgent); }
async function loadFirebase() {
  if (firebaseCtx || !firebaseConfigured()) return firebaseCtx;
  const V = '10.13.2';
  const base = 'https://www.gstatic.com/firebasejs/' + V + '/';
  const [appMod, authMod, fsMod] = await Promise.all([
    import(base + 'firebase-app.js'), import(base + 'firebase-auth.js'), import(base + 'firebase-firestore.js')
  ]);
  const app = appMod.initializeApp(window.FIREBASE_CONFIG);
  firebaseCtx = {
    auth: authMod.getAuth(app), db: fsMod.getFirestore(app),
    doc: fsMod.doc, getDoc: fsMod.getDoc, setDoc: fsMod.setDoc, deleteDoc: fsMod.deleteDoc,
    GoogleAuthProvider: authMod.GoogleAuthProvider, signInWithPopup: authMod.signInWithPopup,
    signInWithRedirect: authMod.signInWithRedirect, getRedirectResult: authMod.getRedirectResult,
    signInWithEmailAndPassword: authMod.signInWithEmailAndPassword,
    createUserWithEmailAndPassword: authMod.createUserWithEmailAndPassword,
    sendPasswordResetEmail: authMod.sendPasswordResetEmail,
    deleteUser: authMod.deleteUser,
    signOut: authMod.signOut, onAuthStateChanged: authMod.onAuthStateChanged
  };
  firebaseCtx.getRedirectResult(firebaseCtx.auth).catch(() => {});
  firebaseCtx.onAuthStateChanged(firebaseCtx.auth, async (user) => {
    if (user) {
      const guest = loadLocal(GUEST_KEY);
      authUser = { uid: user.uid, email: user.email || '' };
      let cloud = null;
      try {
        const snap = await firebaseCtx.getDoc(firebaseCtx.doc(firebaseCtx.db, 'users', user.uid, 'data', 'state'));
        if (snap.exists()) cloud = sanitizeState(snap.data().state);
      } catch (e) { /* offline: local synced copy */ }
      const localSynced = loadLocal(currentKey());
      state = mergeStates(guest && guest.habits.length ? guest : localSynced, cloud) || state;
      try { localStorage.setItem(SEEN_KEY, '1'); } catch (e) { /* ignore */ }
      save(); render();
    } else if (authUser) {
      try { localStorage.removeItem('thabat.synced.' + authUser.uid); } catch (e) { /* ignore */ }
      authUser = null;
      state = loadLocal(GUEST_KEY) || defaultState();
      render();
    }
  });
  return firebaseCtx;
}
function renderLogin() {
  applyThemeLang();
  const configured = firebaseConfigured();
  const inApp = inAppBrowser();
  $('#app').innerHTML = '<div class="lock-wrap"><div class="lock-card">' +
    '<img class="logo" src="icon.svg" alt=""><h1>' + esc(t('loginTitle')) + '</h1>' +
    '<p class="muted">' + esc(t('loginSub')) + '</p>' +
    (configured
      ? (inApp ? '<p class="notice">' + esc(t('inAppBrowser')) + '</p>' : '') +
        '<button class="btn secondary" data-action="google-login" ' + (inApp ? 'disabled' : '') + '>🔐 ' + esc(t('google')) + '</button>' +
        '<p class="muted">— ' + esc(t('or')) + ' —</p>' +
        '<form id="login-form"><label for="login-email">' + esc(t('email')) + '</label>' +
        '<input type="email" id="login-email" autocomplete="email" required>' +
        '<label for="login-password">' + esc(t('password')) + '</label>' +
        '<input type="password" id="login-password" autocomplete="current-password" minlength="8" required>' +
        '<p class="err" id="login-err"></p>' +
        '<button class="btn" type="submit">' + esc(t('signIn')) + '</button>' +
        '<button class="btn secondary" type="button" data-action="create-account" style="margin-top:10px">' + esc(t('createAccount')) + '</button></form>' +
        '<button class="link-btn" data-action="forgot-password">' + esc(t('forgot')) + '</button>'
      : '<p class="notice">' + esc(t('syncSoon')) + '</p>') +
    '<button class="btn ' + (configured ? 'ghost' : '') + '" data-action="guest" style="margin-top:12px">' + esc(t('guest')) + '</button>' +
    '<p class="muted small" style="margin-top:14px">' + esc(t('privacyText')) + '</p></div></div>';
  const form = $('#login-form');
  if (form) form.addEventListener('submit', async (e) => {
    e.preventDefault();
    try {
      const ctx = await loadFirebase();
      await ctx.signInWithEmailAndPassword(ctx.auth, $('#login-email').value.trim(), $('#login-password').value);
    } catch (err) { $('#login-err').textContent = t('authError') + (err && err.code ? ' (' + err.code + ')' : ''); }
  });
}

/* ---------- reminders (honest limits: only while app open/installed) ---------- */
const notifiedToday = new Set();
function checkReminders() {
  if (!state || typeof Notification === 'undefined' || Notification.permission !== 'granted') return;
  for (const h of dueReminders()) {
    const key = h.id + ':' + todayISO();
    if (notifiedToday.has(key)) continue;
    notifiedToday.add(key);
    try { new Notification(t('appName'), { body: h.icon + ' ' + h.name, icon: 'icon-192.png' }); } catch (e) { /* ignore */ }
  }
}

/* ---------- global actions ---------- */
if (typeof document !== 'undefined') document.addEventListener('click', async (e) => {
  const el = e.target.closest('[data-action]');
  if (!el) return;
  const action = el.dataset.action, id = el.dataset.id;
  const habit = id ? state.habits.find((h) => h.id === id) : null;
  if (action === 'modal-back' && e.target === el) closeModal();
  else if (action === 'close-modal') closeModal();
  else if (action === 'nav') { view = el.dataset.view; render(); window.scrollTo(0, 0); }
  else if (action === 'toggle-lang') { state.settings.lang = lang() === 'ar' ? 'en' : 'ar'; save(); render(); }
  else if (action === 'toggle-theme') { state.settings.theme = state.settings.theme === 'dark' ? 'light' : 'dark'; save(); render(); }
  else if (action === 'guest') {
    try { localStorage.setItem(SEEN_KEY, '1'); } catch (err) { /* ignore */ }
    render();
  }
  else if (action === 'show-login') renderLogin();
  else if (action === 'demo') loadDemo();
  else if (action === 'remove-demo') removeDemo();
  else if (action === 'add-habit') habitForm(null);
  else if (action === 'edit-habit' && habit) { closeModal(); habitForm(habit); }
  else if (action === 'detail' && habit) habitDetail(habit);
  else if (action === 'toggle-today' && habit) {
    const today = todayISO();
    setValue(habit.id, today, isDoneOn(habit, state.entries, today) ? 0 : targetOf(habit));
  }
  else if (action === 'toggle-day' && habit) {
    const iso = el.dataset.date;
    const next = isDoneOn(habit, state.entries, iso) ? 0 : targetOf(habit);
    if (!state.entries[habit.id]) state.entries[habit.id] = {};
    if (next > 0) state.entries[habit.id][iso] = next; else delete state.entries[habit.id][iso];
    save(); render(); habitDetail(habit);
  }
  else if (action === 'step' && habit) {
    const today = todayISO();
    setValue(habit.id, today, Math.max(0, valueOn(state.entries, habit.id, today) + Number(el.dataset.delta || 0)));
  }
  else if (action === 'archive' && habit) { habit.archived = true; closeModal(); save(); render(); }
  else if (action === 'unarchive' && habit) { habit.archived = false; closeModal(); save(); render(); }
  else if (action === 'del-habit' && habit) confirmDialog(t('confirmDelete'), t('yesDelete'), () => {
    state.habits = state.habits.filter((h) => h.id !== habit.id);
    delete state.entries[habit.id];
    save(); render();
  });
  else if (action === 'form-type') { readFormDraft(); formDraft.type = el.dataset.value; renderHabitForm(); }
  else if (action === 'form-sched') { readFormDraft(); formDraft.schedule.kind = el.dataset.value; renderHabitForm(); }
  else if (action === 'form-icon') { readFormDraft(); formDraft.icon = el.dataset.value; renderHabitForm(); }
  else if (action === 'form-color') { readFormDraft(); formDraft.color = el.dataset.value; renderHabitForm(); }
  else if (action === 'form-day') {
    readFormDraft();
    const d = Number(el.dataset.value);
    const days = formDraft.schedule.days;
    formDraft.schedule.days = days.includes(d) ? days.filter((x) => x !== d) : [...days, d].sort();
    renderHabitForm();
  }
  else if (action === 'install-app') installApp();
  else if (action === 'install-copy') copyInstallLink();
  else if (action === 'install-dismiss') {
    try { localStorage.setItem('thabat.installSnoozeUntil', String(Date.now() + 14 * 24 * 60 * 60 * 1000)); } catch (err) { /* ignore */ }
    render();
  }
  else if (action === 'enable-notif') {
    if (typeof Notification === 'undefined') { toast(t('notifHint')); return; }
    const perm = await Notification.requestPermission();
    toast(perm === 'granted' ? t('notifOn') : t('notifHint'));
    checkReminders();
  }
  else if (action === 'export-json') exportJson();
  else if (action === 'export-csv') exportCsv();
  else if (action === 'reset-all') confirmDialog(t('confirmReset'), t('yesDelete'), () => {
    const settings = state.settings;
    state = defaultState(); state.settings = settings;
    save(); render();
  });
  else if (action === 'google-login') {
    try {
      const ctx = await loadFirebase();
      await ctx.signInWithPopup(ctx.auth, new ctx.GoogleAuthProvider());
    } catch (err) {
      const code = err && err.code ? err.code : '';
      if (['auth/popup-blocked', 'auth/popup-closed-by-user', 'auth/cancelled-popup-request', 'auth/internal-error'].includes(code)) {
        try { const ctx = await loadFirebase(); await ctx.signInWithRedirect(ctx.auth, new ctx.GoogleAuthProvider()); return; }
        catch (e2) { /* fall through */ }
      }
      const errEl = $('#login-err');
      if (errEl) errEl.textContent = t('authError') + (code ? ' (' + code + ')' : '');
    }
  }
  else if (action === 'create-account') {
    try {
      const ctx = await loadFirebase();
      await ctx.createUserWithEmailAndPassword(ctx.auth, $('#login-email').value.trim(), $('#login-password').value);
    } catch (err) { $('#login-err').textContent = t('authError') + (err && err.code ? ' (' + err.code + ')' : ''); }
  }
  else if (action === 'forgot-password') {
    try {
      const ctx = await loadFirebase();
      await ctx.sendPasswordResetEmail(ctx.auth, $('#login-email').value.trim());
      toast(t('resetSent'));
    } catch (err) { $('#login-err').textContent = t('authError') + (err && err.code ? ' (' + err.code + ')' : ''); }
  }
  else if (action === 'sign-out') {
    try { const ctx = await loadFirebase(); await ctx.signOut(ctx.auth); } catch (err) { /* ignore */ }
  }
  else if (action === 'delete-cloud') confirmDialog(t('confirmDeleteCloud'), t('yesDelete'), async () => {
    try {
      const ctx = await loadFirebase();
      await ctx.deleteDoc(ctx.doc(ctx.db, 'users', authUser.uid, 'data', 'state'));
      toast(t('saved'));
    } catch (err) { toast(t('authError')); }
  });
  else if (action === 'delete-account') confirmDialog(t('confirmDeleteAccount'), t('yesDelete'), async () => {
    try {
      const ctx = await loadFirebase();
      await ctx.deleteDoc(ctx.doc(ctx.db, 'users', authUser.uid, 'data', 'state'));
      await ctx.deleteUser(ctx.auth.currentUser);
    } catch (err) { toast(t('authError') + (err && err.code ? ' (' + err.code + ')' : '')); }
  });
});

/* ---------- init ---------- */
if (typeof document !== 'undefined' && typeof window !== 'undefined') {
  state = loadLocal(GUEST_KEY) || defaultState();
  if (localStorage.getItem(SEEN_KEY)) render(); else renderLogin();
  if (firebaseConfigured()) loadFirebase().catch(() => { /* guest keeps working */ });
  setInterval(checkReminders, 60000);
  if ('serviceWorker' in navigator) {
    let swReloaded = false;
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (swReloaded) return; swReloaded = true; location.reload();
    });
    navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' })
      .then((reg) => reg.update()).catch(() => {});
  }
}
