import { useI18n } from '../i18n';
import {
  Avatar,
  BarList,
  Card,
  Dist,
  Icon,
  Kpi,
  MiniProgress,
  PageHead,
  Stars,
  StatusBadge,
  EmptyState
} from '../components/ui';
import {
  classMetrics,
  overviewMetrics,
  pct,
  scopeClasses,
  scopeStudents,
  studentMetrics,
  teacherById,
  teacherMetrics
} from '../lib/model';

export default function Reports({ db, user, navigate, onExport }) {
  const { t, en, cn, personName, gradeLabel } = useI18n();
  const classes = scopeClasses(db, user);
  const students = scopeStudents(db, user);
  const ov = overviewMetrics(db, classes, students);
  const isAdmin = user.role === 'admin';
  const classList = classes.map((c) => ({ c, m: classMetrics(db, c) })).sort((a, b) => b.m.progress - a.m.progress);

  const gradeMap = new Map();
  students.forEach((s) => {
    if (!gradeMap.has(s.grade)) gradeMap.set(s.grade, []);
    gradeMap.get(s.grade).push(studentMetrics(db, s));
  });
  const gradeBars = [...gradeMap.entries()]
    .sort((a, b) => a[0] - b[0])
    .map(([g, list]) => ({
      label: gradeLabel(g),
      sub: t(`${list.length} ကျောင်းသား`),
      value: (list.reduce((n, m) => n + m.progress, 0) / list.length) * 100
    }));

  const teachers = db.teachers.map((x) => teacherMetrics(db, x)).sort((a, b) => b.performance - a.performance);
  const atRisk = students
    .map((s) => ({ s, m: studentMetrics(db, s) }))
    .filter((x) => x.m.status !== 'good')
    .sort((a, b) => a.m.progress - b.m.progress);

  if (!classes.length) return <EmptyState title={t('ဒေတာ မရှိပါ')} />;

  return (
    <>
      <PageHead
        eyebrow={`${en ? 'Term report' : 'နှစ်ဝက် အစီရင်ခံစာ'} · ${db.meta.academicYear}`}
        title={t('အစီရင်ခံစာများ')}
        sub={t('နှစ်ဝက် အနေအထား၊ အတန်း နှိုင်းယှဉ်ချက်၊ ဆရာ စွမ်းဆောင်ရည်နှင့် အာရုံစိုက်ရန် ကျောင်းသားများ။')}
        actions={
          <button type="button" className="btn primary" onClick={onExport}>
            <Icon name="download" /> {t('CSV ဒေါင်းလုဒ်')}
          </button>
        }
      />
      <div className="kpi-grid">
        <Kpi label={t('ကျောင်းသား')} icon="students" value={ov.students.length} sub={t(`${classes.length} အတန်း`)} />
        <Kpi label={t('ပျမ်းမျှ တိုးတက်မှု')} icon="target" tone="gold" value={pct(ov.progress)} unit="%" sub={t('နှစ်ဝက် ပျမ်းမျှ')} />
        <Kpi label={t('ပျမ်းမျှ အမှတ်')} icon="award" tone="blue" value={pct(ov.assessment)} unit="%" sub={t('အကဲဖြတ်မှု')} />
        <Kpi label={t('တက်ရောက်မှု')} icon="calendar" tone="amber" value={pct(ov.attendance)} unit="%" sub={`${ov.sessions} ${t('ကြိမ်')}`} />
        <Kpi label={t('အာရုံစိုက်ရန်')} icon="alert" tone="danger" value={ov.risk} sub={t(`${ov.watch} ဦး စောင့်ကြည့်ရန်`)} />
        <Kpi label={t('ကောင်းမွန်')} icon="shield" value={ov.good} sub={en ? `Of ${students.length} students` : `ကျောင်းသား ${students.length} ဦးအနက်`} />
      </div>

      <div className="grid cols-2-1">
        <section className="card">
          <div className="card-head">
            <div>
              <div className="card-title">{t('အတန်း အလိုက် နှိုင်းယှဉ်ချက်')}</div>
              <div className="card-sub">{t('တိုးတက်မှု · အမှတ် · တက်ရောက်မှု · အာရုံစိုက်ရန် အရေအတွက်')}</div>
            </div>
          </div>
          <div className="table-wrap">
            <table className="table">
              <thead>
                <tr><th>{t('အတန်း')}</th><th>{t('ဆရာ၊ ဆရာမ')}</th><th>{t('ကျောင်းသား')}</th><th>{t('တိုးတက်မှု')}</th><th>{t('အမှတ်')}</th><th>{t('တက်ရောက်မှု')}</th><th>{t('အာရုံစိုက်ရန်')}</th></tr>
              </thead>
              <tbody>
                {classList.map(({ c, m }) => {
                  const teacher = teacherById(db, c.teacherId);
                  return (
                    <tr key={c.id} className="row-link" onClick={() => navigate(`#/classes/${c.id}`)}>
                      <td><div className="cu-name">{cn(c)}</div><div className="cu-sub">{c.code}</div></td>
                      <td>{teacher ? personName(teacher) : '—'}</td>
                      <td className="num">{m.students}</td>
                      <td><MiniProgress value={m.progress * 100} /></td>
                      <td className="num">{pct(m.assessment)}%</td>
                      <td className="num">{pct(m.attendance)}%</td>
                      <td className="num">{m.risk}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>
        <Card title={t('အခြေအနေ ဖြန့်ဝေမှု')} sub={t('ကျောင်းသား အားလုံး')}>
          <Dist list={ov.metrics} />
          <div className="divider" />
          <div className="card-title" style={{ fontSize: 12, marginBottom: 10 }}>{t('အတန်းအလိုက် တိုးတက်မှု', 'Progress by grade')}</div>
          <BarList items={gradeBars} empty={t('ဒေတာ မရှိပါ')} />
        </Card>
      </div>

      {isAdmin ? (
        <section className="card" style={{ marginBottom: 16 }}>
          <div className="card-head">
            <div>
              <div className="card-title">{t('ဆရာ၊ ဆရာမ အဆင့်သတ်မှတ်ချက်')}</div>
              <div className="card-sub">{t('စွမ်းဆောင်ရည် အညွှန်း အလိုက်')}</div>
            </div>
            <button type="button" className="link-more" onClick={() => navigate('#/teachers')}>
              {t('အားလုံး')} <Icon name="chevronRight" />
            </button>
          </div>
          <div className="table-wrap">
            <table className="table">
              <thead>
                <tr><th>{t('အဆင့်')}</th><th>{t('ဆရာ၊ ဆရာမ')}</th><th>{t('အတန်း')}</th><th>{t('ကျောင်းသား')}</th><th>{t('စွမ်းဆောင်ရည်')}</th><th>{t('အဆင့်သတ်မှတ်ချက်')}</th></tr>
              </thead>
              <tbody>
                {teachers.map((x, i) => (
                  <tr key={x.teacher.id} className="row-link" onClick={() => navigate(`#/teachers/${x.teacher.id}`)}>
                    <td className="num">{i + 1}</td>
                    <td>
                      <div className="cell-user">
                        <Avatar person={x.teacher} size={30} />
                        <div><div className="cu-name">{personName(x.teacher)}</div></div>
                      </div>
                    </td>
                    <td className="num">{x.classCount}</td>
                    <td className="num">{x.students}</td>
                    <td><MiniProgress value={x.performance * 100} /></td>
                    <td className="num">{x.teacher.rating.toFixed(1)} <Stars rating={x.teacher.rating} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      ) : null}

      <section className="card">
        <div className="card-head">
          <div>
            <div className="card-title">{t('အာရုံစိုက်ရန် ကျောင်းသားများ')}</div>
            <div className="card-sub">{en ? `${atRisk.length} students — low progress or attendance` : `${atRisk.length} ဦး — တိုးတက်မှု သို့မဟုတ် တက်ရောက်မှု နိမ့်နေသူများ`}</div>
          </div>
        </div>
        <div className="table-wrap">
          <table className="table">
            <thead>
              <tr><th>{t('ကျောင်းသား')}</th><th>{t('အတန်း')}</th><th>{t('တိုးတက်မှု')}</th><th>{t('တက်ရောက်မှု')}</th><th>{t('အမှတ်')}</th><th>{t('အခြေအနေ')}</th></tr>
            </thead>
            <tbody>
              {atRisk.length ? (
                atRisk.map((x) => (
                  <tr key={x.s.id} className="row-link" onClick={() => navigate(`#/students/${x.s.id}`)}>
                    <td>
                      <div className="cell-user">
                        <Avatar person={x.s} size={32} />
                        <div><div className="cu-name">{personName(x.s)}</div><div className="cu-sub">{x.s.nameEn !== personName(x.s) ? x.s.nameEn : x.s.name}</div></div>
                      </div>
                    </td>
                    <td>{cn(x.m.cls)}</td>
                    <td><MiniProgress value={x.m.progress * 100} /></td>
                    <td className="num">{pct(x.m.attendance)}%</td>
                    <td className="num">{pct(x.m.assessment)}%</td>
                    <td><StatusBadge status={x.m.status} /></td>
                  </tr>
                ))
              ) : (
                <tr><td colSpan="6"><div className="sub">{t('အာရုံစိုက်ရန် ကျောင်းသား မရှိပါ။', 'No students need attention.')}</div></td></tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}
