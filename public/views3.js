'use strict';

/* ============================================================
   Views — curriculum, reports, student portal
   ============================================================ */

function subjectCardsGrid() {
  return App.db.subjects.map((s) => {
    const meta = SUBJECT_META[s.id] || { code: '--', cls: '' };
    const count = s.active ? App.db.classes.filter((c) => c.subjectId === s.id).length : 0;
    return '<div class="subject-card ' + (s.active ? 'active' : '') + '">' +
      '<span class="subject-code ' + meta.cls + '">' + meta.code + '</span>' +
      '<div><h4>' + esc(s.nameMm) + '</h4><p class="sub">' + esc(s.name) + '</p></div>' +
      '<div class="subject-foot">' +
      (s.active
        ? '<span class="badge good">' + count + ' အတန်း · ဖွင့်လှစ်ထား</span>'
        : '<span class="badge muted">မကြာမီ ဖွင့်လှစ်မည်</span><span class="lock-icon">' + icon('lock') + '</span>') +
      '</div></div>';
  }).join('');
}

function curriculumView() {
  const isStudent = App.user.role === 'student';
  const student = isStudent ? myStudent() : null;
  const grade = isStudent && student ? student.grade : App.ui.grade;
  const cohort = isStudent
    ? scopeClasses()
    : App.db.classes.filter((c) => c.grade === grade);
  const base = cohort[0];
  const gradeName = { 9: 'နဝမတန်း', 10: 'ဒသမတန်း', 11: 'ဧကာဒသမတန်း' }[grade] || 'Grade ' + grade;
  const subject = subjectById('cs');
  const totalStudents = cohort.reduce((n, c) => n + c.studentIds.length, 0);
  const delivered = base ? base.lessons.filter((l) => l.date <= today()).length : 0;

  const gradeTab = isStudent
    ? '<span class="badge good">' + esc(gradeName) + ' · ကွန်ပျူတာသိပ္ပံ</span>'
    : '<div class="tabs">' + [9, 10, 11].map((g) =>
        '<button class="tab ' + (grade === g ? 'active' : '') + '" data-action="grade-tab" data-grade="' + g + '">' +
        ({ 9: 'နဝမတန်း', 10: 'ဒသမတန်း', 11: 'ဧကာဒသမတန်း' }[g]) + '</button>'
      ).join('') + '</div>';

  let lessonRows = '<div class="sub">သင်ခန်းစာ မရှိသေးပါ။</div>';
  if (base) {
    lessonRows = base.lessons.map((lesson, i) => {
      let completed = 0;
      let total = 0;
      let personal = false;
      cohort.forEach((c) => {
        const l = c.lessons[i];
        if (!l) return;
        completed += l.completedBy.length;
        total += c.studentIds.length;
        if (student && c.id === student.classId) personal = l.completedBy.includes(student.id);
      });
      const ratio = total ? (completed / total) * 100 : 0;
      const upcoming = lesson.date > today();
      return '<div class="lesson-row ' + (upcoming ? 'upcoming' : personal || (!isStudent && ratio >= 70) ? 'done' : '') + '">' +
        '<span class="lesson-order">' + (personal ? icon('check') : lesson.order) + '</span>' +
        '<div class="lesson-info"><strong>' + esc(lesson.title) + '</strong><span>' + esc(lesson.titleEn) + ' · ' + fmtDate(lesson.date) + '</span></div>' +
        (isStudent
          ? '<div class="lesson-meta">' + (personal ? '<span class="badge good">ပြီးစီး</span>' : upcoming ? '<span class="badge gold">မတိုင်မီ</span>' : '<span class="badge muted">မပြီးစီး</span>') + '</div>'
          : '<div class="lesson-meta">' + (upcoming ? '<span class="badge gold">မတိုင်မီ</span>' : Math.round(ratio) + '% · ' + completed + '/' + total) + '</div>') +
      '</div>' +
      (!isStudent && !upcoming
        ? '<div class="progress thin" style="margin:0 0 12px 43px;max-width:calc(100% - 43px)"><span style="width:' + ratio + '%"></span></div>'
        : '');
    }).join('');
  }

  const assessmentRows = base
    ? base.assessments.map((a) => {
      const scored = Object.values(a.scores).some((v) => typeof v === 'number');
      return '<div class="lesson-row"><span class="lesson-order">' + icon(scored ? 'check' : 'clipboard') + '</span>' +
        '<div class="lesson-info"><strong>' + esc(a.title) + '</strong><span>' + esc(a.titleEn) + ' · ' + fmtDate(a.date) + '</span></div>' +
        '<div class="lesson-meta">' + a.maxScore + ' မှတ်<br /><span class="badge ' + (scored ? 'good' : 'muted') + '">' + (scored ? 'အမှတ်ပြီး' : 'မကျင်းပရသေး') + '</span></div></div>';
    }).join('')
    : '<div class="sub">အကဲဖြတ်မှု မရှိသေးပါ။</div>';

  const classRows = cohort.map((c) => {
    const m = classMetrics(c);
    const teacher = teacherById(c.teacherId);
    return '<div class="feed-item" style="cursor:pointer" data-route="#/classes/' + c.id + '">' +
      '<span class="feed-dot">' + icon('classes') + '</span>' +
      '<div class="feed-body" style="flex:1"><p style="display:flex;justify-content:space-between;gap:8px"><span>' + esc(c.nameMm) + '</span><b style="font-size:11.5px">' + pctNum(m.progress) + '%</b></p>' +
      '<span>' + (teacher ? esc(teacher.name) : '') + ' · ' + m.students + ' ကျောင်းသား</span></div></div>';
  }).join('');

  return pageHead({
    eyebrow: 'Computer Science curriculum',
    title: 'သင်ရိုးညွှန်းတမ်း',
    sub: 'ဘာသာရပ် ၅ ခုအနက် ကွန်ပျူတာသိပ္ပံကို ယခု နှစ်ဝက်တွင် ဖွင့်လှစ်ထားသည်။ အခြားဘာသာရပ်များကို နောက်ပိုင်းတွင် ထည့်သွင်းမည်။',
    actions: '<span class="chip"><i class="dot"></i>' + esc(subject.nameMm) + '</span>'
  }) +
  '<div class="card mb-2"><div class="card-head"><div><div class="card-title">ဘာသာရပ်များ</div>' +
  '<div class="card-sub">ကျောင်း သင်ရိုး · Term 2</div></div></div>' +
  '<div class="card-body"><div class="subject-grid">' + subjectCardsGrid() + '</div></div></div>' +

  '<div class="row between wrap mb-2">' + gradeTab +
  '<span class="sub">' + esc(gradeName) + ' · ' + cohort.length + ' အတန်း · ' + totalStudents + ' ကျောင်းသား</span></div>' +

  '<div class="detail-grid"><div class="detail-stack">' +
    '<section class="card"><div class="card-head"><div><div class="card-title">သင်ခန်းစာ အစီအစဉ်</div>' +
    '<div class="card-sub">' + delivered + ' / ' + (base ? base.lessons.length : 0) + ' သင်ခန်းစာ ပို့ချပြီး · ' + (base ? base.lessons.length - delivered : 0) + ' ခု ကျန်ရှိ</div></div>' +
    '<span class="badge info">' + pctNum(base && base.lessons.length ? (delivered / base.lessons.length) * 100 : 0) + '%</span></div>' +
    '<div class="card-body"><div class="lesson-list">' + lessonRows + '</div></div></section>' +
  '</div><div class="detail-stack">' +
    '<section class="card"><div class="card-head"><div><div class="card-title">စစ်ဆေးအကဲဖြတ်မှု အစီအစဉ်</div>' +
    '<div class="card-sub">အစမ်းမေးခွန်း · လက်တွေ့ · စာမေးပွဲ · ပရောဂျက်</div></div></div>' +
    '<div class="card-body"><div class="lesson-list">' + assessmentRows + '</div></div></section>' +
    '<section class="card"><div class="card-head"><div><div class="card-title">' + esc(gradeName) + ' အတန်းများ</div>' +
    '<div class="card-sub">တိုးတက်မှု အလိုက် နှိုင်းယှဉ်ချက်</div></div></div>' +
    '<div class="card-body"><div class="feed">' + (classRows || '<div class="sub">အတန်း မရှိပါ။</div>') + '</div></div></section>' +
  '</div></div>';
}

/* ---------------- reports ---------------- */

function reportsView() {
  const ov = overviewMetrics();
  const classes = scopeClasses();
  const classList = classes.map((c) => ({ c: c, m: classMetrics(c) }));
  const isAdmin = App.user.role === 'admin';

  const gradeMap = new Map();
  ov.students.forEach((s) => {
    if (!gradeMap.has(s.grade)) gradeMap.set(s.grade, []);
    gradeMap.get(s.grade).push(studentMetrics(s));
  });
  const gradeBars = Array.from(gradeMap.entries())
    .sort((a, b) => a[0] - b[0])
    .map((entry) => ({
      label: ({ 9: 'နဝမတန်း', 10: 'ဒသမတန်း', 11: 'ဧကာဒသမတန်း' }[entry[0]] || 'Grade ' + entry[0]),
      sub: entry[1].length + ' ကျောင်းသား',
      value: avg(entry[1].map((m) => m.progress)) * 100
    }));

  const classRows = classList
    .sort((a, b) => b.m.progress - a.m.progress)
    .map((x) => {
      const teacher = teacherById(x.c.teacherId);
      return '<tr class="row-link" data-route="#/classes/' + x.c.id + '">' +
        '<td><div class="cu-name">' + esc(x.c.nameMm) + '</div><div class="cu-sub">' + esc(x.c.code) + '</div></td>' +
        '<td>' + (teacher ? esc(teacher.name) : '—') + '</td>' +
        '<td class="num">' + x.m.students + '</td>' +
        '<td>' + miniProgress(x.m.progress * 100) + '</td>' +
        '<td class="num">' + pctNum(x.m.assessment) + '%</td>' +
        '<td class="num">' + pctNum(x.m.attendance) + '%</td>' +
        '<td class="num">' + x.m.risk + '</td></tr>';
    }).join('');

  const teachers = App.db.teachers.map((t) => teacherMetrics(t)).sort((a, b) => b.performance - a.performance);
  const teacherRows = teachers.map((t, i) =>
    '<tr class="row-link" data-route="#/teachers/' + t.teacher.id + '">' +
    '<td class="num">' + (i + 1) + '</td>' +
    '<td><div class="cu-name">' + esc(t.teacher.name) + '</div><div class="cu-sub">' + esc(t.teacher.designation) + '</div></td>' +
    '<td class="num">' + t.classCount + '</td>' +
    '<td class="num">' + t.students + '</td>' +
    '<td>' + miniProgress(t.performance * 100) + '</td>' +
    '<td class="num">' + t.teacher.rating.toFixed(1) + ' ' + stars(t.teacher.rating) + '</td></tr>'
  ).join('');

  const atRisk = ov.students
    .map((s) => ({ s: s, m: studentMetrics(s) }))
    .filter((x) => x.m.status !== 'good')
    .sort((a, b) => a.m.progress - b.m.progress);

  const riskRows = atRisk.map((x) =>
    '<tr class="row-link" data-route="#/students/' + x.s.id + '">' +
    '<td><div class="cell-user">' + avatar(x.s, 32) + '<div><div class="cu-name">' + esc(x.s.name) + '</div>' +
    '<div class="cu-sub">' + esc(x.s.nameEn) + '</div></div></div></td>' +
    '<td>' + esc(x.m.cls.nameMm) + '</td>' +
    '<td>' + miniProgress(x.m.progress * 100) + '</td>' +
    '<td class="num">' + pctNum(x.m.attendance) + '%</td>' +
    '<td class="num">' + pctNum(x.m.assessment) + '%</td>' +
    '<td>' + statusBadge(x.m.status) + '</td></tr>'
  ).join('');

  return pageHead({
    eyebrow: 'Term 2 report · ' + esc(App.db.meta.academicYear),
    title: 'အစီရင်ခံစာများ',
    sub: 'နှစ်ဝက် အနေအထား၊ အတန်း နှိုင်းယှဉ်ချက်၊ ဆရာ စွမ်းဆောင်ရည်နှင့် အာရုံစိုက်ရန် ကျောင်းသားများ။',
    actions: '<button class="btn primary" data-action="export-csv">' + icon('download') + ' CSV ဒေါင်းလုဒ်</button>'
  }) +
  '<div class="kpi-grid">' +
    kpi({ label: 'ကျောင်းသား', icon: 'students', value: ov.students.length, sub: classes.length + ' အတန်း' }) +
    kpi({ label: 'ပျမ်းမျှ တိုးတက်မှု', icon: 'target', tone: 'gold', value: pctNum(ov.progress), unit: '%', sub: 'နှစ်ဝက် ပျမ်းမျှ' }) +
    kpi({ label: 'ပျမ်းမျှ အမှတ်', icon: 'award', tone: 'blue', value: pctNum(ov.assessment), unit: '%', sub: 'အကဲဖြတ်မှု' }) +
    kpi({ label: 'တက်ရောက်မှု', icon: 'calendar', tone: 'amber', value: pctNum(ov.attendance), unit: '%', sub: ov.sessions + ' ကြိမ်' }) +
    kpi({ label: 'အာရုံစိုက်ရန်', icon: 'alert', tone: 'danger', value: ov.risk, sub: ov.watch + ' ဦး စောင့်ကြည့်ရန်' }) +
    kpi({ label: 'ကောင်းမွန်', icon: 'shield', value: ov.good, sub: 'ကျောင်းသား ' + (ov.students.length || 1) + ' ဦးအနက်' }) +
  '</div>' +

  '<div class="grid cols-2-1">' +
    '<section class="card"><div class="card-head"><div><div class="card-title">အတန်း အလိုက် နှိုင်းယှဉ်ချက်</div>' +
    '<div class="card-sub">တိုးတက်မှု · အမှတ် · တက်ရောက်မှု · အာရုံစိုက်ရန် အရေအတွက်</div></div></div>' +
    '<div class="table-wrap"><table class="table"><thead><tr><th>အတန်း</th><th>ဆရာ/ဆရာမ</th><th>ကျောင်းသား</th><th>တိုးတက်မှု</th><th>အမှတ်</th><th>တက်ရောက်မှု</th><th>အာရုံစိုက်ရန်</th></tr></thead>' +
    '<tbody>' + (classRows || '<tr><td colspan="7"><div class="sub">ဒေတာ မရှိပါ။</div></td></tr>') + '</tbody></table></div></section>' +
    '<section class="card"><div class="card-head"><div><div class="card-title">အခြေအနေ ဖြန့်ဝေမှု</div>' +
    '<div class="card-sub">ကျောင်းသား အားလုံး</div></div></div>' +
    '<div class="card-body">' + stackedStatus(ov.metrics) +
    '<div class="divider"></div><div class="card-title" style="font-size:12px;margin-bottom:10px">အတန်းအလိုက် တိုးတက်မှု</div>' +
    barList(gradeBars, { empty: 'ဒေတာ မရှိပါ' }) + '</div></section>' +
  '</div>' +

  (isAdmin
    ? '<section class="card mb-2"><div class="card-head"><div><div class="card-title">ဆရာ၊ ဆရာမ အဆင့်သတ်မှတ်ချက်</div>' +
      '<div class="card-sub">စွမ်းဆောင်ရည် အညွှန်း အလိုက်</div></div>' +
      '<button class="link-more" data-route="#/teachers">အားလုံး ' + icon('chevronRight') + '</button></div>' +
      '<div class="table-wrap"><table class="table"><thead><tr><th>အဆင့်</th><th>ဆရာ၊ ဆရာမ</th><th>အတန်း</th><th>ကျောင်းသား</th><th>စွမ်းဆောင်ရည်</th><th>အဆင့်သတ်မှတ်ချက်</th></tr></thead>' +
      '<tbody>' + teacherRows + '</tbody></table></div></section>'
    : '') +

  '<section class="card"><div class="card-head"><div><div class="card-title">အာရုံစိုက်ရန် ကျောင်းသားများ</div>' +
  '<div class="card-sub">' + atRisk.length + ' ဦး — တိုးတက်မှု သို့မဟုတ် တက်ရောက်မှု နိမ့်နေသူများ</div></div></div>' +
  '<div class="table-wrap"><table class="table"><thead><tr><th>ကျောင်းသား</th><th>အတန်း</th><th>တိုးတက်မှု</th><th>တက်ရောက်မှု</th><th>အမှတ်</th><th>အခြေအနေ</th></tr></thead>' +
  '<tbody>' + (riskRows || '<tr><td colspan="6"><div class="sub">အာရုံစိုက်ရန် ကျောင်းသား မရှိပါ။</div></td></tr>') + '</tbody></table></div></section>';
}

/* ---------------- student portal ---------------- */

function studentPortalView() {
  if (App.user.role !== 'student') return dashboardView();
  const student = myStudent();
  if (!student) return emptyState('ကျောင်းသား အကောင့် မတွေ့ပါ');
  const m = studentMetrics(student);
  const cls = m.cls;
  const teacher = cls ? teacherById(cls.teacherId) : null;
  const ranking = classRanking(cls);
  const rank = ranking.findIndex((x) => x.student.id === student.id) + 1;
  const classAvg = classMetrics(cls);

  const assessmentRows = cls.assessments.map((a) => {
    const score = a.scores[student.id];
    const has = typeof score === 'number';
    const p = has ? (score / a.maxScore) * 100 : 0;
    const upcoming = a.date > today();
    return '<div class="bar-row"><div class="bar-label">' + esc(a.title) +
      '<span class="sub">' + esc(a.titleEn) + ' · ' + fmtDate(a.date) + '</span></div>' +
      '<div class="bar-value">' + (has ? score + '/' + a.maxScore : upcoming ? 'မကျင်းပရသေး' : '—') + '</div>' +
      '<div class="progress ' + (has ? (p < 45 ? 'danger' : p < 60 ? 'amber' : '') : 'blue') + '"><span style="width:' + (has ? p : 0) + '%"></span></div></div>';
  }).join('');

  const upcoming = cls.lessons.filter((l) => l.date >= today()).slice(0, 3);
  const recentDone = cls.lessons.filter((l) => l.completedBy.includes(student.id)).slice(-3).reverse();

  const attDots = cls.sessions.map((s) => {
    const st = s.records[student.id] || 'none';
    return '<span class="dot ' + (st === 'present' || st === 'late' || st === 'absent' ? st : '') + '" title="' + fmtDate(s.date) + '"></span>';
  }).join('');

  const compareRow = (label, mine, classValue) =>
    '<div class="bar-row"><div class="bar-label">' + label + '<span class="sub">သင် ' + pctNum(mine) + '% · အတန်း ' + pctNum(classValue) + '%</span></div>' +
    '<div class="bar-value">' + (mine >= classValue ? '+' : '') + (pctNum(mine) - pctNum(classValue)) + '%</div>' +
    '<div class="progress"><span style="width:' + mine * 100 + '%"></span></div></div>';

  const message = m.status === 'good'
    ? 'သင်ယူမှု ကောင်းမွန်နေပါသည်။ လာမည့် သင်ခန်းစာများကို ဆက်လက် ကြိုတင်လေ့လာပါ။'
    : m.status === 'watch'
      ? 'တိုးတက်မှု အလယ်အလတ် ရှိနေပါသည်။ မပြီးစီးသေးသော သင်ခန်းစာများကို ပြန်လည် လေ့လာပါ။'
      : 'ဆရာ၊ ဆရာမနှင့် ဆွေးနွေးပြီး အားနည်းနေသော သင်ခန်းစာများကို အာရုံစိုက်ရန် အကြံပြုပါသည်။';

  return pageHead({
    eyebrow: esc(App.db.meta.academicYear) + ' · ' + esc(App.db.meta.term),
    title: greeting() + '၊ ' + esc(student.name),
    sub: 'သင့် ကွန်ပျူတာသိပ္ပံ တိုးတက်မှု၊ အမှတ်နှင့် တက်ရောက်မှုကို ဤနေရာတွင် ကြည့်ရှုနိုင်ပါသည်။'
  }) +
  '<div class="profile-head">' + avatar(student, 66) +
    '<div class="ph-main"><h1>' + esc(student.name) + '</h1><div class="ph-meta">' +
    '<span>' + icon('classes') + esc(cls.nameMm) + ' · ' + esc(cls.code) + '</span>' +
    '<span>' + icon('user') + 'အမှတ်စဉ် ' + student.roll + '</span>' +
    '<span>' + icon('cap') + 'အတန်း ' + rank + ' / ' + ranking.length + '</span></div></div>' +
    '<div class="ph-side">' + ring(m.progress * 100, { size: 108, stroke: 9, sub: 'တိုးတက်မှု' }) + '</div></div>' +

  '<div class="kpi-grid">' +
    kpi({ label: 'ပြီးစီး သင်ခန်းစာ', icon: 'book', value: m.completed + '/' + m.delivered, sub: 'သင်ခန်းစာ ' + m.totalLessons + ' ခုအနက်' }) +
    kpi({ label: 'ပျမ်းမျှ အမှတ်', icon: 'award', tone: 'blue', value: pctNum(m.assessment), unit: '%', sub: m.scored.length + ' ကြိမ် အကဲဖြတ်ပြီး' }) +
    kpi({ label: 'တက်ရောက်မှု', icon: 'calendar', tone: 'amber', value: pctNum(m.attendance), unit: '%', sub: m.present + ' တက် · ' + m.late + ' နောက်ကျ' }) +
    kpi({ label: 'အတန်းအဆင့်', icon: 'star', tone: 'gold', value: rank, sub: ranking.length + ' ဦးအနက်' }) +
  '</div>' +

  '<div class="detail-grid"><div class="detail-stack">' +
    '<section class="card"><div class="card-head"><div><div class="card-title">အကဲဖြတ်မှု ရလဒ်များ</div>' +
    '<div class="card-sub">သင့် အမှတ်နှင့် အတန်း ပျမ်းမျှ</div></div>' +
    '<span class="badge ' + statusInfo(m.status).cls + '">' + statusInfo(m.status).label + '</span></div>' +
    '<div class="card-body"><div class="bar-list">' + assessmentRows + '</div></div></section>' +
    '<section class="card"><div class="card-head"><div><div class="card-title">မပြီးသေးသော / လာမည့် သင်ခန်းစာများ</div>' +
    '<div class="card-sub">' + (upcoming.length ? upcoming.length + ' ခု စီစဉ်ထား' : 'သင်ခန်းစာ အားလုံး ပြီးစီး') + '</div></div></div>' +
    '<div class="card-body"><div class="lesson-list">' +
    (upcoming.length
      ? upcoming.map((l) =>
        '<div class="lesson-row upcoming"><span class="lesson-order">' + l.order + '</span>' +
        '<div class="lesson-info"><strong>' + esc(l.title) + '</strong><span>' + esc(l.titleEn) + ' · ' + fmtDate(l.date) + '</span></div>' +
        '<div class="lesson-meta"><span class="badge gold">မတိုင်မီ</span></div></div>'
      ).join('')
      : '<div class="sub">နောက်ထပ် သင်ခန်းစာ မရှိပါ။</div>') +
    '</div></div></section>' +
    '<section class="card"><div class="card-head"><div><div class="card-title">တိုးတက်မှု နှိုင်းယှဉ်ချက်</div>' +
    '<div class="card-sub">သင့်ရလဒ် နှင့် အတန်း ပျမ်းမျှ</div></div></div>' +
    '<div class="card-body"><div class="bar-list">' +
    compareRow('ကျောင်းသား တိုးတက်မှု', m.progress, classAvg.progress) +
    compareRow('အကဲဖြတ် အမှတ်', m.assessment, classAvg.assessment) +
    compareRow('တက်ရောက်မှု', m.attendance, classAvg.attendance) +
    '</div><div class="note mt-2">' + message + '</div></div></section>' +
  '</div><div class="detail-stack">' +
    '<section class="card"><div class="card-head"><div><div class="card-title">တက်ရောက်မှု</div>' +
    '<div class="card-sub">' + m.sessions + ' ကြိမ် အတန်း</div></div></div>' +
    '<div class="card-body"><div class="att-dots">' + attDots + '</div>' +
    '<div class="att-legend mt-2"><span><i style="background:#35a377"></i>တက်</span><span><i style="background:#d9a441"></i>နောက်ကျ</span><span><i style="background:#c95851"></i>မတက်</span></div>' +
    '<div class="stat-row mt-3">' +
    '<div class="stat"><div class="stat-value">' + m.present + '</div><div class="stat-label">တက်ရောက်</div></div>' +
    '<div class="stat"><div class="stat-value">' + m.late + '</div><div class="stat-label">နောက်ကျ</div></div>' +
    '<div class="stat"><div class="stat-value">' + m.absent + '</div><div class="stat-label">မတက်</div></div></div></div></section>' +
    '<section class="card"><div class="card-head"><div><div class="card-title">အတန်း အချက်အလက်</div></div></div>' +
    '<div class="card-body"><div class="info-list">' +
    '<div class="kv"><span>အတန်း</span><strong>' + esc(cls.nameMm) + '</strong></div>' +
    '<div class="kv"><span>အခန်း</span><strong>' + esc(cls.room) + '</strong></div>' +
    '<div class="kv"><span>အချိန်ဇယား</span><strong>' + esc(scheduleText(cls)) + '</strong></div>' +
    '<div class="kv"><span>အတန်း ပျမ်းမျှ</span><strong>' + pctNum(classAvg.progress) + '%</strong></div>' +
    '</div><div class="divider"></div>' +
    '<div class="row" style="gap:11px">' + avatar(teacher, 42) +
    '<div><div class="cu-name">' + (teacher ? esc(teacher.name) : '—') + '</div>' +
    '<div class="cu-sub">' + (teacher ? esc(teacher.designation) : '') + '</div></div></div></div></section>' +
    '<section class="card"><div class="card-head"><div><div class="card-title">မကြာသေးမီ ပြီးစီးမှုများ</div></div></div>' +
    '<div class="card-body">' +
    (recentDone.length
      ? '<div class="lesson-list">' + recentDone.map((l) =>
        '<div class="lesson-row done"><span class="lesson-order">' + icon('check') + '</span>' +
        '<div class="lesson-info"><strong>' + esc(l.title) + '</strong><span>' + fmtShort(l.date) + '</span></div></div>'
      ).join('') + '</div>'
      : '<div class="sub">ပြီးစီးထားသော သင်ခန်းစာ မရှိသေးပါ။</div>') +
    '</div></section>' +
  '</div></div>';
}
