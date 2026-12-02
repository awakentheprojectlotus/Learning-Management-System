import { scopeStudents, studentMetrics, statusInfo, pct } from './model';

export function exportStudentsCsv(db, user, lang, t) {
  const rows = scopeStudents(db, user).map((s) => {
    const m = studentMetrics(db, s);
    const cls = m.cls;
    const teacher = cls ? db.teachers.find((x) => x.id === cls.teacherId) : null;
    return [
      s.roll,
      s.name,
      s.nameEn,
      cls ? cls.code : '',
      cls ? (lang === 'en' ? cls.name : cls.nameMm) : '',
      s.gender === 'male' ? (lang === 'en' ? 'Male' : 'ကျား') : (lang === 'en' ? 'Female' : 'မိန်းမ'),
      teacher ? (lang === 'en' ? teacher.nameEn : teacher.name) : '',
      pct(m.progress),
      `${m.completed}/${m.delivered}`,
      pct(m.assessment),
      pct(m.attendance),
      s.guardian,
      s.guardianPhone,
      lang === 'en'
        ? statusInfo(m.status).label === 'အာရုံစိုက်ရန်'
          ? 'At risk'
          : statusInfo(m.status).label === 'စောင့်ကြည့်ရန်'
            ? 'Watch'
            : 'On track'
        : statusInfo(m.status).label
    ];
  });
  const head = lang === 'en'
    ? ['Roll', 'Name (Myanmar)', 'Name (English)', 'Class code', 'Class', 'Gender', 'Class teacher', 'Progress %', 'Lessons', 'Average score %', 'Attendance %', 'Guardian', 'Guardian phone', 'Status']
    : ['အမှတ်စဉ်', 'အမည် (မြန်မာ)', 'Name (English)', 'အတန်း ကုဒ်', 'အတန်း', 'ကျား/မ', 'အတန်းပိုင်ဆရာ', 'တိုးတက်မှု %', 'ပြီးစီး သင်ခန်းစာ', 'ပျမ်းမျှ အမှတ် %', 'တက်ရောက်မှု %', 'အုပ်ထိန်းသူ', 'အုပ်ထိန်းသူ ဖုန်း', 'အခြေအနေ'];
  const csv = [head, ...rows]
    .map((r) => r.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(','))
    .join('\r\n');
  const blob = new Blob([`\uFEFF${csv}`], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `cs-student-progress-${db.meta.today}.csv`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
  t('CSV အစီရင်ခံစာ ဒေါင်းလုဒ် စတင်ပါပြီ');
}
