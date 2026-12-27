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
    notifHint: 'الإشعارات بتوصلك والتطبيق مفتوح أو لسه مستخدم قريب (أو مثبّت). مفيش إشعارات خادم على الخطة المجانية، فلو التطبيق مقفول تمامًا من زمان التنبيه ممكن ما يوصلش.',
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
    routines: 'الروتينات', routine: 'روتين', noRoutine: 'من غير روتين', newRoutine: '➕ روتين جديد',
    routineName: 'اسم الروتين', chainDone: 'السلسلة كاملة 🎉', chainProgress: 'من السلسلة',
    anchor: 'اربطها بعادة (Habit Stacking)', anchorNone: 'من غير ربط', anchorText: 'أو اكتب المحفّز',
    anchorTextPh: 'مثال: بعد صلاة الفجر', afterHabit: 'بعد',
    templates: 'قوالب جاهزة — ابدأ بضغطة', usePack: 'استخدم القالب', packAdded: 'اتضاف القالب ✅', packExists: 'القالب ده موجود عندك أصلًا',
    challenges: 'التحديات', newChallenge: '🏆 تحدي جديد', challengeName: 'اسم التحدي', challengeDays: 'مدة التحدي',
    challengeHabit: 'عادة التحدي', createChallenge: 'إنشاء التحدي', shareChallenge: '🔗 انسخ رابط التحدي',
    joinChallenge: 'انضم للتحدي', challengeInvite: 'دعوة تحدي', challengeJoined: 'انضميت للتحدي 🎉 بالتوفيق!',
    challengeLinkCopied: 'اتنسخ رابط التحدي ✅ ابعته لصحابك', paceAhead: 'قدام الإيقاع 🚀', paceOn: 'على الإيقاع ✅', paceBehind: 'ورا الإيقاع شوية — كمّل 💪',
    challengeDone: 'خلصت التحدي 🎉', daysLeft: 'يوم فاضل', ofDays: 'من', leaderboard: 'تقدمك مقابل الإيقاع',
    challengeNote: 'المشاركة بالرابط والصورة: صحابك ينضموا من الرابط، وكل واحد تقدمه على جهازه (مفيش خادم بيتتبع حد).',
    shareImage: '🖼️ صورة إنجازي', shareImageHint: 'صورة جاهزة للمشاركة بسلسلتك وقوة عادتك',
    insights: '🧠 رؤى من بياناتك', insightsEmpty: 'لسه محتاجين بيانات أكتر (حوالي أسبوعين تسجيل) عشان نطلع رؤى موثوقة.',
    bestWeekday: 'أقوى يوم في أسبوعك', worstWeekday: 'أضعف يوم', missPattern: 'بعد ما يفوتك يوم',
    missOnce: 'لو فات يوم واحد، بترجع تاني يوم بنسبة', missTwice: 'لو فات يومين ورا بعض، بترجع بنسبة',
    trend7: 'آخر ٧ أيام مقابل اللي قبلهم', bestTime: 'أحسن وقت بتسجل فيه',
    timeMorning: 'الصبح', timeAfternoon: 'بعد الضهر', timeEvening: 'بالليل', timeNight: 'آخر الليل',
    focus: '🎯 تركيز', focusTitle: 'وضع التركيز', focusStart: 'ابدأ', focusPause: 'إيقاف مؤقت', focusResume: 'كمّل',
    focusReset: 'تصفير', focusDone: 'خلصت جلسة التركيز 🎉 اتسجلت في عادتك', breakTime: 'استراحة',
    focusCustom: 'دقائق مخصصة', focusLog: 'تسجيل وإنهاء', minutesLogged: 'اتسجلت الدقائق ✅',
    notifStatus: 'حالة الإشعارات', notifGranted: 'مفعّلة ✅', notifDenied: 'مرفوضة من المتصفح', notifDefault: 'لسه مش مفعّلة',
    notifSnoozed: 'اتأجل التذكير ٣٠ دقيقة ⏰', doneAction: 'تم ✅', snoozeAction: 'أجّل ٣٠ دقيقة',
    widgetNote: 'ودجت أندرويد اختصار سريع لفتح ثبات وتسجيل عاداتك (مش بيعرض بيانات حية من الويب).',
    moveUp: '⬆️', moveDown: '⬇️', deleteRoutine: 'حذف الروتين', confirmDeleteRoutine: 'تحذف الروتين؟ العادات هتفضل موجودة من غير روتين.',
    ungrouped: 'عادات تانية', addToRoutine: 'ضيف لروتين',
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
    notifHint: 'Notifications fire while the app is open or recently used (or installed). There is no server push on the free plan, so if the app has been fully closed for a long time a reminder may not arrive.',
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
    routines: 'Routines', routine: 'Routine', noRoutine: 'No routine', newRoutine: '➕ New routine',
    routineName: 'Routine name', chainDone: 'Chain complete 🎉', chainProgress: 'of the chain',
    anchor: 'Stack after a habit', anchorNone: 'No anchor', anchorText: 'Or write the trigger',
    anchorTextPh: 'e.g. After morning prayer', afterHabit: 'After',
    templates: 'Ready templates — start in one tap', usePack: 'Use template', packAdded: 'Template added ✅', packExists: 'You already have this template',
    challenges: 'Challenges', newChallenge: '🏆 New challenge', challengeName: 'Challenge name', challengeDays: 'Challenge length',
    challengeHabit: 'Challenge habit', createChallenge: 'Create challenge', shareChallenge: '🔗 Copy challenge link',
    joinChallenge: 'Join challenge', challengeInvite: 'Challenge invite', challengeJoined: 'You joined the challenge 🎉 Good luck!',
    challengeLinkCopied: 'Challenge link copied ✅ Send it to friends', paceAhead: 'Ahead of pace 🚀', paceOn: 'On pace ✅', paceBehind: 'A bit behind pace — keep going 💪',
    challengeDone: 'Challenge complete 🎉', daysLeft: 'days left', ofDays: 'of', leaderboard: 'Your progress vs pace',
    challengeNote: 'Sharing is by link and image: friends join from the link, and each person\'s progress stays on their device (no server tracking anyone).',
    shareImage: '🖼️ My achievement image', shareImageHint: 'A share-ready image with your streak and habit strength',
    insights: '🧠 Insights from your data', insightsEmpty: 'We need more data (about two weeks of check-ins) for reliable insights.',
    bestWeekday: 'Your strongest weekday', worstWeekday: 'Weakest weekday', missPattern: 'After a missed day',
    missOnce: 'After 1 missed day, you bounce back', missTwice: 'After 2+ missed days, you bounce back',
    trend7: 'Last 7 days vs the 7 before', bestTime: 'When you check in most',
    timeMorning: 'Morning', timeAfternoon: 'Afternoon', timeEvening: 'Evening', timeNight: 'Late night',
    focus: '🎯 Focus', focusTitle: 'Focus mode', focusStart: 'Start', focusPause: 'Pause', focusResume: 'Resume',
    focusReset: 'Reset', focusDone: 'Focus session done 🎉 Logged to your habit', breakTime: 'Break',
    focusCustom: 'Custom minutes', focusLog: 'Log & finish', minutesLogged: 'Minutes logged ✅',
    notifStatus: 'Notification status', notifGranted: 'On ✅', notifDenied: 'Blocked by browser', notifDefault: 'Not enabled yet',
    notifSnoozed: 'Reminder snoozed 30 minutes ⏰', doneAction: 'Done ✅', snoozeAction: 'Snooze 30 min',
    widgetNote: 'The Android widget is a quick shortcut to open Thabat and check in (it does not show live web data).',
    moveUp: '⬆️', moveDown: '⬇️', deleteRoutine: 'Delete routine', confirmDeleteRoutine: 'Delete this routine? Habits stay, just ungrouped.',
    ungrouped: 'Other habits', addToRoutine: 'Add to routine',
    habitDetail: 'Habit details', lastDays: 'Recent days (tap to toggle)'
  }
};

const HABIT_ICONS = ['📚', '🏃', '💧', '🧘', '💪', '✍️', '🎯', '🌅', '🛏️', '🥗', '🚭', '💰', '🧠', '🎸', '🧹', '🙏', '🎧', '🌙', '🔗'];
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


/* ---------- templates, stacking/routines, challenges, insights, focus, deep links ---------- */
const TEMPLATE_PACKS = [
  { id: 'prayer', icon: '🙏', name: { ar: 'صلاة وقرآن', en: 'Prayer & Quran' }, routine: { ar: 'روتين روحاني', en: 'Spiritual routine' }, habits: [
    { name: { ar: 'صلاة الفجر', en: 'Fajr prayer' }, icon: '🌅', color: '#F59E0B', type: 'check', schedule: { kind: 'daily' }, reminder: '05:00' },
    { name: { ar: 'قراءة قرآن', en: 'Read Quran' }, icon: '📚', color: '#2DD4BF', type: 'minutes', target: 15, schedule: { kind: 'daily' }, anchorName: { ar: 'صلاة الفجر', en: 'Fajr prayer' } },
    { name: { ar: 'أذكار الصباح', en: 'Morning adhkar' }, icon: '🧘', color: '#8B5CF6', type: 'check', schedule: { kind: 'daily' }, anchorName: { ar: 'قراءة قرآن', en: 'Read Quran' } }
  ] },
  { id: 'fitness', icon: '💪', name: { ar: 'رياضة وصحة', en: 'Fitness & health' }, routine: { ar: 'روتين الصحة', en: 'Health routine' }, habits: [
    { name: { ar: 'تمرين', en: 'Workout' }, icon: '💪', color: '#FB7185', type: 'minutes', target: 30, schedule: { kind: 'perWeek', perWeek: 4 } },
    { name: { ar: 'شرب مية', en: 'Drink water' }, icon: '💧', color: '#38BDF8', type: 'count', target: 8, unit: { ar: 'كوباية', en: 'glasses' }, schedule: { kind: 'daily' } },
    { name: { ar: 'مشي', en: 'Walk' }, icon: '🏃', color: '#A3E635', type: 'minutes', target: 20, schedule: { kind: 'daily' }, anchorName: { ar: 'تمرين', en: 'Workout' } }
  ] },
  { id: 'english', icon: '🧠', name: { ar: 'تعلم إنجليزي', en: 'Learn English' }, routine: { ar: 'روتين الإنجليزي', en: 'English routine' }, habits: [
    { name: { ar: 'كلمات إنجليزي', en: 'English words' }, icon: '🧠', color: '#8B5CF6', type: 'count', target: 10, unit: { ar: 'كلمة', en: 'words' }, schedule: { kind: 'daily' } },
    { name: { ar: 'استماع إنجليزي', en: 'English listening' }, icon: '🎧', color: '#38BDF8', type: 'minutes', target: 15, schedule: { kind: 'daily' }, anchorName: { ar: 'كلمات إنجليزي', en: 'English words' } },
    { name: { ar: 'تحدث إنجليزي', en: 'English speaking' }, icon: '✍️', color: '#F472B6', type: 'minutes', target: 10, schedule: { kind: 'perWeek', perWeek: 5 }, anchorName: { ar: 'استماع إنجليزي', en: 'English listening' } }
  ] },
  { id: 'focus', icon: '🎯', name: { ar: 'إنتاجية وتركيز', en: 'Productivity & focus' }, routine: { ar: 'روتين التركيز', en: 'Focus routine' }, habits: [
    { name: { ar: 'جلسة تركيز عميق', en: 'Deep focus session' }, icon: '🎯', color: '#8B5CF6', type: 'minutes', target: 50, schedule: { kind: 'weekdays', days: [0, 1, 2, 3, 4] }, reminder: '09:00' },
    { name: { ar: 'تخطيط اليوم', en: 'Plan the day' }, icon: '✍️', color: '#F59E0B', type: 'check', schedule: { kind: 'daily' }, reminder: '08:00' },
    { name: { ar: 'قراءة كتاب', en: 'Read a book' }, icon: '📚', color: '#2DD4BF', type: 'minutes', target: 20, schedule: { kind: 'daily' }, anchorName: { ar: 'تخطيط اليوم', en: 'Plan the day' } }
  ] },
  { id: 'sleep', icon: '🛏️', name: { ar: 'نوم وروتين مسائي', en: 'Sleep & evening routine' }, routine: { ar: 'الروتين المسائي', en: 'Evening routine' }, habits: [
    { name: { ar: 'قفل الموبايل قبل النوم', en: 'Phone off before bed' }, icon: '🛏️', color: '#38BDF8', type: 'check', schedule: { kind: 'daily' }, reminder: '22:30' },
    { name: { ar: 'مراجعة اليوم', en: 'Review the day' }, icon: '✍️', color: '#FACC15', type: 'minutes', target: 5, schedule: { kind: 'daily' }, anchorName: { ar: 'قفل الموبايل قبل النوم', en: 'Phone off before bed' } },
    { name: { ar: 'نوم بدري', en: 'Sleep early' }, icon: '🌙', color: '#8B5CF6', type: 'check', schedule: { kind: 'daily' }, reminder: '23:00', anchorName: { ar: 'مراجعة اليوم', en: 'Review the day' } }
  ] }
];
function normName(n) { return String(n || '').trim().toLowerCase().replace(/\s+/g, ' '); }
/* Adds a template pack to a state object (mutates). Dedupe by habit name:
   re-adding a pack never duplicates; anchors link to existing habits by name. */
function applyTemplatePack(st, packId, language, today, idGen) {
  const pack = TEMPLATE_PACKS.find((x) => x.id === packId);
  if (!pack) return { added: 0, skipped: 0 };
  today = today || todayISO(); idGen = idGen || uid;
  const pick = (o) => (typeof o === 'string' ? o : (o[language] || o.ar));
  let routine = (st.routines || []).find((r) => normName(r.name) === normName(pick(pack.routine)));
  if (!routine) {
    routine = { id: idGen(), name: pick(pack.routine), icon: pack.icon, habitIds: [] };
    st.routines = st.routines || []; st.routines.push(routine);
  }
  let added = 0, skipped = 0;
  const byName = new Map(st.habits.map((h) => [normName(h.name), h]));
  for (const spec of pack.habits) {
    const name = pick(spec.name);
    let habit = byName.get(normName(name));
    if (habit) { skipped++; habit.archived = false; }
    else {
      habit = sanitizeHabit({
        id: idGen(), name, icon: spec.icon, color: spec.color, type: spec.type,
        target: spec.target || 1, unit: spec.unit ? pick(spec.unit) : '',
        schedule: Object.assign({ days: [0, 1, 2, 3, 4, 5, 6], perWeek: 3 }, spec.schedule),
        reminder: spec.reminder || '', archived: false, source: 'user', createdAt: today,
        routineId: routine.id
      });
      st.habits.push(habit); byName.set(normName(name), habit); added++;
    }
    if (!routine.habitIds.includes(habit.id)) routine.habitIds.push(habit.id);
    habit.routineId = routine.id;
    if (spec.anchorName && !habit.anchorHabitId) {
      const anchor = byName.get(normName(pick(spec.anchorName)));
      if (anchor && anchor.id !== habit.id) habit.anchorHabitId = anchor.id;
    }
  }
  return { added, skipped };
}
/* Ordered routine groups for Today: [{routine|null, habits, done, total, chainComplete}] */
function routineGroups(st, today) {
  today = today || todayISO();
  const active = st.habits.filter((h) => !h.archived && isScheduled(h, today));
  const byId = new Map(active.map((h) => [h.id, h]));
  const placed = new Set();
  const groups = [];
  for (const r of st.routines || []) {
    const habits = (r.habitIds || []).map((id) => byId.get(id)).filter(Boolean);
    if (!habits.length) continue;
    habits.forEach((h) => placed.add(h.id));
    const done = habits.filter((h) => isDoneOn(h, st.entries, today)).length;
    groups.push({ routine: r, habits, done, total: habits.length, chainComplete: done === habits.length });
  }
  const rest = active.filter((h) => !placed.has(h.id));
  if (rest.length) {
    const done = rest.filter((h) => isDoneOn(h, st.entries, today)).length;
    groups.push({ routine: null, habits: rest, done, total: rest.length, chainComplete: done === rest.length });
  }
  return groups;
}
function moveInRoutine(st, routineId, habitId, delta) {
  const r = (st.routines || []).find((x) => x.id === routineId);
  if (!r) return false;
  const i = r.habitIds.indexOf(habitId), j = i + delta;
  if (i < 0 || j < 0 || j >= r.habitIds.length) return false;
  [r.habitIds[i], r.habitIds[j]] = [r.habitIds[j], r.habitIds[i]];
  return true;
}

/* Challenges: encoded in URL hash, no server. */
function b64urlEncode(str) {
  const bytes = new TextEncoder().encode(str);
  let bin = ''; bytes.forEach((b) => { bin += String.fromCharCode(b); });
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}
function b64urlDecode(s) {
  const b64 = String(s).replace(/-/g, '+').replace(/_/g, '/');
  const bin = atob(b64 + '='.repeat((4 - b64.length % 4) % 4));
  return new TextDecoder().decode(Uint8Array.from(bin, (c) => c.charCodeAt(0)));
}
function encodeChallenge(ch, habit) {
  return b64urlEncode(JSON.stringify({ v: 1, name: ch.name, days: ch.days, habit: {
    name: habit.name, icon: habit.icon, color: habit.color, type: habit.type,
    target: habit.target, unit: habit.unit, schedule: habit.schedule } }));
}
function decodeChallenge(code) {
  try {
    const o = JSON.parse(b64urlDecode(code));
    if (!o || o.v !== 1 || !o.habit || !String(o.habit.name || '').trim()) return null;
    const days = [7, 21, 30].includes(Number(o.days)) ? Number(o.days) : 21;
    return { name: String(o.name || o.habit.name).slice(0, 80), days, habit: o.habit };
  } catch (e) { return null; }
}
function challengeProgress(ch, habit, entries, today) {
  today = today || todayISO();
  const start = ch.startDate, end = addDaysISO(start, ch.days - 1);
  const elapsed = Math.max(0, Math.min(ch.days,
    Math.round((parseISO(today) - parseISO(start)) / 86400000) + 1));
  let done = 0;
  for (let i = 0; i < ch.days; i++) {
    const iso = addDaysISO(start, i);
    if (iso > today) break;
    if (isDoneOn(habit, entries, iso)) done++;
  }
  const expected = Math.min(ch.days, elapsed); // pace: one done day per elapsed day
  return { done, days: ch.days, elapsed, endDate: end, daysLeft: Math.max(0, ch.days - elapsed),
    pct: ch.days ? done / ch.days : 0,
    pace: done > expected ? 'ahead' : (done >= expected - 1 ? 'on' : 'behind'),
    complete: done >= ch.days, finished: today > end };
}

/* Insights from own (non-demo, active) data. Returns null-ish fields when data is thin. */
function computeInsights(st, today) {
  today = today || todayISO();
  const habits = st.habits.filter((h) => !h.archived && h.source !== 'demo');
  const out = { observations: 0, enough: false, bestWeekday: null, worstWeekday: null,
    afterOneMiss: null, afterTwoMiss: null, trend: null, bestTimeBucket: null };
  if (!habits.length) return out;
  const weekday = Array.from({ length: 7 }, () => ({ done: 0, total: 0 }));
  let oneMiss = { back: 0, total: 0 }, twoMiss = { back: 0, total: 0 };
  let last7 = { score: 0, total: 0 }, prev7 = { score: 0, total: 0 };
  for (const h of habits) {
    if (h.schedule.kind === 'perWeek') continue; // weekday/miss logic is for scheduled-day habits
    let missRun = 0;
    for (let i = 89; i >= 1; i--) { // exclude today (pending)
      const iso = addDaysISO(today, -i);
      if (iso < h.createdAt || !isScheduled(h, iso)) continue;
      const done = isDoneOn(h, st.entries, iso);
      out.observations++;
      const wd = weekday[dayOfWeek(iso)]; wd.total++; if (done) wd.done++;
      if (i <= 7) { last7.total++; last7.score += ratioOn(h, st.entries, iso); }
      else if (i <= 14) { prev7.total++; prev7.score += ratioOn(h, st.entries, iso); }
      if (missRun === 1) { oneMiss.total++; if (done) oneMiss.back++; }
      else if (missRun >= 2) { twoMiss.total++; if (done) twoMiss.back++; }
      missRun = done ? 0 : missRun + 1;
    }
  }
  const rated = weekday.map((w, i) => ({ day: i, rate: w.total >= 3 ? w.done / w.total : null, total: w.total }))
    .filter((w) => w.rate !== null);
  if (rated.length >= 3) {
    out.bestWeekday = rated.reduce((a, b) => (b.rate > a.rate ? b : a));
    out.worstWeekday = rated.reduce((a, b) => (b.rate < a.rate ? b : a));
    if (out.bestWeekday.day === out.worstWeekday.day) out.worstWeekday = null;
  }
  if (oneMiss.total >= 3) out.afterOneMiss = oneMiss.back / oneMiss.total;
  if (twoMiss.total >= 3) out.afterTwoMiss = twoMiss.back / twoMiss.total;
  if (last7.total >= 5 && prev7.total >= 5) {
    out.trend = { last: last7.score / last7.total, prev: prev7.score / prev7.total };
  }
  const buckets = { morning: 0, afternoon: 0, evening: 0, night: 0 };
  let stamps = 0;
  for (const h of habits) {
    for (const ts of Object.values((st.checkedAt || {})[h.id] || {})) {
      const hr = new Date(ts).getHours(); stamps++;
      if (hr >= 5 && hr < 12) buckets.morning++;
      else if (hr >= 12 && hr < 17) buckets.afternoon++;
      else if (hr >= 17 && hr < 23) buckets.evening++;
      else buckets.night++;
    }
  }
  if (stamps >= 10) out.bestTimeBucket = Object.entries(buckets).sort((a, b) => b[1] - a[1])[0][0];
  out.enough = out.observations >= 14;
  return out;
}

/* Focus timer state machine (pure). phases: idle|focus|break|done */
function createFocus(focusMin, breakMin) {
  return { phase: 'idle', focusMin: Math.max(1, focusMin || 25), breakMin: Math.max(1, breakMin || 5),
    remainingSec: Math.max(1, focusMin || 25) * 60, running: false, loggedMin: 0 };
}
function focusTransition(f, event) {
  const n = Object.assign({}, f);
  if (event === 'start') {
    if (n.phase === 'idle' || n.phase === 'done') { n.phase = 'focus'; n.remainingSec = n.focusMin * 60; n.loggedMin = 0; }
    n.running = true;
  } else if (event === 'pause') n.running = false;
  else if (event === 'reset') { n.phase = 'idle'; n.remainingSec = n.focusMin * 60; n.running = false; n.loggedMin = 0; }
  else if (event === 'tick' && n.running && (n.phase === 'focus' || n.phase === 'break')) {
    n.remainingSec = Math.max(0, n.remainingSec - 1);
    if (n.remainingSec === 0) {
      if (n.phase === 'focus') { n.phase = 'break'; n.remainingSec = n.breakMin * 60; n.loggedMin = n.focusMin; }
      else { n.phase = 'done'; n.running = false; }
    }
  } else if (event === 'finish-early' && n.phase === 'focus') {
    const elapsedMin = Math.floor((n.focusMin * 60 - n.remainingSec) / 60);
    n.loggedMin = Math.max(0, elapsedMin); n.phase = 'done'; n.running = false; n.remainingSec = 0;
  }
  return n;
}

/* Deep links: ?view=today|habits|stats|more&action=add-habit|done|snooze&habit=ID, #challenge=CODE */
function parseDeepLink(search, hash) {
  const q = new URLSearchParams(String(search || '').replace(/^\?/, ''));
  const v = q.get('view');
  const action = q.get('action');
  const m = String(hash || '').match(/challenge=([A-Za-z0-9_-]+)/);
  return {
    view: ['today', 'habits', 'stats', 'more'].includes(v) ? v : null,
    action: ['add-habit', 'done', 'snooze'].includes(action) ? action : null,
    habitId: q.get('habit') || null,
    challengeCode: m ? m[1] : null
  };
}
/* Which reminders should notify right now (pure; snoozes/notified are maps). */
function dueNotifications(habits, entries, now, snoozes, notified) {
  const hhmm = pad2(now.getHours()) + ':' + pad2(now.getMinutes());
  const today = todayISO(now);
  return habits.filter((h) => !h.archived && h.reminder && h.reminder <= hhmm &&
    isScheduled(h, today) && !isDoneOn(h, entries, today) &&
    !(snoozes && snoozes[h.id] > now.getTime()) &&
    !(notified && notified[h.id + ':' + today]));
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { dateISO, todayISO, addDaysISO, dayOfWeek, weekStartISO, isScheduled, targetOf,
    valueOn, ratioOn, isDoneOn, doneInWeek, weekMet, currentStreak, bestStreak, habitStrength,
    completionRate, todayProgress, csvCell, installPlatform, isStandaloneDisplay, installSnoozed,
    TEMPLATE_PACKS, normName, applyTemplatePack, routineGroups, moveInRoutine,
    encodeChallenge, decodeChallenge, challengeProgress, computeInsights,
    createFocus, focusTransition, parseDeepLink, dueNotifications,
    sanitizeState, sanitizeHabit, stripDemo, mergeStates, defaultState };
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
  return { settings: { lang: 'ar', theme: 'dark', snoozes: {} }, habits: [], entries: {}, checkedAt: {}, routines: [], challenges: [] };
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
    anchorHabitId: str(h.anchorHabitId, 80) || '',
    anchorText: str(h.anchorText, 80),
    routineId: str(h.routineId, 80) || '',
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
  // checkedAt timestamps (optional, backward compatible)
  s.checkedAt = {};
  if (raw.checkedAt && typeof raw.checkedAt === 'object') {
    for (const [hid, map] of Object.entries(raw.checkedAt).slice(0, 500)) {
      if (!ids.has(hid) || !map || typeof map !== 'object') continue;
      const out = {};
      for (const [iso, ts] of Object.entries(map).slice(0, 4000)) {
        const n = Number(ts);
        if (/^\d{4}-\d{2}-\d{2}$/.test(iso) && isFinite(n) && n > 0) out[iso] = n;
      }
      if (Object.keys(out).length) s.checkedAt[hid] = out;
    }
  }
  // routines: authoritative membership/order; habit.routineId derived from it
  s.routines = [];
  const habitById = new Map(s.habits.map((h) => [h.id, h]));
  const claimed = new Set();
  if (Array.isArray(raw.routines)) {
    for (const r of raw.routines.slice(0, 100)) {
      if (!r || typeof r !== 'object' || !str(r.id, 80) || !str(r.name, 80).trim()) continue;
      const seen = new Set();
      const habitIds = (Array.isArray(r.habitIds) ? r.habitIds : [])
        .filter((id) => ids.has(id) && !claimed.has(id) && !seen.has(id) && seen.add(id)).slice(0, 200);
      habitIds.forEach((id) => claimed.add(id));
      s.routines.push({ id: str(r.id, 80), name: str(r.name, 80).trim(),
        icon: HABIT_ICONS.includes(r.icon) ? r.icon : '🎯', habitIds });
    }
  }
  for (const h of s.habits) {
    const owner = s.routines.find((r) => r.habitIds.includes(h.id));
    h.routineId = owner ? owner.id : '';
    if (h.anchorHabitId && (h.anchorHabitId === h.id || !ids.has(h.anchorHabitId))) h.anchorHabitId = '';
  }
  // challenges
  s.challenges = [];
  if (Array.isArray(raw.challenges)) {
    for (const c of raw.challenges.slice(0, 100)) {
      if (!c || typeof c !== 'object' || !str(c.id, 80) || !ids.has(c.habitId)) continue;
      s.challenges.push({ id: str(c.id, 80), name: str(c.name, 80).trim() || 'Challenge',
        days: [7, 21, 30].includes(Number(c.days)) ? Number(c.days) : 21,
        habitId: c.habitId,
        startDate: /^\d{4}-\d{2}-\d{2}$/.test(c.startDate || '') ? c.startDate : todayISO(),
        source: c.source === 'demo' ? 'demo' : 'user' });
    }
  }
  // notification snoozes {habitId: epochMs}
  s.settings.snoozes = {};
  const rawSnoozes = raw.settings && raw.settings.snoozes;
  if (rawSnoozes && typeof rawSnoozes === 'object') {
    for (const [hid, ts] of Object.entries(rawSnoozes).slice(0, 200)) {
      const n = Number(ts);
      if (ids.has(hid) && isFinite(n) && n > Date.now() - 86400000) s.settings.snoozes[hid] = n;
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
  for (const id of demoIds) { delete c.entries[id]; if (c.checkedAt) delete c.checkedAt[id]; }
  c.routines = (c.routines || []).map((r) => Object.assign({}, r,
    { habitIds: (r.habitIds || []).filter((id) => !demoIds.has(id)) }));
  c.challenges = (c.challenges || []).filter((ch) => ch.source !== 'demo' && !demoIds.has(ch.habitId));
  if (c.settings && c.settings.snoozes) for (const id of demoIds) delete c.settings.snoozes[id];
  for (const h of c.habits) if (demoIds.has(h.anchorHabitId)) h.anchorHabitId = '';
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
  const checkedAt = {};
  for (const src of [l.checkedAt, c.checkedAt]) {
    for (const [hid, map] of Object.entries(src || {})) {
      checkedAt[hid] = checkedAt[hid] || {};
      for (const [iso, ts] of Object.entries(map)) {
        checkedAt[hid][iso] = Math.max(checkedAt[hid][iso] || 0, ts);
      }
    }
  }
  const unionById = (a, b) => {
    const m = new Map(); (a || []).forEach((x) => m.set(x.id, x));
    (b || []).forEach((x) => m.set(x.id, x)); return [...m.values()];
  };
  // Routines union by id (cloud wins), but keep local-only habit memberships appended.
  const routines = unionById(l.routines, c.routines).map((r) => {
    const localR = (l.routines || []).find((x) => x.id === r.id);
    const extra = localR ? localR.habitIds.filter((id) => !r.habitIds.includes(id)) : [];
    return Object.assign({}, r, { habitIds: [...r.habitIds, ...extra] });
  });
  return sanitizeState({
    settings: c.habits.length ? c.settings : l.settings,
    habits: [...habitMap.values()], entries, checkedAt,
    routines, challenges: unionById(l.challenges, c.challenges)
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
  if (!state.checkedAt) state.checkedAt = {};
  if (value > 0) {
    state.entries[habitId][iso] = Math.min(100000, value);
    if (iso === todayISO()) {
      if (!state.checkedAt[habitId]) state.checkedAt[habitId] = {};
      state.checkedAt[habitId][iso] = Date.now();
    }
  } else {
    delete state.entries[habitId][iso];
    if (state.checkedAt[habitId]) delete state.checkedAt[habitId][iso];
  }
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


/* ---------- templates / routines / challenges / focus / share UI ---------- */
function templatesHtml() {
  return '<section class="card"><h2>🧩 ' + esc(t('templates')) + '</h2><div class="pack-grid">' +
    TEMPLATE_PACKS.map((p) => '<div class="pack"><div class="pack-ic">' + esc(p.icon) + '</div>' +
      '<strong>' + esc(p.name[lang()] || p.name.ar) + '</strong>' +
      '<p class="muted small">' + p.habits.map((h) => esc(h.name[lang()] || h.name.ar)).join(' · ') + '</p>' +
      '<button class="btn secondary small-btn" data-action="use-pack" data-id="' + esc(p.id) + '">' + esc(t('usePack')) + '</button></div>').join('') +
    '</div></section>';
}
function anchorLabel(h) {
  if (h.anchorText) return '🔗 ' + h.anchorText;
  if (h.anchorHabitId) {
    const a = state.habits.find((x) => x.id === h.anchorHabitId);
    if (a) return '🔗 ' + t('afterHabit') + ' ' + a.icon + ' ' + a.name;
  }
  return '';
}
function challengesHtml() {
  const list = (state.challenges || []).map((ch) => {
    const habit = state.habits.find((h) => h.id === ch.habitId);
    if (!habit) return '';
    const p = challengeProgress(ch, habit, state.entries);
    const paceLabel = p.complete ? t('challengeDone')
      : p.pace === 'ahead' ? t('paceAhead') : p.pace === 'on' ? t('paceOn') : t('paceBehind');
    return '<div class="challenge"><div class="row"><strong>🏆 ' + esc(ch.name) + '</strong>' +
      '<span class="badge">' + p.done + '/' + p.days + ' ' + esc(t('days')) + '</span>' +
      '<span class="badge">' + esc(paceLabel) + '</span></div>' +
      '<div class="bar"><div style="width:' + Math.round(p.pct * 100) + '%;background:' + habit.color + '"></div></div>' +
      '<p class="muted small">' + esc(habit.icon + ' ' + habit.name) + ' · ' + p.daysLeft + ' ' + esc(t('daysLeft')) +
      ' · ' + esc(t('leaderboard')) + ': ' + p.done + ' ' + esc(t('ofDays')) + ' ' + Math.min(p.elapsed, p.days) + '</p>' +
      '<div class="row"><button class="btn secondary small-btn" data-action="share-challenge" data-id="' + esc(ch.id) + '">' + esc(t('shareChallenge')) + '</button>' +
      '<button class="btn ghost small-btn" data-action="share-image" data-id="' + esc(habit.id) + '">' + esc(t('shareImage')) + '</button>' +
      '<button class="btn ghost small-btn" data-action="del-challenge" data-id="' + esc(ch.id) + '">' + esc(t('del')) + '</button></div></div>';
  }).join('');
  return '<section class="card"><h2>🏆 ' + esc(t('challenges')) + '</h2>' + list +
    '<p class="muted small">' + esc(t('challengeNote')) + '</p>' +
    '<button class="btn secondary" data-action="new-challenge">' + esc(t('newChallenge')) + '</button></section>';
}
function challengeForm() {
  const act = activeHabits();
  if (!act.length) { toast(t('emptyTitle')); return; }
  openModal('<h2>' + esc(t('newChallenge')) + '</h2><form id="challenge-form">' +
    '<label for="cf-name">' + esc(t('challengeName')) + '</label>' +
    '<input type="text" id="cf-name" maxlength="80" required placeholder="21 ' + esc(t('days')) + '">' +
    '<label for="cf-habit">' + esc(t('challengeHabit')) + '</label>' +
    '<select id="cf-habit">' + act.map((h) => '<option value="' + esc(h.id) + '">' + esc(h.icon + ' ' + h.name) + '</option>').join('') + '</select>' +
    '<label>' + esc(t('challengeDays')) + '</label><div class="chips">' +
    [7, 21, 30].map((d) => '<button type="button" class="chip cf-days' + (d === 21 ? ' active' : '') + '" data-days="' + d + '">' + d + ' ' + esc(t('days')) + '</button>').join('') + '</div>' +
    '<div class="row" style="margin-top:16px"><button class="btn" type="submit" style="flex:1">' + esc(t('createChallenge')) + '</button>' +
    '<button class="btn secondary" type="button" data-action="close-modal">' + esc(t('cancel')) + '</button></div></form>');
  let days = 21;
  document.querySelectorAll('.cf-days').forEach((b) => b.addEventListener('click', () => {
    days = Number(b.dataset.days);
    document.querySelectorAll('.cf-days').forEach((x) => x.classList.toggle('active', x === b));
  }));
  $('#challenge-form').addEventListener('submit', (e) => {
    e.preventDefault();
    state.challenges = state.challenges || [];
    state.challenges.push({ id: uid(), name: $('#cf-name').value.trim() || 'Challenge',
      days, habitId: $('#cf-habit').value, startDate: todayISO(), source: 'user' });
    closeModal(); save(); render(); toast(t('saved'));
  });
}
function challengeLink(ch) {
  const habit = state.habits.find((h) => h.id === ch.habitId);
  return location.origin + location.pathname + '#challenge=' + encodeChallenge(ch, habit);
}
async function shareChallenge(ch) {
  const link = challengeLink(ch);
  try {
    if (navigator.share) { await navigator.share({ title: ch.name, text: ch.name, url: link }); return; }
    throw new Error('no share');
  } catch (e) {
    if (e && e.name === 'AbortError') return;
    try { await navigator.clipboard.writeText(link); toast(t('challengeLinkCopied')); }
    catch (e2) { openModal('<h2>' + esc(t('shareChallenge')) + '</h2><input type="text" readonly value="' + esc(link) + '">'); }
  }
}
function joinChallengePrompt(code) {
  const decoded = decodeChallenge(code);
  if (!decoded) return;
  const spec = sanitizeHabit(Object.assign({}, decoded.habit, { id: uid(), createdAt: todayISO() }));
  if (!spec) return;
  openModal('<h2>🏆 ' + esc(t('challengeInvite')) + '</h2>' +
    '<p><strong>' + esc(decoded.name) + '</strong> — ' + decoded.days + ' ' + esc(t('days')) + '</p>' +
    '<p class="muted">' + esc(spec.icon + ' ' + spec.name) + ' · ' + esc(scheduleLabel(spec)) + '</p>' +
    '<p class="muted small">' + esc(t('challengeNote')) + '</p>' +
    '<div class="row"><button class="btn" id="join-challenge" style="flex:1">' + esc(t('joinChallenge')) + '</button>' +
    '<button class="btn secondary" data-action="close-modal">' + esc(t('cancel')) + '</button></div>');
  $('#join-challenge').addEventListener('click', () => {
    let habit = state.habits.find((h) => normName(h.name) === normName(spec.name) && h.source !== 'demo');
    if (!habit) { habit = spec; state.habits.push(habit); } else habit.archived = false;
    state.challenges = state.challenges || [];
    if (!state.challenges.some((c) => c.habitId === habit.id && normName(c.name) === normName(decoded.name))) {
      state.challenges.push({ id: uid(), name: decoded.name, days: decoded.days,
        habitId: habit.id, startDate: todayISO(), source: 'user' });
    }
    closeModal(); save(); view = 'today'; render(); toast(t('challengeJoined'));
  });
}
/* Share image: 1080x1080 canvas PNG with streak/strength + branding. */
function shareImage(habit) {
  const today = todayISO();
  const streak = currentStreak(habit, state.entries, today);
  const strength = Math.round(habitStrength(habit, state.entries, today) * 100);
  const unit = habit.schedule.kind === 'perWeek' ? t('weeks') : t('days');
  const canvas = document.createElement('canvas');
  canvas.width = 1080; canvas.height = 1080;
  const ctx = canvas.getContext('2d');
  const grad = ctx.createLinearGradient(0, 0, 1080, 1080);
  grad.addColorStop(0, '#14102E'); grad.addColorStop(1, '#6D28D9');
  ctx.fillStyle = grad; ctx.fillRect(0, 0, 1080, 1080);
  ctx.textAlign = 'center'; ctx.fillStyle = '#F59E0B';
  ctx.font = '800 64px system-ui, sans-serif';
  ctx.fillText('ثبات | Thabat', 540, 170);
  ctx.font = '200px system-ui, sans-serif';
  ctx.fillText(habit.icon, 540, 460);
  ctx.fillStyle = '#FFFFFF'; ctx.font = '800 72px system-ui, sans-serif';
  ctx.fillText(habit.name.slice(0, 40), 540, 580);
  ctx.font = '800 110px system-ui, sans-serif'; ctx.fillStyle = '#F59E0B';
  ctx.fillText('🔥 ' + streak + ' ' + unit, 540, 740);
  ctx.fillStyle = '#DDD6FE'; ctx.font = '600 54px system-ui, sans-serif';
  ctx.fillText('💪 ' + t('strength') + ' ' + strength + '٪', 540, 840);
  ctx.font = '500 40px system-ui, sans-serif'; ctx.fillStyle = '#B8B0E0';
  ctx.fillText(t('tagline') + ' · omargabo83.github.io/Habit-Tracker', 540, 990);
  canvas.toBlob(async (blob) => {
    if (!blob) return;
    const file = new File([blob], 'thabat-achievement.png', { type: 'image/png' });
    try {
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({ files: [file], title: 'ثبات | Thabat' }); return;
      }
      throw new Error('no file share');
    } catch (e) {
      if (e && e.name === 'AbortError') return;
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a'); a.href = url; a.download = 'thabat-achievement.png'; a.click();
      setTimeout(() => URL.revokeObjectURL(url), 2000);
    }
  }, 'image/png');
}
/* Focus timer UI (state machine is pure; this drives it with an interval). */
let focusState = null, focusHabitId = null, focusTimer = null, wakeLock = null;
function openFocus(habit) {
  focusHabitId = habit.id;
  focusState = createFocus(Math.min(50, targetOf(habit)) || 25, 5);
  renderFocus(habit);
}
function focusClock(sec) { return pad2(Math.floor(sec / 60)) + ':' + pad2(sec % 60); }
function renderFocus(habit) {
  const f = focusState;
  const presets = [15, 25, 50].map((m) =>
    '<button type="button" class="chip' + (f.focusMin === m ? ' active' : '') + '" data-action="focus-preset" data-min="' + m + '">' + m + ' ' + esc(t('minShort')) + '</button>').join('');
  openModal('<h2>' + esc(t('focusTitle')) + ' — ' + esc(habit.icon + ' ' + habit.name) + '</h2>' +
    '<div class="focus-clock">' + focusClock(f.remainingSec) + '</div>' +
    '<p class="muted" style="text-align:center">' + esc(f.phase === 'break' ? '☕ ' + t('breakTime') : t('focus')) + '</p>' +
    '<div class="chips" style="justify-content:center">' + presets + '</div>' +
    '<label for="focus-custom">' + esc(t('focusCustom')) + '</label>' +
    '<input type="number" id="focus-custom" min="1" max="480" value="' + f.focusMin + '">' +
    '<div class="row" style="margin-top:16px;justify-content:center">' +
    (f.running
      ? '<button class="btn" data-action="focus-pause">' + esc(t('focusPause')) + '</button>'
      : '<button class="btn" data-action="focus-start">' + esc(f.phase === 'idle' || f.phase === 'done' ? t('focusStart') : t('focusResume')) + '</button>') +
    '<button class="btn secondary" data-action="focus-finish">' + esc(t('focusLog')) + '</button>' +
    '<button class="btn ghost" data-action="focus-close">' + esc(t('cancel')) + '</button></div>');
}
function stopFocusLoop() {
  if (focusTimer) { clearInterval(focusTimer); focusTimer = null; }
  if (wakeLock) { wakeLock.release().catch(() => {}); wakeLock = null; }
}
function logFocusMinutes() {
  const habit = state.habits.find((h) => h.id === focusHabitId);
  if (!habit || !focusState || focusState.loggedMin <= 0) return;
  const today = todayISO();
  const mins = focusState.loggedMin;
  focusState.loggedMin = 0; // never double-log (break transition + finish button)
  setValue(habit.id, today, valueOn(state.entries, habit.id, today) + mins);
  toast(t('focusDone'));
}
function focusTick() {
  const before = focusState.phase;
  focusState = focusTransition(focusState, 'tick');
  const habit = state.habits.find((h) => h.id === focusHabitId);
  if (before === 'focus' && focusState.phase === 'break') {
    logFocusMinutes();
    if (navigator.vibrate) navigator.vibrate([200, 100, 200]);
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) { const ac = new AC(); const o = ac.createOscillator(); o.frequency.value = 880;
        o.connect(ac.destination); o.start(); o.stop(ac.currentTime + 0.4); }
    } catch (e) { /* sound optional */ }
  }
  if (focusState.phase === 'done') stopFocusLoop();
  if (habit && $('#modal-root').innerHTML) renderFocus(habit);
}
async function startFocusLoop() {
  stopFocusLoop();
  focusTimer = setInterval(focusTick, 1000);
  try { if (navigator.wakeLock) wakeLock = await navigator.wakeLock.request('screen'); } catch (e) { /* optional */ }
}
function insightsHtml() {
  const ins = computeInsights(state);
  if (!ins.enough) {
    return '<section class="card"><h2>' + esc(t('insights')) + '</h2><p class="muted">' + esc(t('insightsEmpty')) + '</p></section>';
  }
  const rows = [];
  if (ins.bestWeekday) rows.push(['🌟 ' + t('bestWeekday'), t('weekDaysShort')[ins.bestWeekday.day] + ' · ' + Math.round(ins.bestWeekday.rate * 100) + '٪']);
  if (ins.worstWeekday) rows.push(['🌧️ ' + t('worstWeekday'), t('weekDaysShort')[ins.worstWeekday.day] + ' · ' + Math.round(ins.worstWeekday.rate * 100) + '٪']);
  if (ins.afterOneMiss !== null) rows.push(['↩️ ' + t('missPattern'), t('missOnce') + ' ' + Math.round(ins.afterOneMiss * 100) + '٪' +
    (ins.afterTwoMiss !== null ? ' · ' + t('missTwice') + ' ' + Math.round(ins.afterTwoMiss * 100) + '٪' : '')]);
  if (ins.trend) rows.push(['📈 ' + t('trend7'), Math.round(ins.trend.last * 100) + '٪ ← ' + Math.round(ins.trend.prev * 100) + '٪']);
  if (ins.bestTimeBucket) rows.push(['🕐 ' + t('bestTime'), t('time' + ins.bestTimeBucket[0].toUpperCase() + ins.bestTimeBucket.slice(1))]);
  if (!rows.length) return '<section class="card"><h2>' + esc(t('insights')) + '</h2><p class="muted">' + esc(t('insightsEmpty')) + '</p></section>';
  return '<section class="card"><h2>' + esc(t('insights')) + '</h2>' +
    rows.map(([a, b]) => '<div class="row insight-row"><span>' + esc(a) + '</span><strong>' + esc(b) + '</strong></div>').join('') + '</section>';
}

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
    (anchorLabel(h) ? '<div class="meta anchor">' + esc(anchorLabel(h)) + '</div>' : '') +
    (h.type !== 'check' && withControls ? '<div class="bar"><div style="width:' + pct + '%;background:' + h.color + '"></div></div>' : '') +
    weekDots(h) +
    '<div class="row" style="margin-top:8px"><button class="btn ghost small-btn" data-action="detail" data-id="' + esc(h.id) + '">' + esc(t('habitDetail')) + '</button>' +
    (h.type === 'minutes' && withControls ? '<button class="btn secondary small-btn" data-action="focus" data-id="' + esc(h.id) + '">' + esc(t('focus')) + '</button>' : '') + '</div>' +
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
      '<button class="btn secondary" data-action="demo">' + esc(t('demo')) + '</button></div></section>' + templatesHtml() + challengesHtml();
    return h;
  }
  const groups = routineGroups(state, today);
  if (!due.length) {
    h += '<section class="card"><h2>' + esc(t('today')) + '</h2><p class="muted">' + esc(t('noHabitsToday')) + '</p></section>';
  } else {
    for (const g of groups) {
      const title = g.routine ? esc(g.routine.icon + ' ' + g.routine.name) : esc(t('today'));
      const chain = g.routine
        ? ' <span class="badge">' + (g.chainComplete ? esc(t('chainDone')) : g.done + '/' + g.total + ' ' + esc(t('chainProgress'))) + '</span>' : '';
      h += '<section class="card"><h2>' + title + chain + '</h2>' +
        g.habits.map((x) => habitRow(x, true)).join('') + '</section>';
    }
  }
  h += challengesHtml();
  if (rest.length) {
    h += '<section class="card"><h2 class="muted">' + esc(t('habits')) + '</h2>' +
      rest.map((x) => habitRow(x, false)).join('') + '</section>';
  }
  h += '<button class="btn" data-action="add-habit" style="width:100%">' + esc(t('addHabit')) + '</button>';
  return h;
}
function viewHabits() {
  const act = activeHabits(), arc = state.habits.filter((x) => x.archived);
  let routinesCard = '<section class="card"><h2>🔗 ' + esc(t('routines')) + '</h2>';
  for (const r of state.routines || []) {
    const members = r.habitIds.map((id) => state.habits.find((h) => h.id === id)).filter(Boolean);
    routinesCard += '<div class="routine"><div class="row"><strong>' + esc(r.icon + ' ' + r.name) + '</strong>' +
      '<span class="spacer"></span>' +
      '<button class="btn ghost small-btn" data-action="del-routine" data-id="' + esc(r.id) + '">' + esc(t('deleteRoutine')) + '</button></div>' +
      members.map((m, i) => '<div class="row routine-member"><span>' + (i + 1) + '. ' + esc(m.icon + ' ' + m.name) +
        (anchorLabel(m) ? ' <span class="muted small">' + esc(anchorLabel(m)) + '</span>' : '') + '</span>' +
        '<span class="spacer"></span>' +
        '<button class="icon-btn" data-action="routine-up" data-routine="' + esc(r.id) + '" data-id="' + esc(m.id) + '" aria-label="up">' + esc(t('moveUp')) + '</button>' +
        '<button class="icon-btn" data-action="routine-down" data-routine="' + esc(r.id) + '" data-id="' + esc(m.id) + '" aria-label="down">' + esc(t('moveDown')) + '</button></div>').join('') +
      '</div>';
  }
  routinesCard += '<button class="btn secondary" data-action="new-routine">' + esc(t('newRoutine')) + '</button></section>';
  let h = '<section class="card"><h2>' + esc(t('activeHabits')) + '</h2>' +
    (act.length ? act.map((x) => habitRow(x, true)).join('') : '<p class="muted">' + esc(t('emptyTitle')) + '</p>') + '</section>';
  if (arc.length) {
    h += '<section class="card"><h2>' + esc(t('archived')) + '</h2>' + arc.map((x) =>
      '<div class="habit"><div class="ic" style="background:' + x.color + '">' + esc(x.icon) + '</div>' +
      '<div class="main"><div class="name">' + esc(x.name) + '</div><div class="meta">' + esc(scheduleLabel(x)) + '</div></div>' +
      '<button class="btn secondary small-btn" data-action="unarchive" data-id="' + esc(x.id) + '">' + esc(t('unarchive')) + '</button></div>').join('') + '</section>';
  }
  h += routinesCard + templatesHtml();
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
  if (!act.length) return '<section class="card empty"><div class="big">📊</div><p>' + esc(t('noStats')) + '</p></section>' + insightsHtml();
  const today = todayISO();
  const total = act.reduce((n, h) => n + Object.keys(state.entries[h.id] || {}).length, 0);
  const consistency = act.reduce((n, h) => n + completionRate(h, state.entries, 30, today), 0) / act.length;
  const byStrength = [...act].sort((a, b) => habitStrength(b, state.entries, today) - habitStrength(a, state.entries, today));
  let h = '<section class="card"><div class="stat-grid">' +
    '<div class="stat"><div class="label">' + esc(t('consistency')) + ' (' + esc(t('last30')) + ')</div><div class="value">' + Math.round(consistency * 100) + '٪</div></div>' +
    '<div class="stat"><div class="label">' + esc(t('totalCheckins')) + '</div><div class="value">' + total + '</div></div>' +
    '<div class="stat"><div class="label">' + esc(t('bestHabit')) + '</div><div class="value" style="font-size:1.05rem">' + esc(byStrength[0].icon + ' ' + byStrength[0].name) + '</div></div>' +
    '<div class="stat"><div class="label">' + esc(t('weakestHabit')) + '</div><div class="value" style="font-size:1.05rem">' + esc(byStrength[byStrength.length - 1].icon + ' ' + byStrength[byStrength.length - 1].name) + '</div></div>' +
    '</div><p class="muted small">' + esc(t('strengthHint')) + '</p></section>' + insightsHtml() + challengesHtml();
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
    '<div class="row" style="margin-top:14px"><span style="flex:1">' + esc(t('notifStatus')) + ': <strong>' +
    esc(typeof Notification === 'undefined' ? t('notifDefault')
      : Notification.permission === 'granted' ? t('notifGranted')
      : Notification.permission === 'denied' ? t('notifDenied') : t('notifDefault')) + '</strong></span>' +
    '<button class="btn secondary" data-action="enable-notif">' + esc(t('enableNotif')) + '</button></div>' +
    '<p class="muted small">' + esc(t('notifHint')) + '</p>' +
    '<p class="muted small">📱 ' + esc(t('widgetNote')) + '</p></section>';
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
    reminder: '', archived: false, source: 'user', createdAt: todayISO(),
    anchorHabitId: '', anchorText: '', routineId: ''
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
    '<label for="hf-anchor">' + esc(t('anchor')) + '</label>' +
    '<select id="hf-anchor"><option value="">' + esc(t('anchorNone')) + '</option>' +
    state.habits.filter((x) => x.id !== d.id && !x.archived).map((x) =>
      '<option value="' + esc(x.id) + '"' + (d.anchorHabitId === x.id ? ' selected' : '') + '>' + esc(x.icon + ' ' + x.name) + '</option>').join('') + '</select>' +
    '<label for="hf-anchor-text">' + esc(t('anchorText')) + '</label>' +
    '<input type="text" id="hf-anchor-text" maxlength="80" placeholder="' + esc(t('anchorTextPh')) + '" value="' + esc(d.anchorText || '') + '">' +
    '<label for="hf-routine">' + esc(t('routine')) + '</label>' +
    '<select id="hf-routine"><option value="">' + esc(t('noRoutine')) + '</option>' +
    (state.routines || []).map((r) =>
      '<option value="' + esc(r.id) + '"' + (d.routineId === r.id ? ' selected' : '') + '>' + esc(r.icon + ' ' + r.name) + '</option>').join('') + '</select>' +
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
    state.routines = state.routines || [];
    for (const r of state.routines) {
      r.habitIds = r.habitIds.filter((id) => id !== clean.id);
      if (r.id === clean.routineId) r.habitIds.push(clean.id);
    }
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
  const anchor = $('#hf-anchor'); if (anchor) formDraft.anchorHabitId = anchor.value;
  const anchorText = $('#hf-anchor-text'); if (anchorText) formDraft.anchorText = anchorText.value.trim();
  const routine = $('#hf-routine'); if (routine) formDraft.routineId = routine.value;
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
    (h.type === 'minutes' ? '<button class="btn" data-action="focus" data-id="' + esc(h.id) + '">' + esc(t('focus')) + '</button>' : '') +
    '<button class="btn secondary" data-action="share-image" data-id="' + esc(h.id) + '">' + esc(t('shareImage')) + '</button>' +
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
    '<a class="btn secondary" href="https://github.com/OmarGabo83/Habit-Tracker/releases/download/v1.1.0/Thabat.apk">' + esc(t('apkBtn')) + '</a>' +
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
const notifiedToday = {};
async function checkReminders() {
  if (!state || typeof Notification === 'undefined' || Notification.permission !== 'granted') return;
  const due = dueNotifications(state.habits, state.entries, new Date(),
    state.settings.snoozes || {}, notifiedToday);
  for (const h of due) {
    notifiedToday[h.id + ':' + todayISO()] = true;
    const options = { body: h.icon + ' ' + h.name, icon: 'icon-192.png', tag: 'thabat-' + h.id,
      data: { habitId: h.id },
      actions: [{ action: 'done', title: t('doneAction') }, { action: 'snooze', title: t('snoozeAction') }] };
    try {
      const reg = navigator.serviceWorker && await navigator.serviceWorker.getRegistration();
      if (reg && reg.showNotification) await reg.showNotification(t('appName'), options);
      else new Notification(t('appName'), options);
    } catch (e) {
      try { new Notification(t('appName'), { body: options.body, icon: options.icon }); } catch (e2) { /* ignore */ }
    }
  }
}
function snoozeHabit(habitId, minutes) {
  state.settings.snoozes = state.settings.snoozes || {};
  state.settings.snoozes[habitId] = Date.now() + (minutes || 30) * 60000;
  delete notifiedToday[habitId + ':' + todayISO()];
  save(); toast(t('notifSnoozed'));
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
    if (state.checkedAt) delete state.checkedAt[habit.id];
    (state.routines || []).forEach((r) => { r.habitIds = r.habitIds.filter((x) => x !== habit.id); });
    state.challenges = (state.challenges || []).filter((c) => c.habitId !== habit.id);
    state.habits.forEach((h) => { if (h.anchorHabitId === habit.id) h.anchorHabitId = ''; });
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
  else if (action === 'use-pack') {
    const res = applyTemplatePack(state, id, lang(), todayISO(), uid);
    state = sanitizeState(state) || state;
    save(); render(); toast(res.added ? t('packAdded') : t('packExists'));
  }
  else if (action === 'new-routine') {
    openModal('<h2>' + esc(t('newRoutine')) + '</h2><form id="routine-form">' +
      '<label for="rf-name">' + esc(t('routineName')) + '</label>' +
      '<input type="text" id="rf-name" maxlength="80" required>' +
      '<div class="row" style="margin-top:16px"><button class="btn" type="submit" style="flex:1">' + esc(t('save')) + '</button>' +
      '<button class="btn secondary" type="button" data-action="close-modal">' + esc(t('cancel')) + '</button></div></form>');
    $('#routine-form').addEventListener('submit', (ev) => {
      ev.preventDefault();
      state.routines = state.routines || [];
      state.routines.push({ id: uid(), name: $('#rf-name').value.trim(), icon: '🔗', habitIds: [] });
      closeModal(); save(); render();
    });
  }
  else if (action === 'del-routine') confirmDialog(t('confirmDeleteRoutine'), t('yesDelete'), () => {
    state.routines = (state.routines || []).filter((r) => r.id !== id);
    state.habits.forEach((h) => { if (h.routineId === id) h.routineId = ''; });
    save(); render();
  });
  else if (action === 'routine-up' || action === 'routine-down') {
    if (moveInRoutine(state, el.dataset.routine, id, action === 'routine-up' ? -1 : 1)) { save(); render(); }
  }
  else if (action === 'new-challenge') challengeForm();
  else if (action === 'share-challenge') {
    const ch = (state.challenges || []).find((c) => c.id === id);
    if (ch) shareChallenge(ch);
  }
  else if (action === 'del-challenge') {
    state.challenges = (state.challenges || []).filter((c) => c.id !== id);
    save(); render();
  }
  else if (action === 'share-image' && habit) shareImage(habit);
  else if (action === 'focus' && habit) openFocus(habit);
  else if (action === 'focus-preset') {
    const habit2 = state.habits.find((h) => h.id === focusHabitId);
    focusState = createFocus(Number(el.dataset.min) || 25, 5);
    if (habit2) renderFocus(habit2);
  }
  else if (action === 'focus-start') {
    const custom = $('#focus-custom');
    if (custom && focusState.phase === 'idle') {
      focusState = createFocus(Math.min(480, Math.max(1, Number(custom.value) || 25)), 5);
    }
    focusState = focusTransition(focusState, 'start');
    const habit2 = state.habits.find((h) => h.id === focusHabitId);
    startFocusLoop(); if (habit2) renderFocus(habit2);
  }
  else if (action === 'focus-pause') {
    focusState = focusTransition(focusState, 'pause'); stopFocusLoop();
    const habit2 = state.habits.find((h) => h.id === focusHabitId);
    if (habit2) renderFocus(habit2);
  }
  else if (action === 'focus-finish') {
    focusState = focusTransition(focusState, 'finish-early');
    stopFocusLoop(); logFocusMinutes(); closeModal(); render();
  }
  else if (action === 'focus-close') { stopFocusLoop(); closeModal(); }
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
  const link = parseDeepLink(location.search, location.hash);
  if (link.view) view = link.view;
  if (localStorage.getItem(SEEN_KEY) || link.action || link.challengeCode) render(); else renderLogin();
  if (link.action || link.challengeCode) {
    try { localStorage.setItem(SEEN_KEY, '1'); } catch (e) { /* ignore */ }
    history.replaceState(null, '', location.pathname);
    if (link.action === 'add-habit') habitForm(null);
    else if (link.action === 'done' && link.habitId) {
      const h = state.habits.find((x) => x.id === link.habitId);
      if (h) setValue(h.id, todayISO(), targetOf(h));
    } else if (link.action === 'snooze' && link.habitId) snoozeHabit(link.habitId, 30);
    if (link.challengeCode) joinChallengePrompt(link.challengeCode);
  }
  if (firebaseConfigured()) loadFirebase().catch(() => { /* guest keeps working */ });
  setInterval(checkReminders, 30000);
  checkReminders();
  if ('serviceWorker' in navigator) {
    let swReloaded = false;
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (swReloaded) return; swReloaded = true; location.reload();
    });
    navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' })
      .then((reg) => reg.update()).catch(() => {});
  }
}
