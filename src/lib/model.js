export const avg = (list) => (list.length ? list.reduce((a, b) => a + b, 0) / list.length : 0);

export const clamp = (n, lo, hi) => Math.max(lo, Math.min(hi, n));

export const pct = (ratio) => Math.round((ratio || 0) * 100);

export const classById = (db, id) => db.classes.find((c) => c.id === id);

export const studentById = (db, id) => db.students.find((s) => s.id === id);

export const teacherById = (db, id) => db.teachers.find((t) => t.id === id);

export const subjectById = (db, id) => db.subjects.find((s) => s.id === id);

export const studentsOfClass = (db, cls) =>
  cls ? cls.studentIds.map((id) => studentById(db, id)).filter(Boolean) : [];

export function scopeClasses(db, user) {
  if (!user) return db.classes;
  if (user.role === 'teacher') return db.classes.filter((c) => c.teacherId === user.teacherId);
  if (user.role === 'student') {
    const s = studentById(db, user.studentId);
    return s ? db.classes.filter((c) => c.id === s.classId) : [];
  }
  return db.classes;
}

export function scopeStudents(db, user) {
  if (!user) return db.students;
  if (user.role === 'student') {
    const s = studentById(db, user.studentId);
    return s ? [s] : [];
  }
  if (user.role === 'teacher') {
    const ids = new Set(scopeClasses(db, user).flatMap((c) => c.studentIds));
    return db.students.filter((s) => ids.has(s.id));
  }
  return db.students;
}

export function deliveredLessons(db, cls) {
  return cls.lessons.filter((l) => l.date <= db.meta.today);
}

export function studentMetrics(db, student) {
  const cls = student ? classById(db, student.classId) : null;
  const empty = {
    cls,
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

  const delivered = deliveredLessons(db, cls);
  const completed = delivered.filter((l) => l.completedBy.includes(student.id)).length;
  const completion = delivered.length ? completed / delivered.length : 0;

  const scored = cls.assessments.filter((a) => typeof a.scores[student.id] === 'number');
  const assessment = scored.length ? avg(scored.map((a) => a.scores[student.id] / a.maxScore)) : 0;

  let present = 0;
  let late = 0;
  let absent = 0;
  cls.sessions.forEach((s) => {
    const st = s.records[student.id];
    if (st === 'present') present += 1;
    else if (st === 'late') late += 1;
    else if (st === 'absent') absent += 1;
  });
  const attendance = cls.sessions.length ? (present + late) / cls.sessions.length : 0;
  const progress = completion * 0.5 + assessment * 0.35 + attendance * 0.15;
  const status = progress < 0.45 || attendance < 0.7 ? 'risk' : progress < 0.6 ? 'watch' : 'good';

  return {
    cls,
    completed,
    delivered: delivered.length,
    totalLessons: cls.lessons.length,
    completion,
    assessment,
    attendance,
    present,
    late,
    absent,
    sessions: cls.sessions.length,
    progress,
    scored,
    status
  };
}

export function classMetrics(db, cls) {
  const list = studentsOfClass(db, cls).map((s) => ({ student: s, m: studentMetrics(db, s) }));
  const pick = (key) => avg(list.map((x) => x.m[key]));
  const delivered = deliveredLessons(db, cls).length;
  const sorted = list.slice().sort((a, b) => b.m.progress - a.m.progress);
  return {
    cls,
    list,
    sorted,
    students: list.length,
    progress: pick('progress'),
    assessment: pick('assessment'),
    attendance: pick('attendance'),
    completion: pick('completion'),
    delivered,
    totalLessons: cls.lessons.length,
    coverage: cls.lessons.length ? delivered / cls.lessons.length : 0,
    good: list.filter((x) => x.m.status === 'good').length,
    watch: list.filter((x) => x.m.status === 'watch').length,
    risk: list.filter((x) => x.m.status === 'risk').length,
    top: sorted.slice(0, 4)
  };
}

export function classRanking(db, cls) {
  return studentsOfClass(db, cls)
    .map((s) => ({ student: s, m: studentMetrics(db, s) }))
    .sort((a, b) => b.m.progress - a.m.progress);
}

export function assessmentTrend(classes) {
  const map = new Map();
  classes.forEach((c) => {
    c.assessments.forEach((a) => {
      const vals = Object.values(a.scores)
        .filter((v) => typeof v === 'number')
        .map((v) => (v / a.maxScore) * 100);
      if (!vals.length) return;
      if (!map.has(a.date)) map.set(a.date, { date: a.date, title: a.titleEn, values: [] });
      map.get(a.date).values.push(...vals);
    });
  });
  return [...map.values()]
    .sort((a, b) => (a.date < b.date ? -1 : 1))
    .map((x) => ({ date: x.date, title: x.title, value: avg(x.values) }));
}

export function attendanceTrend(classes) {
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
  return [...map.entries()]
    .sort((a, b) => (a[0] < b[0] ? -1 : 1))
    .slice(-6)
    .map(([date, values]) => ({ date, value: avg(values) }));
}

export function teachingHistory(db, teacher) {
  const rows = [];
  db.classes
    .filter((c) => c.teacherId === teacher.id)
    .forEach((c) => {
      c.sessions.forEach((s) => {
        const lesson = c.lessons.find((l) => l.id === s.lessonId);
        const records = Object.values(s.records);
        rows.push({
          date: s.date,
          cls: c,
          lesson,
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

export function teacherMetrics(db, teacher) {
  const classes = db.classes.filter((c) => c.teacherId === teacher.id);
  const ids = new Set(classes.flatMap((c) => c.studentIds));
  const metrics = [...ids].map((id) => studentMetrics(db, studentById(db, id)));
  const progress = avg(metrics.map((m) => m.progress));
  const assessment = avg(metrics.map((m) => m.assessment));
  const attendance = avg(metrics.map((m) => m.attendance));
  const performance = progress * 0.45 + assessment * 0.4 + attendance * 0.15;
  return {
    teacher,
    classes,
    classCount: classes.length,
    students: ids.size,
    progress,
    assessment,
    attendance,
    performance,
    sessions: classes.reduce((n, c) => n + c.sessions.length, 0),
    trend: assessmentTrend(classes),
    history: teachingHistory(db, teacher)
  };
}

export function overviewMetrics(db, classes, students) {
  const metrics = students.map((s) => studentMetrics(db, s));
  return {
    classes,
    students,
    metrics,
    progress: avg(metrics.map((m) => m.progress)),
    assessment: avg(metrics.map((m) => m.assessment)),
    attendance: avg(metrics.map((m) => m.attendance)),
    sessions: classes.reduce((n, c) => n + c.sessions.length, 0),
    risk: metrics.filter((m) => m.status === 'risk').length,
    watch: metrics.filter((m) => m.status === 'watch').length,
    good: metrics.filter((m) => m.status === 'good').length
  };
}

export function termProgress(db) {
  const meta = db.meta;
  const start = new Date(`${meta.termStart}T00:00:00`);
  const end = new Date(`${meta.termEnd}T00:00:00`);
  const now = new Date(`${meta.today}T00:00:00`);
  const totalDays = Math.max(1, Math.round((end - start) / 86400000));
  const elapsed = clamp(Math.round((now - start) / 86400000), 0, totalDays);
  const weeks = meta.totalWeeks || 18;
  return {
    week: clamp(Math.ceil(elapsed / 7), 0, weeks),
    weeks,
    pct: clamp((elapsed / totalDays) * 100, 0, 100),
    daysLeft: Math.max(0, Math.round((end - now) / 86400000))
  };
}

export function pickedAssessment(cls, pickedId) {
  if (pickedId && pickedId.startsWith(`${cls.id}-`)) {
    const found = cls.assessments.find((a) => a.id === pickedId);
    if (found) return found;
  }
  const scored = cls.assessments.filter((a) => Object.values(a.scores).some((v) => typeof v === 'number'));
  return scored[scored.length - 1] || cls.assessments[0];
}

export function pickedSession(cls, pickedId) {
  if (pickedId) {
    const found = cls.sessions.find((s) => s.id === pickedId);
    if (found) return found;
  }
  return cls.sessions[cls.sessions.length - 1];
}

export function assessmentStats(assessment, cls) {
  const vals = Object.values(assessment.scores).filter((v) => typeof v === 'number');
  return {
    entered: vals.length,
    total: cls.studentIds.length,
    average: vals.length ? avg(vals) : null,
    highest: vals.length ? Math.max(...vals) : null,
    lowest: vals.length ? Math.min(...vals) : null
  };
}

export function statusInfo(key) {
  if (key === 'risk') return { label: 'အာရုံစိုက်ရန်', cls: 'risk' };
  if (key === 'watch') return { label: 'စောင့်ကြည့်ရန်', cls: 'watch' };
  return { label: 'ကောင်းမွန်', cls: 'good' };
}

export function riskScoped(db, classes, students) {
  return students
    .map((s) => ({ s, m: studentMetrics(db, s) }))
    .filter((x) => x.m.status !== 'good')
    .sort((a, b) => a.m.progress - b.m.progress);
}
