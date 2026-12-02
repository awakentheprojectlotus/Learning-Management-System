import { useI18n, fmtDate, fmtShort } from '../i18n';
import {
  Avatar,
  Card,
  EmptyState,
  Icon,
  Kpi,
  PageHead,
  Progress,
  Ring,
  StatusBadge
} from '../components/ui';
import {
  classMetrics,
  classRanking,
  pct,
  studentMetrics,
  teacherById
} from '../lib/model';

function CompareRow({ label, mine, classValue }) {
  const { t, en } = useI18n();
  const diff = pct(mine) - pct(classValue);
  return (
    <div className="bar-row">
      <div className="bar-label">
        {label}
        <span className="sub">
          {en
            ? `You ${pct(mine)}% · class ${pct(classValue)}%`
            : `သင် ${pct(mine)}% · အတန်း ${pct(classValue)}%`}
        </span>
      </div>
      <div className="bar-value">
        {diff >= 0 ? '+' : ''}
        {diff}%
      </div>
      <div className="progress">
        <span style={{ width: `${mine * 100}%` }} />
      </div>
    </div>
  );
}

export default function Portal({ db, user, navigate }) {
  const { t, en, cn, personName, teacherRole, an, asub, ln, greeting } = useI18n();
  const student = db.students.find((s) => s.id === user.studentId);
  if (!student) return <EmptyState title={t('ကျောင်းသား အကောင့် မတွေ့ပါ', 'Student account not found')} />;
  const m = studentMetrics(db, student);
  const cls = m.cls;
  const teacher = teacherById(db, cls.teacherId);
  const ranking = classRanking(db, cls);
  const rank = ranking.findIndex((x) => x.student.id === student.id) + 1;
  const classAvg = classMetrics(db, cls);
  const upcoming = cls.lessons.filter((l) => l.date >= db.meta.today).slice(0, 3);
  const recentDone = cls.lessons.filter((l) => l.completedBy.includes(student.id)).slice(-3).reverse();

  const message =
    m.status === 'good'
      ? t('သင်ယူမှု ကောင်းမွန်နေပါသည်။ လာမည့် သင်ခန်းစာများကို ဆက်လက် ကြိုတင်လေ့လာပါ။')
      : m.status === 'watch'
        ? t('တိုးတက်မှု အလယ်အလတ် ရှိနေပါသည်။ မပြီးစီးသေးသော သင်ခန်းစာများကို ပြန်လည် လေ့လာပါ။')
        : t('ဆရာ၊ ဆရာမနှင့် ဆွေးနွေးပြီး အားနည်းနေသော သင်ခန်းစာများကို အာရုံစိုက်ရန် အကြံပြုပါသည်။');

  const attDots = cls.sessions.map((s) => {
    const st = s.records[student.id] || 'none';
    return <span key={s.id} className={`dot ${st}`} title={fmtDate(s.date)} />;
  });

  return (
    <>
      <PageHead
        eyebrow={`${db.meta.academicYear} · ${t(db.meta.term)}`}
        title={`${greeting()}${en ? ', ' : '၊ '}${personName(student)}`}
        sub={t('သင့် ကွန်ပျူတာသိပ္ပံ တိုးတက်မှု၊ အမှတ်နှင့် တက်ရောက်မှုကို ဤနေရာတွင် ကြည့်ရှုနိုင်ပါသည်။')}
        actions={
          <button type="button" className="btn primary" onClick={() => navigate('#/feedback')}>
            <Icon name="activity" /> {t('အတန်း စစ်ဆေးမှု')}
          </button>
        }
      />
      <div className="profile-head">
        <Avatar person={student} size={66} />
        <div className="ph-main">
          <h1>{personName(student)}</h1>
          <div className="ph-meta">
            <span><Icon name="classes" />{cn(cls)} · {cls.code}</span>
            <span><Icon name="user" />{t('အမှတ်စဉ်')} {student.roll}</span>
            <span><Icon name="cap" />{en ? `Rank ${rank} / ${ranking.length}` : `အတန်း ${rank} / ${ranking.length}`}</span>
          </div>
        </div>
        <div className="ph-side">
          <Ring value={m.progress * 100} size={108} stroke={9} sub={t('တိုးတက်မှု')} />
        </div>
      </div>

      <div className="kpi-grid">
        <Kpi label={t('ပြီးစီး သင်ခန်းစာ')} icon="book" value={`${m.completed}/${m.delivered}`} sub={t(`${m.totalLessons} သင်ခန်းစာ`)} />
        <Kpi label={t('ပျမ်းမျှ အမှတ်')} icon="award" tone="blue" value={pct(m.assessment)} unit="%" sub={t(`${m.scored.length} ကြိမ် အကဲဖြတ်ပြီး`)} />
        <Kpi label={t('တက်ရောက်မှု')} icon="calendar" tone="amber" value={pct(m.attendance)} unit="%" sub={en ? `${m.present} present · ${m.late} late` : `${m.present} တက် · ${m.late} နောက်ကျ`} />
        <Kpi label={t('အတန်းအဆင့်')} icon="star" tone="gold" value={rank} sub={en ? `Of ${ranking.length} students` : `${ranking.length} ဦးအနက်`} />
      </div>

      <div className="detail-grid">
        <div className="detail-stack">
          <Card
            title={t('အကဲဖြတ်မှု ရလဒ်များ')}
            sub={t('သင့် အမှတ်နှင့် အတန်း ပျမ်းမျှ', 'Your scores and class average')}
            action={<StatusBadge status={m.status} />}
          >
            <div className="bar-list">
              {cls.assessments.map((a) => {
                const score = a.scores[student.id];
                const has = typeof score === 'number';
                const p = has ? (score / a.maxScore) * 100 : 0;
                const future = a.date > db.meta.today;
                return (
                  <div className="bar-row" key={a.id}>
                    <div className="bar-label">
                      {an(a)}
                      <span className="sub">{asub(a)} · {fmtDate(a.date)}</span>
                    </div>
                    <div className="bar-value">{has ? `${score}/${a.maxScore}` : future ? t('မကျင်းပရသေး') : '—'}</div>
                    <div className={`progress ${has ? (p < 45 ? 'danger' : p < 60 ? 'amber' : '') : 'blue'}`}>
                      <span style={{ width: `${has ? p : 0}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </Card>

          <Card
            title={t('မပြီးသေးသော / လာမည့် သင်ခန်းစာများ')}
            sub={upcoming.length ? t(`${upcoming.length} ခု စီစဉ်ထား`) : t('သင်ခန်းစာ အားလုံး ပြီးစီး')}
          >
            <div className="lesson-list">
              {upcoming.length ? (
                upcoming.map((l) => (
                  <div className="lesson-row upcoming" key={l.id}>
                    <span className="lesson-order">{l.order}</span>
                    <div className="lesson-info"><strong>{ln(l)}</strong><span>{fmtDate(l.date)}</span></div>
                    <div className="lesson-meta"><span className="badge gold">{t('မတိုင်မီ')}</span></div>
                  </div>
                ))
              ) : (
                <p className="sub">{t('နောက်ထပ် သင်ခန်းစာ မရှိပါ။')}</p>
              )}
            </div>
          </Card>

          <Card title={t('တိုးတက်မှု နှိုင်းယှဉ်ချက်')} sub={t('သင့်ရလဒ် နှင့် အတန်း ပျမ်းမျှ')}>
            <div className="bar-list">
              <CompareRow label={t('ကျောင်းသား တိုးတက်မှု')} mine={m.progress} classValue={classAvg.progress} />
              <CompareRow label={t('အကဲဖြတ် အမှတ်')} mine={m.assessment} classValue={classAvg.assessment} />
              <CompareRow label={t('တက်ရောက်မှု')} mine={m.attendance} classValue={classAvg.attendance} />
            </div>
            <div className="note mt-2">{message}</div>
          </Card>
        </div>

        <div className="detail-stack">
          <Card title={t('တက်ရောက်မှု')} sub={en ? `${m.sessions} classes` : `${m.sessions} ကြိမ် အတန်း`}>
            <div className="att-dots">{attDots}</div>
            <div className="att-legend mt-2">
              <span><i style={{ background: '#35a377' }} />{t('တက်')}</span>
              <span><i style={{ background: '#d9a441' }} />{t('နောက်ကျ')}</span>
              <span><i style={{ background: '#c95851' }} />{t('မတက်')}</span>
            </div>
            <div className="stat-row mt-3">
              <div className="stat"><div className="stat-value">{m.present}</div><div className="stat-label">{t('တက်ရောက်')}</div></div>
              <div className="stat"><div className="stat-value">{m.late}</div><div className="stat-label">{t('နောက်ကျ')}</div></div>
              <div className="stat"><div className="stat-value">{m.absent}</div><div className="stat-label">{t('မတက်')}</div></div>
            </div>
          </Card>
          <Card title={t('အတန်း အချက်အလက်')}>
            <div className="info-list">
              <div className="kv"><span>{t('အတန်း')}</span><strong>{cn(cls)}</strong></div>
              <div className="kv"><span>{t('အခန်း')}</span><strong>{cls.room}</strong></div>
              <div className="kv"><span>{t('အချိန်ဇယား')}</span><strong>{cls.schedule.map((s) => `${en ? s.day : s.dayMm} ${s.start}–${s.end}`).join(' · ')}</strong></div>
              <div className="kv"><span>{t('အတန်း ပျမ်းမျှ')}</span><strong>{pct(classAvg.progress)}%</strong></div>
            </div>
            <div className="divider" />
            <div className="row" style={{ gap: 11 }}>
              <Avatar person={teacher} size={42} />
              <div>
                <div className="cu-name">{teacher ? personName(teacher) : '—'}</div>
                <div className="cu-sub">{teacher ? teacherRole(teacher) : ''}</div>
              </div>
            </div>
          </Card>
          <Card title={t('မကြာသေးမီ ပြီးစီးမှုများ')}>
            {recentDone.length ? (
              <div className="lesson-list">
                {recentDone.map((l) => (
                  <div className="lesson-row done" key={l.id}>
                    <span className="lesson-order"><Icon name="check" /></span>
                    <div className="lesson-info"><strong>{ln(l)}</strong><span>{fmtShort(l.date)}</span></div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="sub">{t('ပြီးစီးထားသော သင်ခန်းစာ မရှိသေးပါ။')}</p>
            )}
          </Card>
        </div>
      </div>
    </>
  );
}
