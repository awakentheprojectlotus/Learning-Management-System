'use strict';

/* ============================================================
   Myanmar School LMS — Computer Science
   Core: state, metrics, charts, router, auth, events
   ============================================================ */

const CS = 'cs';
const STORE_KEY = 'myanmar-lms-user';
const root = document.getElementById('root');

const App = {
  db: null,
  user: null,
  route: parseRoute(),
  ui: {
    search: '',
    classFilter: 'all',
    sort: 'progress',
    classTab: 'overview',
    classTabFor: null,
    lessonOpen: '',
    assessmentPick: '',
    sessionPick: '',
    subject: 'cs',
    grade: 9
  }
};

const ICONS = {
  dashboard:
    '<rect x="3" y="3" width="7" height="7" rx="1.6"/><rect x="14" y="3" width="7" height="7" rx="1.6"/><rect x="3" y="14" width="7" height="7" rx="1.6"/><rect x="14" y="14" width="7" height="7" rx="1.6"/>',
  students:
    '<circle cx="9" cy="8" r="3.4"/><path d="M2.8 20c0-3.2 2.8-5.4 6.2-5.4s6.2 2.2 6.2 5.4"/><path d="M16.6 5.2a3.2 3.2 0 0 1 0 6"/><path d="M18.4 14.9c2 .6 3.4 2.2 3.4 4.6"/>',
  teachers:
    '<path d="M12 3 3 7l9 4 9-4-9-4Z"/><path d="M6 9.5V15c0 1.8 2.7 3.5 6 3.5s6-1.7 6-3.5V9.5"/><path d="M21 8v5"/>',
  classes:
    '<path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 13 9 5 9-5"/><path d="m3 17 9 5 9-5"/>',
  book:
    '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5v-15Z"/><path d="M4 20.5A2.5 2.5 0 0 1 6.5 18H20v3H6.5A2.5 2.5 0 0 1 4 20.5Z"/>',
  chart:
    '<path d="M3 3v18h18"/><rect x="7" y="12" width="3" height="6" rx="1"/><rect x="12" y="8" width="3" height="10" rx="1"/><rect x="17" y="5" width="3" height="13" rx="1"/>',
  logout:
    '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="m16 17 5-5-5-5"/><path d="M21 12H9"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
  bell:
    '<path d="M18 8a6 6 0 1 0-12 0c0 7-3 8-3 8h18s-3-1-3-8"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  check: '<path d="m4 12.5 5 5L20 6.5"/>',
  download: '<path d="M12 3v11"/><path d="m7.5 10.5 4.5 4 4.5-4"/><path d="M4 19h16"/>',
  star: '<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1L3.2 9.5l6.1-.9L12 3Z"/>',
  menu: '<path d="M4 7h16"/><path d="M4 12h16"/><path d="M4 17h16"/>',
  close: '<path d="M6 6l12 12"/><path d="M18 6 6 18"/>',
  arrowLeft: '<path d="M19 12H5"/><path d="m11 6-6 6 6 6"/>',
  chevronRight: '<path d="m9 5 7 7-7 7"/>',
  calendar:
    '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M8 3v4"/><path d="M16 3v4"/><path d="M3 10h18"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4.5 21c0-4 3.5-6 7.5-6s7.5 2 7.5 6"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/>',
  phone:
    '<path d="M6.6 3h3l1.5 4.5-2 1.5a13 13 0 0 0 5.9 5.9l1.5-2L21 14.4v3A2.6 2.6 0 0 1 18.4 20 16.4 16.4 0 0 1 4 5.6 2.6 2.6 0 0 1 6.6 3Z"/>',
  pin:
    '<path d="M20 10c0 6-8 11-8 11S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.6"/>',
  alert: '<path d="M12 3 2.5 20h19L12 3Z"/><path d="M12 9v5"/><path d="M12 17.5v.1"/>',
  shield:
    '<path d="M12 3 5 6v5.5c0 4.5 3 7.7 7 9.5 4-1.8 7-5 7-9.5V6l-7-3Z"/><path d="m9 12 2 2 4-4"/>',
  award:
    '<circle cx="12" cy="9" r="5.5"/><path d="m8.5 13.5-1.5 7 5-2.5 5 2.5-1.5-7"/>',
  cap:
    '<path d="M12 4 2.5 8.5 12 13l9.5-4.5L12 4Z"/><path d="M6.5 10.8V16c0 1.7 2.5 3 5.5 3s5.5-1.3 5.5-3v-5.2"/>',
  activity: '<path d="M3 12h4l2.5-6 4.5 12 2.5-6h4.5"/>',
  lock:
    '<rect x="5" y="10" width="14" height="10" rx="2"/><path d="M8.5 10V7.5a3.5 3.5 0 0 1 7 0V10"/>',
  target:
    '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1"/>',
  bolt: '<path d="m13 2-9 12h7l-1 8 9-12h-7l1-8Z"/>',
  clipboard:
    '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V2.5h6V4"/><path d="M8.5 9h7"/><path d="M8.5 13h7"/><path d="M8.5 17h4"/>'
};

const SUBJECT_META = {
  english: { code: 'EN', cls: 'en' },
  math: { code: 'MA', cls: 'ma' },
  science: { code: 'SC', cls: 'sc' },
  cs: { code: 'CS', cls: 'cs' },
  ict: { code: 'ICT', cls: 'ict' }
};

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

/* ---------------- helpers ---------------- */

function icon(name, cls) {
  return '<svg' + (cls ? ' class="' + cls + '"' : '') +
    ' viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    (ICONS[name] || ICONS.dashboard) + '</svg>';
}

function esc(value) {
  return String(value == null ? '' : value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function clamp(n, lo, hi) {
  return Math.max(lo, Math.min(hi, n));
}

function avg(list) {
  if (!list.length) return 0;
  return list.reduce((a, b) => a + b, 0) / list.length;
}

function toDate(iso) {
  return new Date((iso || new Date().toISOString().slice(0, 10)) + 'T00:00:00');
}

function fmtDate(iso) {
  if (!iso) return '—';
  const d = toDate(iso);
  return d.getDate() + ' ' + MONTHS[d.getMonth()] + ' ' + d.getFullYear();
}

function fmtShort(iso) {
  if (!iso) return '—';
  const d = toDate(iso);
  return d.getDate() + ' ' + MONTHS[d.getMonth()];
}

function weekday(iso) {
  return WEEKDAYS[toDate(iso).getDay()];
}

function pctNum(ratio) {
  return Math.round((ratio || 0) * 100);
}

function hashTone(id) {
  let h = 0;
  const s = String(id || '');
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) % 997;
  return h % 6;
}

function avatar(person, size) {
  const raw = (person && (person.nameEn || person.name)) || '?';
  const initials = raw
    .replace(/^(Maung|Ma|U|Daw)\s+/i, '')
    .split(/\s+/)
    .filter(Boolean)
    .map((w) => w[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();
  return '<span class="avatar av-' + hashTone(person && person.id) + '" style="--av:' + (size || 40) + 'px">' +
    esc(initials || '?') + '</span>';
}

function stars(rating) {
  const full = Math.round(rating);
  return '<span class="stars" title="' + rating + ' / 5">' + '★'.repeat(full) + '☆'.repeat(Math.max(0, 5 - full)) + '</span>';
}

function greeting() {
  const h = new Date().getHours();
  if (h < 12) return 'မင်္ဂလာနံနက်ခင်း';
  if (h < 17) return 'မင်္ဂလာနေ့လယ်ခင်း';
  return 'မင်္ဂလာညနေခင်း';
}

function statusInfo(status) {
  if (status === 'risk') return { label: 'အာရုံစိုက်ရန်', cls: 'risk' };
  if (status === 'watch') return { label: 'စောင့်ကြည့်ရန်', cls: 'watch' };
  return { label: 'ကောင်းမွန်', cls: 'good' };
}

function statusBadge(status) {
  const s = statusInfo(status);
  return '<span class="badge ' + s.cls + '"><i class="dot"></i>' + s.label + '</span>';
}

function progressBar(value, tone) {
  const p = clamp(Math.round(value), 0, 100);
  return '<div class="progress' + (tone ? ' ' + tone : '') + '"><span style="width:' + p + '%"></span></div>';
}

function miniProgress(value) {
  const p = clamp(Math.round(value), 0, 100);
  const tone = p < 45 ? 'danger' : p < 60 ? 'amber' : '';
  return '<div class="mini-progress"><div class="progress ' + tone + '"><span style="width:' + p + '%"></span></div><b>' + p + '%</b></div>';
}

function ring(value, opts) {
  opts = opts || {};
  const size = opts.size || 120;
  const stroke = opts.stroke || 10;
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const v = clamp(value, 0, 100);
  const offset = c * (1 - v / 100);
  return '<div class="ring" style="--size:' + size + 'px">' +
    '<svg viewBox="0 0 ' + size + ' ' + size + '" width="' + size + '" height="' + size + '">' +
    '<circle class="ring-track" cx="' + size / 2 + '" cy="' + size / 2 + '" r="' + r + '" fill="none" stroke-width="' + stroke + '"/>' +
    '<circle class="ring-fill ' + (opts.tone || '') + '" cx="' + size / 2 + '" cy="' + size / 2 + '" r="' + r + '" fill="none" stroke-width="' + stroke + '" stroke-linecap="round" stroke-dasharray="' + c.toFixed(2) + '" stroke-dashoffset="' + offset.toFixed(2) + '" transform="rotate(-90 ' + size / 2 + ' ' + size / 2 + ')"/>' +
    '</svg><div class="ring-center"><strong>' + Math.round(v) + '<span>%</span></strong>' +
    (opts.sub ? '<small>' + esc(opts.sub) + '</small>' : '') + '</div></div>';
}

function barList(items, opts) {
  opts = opts || {};
  if (!items.length) return '<div class="sub">' + esc(opts.empty || 'ဒေတာ မရှိပါ') + '</div>';
  return '<div class="bar-list">' + items.map((it) => {
    const value = clamp(it.value, 0, 100);
    const tone = it.tone || (value < 45 ? 'danger' : value < 60 ? 'amber' : '');
    return '<div class="bar-row">' +
      '<div class="bar-label">' + it.label + (it.sub ? '<span class="sub">' + it.sub + '</span>' : '') + '</div>' +
      '<div class="bar-value">' + (opts.showValue === false ? '' : Math.round(value) + (opts.unit || '%')) + '</div>' +
      '<div class="progress ' + tone + '"><span style="width:' + value + '%"></span></div>' +
      '</div>';
  }).join('') + '</div>';
}

let chartSeq = 0;

function lineChart(points, opts) {
  opts = opts || {};
  const height = opts.height || 188;
  if (!points.length) return '<div class="empty"><p>ဒေတာ မရှိသေးပါ</p></div>';
  const w = 600;
  const padX = 10;
  const padTop = 16;
  const padBottom = 10;
  const list = points.length === 1 ? [points[0], points[0]] : points;
  const n = list.length;
  const x = (i) => padX + (i * (w - padX * 2)) / (n - 1);
  const y = (v) => padTop + (1 - clamp(v, 0, 100) / 100) * (height - padTop - padBottom);
  const coords = list.map((p, i) => [x(i), y(p.value)]);
  const path = coords.map((pt, i) => (i ? 'L' : 'M') + pt[0].toFixed(1) + ',' + pt[1].toFixed(1)).join(' ');
  const area = path + ' L' + coords[coords.length - 1][0].toFixed(1) + ',' + (height - padBottom) +
    ' L' + coords[0][0].toFixed(1) + ',' + (height - padBottom) + ' Z';
  const id = 'lms-grad-' + (++chartSeq);
  const grid = [25, 50, 75].map((g) =>
    '<line class="grid-line" x1="' + padX + '" x2="' + (w - padX) + '" y1="' + y(g).toFixed(1) + '" y2="' + y(g).toFixed(1) + '"/>'
  ).join('');
  const dots = coords.map((pt) =>
    '<circle class="point" cx="' + pt[0].toFixed(1) + '" cy="' + pt[1].toFixed(1) + '" r="3.4"/>'
  ).join('');
  const labels = points.map((p) => '<span>' + esc(p.label || fmtShort(p.date)) + '</span>').join('');
  return '<svg class="line-chart" viewBox="0 0 ' + w + ' ' + height + '" preserveAspectRatio="none" style="height:' + height + 'px">' +
    '<defs><linearGradient id="' + id + '" x1="0" y1="0" x2="0" y2="1">' +
    '<stop offset="0%" stop-color="#178a5e" stop-opacity="0.22"/><stop offset="100%" stop-color="#178a5e" stop-opacity="0"/></linearGradient></defs>' +
    grid +
    '<path d="' + area + '" fill="url(#' + id + ')"/>' +
    '<path class="line" d="' + path + '" vector-effect="non-scaling-stroke"/>' +
    dots + '</svg><div class="chart-labels">' + labels + '</div>';
}

function stackedStatus(list) {
  const good = list.filter((x) => x.status === 'good').length;
  const watch = list.filter((x) => x.status === 'watch').length;
  const risk = list.filter((x) => x.status === 'risk').length;
  const total = Math.max(list.length, 1);
  return '<div class="progress" style="height:10px;background:#edf1ec;display:flex">' +
    '<span style="width:' + (good / total) * 100 + '%;background:#2f9a70"></span>' +
    '<span style="width:' + (watch / total) * 100 + '%;background:#d9a441"></span>' +
    '<span style="width:' + (risk / total) * 100 + '%;background:#c95851"></span></div>' +
    '<div class="legend-graduation mt-2">' +
    '<div class="legend-row"><i class="swatch" style="background:#2f9a70"></i>ကောင်းမွန် <b>' + good + '</b></div>' +
    '<div class="legend-row"><i class="swatch" style="background:#d9a441"></i>စောင့်ကြည့်ရန် <b>' + watch + '</b></div>' +
    '<div class="legend-row"><i class="swatch" style="background:#c95851"></i>အာရုံစိုက်ရန် <b>' + risk + '</b></div></div>';
}

function emptyState(title, text) {
  return '<div class="empty"><span class="crest-mark">' + icon('book') + '</span><h4>' + esc(title) + '</h4><p>' + esc(text || '') + '</p></div>';
}

function kpi(opts) {
  return '<div class="kpi"><div class="kpi-icon ' + (opts.tone || '') + '">' + icon(opts.icon || 'chart') + '</div>' +
    '<div class="kpi-label">' + esc(opts.label) + '</div>' +
    '<div class="kpi-value">' + opts.value + (opts.unit ? '<small>' + opts.unit + '</small>' : '') + '</div>' +
    (opts.sub ? '<div class="kpi-sub">' + opts.sub + '</div>' : '') + '</div>';
}

/* ---------------- derived model ---------------- */

function today() {
  return App.db.meta.today;
}

function classById(id) {
  return App.db.classes.find((c) => c.id === id);
}

function studentById(id) {
  return App.db.students.find((s) => s.id === id);
}

function teacherById(id) {
  return App.db.teachers.find((t) => t.id === id);
}

function subjectById(id) {
  return App.db.subjects.find((s) => s.id === id);
}

function studentsOfClass(cls) {
  if (!cls) return [];
  return cls.studentIds.map(studentById).filter(Boolean);
}

function myStudent() {
  return App.user && App.user.studentId ? studentById(App.user.studentId) : null;
}

function myTeacher() {
  return App.user && App.user.teacherId ? teacherById(App.user.teacherId) : null;
}

function scopeClasses() {
  if (!App.user) return App.db.classes;
  if (App.user.role === 'teacher') return App.db.classes.filter((c) => c.teacherId === App.user.teacherId);
  if (App.user.role === 'student') {
    const s = myStudent();
    return s ? App.db.classes.filter((c) => c.id === s.classId) : [];
  }
  return App.db.classes;
}

function scopeStudents() {
  if (!App.user) return App.db.students;
  if (App.user.role === 'student') {
    const s = myStudent();
    return s ? [s] : [];
  }
  if (App.user.role === 'teacher') {
    const ids = new Set(scopeClasses().flatMap((c) => c.studentIds));
    return App.db.students.filter((s) => ids.has(s.id));
  }
  return App.db.students;
}

function deliveredLessons(cls) {
  return cls.lessons.filter((l) => l.date <= today());
}

function studentMetrics(student) {
  const cls = student ? classById(student.classId) : null;
  const empty = {
    cls: cls,
    completed: 0,
    delivered: 0,
    totalLessons: 0,
    completion: 0,
    assessment: 0,
    attendance: 0,
    present: 0,
    late: 0,
    absent: 0,
    sessions: 0,
    progress: 0,
    scored: [],
    status: 'risk'
  };
  if (!student || !cls) return empty;

  const delivered = deliveredLessons(cls);
  const completed = delivered.filter((l) => l.completedBy.includes(student.id)).length;
  const completion = delivered.length ? completed / delivered.length : 0;

  const scored = cls.assessments.filter((a) => typeof a.scores[student.id] === 'number');
  const assessment = scored.length ? avg(scored.map((a) => a.scores[student.id] / a.maxScore)) : 0;

  let present = 0;
  let late = 0;
  let absent = 0;
  cls.sessions.forEach((s) => {
    const st = s.records[student.id];
    if (st === 'present') present++;
    else if (st === 'late') late++;
    else if (st === 'absent') absent++;
  });
  const attendance = cls.sessions.length ? (present + late) / cls.sessions.length : 0;

  const progress = completion * 0.5 + assessment * 0.35 + attendance * 0.15;
  const status = progress < 0.45 || attendance < 0.7 ? 'risk' : progress < 0.6 ? 'watch' : 'good';

  return {
    cls: cls,
    completed: completed,
    delivered: delivered.length,
    totalLessons: cls.lessons.length,
    completion: completion,
    assessment: assessment,
    attendance: attendance,
    present: present,
    late: late,
    absent: absent,
    sessions: cls.sessions.length,
    progress: progress,
    scored: scored,
    status: status
  };
}

function classMetrics(cls) {
  const list = studentsOfClass(cls).map((s) => ({ student: s, m: studentMetrics(s) }));
  const pick = (key) => avg(list.map((x) => x.m[key]));
  const delivered = deliveredLessons(cls).length;
  const sorted = list.slice().sort((a, b) => b.m.progress - a.m.progress);
  return {
    cls: cls,
    list: list,
    sorted: sorted,
    students: list.length,
    progress: pick('progress'),
    assessment: pick('assessment'),
    attendance: pick('attendance'),
    completion: pick('completion'),
    delivered: delivered,
    totalLessons: cls.lessons.length,
    coverage: cls.lessons.length ? delivered / cls.lessons.length : 0,
    good: list.filter((x) => x.m.status === 'good').length,
    watch: list.filter((x) => x.m.status === 'watch').length,
    risk: list.filter((x) => x.m.status === 'risk').length,
    top: sorted.slice(0, 4)
  };
}

function classRanking(cls) {
  return studentsOfClass(cls)
    .map((s) => ({ student: s, m: studentMetrics(s) }))
    .sort((a, b) => b.m.progress - a.m.progress);
}

function assessmentTrend(classes) {
  const map = new Map();
  classes.forEach((c) => {
    c.assessments.forEach((a) => {
      const vals = Object.values(a.scores)
        .filter((v) => typeof v === 'number')
        .map((v) => (v / a.maxScore) * 100);
      if (!vals.length) return;
      if (!map.has(a.date)) map.set(a.date, { date: a.date, title: a.titleEn, values: [] });
      map.get(a.date).values.push.apply(map.get(a.date).values, vals);
    });
  });
  return Array.from(map.values())
    .sort((a, b) => (a.date < b.date ? -1 : 1))
    .map((x) => ({ date: x.date, title: x.title, value: avg(x.values) }));
}

function attendanceTrend(classes) {
  const map = new Map();
  classes.forEach((c) => {
    c.sessions.forEach((s) => {
      const records = Object.values(s.records);
      if (!records.length) return;
      const value = (records.filter((r) => r === 'present' || r === 'late').length / records.length) * 100;
      if (!map.has(s.date)) map.set(s.date, []);
      map.get(s.date).push(value);
    });
  });
  return Array.from(map.entries())
    .sort((a, b) => (a[0] < b[0] ? -1 : 1))
    .slice(-6)
    .map((entry) => ({ date: entry[0], value: avg(entry[1]) }));
}

function teachingHistory(teacher) {
  const rows = [];
  App.db.classes
    .filter((c) => c.teacherId === teacher.id)
    .forEach((c) => {
      c.sessions.forEach((s) => {
        const lesson = c.lessons.find((l) => l.id === s.lessonId);
        const records = Object.values(s.records);
        rows.push({
          date: s.date,
          cls: c,
          lesson: lesson,
          present: records.filter((r) => r === 'present').length,
          late: records.filter((r) => r === 'late').length,
          absent: records.filter((r) => r === 'absent').length,
          total: records.length,
          completed: lesson ? lesson.completedBy.length : 0
        });
      });
    });
  return rows.sort((a, b) => (a.date < b.date ? 1 : -1));
}

function teacherMetrics(teacher) {
  const classes = App.db.classes.filter((c) => c.teacherId === teacher.id);
  const ids = new Set(classes.flatMap((c) => c.studentIds));
  const metrics = Array.from(ids).map((id) => studentMetrics(studentById(id)));
  const progress = avg(metrics.map((m) => m.progress));
  const assessment = avg(metrics.map((m) => m.assessment));
  const attendance = avg(metrics.map((m) => m.attendance));
  const performance = progress * 0.45 + assessment * 0.4 + attendance * 0.15;
  return {
    teacher: teacher,
    classes: classes,
    classCount: classes.length,
    students: ids.size,
    progress: progress,
    assessment: assessment,
    attendance: attendance,
    performance: performance,
    sessions: classes.reduce((n, c) => n + c.sessions.length, 0),
    trend: assessmentTrend(classes),
    history: teachingHistory(teacher)
  };
}

function overviewMetrics() {
  const classes = scopeClasses();
  const students = scopeStudents();
  const metrics = students.map(studentMetrics);
  return {
    classes: classes,
    students: students,
    metrics: metrics,
    progress: avg(metrics.map((m) => m.progress)),
    assessment: avg(metrics.map((m) => m.assessment)),
    attendance: avg(metrics.map((m) => m.attendance)),
    sessions: classes.reduce((n, c) => n + c.sessions.length, 0),
    risk: metrics.filter((m) => m.status === 'risk').length,
    watch: metrics.filter((m) => m.status === 'watch').length,
    good: metrics.filter((m) => m.status === 'good').length
  };
}

function termProgress() {
  const meta = App.db.meta;
  const start = toDate(meta.termStart);
  const end = toDate(meta.termEnd);
  const now = toDate(meta.today);
  const totalDays = Math.max(1, Math.round((end - start) / 86400000));
  const elapsed = clamp(Math.round((now - start) / 86400000), 0, totalDays);
  const weeks = meta.totalWeeks || 18;
  return {
    week: clamp(Math.ceil(elapsed / 7), 0, weeks),
    weeks: weeks,
    pct: clamp((elapsed / totalDays) * 100, 0, 100),
    daysLeft: Math.max(0, Math.round((end - now) / 86400000))
  };
}

function pickedAssessment(cls) {
  if (App.ui.assessmentPick && App.ui.assessmentPick.indexOf(cls.id) === 0) {
    const found = cls.assessments.find((a) => a.id === App.ui.assessmentPick);
    if (found) return found;
  }
  const scored = cls.assessments.filter((a) =>
    Object.values(a.scores).some((v) => typeof v === 'number')
  );
  return scored[scored.length - 1] || cls.assessments[0];
}

function pickedSession(cls) {
  if (App.ui.sessionPick && App.ui.sessionPick.indexOf(cls.id) === 0) {
    const found = cls.sessions.find((s) => s.id === App.ui.sessionPick);
    if (found) return found;
  }
  return cls.sessions[cls.sessions.length - 1];
}

function assessmentStats(assessment, cls) {
  const vals = Object.values(assessment.scores).filter((v) => typeof v === 'number');
  return {
    entered: vals.length,
    total: cls.studentIds.length,
    average: vals.length ? avg(vals) : null,
    highest: vals.length ? Math.max.apply(null, vals) : null,
    lowest: vals.length ? Math.min.apply(null, vals) : null
  };
}

/* ---------------- router + shell ---------------- */

const CLASS_TABS = ['overview', 'roster', 'lessons', 'assessments', 'attendance'];

function parseRoute() {
  const raw = (location.hash || '#/dashboard').replace(/^#\/?/, '');
  const parts = raw.split('/').filter(Boolean);
  return { name: parts[0] || 'dashboard', id: parts[1] || null, tab: parts[2] || null };
}

function applyRouteTab() {
  if (App.route.name === 'classes' && App.route.id && CLASS_TABS.indexOf(App.route.tab) !== -1) {
    App.ui.classTab = App.route.tab;
  }
}

function navigate(hash) {
  document.body.classList.remove('nav-open');
  if (location.hash === hash) {
    App.route = parseRoute();
    guardRoute();
    render();
    return;
  }
  location.hash = hash;
}

function guardRoute() {
  if (!App.user) return;
  const role = App.user.role;
  const route = App.route;
  if (role === 'student') {
    if (['me', 'classes', 'curriculum'].indexOf(route.name) === -1) {
      App.route = { name: 'me', id: null };
      location.hash = '#/me';
    } else if (route.name === 'classes' && route.id) {
      App.route = { name: 'classes', id: null };
      location.hash = '#/classes';
    }
    return;
  }
  if (role === 'teacher' && route.name === 'teachers') {
    App.route = { name: 'dashboard', id: null };
    location.hash = '#/dashboard';
    return;
  }
  if (route.name === 'students' && route.id) {
    const s = studentById(route.id);
    if (!s || !scopeStudents().some((x) => x.id === s.id)) {
      App.route = { name: 'students', id: null };
      location.hash = '#/students';
    }
  }
  if (route.name === 'classes' && route.id) {
    const c = classById(route.id);
    if (!c || !scopeClasses().some((x) => x.id === c.id)) {
      App.route = { name: 'classes', id: null };
      location.hash = '#/classes';
    }
  }
}

function navItems() {
  if (App.user.role === 'student') {
    return [
      { route: 'me', label: 'ကျွန်ုပ်၏ တိုးတက်မှု', en: 'My Progress', icon: 'target' },
      { route: 'classes', label: 'ကျွန်ုပ်၏ အတန်း', en: 'My Class', icon: 'classes' },
      { route: 'curriculum', label: 'သင်ရိုးညွှန်းတမ်း', en: 'Curriculum', icon: 'book' }
    ];
  }
  const items = [
    { route: 'dashboard', label: 'ဒက်ရှ်ဘုတ်', en: 'Dashboard', icon: 'dashboard' },
    { route: 'students', label: 'ကျောင်းသားများ', en: 'Students', icon: 'students' },
    { route: 'teachers', label: 'ဆရာ၊ ဆရာမများ', en: 'Teachers', icon: 'teachers' },
    { route: 'classes', label: 'အတန်းများ', en: 'Classes', icon: 'classes' },
    { route: 'curriculum', label: 'သင်ရိုးညွှန်းတမ်း', en: 'Curriculum', icon: 'book' },
    { route: 'reports', label: 'အစီရင်ခံစာများ', en: 'Reports', icon: 'chart' }
  ];
  if (App.user.role === 'teacher') return items.filter((i) => i.route !== 'teachers');
  return items;
}

function pageTitle() {
  const r = App.route;
  const map = {
    dashboard: ['ဒက်ရှ်ဘုတ်', 'Dashboard'],
    students: ['ကျောင်းသားများ', 'Students'],
    teachers: ['ဆရာ၊ ဆရာမများ', 'Teachers'],
    classes: ['အတန်းများ', 'Classes'],
    curriculum: ['သင်ရိုးညွှန်းတမ်း', 'Curriculum'],
    reports: ['အစီရင်ခံစာများ', 'Reports'],
    me: ['ကျွန်ုပ်၏ တိုးတက်မှု', 'My Progress']
  };
  if (r.id && r.name === 'students') return ['ကျောင်းသား အသေးစိတ်', 'Student profile'];
  if (r.id && r.name === 'teachers') return ['ဆရာ၊ ဆရာမ အသေးစိတ်', 'Teacher profile'];
  if (r.id && r.name === 'classes') return ['အတန်း အသေးစိတ်', 'Class detail'];
  return map[r.name] || map.dashboard;
}

function navActive(item) {
  const r = App.route.name;
  if (item.route === 'classes') return r === 'classes';
  return r === item.route;
}

function render() {
  if (!App.user) {
    renderLogin();
    return;
  }
  const title = pageTitle();
  const tp = termProgress();
  const nav = navItems().map((item) =>
    '<button class="nav-item ' + (navActive(item) ? 'active' : '') + '" data-route="#/' + item.route + '">' +
    icon(item.icon, 'nav-icon') +
    '<span class="nav-text"><strong>' + item.label + '</strong><small>' + item.en + '</small></span></button>'
  ).join('');
  const roleLabel = App.user.role === 'admin'
    ? 'စီမံခန့်ခွဲသူ / Admin'
    : App.user.role === 'teacher'
      ? 'ဆရာ၊ ဆရာမ / Teacher'
      : 'ကျောင်းသား / Student';

  root.innerHTML =
    '<div class="app">' +
    '<aside class="sidebar">' +
    '<div class="sidebar-brand"><span class="crest-mark">' + icon('cap') + '</span>' +
    '<div><strong>မြန်မာ ကျောင်း LMS</strong><span>Computer Science</span></div></div>' +
    '<nav class="nav"><div class="nav-section">ပင်မ မီနူး</div>' + nav + '</nav>' +
    '<div class="sidebar-term"><div class="term-top"><span>' + App.db.meta.academicYear + '</span><strong>' + App.db.meta.termEn + '</strong></div>' +
    '<h5>' + App.db.meta.term + '</h5><p>အပတ် ' + tp.week + ' / ' + tp.weeks + ' · ရက် ' + tp.daysLeft + ' ကျန်ရှိ</p>' +
    '<div class="term-bar"><span style="width:' + tp.pct.toFixed(1) + '%"></span></div></div>' +
    '<div class="sidebar-foot">' + avatar(App.user, 34) +
    '<div><strong>' + esc(App.user.name) + '</strong><span>' + esc(roleLabel) + '</span></div>' +
    '<button class="icon-btn" data-action="logout" title="ထွက်ရန် / Sign out">' + icon('logout') + '</button></div>' +
    '</aside>' +
    '<div class="nav-overlay" data-action="nav-toggle"></div>' +
    '<div class="main">' +
    '<header class="topbar">' +
    '<button class="icon-btn mobile-toggle" data-action="nav-toggle" aria-label="Menu">' + icon('menu') + '</button>' +
    '<div class="topbar-title"><div class="breadcrumb"><span>ကွန်ပျူတာသိပ္ပံ</span><span class="sep">/</span><span>' + title[1] + '</span></div>' +
    '<h2>' + title[0] + '</h2></div>' +
    '<div class="topbar-actions">' +
    '<span class="chip"><i class="dot"></i>' + App.db.meta.term + ' · CS</span>' +
    '<button class="icon-btn" data-action="notifications" title="အသိပေးချက်များ">' + icon('bell') + '<span class="notif-dot"></span></button>' +
    '<div class="userchip">' + avatar(App.user, 34) +
    '<div><strong>' + esc(App.user.name) + '</strong><small>' + esc(App.user.role) + '</small></div></div>' +
    '</div></header>' +
    '<main class="content">' + currentView() + '</main></div></div>';

  if (App.route.name === 'students' && App.ui.search) filterStudentRows();
}

function currentView() {
  const r = App.route;
  switch (r.name) {
    case 'students':
      return r.id ? studentDetailView(r.id) : studentsView();
    case 'teachers':
      return r.id ? teacherDetailView(r.id) : teachersView();
    case 'classes':
      return r.id ? classDetailView(r.id) : classesView();
    case 'curriculum':
      return curriculumView();
    case 'reports':
      return reportsView();
    case 'me':
      return studentPortalView();
    case 'dashboard':
    default:
      return dashboardView();
  }
}

function pageHead(opts) {
  return '<div class="page-head"><div>' +
    (opts.eyebrow ? '<div class="eyebrow">' + opts.eyebrow + '</div>' : '') +
    '<h1>' + opts.title + '</h1>' +
    (opts.sub ? '<p class="sub">' + opts.sub + '</p>' : '') +
    '</div>' + (opts.actions ? '<div class="head-actions">' + opts.actions + '</div>' : '') + '</div>';
}

function filterStudentRows() {
  const q = App.ui.search.trim().toLowerCase();
  const rows = Array.from(document.querySelectorAll('[data-student-row]'));
  let visible = 0;
  rows.forEach((row) => {
    const match = !q || row.dataset.search.toLowerCase().indexOf(q) !== -1;
    row.classList.toggle('hide', !match);
    if (match) visible++;
  });
  const count = document.querySelector('[data-result-count]');
  if (count) count.textContent = visible + ' ဦး';
  const empty = document.querySelector('[data-no-results]');
  if (empty) empty.classList.toggle('hide', visible !== 0);
}

/* ---------------- login ---------------- */

function renderLogin() {
  const db = App.db;
  const meta = db.meta;
  root.innerHTML =
    '<div class="login">' +
    '<section class="login-brand">' +
    '<div class="brand-crest"><span class="crest-mark">' + icon('cap') + '</span>' +
    '<div class="crest-text"><strong>မြန်မာ ကျောင်း LMS</strong><span>Learning Management · Computer Science</span></div></div>' +
    '<h1>သင်ယူမှုတိုင်း <em>ခြေရာခံ</em>။<br />တိုးတက်မှုတိုင်း <em>မြင်သာ</em>။</h1>' +
    '<p>ကွန်ပျူတာသိပ္ပံ ဘာသာရပ်အတွက် ကျောင်းသား တိုးတက်မှု၊ ဆရာ စွမ်းဆောင်ရည်နှင့် သင်ကြားမှု မှတ်တမ်းများကို တစ်နေရာတည်းတွင် စောင့်ကြည့်နိုင်သော ကျောင်း စီမံခန့်ခွဲမှုစနစ်။</p>' +
    '<div class="login-stats">' +
    '<div class="login-stat"><strong>' + db.students.length + '</strong><span>ကျောင်းသား</span></div>' +
    '<div class="login-stat"><strong>' + db.teachers.length + '</strong><span>ဆရာ၊ ဆရာမ</span></div>' +
    '<div class="login-stat"><strong>' + db.classes.length + '</strong><span>အတန်း</span></div>' +
    '<div class="login-stat"><strong>5</strong><span>ဘာသာရပ်</span></div></div>' +
    '<div class="login-foot">' + esc(meta.schoolNameMm) + '<br />' + esc(meta.schoolNameEn) + '</div>' +
    '</section>' +
    '<section class="login-panel"><div class="login-card">' +
    '<div class="brand-crest"><span class="crest-mark">' + icon('cap') + '</span>' +
    '<div class="crest-text"><strong style="color:var(--ink)">မြန်မာ ကျောင်း LMS</strong><span style="color:var(--muted-2)">Computer Science</span></div></div>' +
    '<h2>အကောင့်ဝင်ရောက်ပါ</h2>' +
    '<p>ကျောင်းသား၊ ဆရာ၊ ဆရာမ သို့မဟုတ် စီမံခန့်ခွဲသူ အကောင့်ဖြင့် ဝင်ရောက်ပါ။</p>' +
    '<form class="login-form" id="loginForm" novalidate>' +
    '<div class="field"><label class="mm-label" for="username">အသုံးပြုသူအမည် · Username</label>' +
    '<input class="input" id="username" name="username" autocomplete="username" placeholder="admin" required /></div>' +
    '<div class="field"><label class="mm-label" for="password">စကားဝှက် · Password</label>' +
    '<input class="input" id="password" name="password" type="password" autocomplete="current-password" placeholder="••••••••" required /></div>' +
    '<div class="login-error" id="loginError"></div>' +
    '<button class="btn primary block" type="submit">' + icon('logout') + ' ဝင်ရောက်ရန်</button>' +
    '</form>' +
    '<div class="demo-box"><h4>Demo အကောင့်များ</h4><div class="demo-list">' +
    '<button class="demo-btn" data-action="demo" data-username="admin" data-password="admin123">' +
    '<div><strong>စီမံခန့်ခွဲသူ</strong><small>admin / admin123</small></div><span class="role-tag">Admin</span></button>' +
    '<button class="demo-btn" data-action="demo" data-username="khinmyo" data-password="teach123">' +
    '<div><strong>ဒေါ်ခင်မျိုးအေး · CS ဌာနမှူး</strong><small>khinmyo / teach123</small></div><span class="role-tag">Teacher</span></button>' +
    '<button class="demo-btn" data-action="demo" data-username="student1" data-password="student123">' +
    '<div><strong>ကျောင်းသား အကောင့် နမူနာ</strong><small>student1 / student123</small></div><span class="role-tag">Student</span></button>' +
    '</div></div>' +
    '<p class="login-note">Demo စနစ်ဖြစ်ပြီး ဒေတာများကို ဤကွန်ပျူတာပေါ်ရှိ data/db.json တွင်သာ သိမ်းဆည်းထားပါသည်။</p>' +
    '</div></section></div>';
}

async function performLogin(username, password) {
  const errEl = document.getElementById('loginError');
  const submit = document.querySelector('#loginForm button[type="submit"]');
  if (errEl) errEl.classList.remove('show');
  if (submit) submit.disabled = true;
  try {
    const res = await fetch('/api/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username: username, password: password })
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.error || 'ဝင်ရောက်၍ မရပါ။');
    App.user = data.user;
    localStorage.setItem(STORE_KEY, JSON.stringify(data.user));
    App.ui.search = '';
    App.ui.classFilter = 'all';
    App.ui.classTab = 'overview';
    App.route = { name: data.user.role === 'student' ? 'me' : 'dashboard', id: null };
    location.hash = data.user.role === 'student' ? '#/me' : '#/dashboard';
    render();
    showToast('ကြိုဆိုပါသည်၊ ' + data.user.name);
  } catch (err) {
    if (errEl) {
      errEl.textContent = err.message;
      errEl.classList.add('show');
    } else {
      showToast(err.message, 'error');
    }
  } finally {
    if (submit) submit.disabled = false;
  }
}

function logout() {
  App.user = null;
  localStorage.removeItem(STORE_KEY);
  App.route = { name: 'dashboard', id: null };
  location.hash = '';
  renderLogin();
}

/* ---------------- api + toast ---------------- */

async function postJSON(path, body) {
  const res = await fetch(path, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body)
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || 'တောင်းဆိုမှု မအောင်မြင်ပါ။');
  return data;
}

async function refreshState() {
  const res = await fetch('/api/state');
  if (!res.ok) throw new Error('ဒေတာ ပြန်လည်ရယူ၍ မရပါ။');
  App.db = await res.json();
  render();
}

function showToast(message, tone) {
  let el = document.getElementById('lmsToast');
  if (!el) {
    el = document.createElement('div');
    el.id = 'lmsToast';
    el.className = 'toast';
    document.body.appendChild(el);
  }
  el.className = 'toast' + (tone === 'error' ? ' error' : '');
  el.innerHTML = (tone === 'error' ? icon('alert') : icon('check')) + '<span>' + esc(message) + '</span>';
  void el.offsetWidth;
  el.classList.add('show');
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => el.classList.remove('show'), 3200);
}

/* ---------------- interactions ---------------- */

async function saveAttendance(btn) {
  const classId = btn.dataset.class;
  const lessonId = btn.dataset.lesson;
  const studentId = btn.dataset.student;
  const status = btn.dataset.status;
  btn.disabled = true;
  try {
    await postJSON('/api/attendance', { classId: classId, lessonId: lessonId, studentId: studentId, status: status });
    await refreshState();
  } catch (err) {
    showToast(err.message, 'error');
    btn.disabled = false;
  }
}

async function saveScore(input) {
  const classId = input.dataset.class;
  const assessmentId = input.dataset.assessment;
  const studentId = input.dataset.student;
  const raw = input.value.trim();
  input.disabled = true;
  try {
    await postJSON('/api/assessments/score', {
      classId: classId,
      assessmentId: assessmentId,
      studentId: studentId,
      score: raw === '' ? null : Number(raw)
    });
    await refreshState();
    showToast('အမှတ် သိမ်းဆည်းပြီး');
  } catch (err) {
    showToast(err.message, 'error');
    input.disabled = false;
  }
}

async function toggleLesson(btn) {
  const classId = btn.dataset.class;
  const lessonId = btn.dataset.lesson;
  const studentId = btn.dataset.student;
  const done = btn.dataset.done !== '1';
  btn.disabled = true;
  try {
    await postJSON('/api/lessons/complete', {
      classId: classId,
      lessonId: lessonId,
      studentId: studentId,
      done: done
    });
    App.ui.lessonOpen = lessonId;
    await refreshState();
  } catch (err) {
    showToast(err.message, 'error');
    btn.disabled = false;
  }
}

function exportCsv() {
  const rows = scopeStudents().map((s) => {
    const m = studentMetrics(s);
    const cls = m.cls;
    const teacher = cls ? teacherById(cls.teacherId) : null;
    return [
      s.roll,
      s.name,
      s.nameEn,
      cls ? cls.code : '',
      cls ? cls.nameMm : '',
      teacher ? teacher.name : '',
      pctNum(m.progress),
      m.completed + '/' + m.delivered,
      pctNum(m.assessment),
      pctNum(m.attendance),
      statusInfo(m.status).label
    ];
  });
  const head = [
    'အမှတ်စဉ်',
    'အမည် (မြန်မာ)',
    'Name (English)',
    'အတန်း ကုဒ်',
    'အတန်း',
    'အတန်းပိုင်ဆရာ',
    'တိုးတက်မှု %',
    'ပြီးစီး သင်ခန်းစာ',
    'ပျမ်းမျှ အမှတ် %',
    'တက်ရောက်မှု %',
    'အခြေအနေ'
  ];
  const csv = [head].concat(rows)
    .map((r) => r.map((v) => '"' + String(v).replace(/"/g, '""') + '"').join(','))
    .join('\r\n');
  const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'cs-student-progress-' + App.db.meta.today + '.csv';
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
  showToast('CSV အစီရင်ခံစာ ဒေါင်းလုဒ် စတင်ပါပြီ');
}

async function onAction(el) {
  const action = el.dataset.action;
  if (action === 'logout') return logout();
  if (action === 'nav-toggle') {
    document.body.classList.toggle('nav-open');
    return;
  }
  if (action === 'demo') {
    return performLogin(el.dataset.username, el.dataset.password);
  }
  if (action === 'notifications') {
    const next = scopeClasses()
      .map((c) => ({ c: c, l: c.lessons.find((l) => l.date >= today()) }))
      .filter((x) => x.l)
      .sort((a, b) => (a.l.date < b.l.date ? -1 : 1))[0];
    if (next) {
      showToast('နောက် အတန်း — ' + next.c.nameMm + ' · ' + fmtShort(next.l.date) + ' · ' + next.l.titleEn);
    } else {
      showToast('အသိပေးချက် အသစ် မရှိပါ');
    }
    return;
  }
  if (action === 'class-tab') {
    App.ui.classTab = el.dataset.tab;
    App.ui.lessonOpen = '';
    if (App.route.name === 'classes' && App.route.id) {
      history.replaceState(null, '', '#/classes/' + App.route.id + '/' + App.ui.classTab);
    }
    render();
    return;
  }
  if (action === 'grade-tab') {
    App.ui.grade = Number(el.dataset.grade);
    render();
    return;
  }
  if (action === 'open-lesson') {
    App.ui.lessonOpen = App.ui.lessonOpen === el.dataset.lesson ? '' : el.dataset.lesson;
    render();
    return;
  }
  if (action === 'toggle-lesson') return toggleLesson(el);
  if (action === 'attendance') return saveAttendance(el);
  if (action === 'export-csv') return exportCsv();
  if (action === 'retry') return boot();
}

document.addEventListener('click', (e) => {
  const actionEl = e.target.closest('[data-action]');
  if (actionEl) {
    e.preventDefault();
    onAction(actionEl);
    return;
  }
  const routeEl = e.target.closest('[data-route]');
  if (routeEl) {
    e.preventDefault();
    navigate(routeEl.dataset.route);
  }
});

document.addEventListener('change', (e) => {
  const el = e.target.closest('[data-change]');
  if (!el) return;
  const kind = el.dataset.change;
  if (kind === 'class-filter') {
    App.ui.classFilter = el.value;
    render();
  } else if (kind === 'sort') {
    App.ui.sort = el.value;
    render();
  } else if (kind === 'assessment-pick') {
    App.ui.assessmentPick = el.value;
    render();
  } else if (kind === 'session-pick') {
    App.ui.sessionPick = el.value;
    render();
  } else if (kind === 'score') {
    saveScore(el);
  }
});

document.addEventListener('input', (e) => {
  const el = e.target.closest('[data-change="student-search"]');
  if (!el) return;
  App.ui.search = el.value;
  filterStudentRows();
});

document.addEventListener('submit', (e) => {
  if (e.target && e.target.id === 'loginForm') {
    e.preventDefault();
    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value;
    if (!username || !password) {
      const errEl = document.getElementById('loginError');
      errEl.textContent = 'အသုံးပြုသူအမည်နှင့် စကားဝှက် ထည့်ပါ။';
      errEl.classList.add('show');
      return;
    }
    performLogin(username, password);
  }
});

window.addEventListener('hashchange', () => {
  const previous = App.route;
  App.route = parseRoute();
  guardRoute();
  if (previous.name !== App.route.name || previous.id !== App.route.id) {
    App.ui.classTab = 'overview';
    App.ui.lessonOpen = '';
    if (App.route.name !== 'students') App.ui.search = '';
  }
  if (App.route.name === 'classes' && App.route.id) App.ui.classTabFor = App.route.id;
  applyRouteTab();
  if (App.user) render();
});

/* ---------------- boot ---------------- */

async function boot() {
  try {
    const saved = localStorage.getItem(STORE_KEY);
    if (saved) {
      try {
        App.user = JSON.parse(saved);
      } catch (err) {
        App.user = null;
      }
    }
    const res = await fetch('/api/state');
    if (!res.ok) throw new Error('ဒေတာ ရယူ၍ မရပါ။');
    App.db = await res.json();
    App.route = parseRoute();
    if (App.user) {
      guardRoute();
      if (App.route.name === 'classes' && App.route.id) App.ui.classTabFor = App.route.id;
      applyRouteTab();
      render();
    } else {
      renderLogin();
    }
  } catch (err) {
    root.innerHTML =
      '<div class="loading"><span class="crest-mark">' + icon('alert') + '</span>' +
      '<p class="mm">' + esc(err.message) + '</p>' +
      '<button class="btn primary" data-action="retry">ပြန်လည် စမ်းသပ်ရန်</button></div>';
  }
}

window.addEventListener('load', boot);

