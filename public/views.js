'use strict';

/* ============================================================
   Views — dashboard, students, teachers
   ============================================================ */

function backLink(hash, label) {
  return '<button class="back-link" data-route="' + hash + '">' + icon('arrowLeft') + ' ' + esc(label) + '</button>';
}

function dashboardView() {
  const tp = termProgress();
  const ov = overviewMetrics();
  const classes = scopeClasses();
  const isAdmin = App.user.role === 'admin';
  const isTeacher = App.user.role === 'teacher';

  const classBars = classes
    .map((c) => {
      const m = classMetrics(c);
      const teacher = teacherById(c.teacherId);
      return { label: esc(c.nameMm), sub: teacher ? esc(teacher.name) : '', value: m.progress * 100 };
    })
    .sort((a, b) => b.value - a.value);

  const trend = attendanceTrend(classes);
  const latestAttendance = trend.length ? trend[trend.length - 1].value : 0;

  const studentList = ov.students.map((s) => ({ s: s, m: studentMetrics(s) }));
  const topStudents = studentList.slice().sort((a, b) => b.m.progress - a.m.progress).slice(0, 5);
  const atRisk = studentList
    .filter((x) => x.m.status !== 'good')
    .sort((a, b) => a.m.progress - b.m.progress)
    .slice(0, 5);

  const teachers = App.db.teachers
    .map((t) => teacherMetrics(t))
    .sort((a, b) => b.performance - a.performance);

  const activity = App.db.activity.slice(0, 6);
  const activityIcons = { attendance: 'check', assessment: 'clipboard', lesson: 'calendar', system: 'bolt' };
  const activityTones = { attendance: '', assessment: 'gold', lesson: 'blue', system: 'gold' };

  const subjectCards = App.db.subjects
    .map((s) => {
      const meta = SUBJECT_META[s.id] || { code: '--', cls: '' };
      const count = s.active ? App.db.classes.filter((c) => c.subjectId === s.id).length : 0;
      return '<div class="subject-card ' + (s.active ? 'active' : '') + '">' +
        '<span class="subject-code ' + meta.cls + '">' + meta.code + '</span>' +
        '<div><h4>' + esc(s.nameMm) + '</h4><p class="sub">' + esc(s.name) + '</p></div>' +
        '<div class="subject-foot">' +
        (s.active
          ? '<span class="badge good">' + count + ' အတန်း · ဖွင့်လှစ်ထား</span>'
          : '<span class="badge muted">မကြာမီ</span><span class="lock-icon">' + icon('lock') + '</span>') +
        '</div></div>';
    })
    .join('');

  const teacherRows = teachers
    .map((t) =>
      '<div class="bar-row" style="grid-template-columns:auto minmax(0,1fr) auto;cursor:pointer" data-route="#/teachers/' + t.teacher.id + '">' +
      avatar(t.teacher, 34) +
      '<div class="bar-label">' + esc(t.teacher.name) + '<span class="sub">' + t.classCount + ' အတန်း · ' + t.students + ' ကျောင်းသား</span></div>' +
      '<div class="bar-value">' + Math.round(t.performance * 100) + '%</div></div>'
    )
    .join('');

  const topStudentRows = topStudents
    .map((x, i) =>
      '<div class="feed-item" style="cursor:pointer" data-route="#/students/' + x.s.id + '">' +
      '<span class="lesson-order" style="background:' + (i === 0 ? 'var(--gold-soft)' : 'var(--surface-2)') + ';color:' + (i === 0 ? 'var(--gold-deep)' : 'var(--muted)') + ';border-color:transparent">' + (i + 1) + '</span>' +
      '<div class="feed-body" style="flex:1">' +
      '<p style="display:flex;justify-content:space-between;gap:8px"><span>' + esc(x.s.name) + '</span><b style="font-size:12px">' + Math.round(x.m.progress * 100) + '%</b></p>' +
      '<span>' + esc(x.m.cls.nameMm) + ' · အမှတ် ' + pctNum(x.m.assessment) + '%</span></div></div>'
    )
    .join('');

  return pageHead({
    eyebrow: esc(App.db.meta.academicYear) + ' · ' + esc(App.db.meta.term) + ' · အပတ် ' + tp.week,
    title: greeting() + '၊ ' + esc(App.user.name),
    sub: isTeacher
      ? 'သင့်အတန်းများ၏ ကျောင်းသား တိုးတက်မှုနှင့် သင်ကြားမှု လုပ်ငန်းစဉ်များကို ဤနေရာတွင် စောင့်ကြည့်ပါ။'
      : 'ကွန်ပျူတာသိပ္ပံ ဘာသာရပ်၏ ယနေ့အနေအထား — ကျောင်းသား တိုးတက်မှု၊ ဆရာ စွမ်းဆောင်ရည်နှင့် သင်တန်း မှတ်တမ်းများ။',
    actions:
      '<button class="btn ghost" data-route="#/reports">' + icon('chart') + ' အစီရင်ခံစာ</button>' +
      '<button class="btn primary" data-route="#/classes">' + icon('classes') + ' အတန်းများ ကြည့်ရန်</button>'
  }) +
  '<div class="kpi-grid">' +
    kpi({ label: 'ကျောင်းသား စုစုပေါင်း', icon: 'students', value: ov.students.length, sub: classes.length + ' အတန်းတွင် ခွဲဝေထား' }) +
    kpi({ label: isTeacher ? 'ကျွန်ုပ်၏ အတန်းများ' : 'လက်ရှိ အတန်းများ', icon: 'classes', value: classes.length, sub: 'ကွန်ပျူတာသိပ္ပံ · ' + esc(App.db.meta.term) }) +
    kpi({ label: 'ပျမ်းမျှ တိုးတက်မှု', icon: 'target', tone: 'gold', value: pctNum(ov.progress), unit: '%', sub: 'သင်ခန်းစာ + အမှတ် + တက်ရောက်မှု' }) +
    kpi({ label: 'ပျမ်းမျှ အမှတ်', icon: 'award', tone: 'blue', value: pctNum(ov.assessment), unit: '%', sub: 'အကဲဖြတ်မှု အားလုံး၏ ပျမ်းမျှ' }) +
    kpi({ label: 'တက်ရောက်မှုနှုန်း', icon: 'calendar', tone: 'amber', value: pctNum(ov.attendance), unit: '%', sub: 'နောက်ဆုံး အတန်း ' + Math.round(latestAttendance) + '%' }) +
    (isAdmin
      ? kpi({ label: 'ဆရာ၊ ဆရာမ', icon: 'teachers', value: App.db.teachers.length, sub: 'CS ဌာန · အားလုံး တက်ကြွ' })
      : kpi({ label: 'ပို့ချပြီး အတန်း', icon: 'clock', value: ov.sessions, sub: 'တက်ရောက်မှု မှတ်တမ်း စုစုပေါင်း' })) +
  '</div>' +

  '<div class="grid cols-2-1">' +
    '<section class="card"><div class="card-head"><div><div class="card-title">အတန်းအလိုက် တိုးတက်မှု</div>' +
    '<div class="card-sub">' + classes.length + ' အတန်း · ပျမ်းမျှ ကျောင်းသား တိုးတက်မှု</div></div>' +
    '<button class="link-more" data-route="#/classes">အားလုံး ' + icon('chevronRight') + '</button></div>' +
    '<div class="card-body">' + barList(classBars, { empty: 'အတန်း မရှိသေးပါ' }) + '</div></section>' +
    '<section class="card"><div class="card-head"><div><div class="card-title">တက်ရောက်မှု လမ်းကြောင်း</div>' +
    '<div class="card-sub">နောက်ဆုံး အတန်း ၆ ခု</div></div><span class="badge info">' + Math.round(latestAttendance) + '%</span></div>' +
    '<div class="card-body">' + lineChart(trend, { height: 188 }) + '</div></section>' +
  '</div>' +

  '<div class="grid cols-1-2">' +
    '<section class="card"><div class="card-head"><div><div class="card-title">ထိပ်တန်း ကျောင်းသားများ</div>' +
    '<div class="card-sub">တိုးတက်မှု အမြင့်ဆုံး</div></div></div>' +
    '<div class="card-body">' + (topStudentRows ? '<div class="feed">' + topStudentRows + '</div>' : emptyState('ကျောင်းသား မရှိပါ')) + '</div></section>' +
    (isAdmin
      ? '<section class="card"><div class="card-head"><div><div class="card-title">ဆရာ၊ ဆရာမ စွမ်းဆောင်ရည်</div>' +
        '<div class="card-sub">ကျောင်းသား တိုးတက်မှု · အမှတ် · တက်ရောက်မှု ပေါင်းစပ်</div></div>' +
        '<button class="link-more" data-route="#/teachers">အားလုံး ' + icon('chevronRight') + '</button></div>' +
        '<div class="card-body"><div class="bar-list">' + teacherRows + '</div></div></section>'
      : '<section class="card"><div class="card-head"><div><div class="card-title">အတန်း အခြေအနေ</div>' +
        '<div class="card-sub">ကောင်းမွန် / စောင့်ကြည့် / အာရုံစိုက်ရန်</div></div></div>' +
        '<div class="card-body">' + stackedStatus(ov.metrics) + '</div></section>') +
  '</div>' +

  '<div class="grid cols-2">' +
    '<section class="card"><div class="card-head"><div><div class="card-title">ဘာသာရပ် အခြေအနေ</div>' +
    '<div class="card-sub">လက်ရှိ ဖွင့်လှစ်ထားသည် — ကွန်ပျူတာသိပ္ပံ</div></div>' +
    '<button class="link-more" data-route="#/curriculum">သင်ရိုး ' + icon('chevronRight') + '</button></div>' +
    '<div class="card-body"><div class="subject-grid">' + subjectCards + '</div></div></section>' +
    '<section class="card"><div class="card-head"><div><div class="card-title">မကြာသေးမီ လှုပ်ရှားမှုများ</div>' +
    '<div class="card-sub">အတန်း၊ အမှတ်၊ သင်ခန်းစာ မှတ်တမ်းများ</div></div></div>' +
    '<div class="card-body"><div class="feed">' +
    activity.map((a) =>
      '<div class="feed-item"><span class="feed-dot ' + (activityTones[a.type] || '') + '">' + icon(activityIcons[a.type] || 'activity') + '</span>' +
      '<div class="feed-body"><p>' + esc(a.text) + '</p><span>' + fmtDate(a.date) + '</span></div></div>'
    ).join('') +
    '</div></div></section>' +
  '</div>' +

  (atRisk.length
    ? '<section class="card"><div class="card-head"><div><div class="card-title">အာရုံစိုက်ရန် ကျောင်းသားများ</div>' +
      '<div class="card-sub">တိုးတက်မှု သို့မဟုတ် တက်ရောက်မှု နိမ့်နေသူများ</div></div>' +
      '<button class="link-more" data-route="#/reports">အစီရင်ခံစာ ' + icon('chevronRight') + '</button></div>' +
      '<div class="table-wrap"><table class="table"><thead><tr>' +
      '<th>ကျောင်းသား</th><th>အတန်း</th><th>တိုးတက်မှု</th><th>တက်ရောက်မှု</th><th>အခြေအနေ</th></tr></thead><tbody>' +
      atRisk.map((x) =>
        '<tr class="row-link" data-route="#/students/' + x.s.id + '">' +
        '<td><div class="cell-user">' + avatar(x.s, 32) + '<div><div class="cu-name">' + esc(x.s.name) + '</div>' +
        '<div class="cu-sub">' + esc(x.s.nameEn) + '</div></div></div></td>' +
        '<td>' + esc(x.m.cls.nameMm) + '</td>' +
        '<td>' + miniProgress(x.m.progress * 100) + '</td>' +
        '<td class="num">' + pctNum(x.m.attendance) + '%</td>' +
        '<td>' + statusBadge(x.m.status) + '</td></tr>'
      ).join('') +
      '</tbody></table></div></section>'
    : '');
}

/* ---------------- students ---------------- */

function studentsView() {
  const classes = scopeClasses();
  const all = scopeStudents().map((s) => ({ s: s, m: studentMetrics(s) }));
  const filter = App.ui.classFilter;

  const sorters = {
    progress: (a, b) => b.m.progress - a.m.progress,
    progressAsc: (a, b) => a.m.progress - b.m.progress,
    score: (a, b) => b.m.assessment - a.m.assessment,
    attendance: (a, b) => b.m.attendance - a.m.attendance,
    name: (a, b) => String(a.s.nameEn).localeCompare(String(b.s.nameEn))
  };
  const filtered = all.filter((x) => filter === 'all' || x.s.classId === filter);
  const rows = filtered.slice().sort(sorters[App.ui.sort] || sorters.progress);

  const classOptions = classes.map((c) =>
    '<option value="' + c.id + '" ' + (filter === c.id ? 'selected' : '') + '>' +
    esc(c.nameMm) + ' · ' + esc(c.code) + '</option>'
  ).join('');

  const rowHtml = rows.map((x) =>
    '<tr class="row-link" data-student-row data-search="' + esc(x.s.name + ' ' + x.s.nameEn + ' ' + x.s.id + ' ' + x.m.cls.code) + '" data-route="#/students/' + x.s.id + '">' +
    '<td><div class="cell-user">' + avatar(x.s, 36) + '<div><div class="cu-name">' + esc(x.s.name) + '</div>' +
    '<div class="cu-sub">' + esc(x.s.nameEn) + ' · အမှတ်စဉ် ' + x.s.roll + '</div></div></div></td>' +
    '<td><span class="badge muted">' + esc(x.m.cls.nameMm) + '</span></td>' +
    '<td>' + miniProgress(x.m.progress * 100) + '</td>' +
    '<td class="num">' + pctNum(x.m.assessment) + '%<div class="sub">' + x.m.scored.length + ' ခု</div></td>' +
    '<td class="num">' + pctNum(x.m.attendance) + '%<div class="sub">' + (x.m.present + x.m.late) + '/' + x.m.sessions + ' ကြိမ်</div></td>' +
    '<td>' + statusBadge(x.m.status) + '</td>' +
    '<td class="right">' + icon('chevronRight', 'chev') + '</td></tr>'
  ).join('');

  return pageHead({
    eyebrow: 'Student progress tracking',
    title: 'ကျောင်းသားများ',
    sub: 'ကျောင်းသား တစ်ဦးချင်းစီ၏ သင်ခန်းစာ တိုးတက်မှု၊ အမှတ်နှင့် တက်ရောက်မှုကို ခြေရာခံပါ။',
    actions: '<button class="btn ghost" data-action="export-csv">' + icon('download') + ' CSV ဒေါင်းလုဒ်</button>'
  }) +
  '<section class="card"><div class="toolbar">' +
    '<div class="search">' + icon('search') + '<input type="search" placeholder="အမည် သို့မဟုတ် အမှတ်စဉ် ရှာရန်" data-change="student-search" value="' + esc(App.ui.search) + '" /></div>' +
    '<select class="select" data-change="class-filter"><option value="all" ' + (filter === 'all' ? 'selected' : '') + '>အတန်းအားလုံး</option>' + classOptions + '</select>' +
    '<select class="select" data-change="sort">' +
      '<option value="progress" ' + (App.ui.sort === 'progress' ? 'selected' : '') + '>တိုးတက်မှု (အမြင့်→အနိမ့်)</option>' +
      '<option value="progressAsc" ' + (App.ui.sort === 'progressAsc' ? 'selected' : '') + '>တိုးတက်မှု (အနိမ့်→အမြင့်)</option>' +
      '<option value="score" ' + (App.ui.sort === 'score' ? 'selected' : '') + '>ပျမ်းမျှ အမှတ်</option>' +
      '<option value="attendance" ' + (App.ui.sort === 'attendance' ? 'selected' : '') + '>တက်ရောက်မှု</option>' +
      '<option value="name" ' + (App.ui.sort === 'name' ? 'selected' : '') + '>အမည် အက္ခရာစဉ်</option>' +
    '</select><span class="spacer"></span>' +
    '<span class="count" data-result-count>' + filtered.length + ' ဦး</span>' +
  '</div><div class="table-wrap"><table class="table"><thead><tr>' +
  '<th>ကျောင်းသား</th><th>အတန်း</th><th>တိုးတက်မှု</th><th>ပျမ်းမျှ အမှတ်</th><th>တက်ရောက်မှု</th><th>အခြေအနေ</th><th></th>' +
  '</tr></thead><tbody>' + rowHtml + '</tbody></table>' +
  '<div class="empty hide" data-no-results><h4>ရှာဖွေမှု ရလဒ် မတွေ့ပါ</h4><p>အခြားအမည် သို့မဟုတ် အတန်းကို စမ်းကြည့်ပါ။</p></div>' +
  '</div></section>';
}

function studentDetailView(id) {
  const student = studentById(id);
  if (!student) return emptyState('ကျောင်းသား မတွေ့ပါ');
  const m = studentMetrics(student);
  const cls = m.cls;
  const teacher = cls ? teacherById(cls.teacherId) : null;
  const ranking = classRanking(cls);
  const rank = ranking.findIndex((x) => x.student.id === student.id) + 1;
  const topPercent = ranking.length ? Math.max(1, Math.round((rank / ranking.length) * 100)) : 0;

  const assessmentRows = cls.assessments.map((a) => {
    const score = a.scores[student.id];
    const has = typeof score === 'number';
    const p = has ? (score / a.maxScore) * 100 : 0;
    const upcoming = a.date > today();
    return '<div class="bar-row">' +
      '<div class="bar-label">' + esc(a.title) + '<span class="sub">' + esc(a.titleEn) + ' · ' + fmtDate(a.date) + '</span></div>' +
      '<div class="bar-value">' + (has ? score + '/' + a.maxScore : upcoming ? 'မကျင်းပရသေး' : '—') + '</div>' +
      '<div class="progress ' + (has ? (p < 45 ? 'danger' : p < 60 ? 'amber' : '') : 'blue') + '"><span style="width:' + (has ? p : 0) + '%"></span></div></div>';
  }).join('');

  const lessonRows = cls.lessons.map((l) => {
    const done = l.completedBy.includes(student.id);
    const upcoming = l.date > today();
    return '<div class="lesson-row ' + (done ? 'done' : upcoming ? 'upcoming' : '') + '">' +
      '<span class="lesson-order">' + (done ? icon('check') : l.order) + '</span>' +
      '<div class="lesson-info"><strong>' + esc(l.title) + '</strong><span>' + esc(l.titleEn) + ' · ' + fmtDate(l.date) + '</span></div>' +
      '<div class="lesson-meta">' + (done
        ? '<span class="badge good">ပြီးစီး</span>'
        : upcoming
          ? '<span class="badge gold">မတိုင်မီ</span>'
          : '<span class="badge muted">မပြီးစီး</span>') + '</div></div>';
  }).join('');

  const attDots = cls.sessions.map((s) => {
    const st = s.records[student.id] || 'none';
    const label = st === 'present' ? 'တက်ရောက်' : st === 'late' ? 'နောက်ကျ' : st === 'absent' ? 'မတက်ရောက်' : 'မမှတ်တမ်းတင်';
    return '<span class="dot ' + (st === 'present' || st === 'late' || st === 'absent' ? st : '') + '" title="' + fmtDate(s.date) + ' · ' + label + '"></span>';
  }).join('');

  return backLink('#/students', 'ကျောင်းသားများ') +
  '<div class="profile-head">' + avatar(student, 66) +
    '<div class="ph-main"><h1>' + esc(student.name) + '</h1><div class="ph-meta">' +
    '<span>' + icon('classes') + esc(cls.nameMm) + ' · ' + esc(cls.code) + '</span>' +
    '<span>' + icon('user') + 'အမှတ်စဉ် ' + student.roll + '</span>' +
    '<span>' + icon('cap') + 'အတန်း ' + rank + ' / ' + ranking.length + '</span></div></div>' +
    '<div class="ph-side">' + ring(m.progress * 100, { size: 108, stroke: 9, sub: 'တိုးတက်မှု' }) + '</div>' +
  '</div>' +

  '<div class="kpi-grid">' +
    kpi({ label: 'ပြီးစီး သင်ခန်းစာ', icon: 'book', value: m.completed + '/' + m.delivered, sub: 'စုစုပေါင်း ' + m.totalLessons + ' ခု' }) +
    kpi({ label: 'ပျမ်းမျှ အမှတ်', icon: 'award', tone: 'blue', value: pctNum(m.assessment), unit: '%', sub: m.scored.length + ' ကြိမ် အကဲဖြတ်ပြီး' }) +
    kpi({ label: 'တက်ရောက်မှု', icon: 'calendar', tone: 'amber', value: pctNum(m.attendance), unit: '%', sub: m.present + ' တက် · ' + m.late + ' နောက်ကျ · ' + m.absent + ' ပျက်ကွက်' }) +
    kpi({ label: 'အတန်းအဆင့်', icon: 'star', tone: 'gold', value: rank, sub: 'အတန်း ' + ranking.length + ' ဦးအနက် · ထိပ်တန်း ' + topPercent + '%' }) +
  '</div>' +

  '<div class="detail-grid"><div class="detail-stack">' +
    '<section class="card"><div class="card-head"><div><div class="card-title">အကဲဖြတ်မှု ရလဒ်များ</div>' +
    '<div class="card-sub">အစမ်းမေးခွန်း · လက်တွေ့ · စာမေးပွဲ</div></div>' +
    '<span class="badge ' + statusInfo(m.status).cls + '">' + statusInfo(m.status).label + '</span></div>' +
    '<div class="card-body"><div class="bar-list">' + assessmentRows + '</div></div></section>' +
    '<section class="card"><div class="card-head"><div><div class="card-title">သင်ခန်းစာ တိုးတက်မှု</div>' +
    '<div class="card-sub">' + m.completed + ' / ' + m.delivered + ' သင်ခန်းစာ ပြီးစီး</div></div>' +
    '<span class="badge info">' + pctNum(m.completion) + '%</span></div>' +
    '<div class="card-body"><div class="lesson-list">' + lessonRows + '</div></div></section>' +
  '</div><div class="detail-stack">' +
    '<section class="card"><div class="card-head"><div><div class="card-title">တက်ရောက်မှု မှတ်တမ်း</div>' +
    '<div class="card-sub">' + m.sessions + ' ကြိမ် အတန်းတက်</div></div></div>' +
    '<div class="card-body"><div class="att-dots">' + attDots + '</div>' +
    '<div class="att-legend mt-2"><span><i style="background:#35a377"></i>တက်ရောက်</span><span><i style="background:#d9a441"></i>နောက်ကျ</span><span><i style="background:#c95851"></i>မတက်</span></div>' +
    '<div class="stat-row mt-3"><div class="stat"><div class="stat-value">' + m.present + '</div><div class="stat-label">တက်ရောက်</div></div>' +
    '<div class="stat"><div class="stat-value">' + m.late + '</div><div class="stat-label">နောက်ကျ</div></div>' +
    '<div class="stat"><div class="stat-value">' + m.absent + '</div><div class="stat-label">မတက်</div></div></div>' +
    '</div></section>' +
    '<section class="card"><div class="card-head"><div><div class="card-title">ကျောင်းသား အချက်အလက်</div></div></div>' +
    '<div class="card-body"><div class="info-list">' +
    '<div class="kv"><span>အမည် (English)</span><strong>' + esc(student.nameEn) + '</strong></div>' +
    '<div class="kv"><span>အီးမေးလ်</span><strong style="font-family:var(--font)">' + esc(student.email) + '</strong></div>' +
    '<div class="kv"><span>ဖုန်း</span><strong style="font-family:var(--font)">' + esc(student.phone) + '</strong></div>' +
    '<div class="kv"><span>အုပ်ထိန်းသူ</span><strong>' + esc(student.guardian) + ' (' + esc(student.guardianRelation) + ')</strong></div>' +
    '<div class="kv"><span>အုပ်ထိန်းသူ ဖုန်း</span><strong style="font-family:var(--font)">' + esc(student.guardianPhone) + '</strong></div>' +
    '<div class="kv"><span>စာသင်နှစ် စတင်</span><strong>' + fmtDate(student.joined) + '</strong></div>' +
    '<div class="kv"><span>အတန်းပိုင်ဆရာ</span><strong>' + (teacher ? esc(teacher.name) : '—') + '</strong></div>' +
    '</div></div></section>' +
  '</div></div>';
}

/* ---------------- teachers ---------------- */

function teachersView() {
  if (App.user.role !== 'admin') return emptyState('ဝင်ခွင့် မရှိပါ');
  const teachers = App.db.teachers.map((t) => teacherMetrics(t)).sort((a, b) => b.performance - a.performance);
  const cards = teachers.map((t) =>
    '<article class="teacher-card" data-route="#/teachers/' + t.teacher.id + '">' +
      '<div class="teacher-top">' + avatar(t.teacher, 48) +
        '<div><h3>' + esc(t.teacher.name) + '</h3><p class="sub">' + esc(t.teacher.designation) + '</p></div>' +
        '<div class="rating"><b>' + t.teacher.rating.toFixed(1) + '</b>' + stars(t.teacher.rating) + '</div></div>' +
      '<div class="teacher-metrics">' +
        '<div class="tm"><strong>' + t.classCount + '</strong><span>အတန်း</span></div>' +
        '<div class="tm"><strong>' + t.students + '</strong><span>ကျောင်းသား</span></div>' +
        '<div class="tm"><strong>' + Math.round(t.performance * 100) + '%</strong><span>စွမ်းဆောင်ရည်</span></div></div>' +
      '<div class="perf-line"><span class="bar-label">ပျမ်းမျှ တိုးတက်မှု</span>' + progressBar(t.progress * 100) + '<b>' + pctNum(t.progress) + '%</b></div>' +
      '<div class="perf-line"><span class="bar-label">တက်ရောက်မှု</span>' + progressBar(t.attendance * 100) + '<b>' + pctNum(t.attendance) + '%</b></div>' +
      '<div class="row between" style="border-top:1px solid var(--line);padding-top:12px">' +
        '<span class="sub">' + t.history.length + ' ကြိမ် သင်ကြားခဲ့သည်</span>' +
        '<span class="link-more">မှတ်တမ်း ' + icon('chevronRight') + '</span></div>' +
    '</article>'
  ).join('');

  return pageHead({
    eyebrow: 'Teacher performance tracking',
    title: 'ဆရာ၊ ဆရာမများ',
    sub: 'ဆရာ တစ်ဦးချင်းစီ၏ ကျောင်းသား တိုးတက်မှု ရလဒ်၊ အမှတ်နှင့် သင်ကြားမှု မှတ်တမ်းများ။',
    actions: '<button class="btn ghost" data-action="export-csv">' + icon('download') + ' CSV ဒေါင်းလုဒ်</button>'
  }) + '<div class="teacher-grid">' + cards + '</div>';
}

function teacherDetailView(id) {
  const teacher = teacherById(id);
  if (!teacher) return emptyState('ဆရာ၊ ဆရာမ မတွေ့ပါ');
  if (App.user.role !== 'admin') return emptyState('ဝင်ခွင့် မရှိပါ');
  const t = teacherMetrics(teacher);
  const history = t.history.slice(0, 12);

  const classBars = t.classes
    .map((c) => {
      const m = classMetrics(c);
      return { label: esc(c.nameMm), sub: m.students + ' ကျောင်းသား · ' + pctNum(m.attendance) + '% တက်', value: m.progress * 100 };
    })
    .sort((a, b) => b.value - a.value);

  const historyRows = history.map((h) =>
    '<tr><td class="num" style="white-space:nowrap">' + fmtShort(h.date) + ' ' + toDate(h.date).getFullYear() + '<div class="sub">' + weekday(h.date) + '</div></td>' +
    '<td><span class="badge muted">' + esc(h.cls.nameMm) + '</span></td>' +
    '<td><div class="cu-name" style="max-width:220px">' + esc(h.lesson ? h.lesson.title : '—') + '</div>' +
    '<div class="cu-sub">' + esc(h.lesson ? h.lesson.titleEn : '') + '</div></td>' +
    '<td class="num">' + (h.present + h.late) + '/' + h.total + '<div class="sub">' + h.absent + ' ပျက်ကွက်</div></td>' +
    '<td>' + miniProgress(h.total ? (h.completed / h.total) * 100 : 0) + '</td></tr>'
  ).join('');

  return backLink('#/teachers', 'ဆရာ၊ ဆရာမများ') +
  '<div class="profile-head">' + avatar(teacher, 66) +
    '<div class="ph-main"><h1>' + esc(teacher.name) + '</h1><div class="ph-meta">' +
    '<span>' + icon('teachers') + esc(teacher.designation) + '</span>' +
    '<span>' + icon('award') + 'အဆင့်သတ်မှတ်ချက် ' + teacher.rating.toFixed(1) + ' / 5 · ' + teacher.feedbackCount + ' ကြိမ် အကဲဖြတ်</span>' +
    '</div><div class="ph-meta" style="margin-top:8px">' + stars(teacher.rating) + '</div></div>' +
    '<div class="ph-side">' + ring(t.performance * 100, { size: 108, stroke: 9, sub: 'စွမ်းဆောင်ရည်' }) + '</div></div>' +

  '<div class="kpi-grid">' +
    kpi({ label: 'အတန်းများ', icon: 'classes', value: t.classCount, sub: 'ကွန်ပျူတာသိပ္ပံ' }) +
    kpi({ label: 'ကျောင်းသား', icon: 'students', value: t.students, sub: 'အတန်းအားလုံး စုစုပေါင်း' }) +
    kpi({ label: 'ပျမ်းမျှ တိုးတက်မှု', icon: 'target', tone: 'gold', value: pctNum(t.progress), unit: '%', sub: 'ကျောင်းသား ရလဒ်' }) +
    kpi({ label: 'ပျမ်းမျှ အမှတ်', icon: 'award', tone: 'blue', value: pctNum(t.assessment), unit: '%', sub: 'အကဲဖြတ်မှု အားလုံး' }) +
    kpi({ label: 'တက်ရောက်မှု', icon: 'calendar', tone: 'amber', value: pctNum(t.attendance), unit: '%', sub: 'ကျောင်းသား တက်ရောက်မှု' }) +
    kpi({ label: 'သင်ကြားမှု ကြိမ်', icon: 'clock', value: t.sessions, sub: fmtDate(teacher.joined) + ' မှစ၍' }) +
  '</div>' +

  '<div class="detail-grid"><div class="detail-stack">' +
    '<section class="card"><div class="card-head"><div><div class="card-title">သင်ကြားမှု မှတ်တမ်း</div>' +
    '<div class="card-sub">အတန်း အလိုက် သင်ခန်းစာ၊ တက်ရောက်မှုနှင့် ပြီးစီးမှု (နောက်ဆုံး ၁၂ ကြိမ်)</div></div>' +
    '<span class="badge info">' + t.history.length + ' ကြိမ်</span></div>' +
    '<div class="table-wrap"><table class="table"><thead><tr>' +
    '<th>ရက်စွဲ</th><th>အတန်း</th><th>သင်ခန်းစာ</th><th>တက်ရောက်</th><th>ပြီးစီးမှု</th>' +
    '</tr></thead><tbody>' + historyRows + '</tbody></table></div></section>' +
    '<section class="card"><div class="card-head"><div><div class="card-title">ကျောင်းသား အမှတ် လမ်းကြောင်း</div>' +
    '<div class="card-sub">အကဲဖြတ်မှု တစ်ခုချင်းအလိုက် ပျမ်းမျှ ရာခိုင်နှုန်း</div></div></div>' +
    '<div class="card-body">' + lineChart(t.trend, { height: 190 }) + '</div></section>' +
  '</div><div class="detail-stack">' +
    '<section class="card"><div class="card-head"><div><div class="card-title">စွမ်းဆောင်ရည် ခွဲခြမ်းစိတ်ဖြာမှု</div>' +
    '<div class="card-sub">တိုးတက်မှု ၄၅% · အမှတ် ၄၀% · တက်ရောက်မှု ၁၅%</div></div></div>' +
    '<div class="card-body"><div class="bar-list">' +
      '<div class="bar-row"><div class="bar-label">ကျောင်းသား တိုးတက်မှု<span class="sub">အလေးချိန် ၄၅%</span></div><div class="bar-value">' + pctNum(t.progress) + '%</div><div class="progress"><span style="width:' + t.progress * 100 + '%"></span></div></div>' +
      '<div class="bar-row"><div class="bar-label">အကဲဖြတ် အမှတ်<span class="sub">အလေးချိန် ၄၀%</span></div><div class="bar-value">' + pctNum(t.assessment) + '%</div><div class="progress"><span style="width:' + t.assessment * 100 + '%"></span></div></div>' +
      '<div class="bar-row"><div class="bar-label">တက်ရောက်မှု<span class="sub">အလေးချိန် ၁၅%</span></div><div class="bar-value">' + pctNum(t.attendance) + '%</div><div class="progress amber"><span style="width:' + t.attendance * 100 + '%"></span></div></div>' +
    '</div></div></section>' +
    '<section class="card"><div class="card-head"><div><div class="card-title">အတန်း စွမ်းဆောင်ရည်</div>' +
    '<div class="card-sub">တာဝန်ယူထားသော အတန်းများ</div></div></div>' +
    '<div class="card-body">' + barList(classBars, { empty: 'အတန်း မရှိပါ' }) + '</div></section>' +
    '<section class="card"><div class="card-head"><div><div class="card-title">ဆရာ အချက်အလက်</div></div></div>' +
    '<div class="card-body"><div class="info-list">' +
    '<div class="kv"><span>ရာထူး</span><strong>' + esc(teacher.designation) + '</strong></div>' +
    '<div class="kv"><span>ပညာအရည်အချင်း</span><strong>' + esc(teacher.qualification) + '</strong></div>' +
    '<div class="kv"><span>ဌာန</span><strong>Computer Science</strong></div>' +
    '<div class="kv"><span>အီးမေးလ်</span><strong style="font-family:var(--font)">' + esc(teacher.email) + '</strong></div>' +
    '<div class="kv"><span>ဖုန်း</span><strong style="font-family:var(--font)">' + esc(teacher.phone) + '</strong></div>' +
    '<div class="kv"><span>စတင် တာဝန်ထမ်း</span><strong>' + fmtDate(teacher.joined) + '</strong></div>' +
    '</div></div></section>' +
  '</div></div>';
}
