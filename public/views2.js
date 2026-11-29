'use strict';

/* ============================================================
   Views — classes + class detail
   ============================================================ */

function scheduleText(cls) {
  return cls.schedule
    .map((s) => s.dayMm + ' ' + s.start + '–' + s.end)
    .join(' · ');
}

function nextLessonOf(cls) {
  return cls.lessons.find((l) => l.date >= today());
}

function classCardHtml(cls) {
  const m = classMetrics(cls);
  const teacher = teacherById(cls.teacherId);
  const next = nextLessonOf(cls);
  return '<article class="teacher-card" data-route="#/classes/' + cls.id + '">' +
    '<div class="teacher-top">' +
      '<span class="subject-code cs" style="width:46px;height:46px;border-radius:12px">CS</span>' +
      '<div><h3>' + esc(cls.nameMm) + '</h3><p class="sub">' + esc(cls.name) + ' · ' + esc(cls.code) + '</p></div>' +
      '<div class="rating"><b>' + pctNum(m.progress) + '%</b><span class="sub">တိုးတက်မှု</span></div>' +
    '</div>' +
    '<div class="row" style="gap:9px">' + avatar(teacher, 32) +
      '<div style="min-width:0"><div class="cu-name">' + (teacher ? esc(teacher.name) : '—') + '</div>' +
      '<div class="cu-sub">' + (teacher ? esc(teacher.designation) : '') + '</div></div></div>' +
    '<div class="teacher-metrics">' +
      '<div class="tm"><strong>' + m.students + '</strong><span>ကျောင်းသား</span></div>' +
      '<div class="tm"><strong>' + pctNum(m.assessment) + '%</strong><span>ပျမ်းမျှ အမှတ်</span></div>' +
      '<div class="tm"><strong>' + pctNum(m.attendance) + '%</strong><span>တက်ရောက်မှု</span></div>' +
    '</div>' +
    '<div class="perf-line"><span class="bar-label">သင်ရိုး လွှမ်းခြုံမှု</span>' + progressBar(m.coverage * 100) + '<b>' + m.delivered + '/' + m.totalLessons + '</b></div>' +
    '<div class="row between" style="border-top:1px solid var(--line);padding-top:12px;gap:8px">' +
      '<span class="sub">' + (next ? 'နောက် သင်ခန်းစာ · ' + fmtShort(next.date) : 'သင်ခန်းစာ အားလုံး ပြီးစီး') + '</span>' +
      '<span class="link-more">အသေးစိတ် ' + icon('chevronRight') + '</span></div>' +
  '</article>';
}

function classesView() {
  const classes = scopeClasses();
  const isStudent = App.user.role === 'student';

  if (isStudent) {
    const student = myStudent();
    if (!student || !classes.length) return emptyState('အတန်း မတွေ့ပါ');
    const cls = classes[0];
    const m = classMetrics(cls);
    const teacher = teacherById(cls.teacherId);
    const nextLessons = cls.lessons.filter((l) => l.date >= today()).slice(0, 4);
    return pageHead({
      eyebrow: 'My class',
      title: esc(cls.nameMm) + ' · ' + esc(cls.code),
      sub: 'ကွန်ပျူတာသိပ္ပံ အတန်း အချက်အလက်၊ အချိန်ဇယားနှင့် လာမည့် သင်ခန်းစာများ။'
    }) +
    '<div class="detail-grid"><div class="detail-stack">' +
      '<section class="card"><div class="card-head"><div><div class="card-title">အတန်း အချက်အလက်</div>' +
      '<div class="card-sub">' + esc(cls.name) + '</div></div>' +
      '<span class="badge good">' + m.students + ' ကျောင်းသား</span></div>' +
      '<div class="card-body"><div class="info-list">' +
      '<div class="kv"><span>အတန်းကုဒ်</span><strong>' + esc(cls.code) + '</strong></div>' +
      '<div class="kv"><span>အခန်း</span><strong>' + esc(cls.room) + '</strong></div>' +
      '<div class="kv"><span>အချိန်ဇယား</span><strong>' + esc(scheduleText(cls)) + '</strong></div>' +
      '<div class="kv"><span>အတန်းပိုင်ဆရာ</span><strong>' + (teacher ? esc(teacher.name) : '—') + '</strong></div>' +
      '<div class="kv"><span>အတန်း ပျမ်းမျှ တိုးတက်မှု</span><strong>' + pctNum(m.progress) + '%</strong></div>' +
      '<div class="kv"><span>အတန်း ပျမ်းမျှ အမှတ်</span><strong>' + pctNum(m.assessment) + '%</strong></div>' +
      '</div><div class="divider"></div>' +
      '<div class="row between"><span class="sub">သင်ရိုး လွှမ်းခြုံမှု</span><b style="font-size:12px">' + m.delivered + ' / ' + m.totalLessons + ' သင်ခန်းစာ</b></div>' +
      '<div class="mt-1">' + progressBar(m.coverage * 100) + '</div>' +
      '</div></section>' +
      '<section class="card"><div class="card-head"><div><div class="card-title">လာမည့် သင်ခန်းစာများ</div>' +
      '<div class="card-sub">' + nextLessons.length + ' ခု စီစဉ်ထား</div></div></div>' +
      '<div class="card-body"><div class="lesson-list">' +
      (nextLessons.length
        ? nextLessons.map((l) =>
          '<div class="lesson-row upcoming"><span class="lesson-order">' + l.order + '</span>' +
          '<div class="lesson-info"><strong>' + esc(l.title) + '</strong><span>' + esc(l.titleEn) + '</span></div>' +
          '<div class="lesson-meta">' + fmtShort(l.date) + '</div></div>'
        ).join('')
        : '<div class="sub">လာမည့် သင်ခန်းစာ မရှိသေးပါ။</div>') +
      '</div></div></section>' +
    '</div><div class="detail-stack">' +
      '<section class="card"><div class="card-head"><div><div class="card-title">အတန်းပိုင်ဆရာ</div></div></div>' +
      '<div class="card-body">' +
      '<div class="row" style="gap:12px">' + avatar(teacher, 48) +
      '<div><div class="cu-name">' + (teacher ? esc(teacher.name) : '—') + '</div>' +
      '<div class="cu-sub">' + (teacher ? esc(teacher.designation) : '') + '</div>' +
      '<div class="mt-1">' + (teacher ? stars(teacher.rating) : '') + '</div></div></div>' +
      '<div class="divider"></div>' +
      '<div class="info-list">' +
      '<div class="kv"><span>အီးမေးလ်</span><strong style="font-family:var(--font)">' + (teacher ? esc(teacher.email) : '—') + '</strong></div>' +
      '<div class="kv"><span>ဖုန်း</span><strong style="font-family:var(--font)">' + (teacher ? esc(teacher.phone) : '—') + '</strong></div>' +
      '</div></div></section>' +
      '<section class="card"><div class="card-head"><div><div class="card-title">အတန်း အခြေအနေ</div>' +
      '<div class="card-sub">ကျောင်းသား ' + m.students + ' ဦး</div></div></div>' +
      '<div class="card-body">' + stackedStatus(m.list.map((x) => x.m)) + '</div></section>' +
    '</div></div>';
  }

  const cards = classes
    .map((c) => ({ c: c, m: classMetrics(c) }))
    .sort((a, b) => b.m.progress - a.m.progress)
    .map((x) => classCardHtml(x.c))
    .join('');

  return pageHead({
    eyebrow: 'Class management',
    title: App.user.role === 'teacher' ? 'ကျွန်ုပ်၏ အတန်းများ' : 'အတန်းများ',
    sub: 'အတန်း တစ်ခုချင်းစီ၏ ကျောင်းသား တိုးတက်မှု၊ အချိန်ဇယားနှင့် သင်ကြားမှု မှတ်တမ်းများ။',
    actions: '<span class="chip soft"><i class="dot"></i>ကွန်ပျူတာသိပ္ပံ · ' + classes.length + ' အတန်း</span>'
  }) +
  (cards ? '<div class="teacher-grid">' + cards + '</div>' : emptyState('အတန်း မရှိသေးပါ'));
}

function classDetailView(id) {
  const cls = classById(id);
  if (!cls) return emptyState('အတန်း မတွေ့ပါ');
  const m = classMetrics(cls);
  const teacher = teacherById(cls.teacherId);
  const tabs = [
    { key: 'overview', label: 'အနှစ်ချုပ်' },
    { key: 'roster', label: 'ကျောင်းသားစာရင်း' },
    { key: 'lessons', label: 'သင်ခန်းစာများ' },
    { key: 'assessments', label: 'အကဲဖြတ်မှုများ' },
    { key: 'attendance', label: 'တက်ရောက်မှု' }
  ];
  if (tabs.every((t) => t.key !== App.ui.classTab)) App.ui.classTab = 'overview';

  const tabBar = '<div class="tabs">' + tabs.map((t) =>
    '<button class="tab ' + (App.ui.classTab === t.key ? 'active' : '') + '" data-action="class-tab" data-tab="' + t.key + '">' + t.label + '</button>'
  ).join('') + '</div>';

  let body = '';
  if (App.ui.classTab === 'overview') body = classOverviewTab(cls, m, teacher);
  else if (App.ui.classTab === 'roster') body = classRosterTab(cls, m);
  else if (App.ui.classTab === 'lessons') body = classLessonsTab(cls);
  else if (App.ui.classTab === 'assessments') body = classAssessmentsTab(cls);
  else body = classAttendanceTab(cls);

  return backLink('#/classes', 'အတန်းများ') +
  '<div class="profile-head">' + avatar(teacher || cls, 66) +
    '<div class="ph-main"><h1>' + esc(cls.nameMm) + '</h1><div class="ph-meta">' +
    '<span>' + icon('classes') + esc(cls.name) + ' · ' + esc(cls.code) + '</span>' +
    '<span>' + icon('user') + (teacher ? esc(teacher.name) : '—') + '</span>' +
    '<span>' + icon('pin') + esc(cls.room) + '</span>' +
    '<span>' + icon('clock') + esc(scheduleText(cls)) + '</span></div></div>' +
    '<div class="ph-side">' + ring(m.progress * 100, { size: 108, stroke: 9, sub: 'တိုးတက်မှု' }) + '</div></div>' +
  '<div class="row between wrap" style="margin-bottom:16px">' + tabBar +
    '<span class="badge good">' + m.students + ' ကျောင်းသား · ' + m.delivered + '/' + m.totalLessons + ' သင်ခန်းစာ</span></div>' +
  body;
}

function classOverviewTab(cls, m, teacher) {
  const recent = cls.sessions.slice().sort((a, b) => (a.date < b.date ? 1 : -1)).slice(0, 5);
  const recentRows = recent.map((s) => {
    const lesson = cls.lessons.find((l) => l.id === s.lessonId);
    const records = Object.values(s.records);
    const present = records.filter((r) => r === 'present' || r === 'late').length;
    return '<tr><td class="num">' + fmtDate(s.date) + '<div class="sub">' + weekday(s.date) + '</div></td>' +
      '<td><div class="cu-name" style="max-width:230px">' + esc(lesson ? lesson.title : '—') + '</div>' +
      '<div class="cu-sub">' + esc(lesson ? lesson.titleEn : '') + '</div></td>' +
      '<td class="num">' + present + '/' + records.length + '</td>' +
      '<td>' + miniProgress(records.length ? (present / records.length) * 100 : 0) + '</td></tr>';
  }).join('');

  const topRows = m.top.map((x, i) =>
    '<div class="feed-item" style="cursor:pointer" data-route="#/students/' + x.student.id + '">' +
    '<span class="lesson-order" style="border-color:transparent;background:' + (i === 0 ? 'var(--gold-soft)' : 'var(--surface-2)') + ';color:' + (i === 0 ? 'var(--gold-deep)' : 'var(--muted)') + '">' + (i + 1) + '</span>' +
    '<div class="feed-body" style="flex:1"><p style="display:flex;justify-content:space-between;gap:8px"><span>' + esc(x.student.name) + '</span><b style="font-size:12px">' + pctNum(x.m.progress) + '%</b></p>' +
    '<span>အမှတ် ' + pctNum(x.m.assessment) + '% · တက်ရောက်မှု ' + pctNum(x.m.attendance) + '%</span></div></div>'
  ).join('');

  return '<div class="kpi-grid">' +
    kpi({ label: 'ကျောင်းသား', icon: 'students', value: m.students, sub: 'အတန်းအရွယ် အပြည့်' }) +
    kpi({ label: 'ပျမ်းမျှ တိုးတက်မှု', icon: 'target', tone: 'gold', value: pctNum(m.progress), unit: '%', sub: 'ကျောင်းသား အားလုံး၏ ပျမ်းမျှ' }) +
    kpi({ label: 'ပျမ်းမျှ အမှတ်', icon: 'award', tone: 'blue', value: pctNum(m.assessment), unit: '%', sub: 'အကဲဖြတ်မှု အားလုံး' }) +
    kpi({ label: 'တက်ရောက်မှု', icon: 'calendar', tone: 'amber', value: pctNum(m.attendance), unit: '%', sub: cls.sessions.length + ' ကြိမ် မှတ်တမ်း' }) +
    kpi({ label: 'သင်ရိုး လွှမ်းခြုံမှု', icon: 'book', value: m.delivered + '/' + m.totalLessons, sub: pctNum(m.coverage) + '% ပို့ချပြီး' }) +
  '</div>' +
  '<div class="detail-grid"><div class="detail-stack">' +
    '<section class="card"><div class="card-head"><div><div class="card-title">မကြာသေးမီ အတန်းများ</div>' +
    '<div class="card-sub">နောက်ဆုံး သင်တန်း ၅ ခု</div></div>' +
    '<button class="link-more" data-action="class-tab" data-tab="attendance">တက်ရောက်မှု ' + icon('chevronRight') + '</button></div>' +
    '<div class="table-wrap"><table class="table"><thead><tr><th>ရက်စွဲ</th><th>သင်ခန်းစာ</th><th>တက်ရောက်</th><th>နှုန်း</th></tr></thead>' +
    '<tbody>' + (recentRows || '<tr><td colspan="4"><div class="sub">မှတ်တမ်း မရှိသေးပါ။</div></td></tr>') + '</tbody></table></div></section>' +
    '<section class="card"><div class="card-head"><div><div class="card-title">ထိပ်တန်း ကျောင်းသားများ</div>' +
    '<div class="card-sub">အတန်းအတွင်း တိုးတက်မှု အမြင့်ဆုံး</div></div></div>' +
    '<div class="card-body"><div class="feed">' + (topRows || '<div class="sub">ဒေတာ မရှိပါ။</div>') + '</div></div></section>' +
  '</div><div class="detail-stack">' +
    '<section class="card"><div class="card-head"><div><div class="card-title">အတန်း အချက်အလက်</div></div></div>' +
    '<div class="card-body"><div class="info-list">' +
    '<div class="kv"><span>အတန်းကုဒ်</span><strong>' + esc(cls.code) + '</strong></div>' +
    '<div class="kv"><span>အခန်း</span><strong>' + esc(cls.room) + '</strong></div>' +
    '<div class="kv"><span>အချိန်ဇယား</span><strong>' + esc(scheduleText(cls)) + '</strong></div>' +
    '<div class="kv"><span>အတန်းပိုင်ဆရာ</span><strong>' + (teacher ? esc(teacher.name) : '—') + '</strong></div>' +
    '<div class="kv"><span>ဘာသာရပ်</span><strong>ကွန်ပျူတာသိပ္ပံ</strong></div>' +
    '</div></div></section>' +
    '<section class="card"><div class="card-head"><div><div class="card-title">အခြေအနေ ဖြန့်ဝေမှု</div>' +
    '<div class="card-sub">ကောင်းမွန် · စောင့်ကြည့် · အာရုံစိုက်ရန်</div></div></div>' +
    '<div class="card-body">' + stackedStatus(m.list.map((x) => x.m)) + '</div></section>' +
  '</div></div>';
}

function classRosterTab(cls, m) {
  const rows = m.list
    .slice()
    .sort((a, b) => a.student.roll - b.student.roll)
    .map((x) =>
    '<tr class="row-link" data-route="#/students/' + x.student.id + '">' +
    '<td class="num">' + x.student.roll + '</td>' +
    '<td><div class="cell-user">' + avatar(x.student, 34) + '<div><div class="cu-name">' + esc(x.student.name) + '</div>' +
    '<div class="cu-sub">' + esc(x.student.nameEn) + '</div></div></div></td>' +
    '<td>' + miniProgress(x.m.progress * 100) + '</td>' +
    '<td class="num">' + pctNum(x.m.assessment) + '%</td>' +
    '<td class="num">' + pctNum(x.m.attendance) + '%</td>' +
    '<td>' + statusBadge(x.m.status) + '</td>' +
    '<td class="right">' + icon('chevronRight', 'chev') + '</td></tr>'
  ).join('');
  return '<section class="card"><div class="toolbar"><div><div class="card-title">ကျောင်းသား စာရင်း</div>' +
    '<div class="card-sub">အမှတ်စဉ်အလိုက် · တိုးတက်မှု အစဉ်</div></div>' +
    '<span class="spacer"></span><span class="count">' + m.students + ' ဦး</span></div>' +
    '<div class="table-wrap"><table class="table"><thead><tr>' +
    '<th>အမှတ်စဉ်</th><th>ကျောင်းသား</th><th>တိုးတက်မှု</th><th>အမှတ်</th><th>တက်ရောက်မှု</th><th>အခြေအနေ</th><th></th>' +
    '</tr></thead><tbody>' + rows + '</tbody></table></div></section>';
}

function classLessonsTab(cls) {
  const total = cls.studentIds.length;
  const blocks = cls.lessons.map((l) => {
    const done = l.completedBy.length;
    const ratio = total ? done / total : 0;
    const delivered = l.date <= today();
    const open = App.ui.lessonOpen === l.id;
    return '<div class="lesson-row ' + (delivered && ratio > 0 ? 'done' : '') + '">' +
      '<span class="lesson-order">' + (delivered ? l.order : l.order) + '</span>' +
      '<div class="lesson-info"><strong>' + esc(l.title) + '</strong><span>' + esc(l.titleEn) + ' · ' + fmtDate(l.date) + '</span></div>' +
      '<div class="lesson-meta">' + done + '/' + total + '</div>' +
      '<div class="lesson-actions">' + (delivered
        ? '<button class="btn ghost sm" data-action="open-lesson" data-lesson="' + l.id + '">' + (open ? 'ပိတ်ရန်' : 'စီမံရန်') + '</button>'
        : '<span class="badge gold">မတိုင်မီ</span>') + '</div></div>' +
      (open
        ? '<div class="lesson-students">' + studentsOfClass(cls).map((s) => {
          const checked = l.completedBy.includes(s.id);
          return '<button class="checkchip ' + (checked ? 'done' : '') + '" data-action="toggle-lesson" data-class="' + cls.id + '" data-lesson="' + l.id + '" data-student="' + s.id + '" data-done="' + (checked ? '1' : '0') + '">' +
            '<span class="box">' + icon('check') + '</span><span class="name">' + esc(s.name) + '</span></button>';
        }).join('') + '</div>'
        : '');
  }).join('');

  return '<section class="card"><div class="card-head"><div><div class="card-title">သင်ခန်းစာ တိုးတက်မှု</div>' +
    '<div class="card-sub">ကျောင်းသား တစ်ဦးချင်း ပြီးစီးမှုကို စီမံနိုင်သည် · စုစုပေါင်း ' + cls.lessons.length + ' ခု</div></div>' +
    '<span class="badge good">' + deliveredLessons(cls).length + ' ခု ပို့ချပြီး</span></div>' +
    '<div class="card-body"><div class="lesson-list">' + blocks + '</div></div></section>';
}

function classAssessmentsTab(cls) {
  const a = pickedAssessment(cls);
  const stats = assessmentStats(a, cls);
  const options = cls.assessments.map((x) =>
    '<option value="' + x.id + '" ' + (x.id === a.id ? 'selected' : '') + '>' + esc(x.title) + ' · ' + fmtShort(x.date) + ' · ' + x.maxScore + ' မှတ်</option>'
  ).join('');

  const rows = studentsOfClass(cls).map((s) => {
    const raw = a.scores[s.id];
    const has = typeof raw === 'number';
    const p = has ? (raw / a.maxScore) * 100 : 0;
    return '<tr><td><div class="cell-user">' + avatar(s, 32) + '<div><div class="cu-name">' + esc(s.name) + '</div>' +
      '<div class="cu-sub">အမှတ်စဉ် ' + s.roll + '</div></div></div></td>' +
      '<td class="right"><input class="score-input" type="number" min="0" max="' + a.maxScore + '" step="0.5" value="' + (has ? raw : '') + '" placeholder="—" ' +
      'data-change="score" data-class="' + cls.id + '" data-assessment="' + a.id + '" data-student="' + s.id + '" /><span class="score-of">/ ' + a.maxScore + '</span></td>' +
      '<td>' + miniProgress(p) + '</td>' +
      '<td>' + (has ? (p >= 75 ? '<span class="badge good">ကောင်း</span>' : p >= 50 ? '<span class="badge watch">အလယ်အလတ်</span>' : '<span class="badge risk">အားနည်း</span>') : '<span class="badge muted">မထည့်ရသေး</span>') + '</td></tr>';
  }).join('');

  return '<section class="card"><div class="toolbar">' +
    '<div><div class="card-title">အကဲဖြတ်မှု အမှတ်များ</div><div class="card-sub">အမှတ် ပြင်ဆင်လိုပါက ကွက်ထဲတွင် ရိုက်ထည့်ပါ — အလိုအလျောက် သိမ်းဆည်းပါမည်။</div></div>' +
    '<span class="spacer"></span>' +
    '<select class="select" data-change="assessment-pick">' + options + '</select></div>' +
    '<div class="card-body" style="border-bottom:1px solid var(--line)"><div class="stat-row">' +
    '<div class="stat"><div class="stat-value">' + (stats.average == null ? '—' : stats.average.toFixed(1)) + '</div><div class="stat-label">ပျမ်းမျှ (' + a.maxScore + ' မှတ်)</div></div>' +
    '<div class="stat"><div class="stat-value">' + (stats.highest == null ? '—' : stats.highest) + '</div><div class="stat-label">အမြင့်ဆုံး</div></div>' +
    '<div class="stat"><div class="stat-value">' + (stats.lowest == null ? '—' : stats.lowest) + '</div><div class="stat-label">အနိမ့်ဆုံး</div></div>' +
    '<div class="stat"><div class="stat-value">' + stats.entered + '/' + stats.total + '</div><div class="stat-label">အမှတ် ထည့်ပြီး</div></div>' +
    '<div class="stat"><div class="stat-value">' + fmtShort(a.date) + '</div><div class="stat-label">' + esc(a.titleEn) + '</div></div>' +
    '</div></div>' +
    '<div class="table-wrap"><table class="table"><thead><tr><th>ကျောင်းသား</th><th class="right">အမှတ်</th><th>ရာခိုင်နှုန်း</th><th>အဆင့်</th></tr></thead>' +
    '<tbody>' + rows + '</tbody></table></div></section>';
}

function classAttendanceTab(cls) {
  if (!cls.sessions.length) return emptyState('တက်ရောက်မှု မှတ်တမ်း မရှိသေးပါ', 'သင်ခန်းစာ စတင်ပြီးပါက ဤနေရာတွင် မှတ်တမ်းတင်နိုင်ပါမည်။');
  const session = pickedSession(cls);
  const lesson = cls.lessons.find((l) => l.id === session.lessonId);
  const options = cls.sessions.slice().sort((a, b) => (a.date < b.date ? 1 : -1)).map((s) => {
    const l = cls.lessons.find((x) => x.id === s.lessonId);
    return '<option value="' + s.id + '" ' + (s.id === session.id ? 'selected' : '') + '>' + fmtDate(s.date) + ' · ' + esc(l ? l.titleEn : '') + '</option>';
  }).join('');
  const records = Object.values(session.records);
  const present = records.filter((r) => r === 'present').length;
  const late = records.filter((r) => r === 'late').length;
  const absent = records.filter((r) => r === 'absent').length;

  const rows = studentsOfClass(cls).map((s) => {
    const st = session.records[s.id] || 'none';
    const seg = ['present', 'late', 'absent'].map((key) => {
      const labels = { present: 'တက်', late: 'နောက်ကျ', absent: 'မတက်' };
      return '<button class="' + (st === key ? 'on-' + key : '') + '" data-action="attendance" data-class="' + cls.id + '" data-lesson="' + session.lessonId + '" data-student="' + s.id + '" data-status="' + key + '">' + labels[key] + '</button>';
    }).join('');
    return '<tr><td><div class="cell-user">' + avatar(s, 32) + '<div><div class="cu-name">' + esc(s.name) + '</div>' +
      '<div class="cu-sub">အမှတ်စဉ် ' + s.roll + '</div></div></div></td>' +
      '<td><div class="seg">' + seg + '</div></td>' +
      '<td>' + (st === 'present' ? '<span class="badge good">တက်ရောက်</span>' : st === 'late' ? '<span class="badge watch">နောက်ကျ</span>' : st === 'absent' ? '<span class="badge risk">မတက်ရောက်</span>' : '<span class="badge muted">မမှတ်တမ်းတင်</span>') + '</td></tr>';
  }).join('');

  return '<section class="card"><div class="toolbar">' +
    '<div><div class="card-title">တက်ရောက်မှု မှတ်တမ်း</div><div class="card-sub">အတန်း တက်ရောက်မှုကို တစ်ဦးချင်း ပြင်ဆင်နိုင်သည်။</div></div>' +
    '<span class="spacer"></span><select class="select" data-change="session-pick">' + options + '</select></div>' +
    '<div class="card-body" style="border-bottom:1px solid var(--line)">' +
    '<div class="row between wrap" style="margin-bottom:12px"><div><b style="font-family:var(--font-mm)">' + esc(lesson ? lesson.title : '') + '</b>' +
    '<div class="sub">' + fmtDate(session.date) + ' · ' + weekday(session.date) + '</div></div>' +
    '<span class="badge info">' + pctNum(records.length ? (present + late) / records.length : 0) + '% တက်ရောက်</span></div>' +
    '<div class="stat-row">' +
    '<div class="stat"><div class="stat-value">' + present + '</div><div class="stat-label">တက်ရောက်</div></div>' +
    '<div class="stat"><div class="stat-value">' + late + '</div><div class="stat-label">နောက်ကျ</div></div>' +
    '<div class="stat"><div class="stat-value">' + absent + '</div><div class="stat-label">မတက်ရောက်</div></div>' +
    '<div class="stat"><div class="stat-value">' + records.length + '</div><div class="stat-label">စုစုပေါင်း</div></div></div></div>' +
    '<div class="table-wrap"><table class="table"><thead><tr><th>ကျောင်းသား</th><th>အခြေအနေ ပြောင်းရန်</th><th>လက်ရှိ</th></tr></thead>' +
    '<tbody>' + rows + '</tbody></table></div></section>';
}
