import { scopeStudents } from './model';

export function exportContactsCsv(db, user, lang) {
  const students = scopeStudents(db, user);
  const rows = [];

  students.forEach((s) => {
    const cls = db.classes.find((c) => c.id === s.classId);
    rows.push([
      lang === 'en' ? 'Student guardian' : 'ကျောင်းသား အုပ်ထိန်းသူ',
      s.name,
      s.nameEn,
      cls ? cls.code : '',
      s.guardian,
      lang === 'en'
        ? s.guardianRelation === 'ဖခင်'
          ? 'Father'
          : s.guardianRelation === 'မိခင်'
            ? 'Mother'
            : s.guardianRelation
        : s.guardianRelation,
      s.guardianPhone,
      s.phone
    ]);
  });

  db.teachers.forEach((t) => {
    rows.push([
      lang === 'en' ? 'Teacher' : 'ဆရာ၊ ဆရာမ',
      t.name,
      t.nameEn,
      '',
      t.designationEn || t.designation,
      '',
      t.phone,
      ''
    ]);
  });

  const head = lang === 'en'
    ? ['Type', 'Name (Myanmar)', 'Name (English)', 'Class', 'Guardian / Position', 'Relation', 'Phone', 'Student phone']
    : ['အမျိုးအစား', 'အမည် (မြန်မာ)', 'Name (English)', 'အတန်း', 'အုပ်ထိန်းသူ / ရာထူး', 'ဆက်ဆံရေး', 'ဖုန်း', 'ကျောင်းသား ဖုန်း'];

  const csv = [head, ...rows]
    .map((r) => r.map((v) => `"${String(v == null ? '' : v).replace(/"/g, '""')}"`).join(','))
    .join('\r\n');
  const blob = new Blob([`\uFEFF${csv}`], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `contacts-${db.meta.today}.csv`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}
