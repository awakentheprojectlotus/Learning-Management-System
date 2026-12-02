import { useState } from 'react';
import { useI18n, fmtDate, fmtShort, weekday } from '../i18n';
import {
  Avatar,
  BarList,
  Card,
  EmptyState,
  Icon,
  Kpi,
  LineChart,
  MiniProgress,
  PageHead,
  PhoneCell,
  Ring,
  Stars
} from '../components/ui';
import { classMetrics, pct, teacherById, teacherMetrics } from '../lib/model';
import { isValidPhone, telHref } from '../lib/phone';

export function TeachersList({ db, user, navigate, onExport }) {
  const { t, personName, teacherRole } = useI18n();
  if (user.role !== 'admin') return <EmptyState title={t('ဝင်ခွင့် မရှိပါ', 'Access denied')} />;
  const teachers = db.teachers.map((x) => teacherMetrics(db, x)).sort((a, b) => b.performance - a.performance);

  return (
    <>
      <PageHead
        eyebrow="Teacher performance tracking"
        title={t('ဆရာ၊ ဆရာမများ')}
        sub={t('ဆရာ တစ်ဦးချင်းစီ၏ ကျောင်းသား တိုးတက်မှု ရလဒ်၊ အမှတ်နှင့် သင်ကြားမှု မှတ်တမ်းများ။')}
        actions={
          <button type="button" className="btn ghost" onClick={onExport}>
            <Icon name="download" /> {t('CSV ဒေါင်းလုဒ်')}
          </button>
        }
      />
      <div className="teacher-grid">
        {teachers.map((x) => (
          <article key={x.teacher.id} className="teacher-card" onClick={() => navigate(`#/teachers/${x.teacher.id}`)}>
            <div className="teacher-top">
              <Avatar person={x.teacher} size={48} />
              <div>
                <h3>{personName(x.teacher)}</h3>
                <p className="sub">{teacherRole(x.teacher)}</p>
              </div>
              <div className="rating">
                <b>{x.teacher.rating.toFixed(1)}</b>
                <Stars rating={x.teacher.rating} />
              </div>
            </div>
            {x.teacher.phone ? (
              <a
                className="teacher-phone"
                href={telHref(x.teacher.phone)}
                onClick={(e) => e.stopPropagation()}
              >
                <Icon name="phone" /> {x.teacher.phone}
              </a>
            ) : null}
            <div className="teacher-metrics">
              <div className="tm"><strong>{x.classCount}</strong><span>{t('အတန်း')}</span></div>
              <div className="tm"><strong>{x.students}</strong><span>{t('ကျောင်းသား')}</span></div>
              <div className="tm"><strong>{Math.round(x.performance * 100)}%</strong><span>{t('စွမ်းဆောင်ရည်')}</span></div>
            </div>
            <div className="perf-line">
              <span className="bar-label">{t('ပျမ်းမျှ တိုးတက်မှု')}</span>
              <div className="progress"><span style={{ width: `${x.progress * 100}%` }} /></div>
              <b>{pct(x.progress)}%</b>
            </div>
            <div className="perf-line">
              <span className="bar-label">{t('တက်ရောက်မှု')}</span>
              <div className="progress"><span style={{ width: `${x.attendance * 100}%` }} /></div>
              <b>{pct(x.attendance)}%</b>
            </div>
            <div className="row between" style={{ borderTop: '1px solid var(--line)', paddingTop: 12 }}>
              <span className="sub">{t(`${x.history.length} ကြိမ် သင်ကြားခဲ့သည်`)}</span>
              <span className="link-more">{t('မှတ်တမ်း')} <Icon name="chevronRight" /></span>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}

export function TeacherDetail({ db, id, user, navigate, notify, updateTeacherPhone }) {
  const { t, en, cn, ln, an, personName, teacherRole } = useI18n();
  const [editingPhone, setEditingPhone] = useState(false);
  const teacher = teacherById(db, id);
  if (!teacher || user.role !== 'admin') return <EmptyState title={t('ဝင်ခွင့် မရှိပါ', 'Access denied')} />;
  const x = teacherMetrics(db, teacher);
  const history = x.history.slice(0, 12);

  const classBars = x.classes
    .map((c) => {
      const m = classMetrics(db, c);
      return {
        label: cn(c),
        sub: `${m.students} ${t('ကျောင်းသား')} · ${pct(m.attendance)}% ${en ? 'attended' : 'တက်'}`,
        value: m.progress * 100
      };
    })
    .sort((a, b) => b.value - a.value);

  return (
    <>
      <button type="button" className="back-link" onClick={() => navigate('#/teachers')}>
        <Icon name="arrowLeft" /> {t('ဆရာ၊ ဆရာမများ')}
      </button>
      <div className="profile-head">
        <Avatar person={teacher} size={66} />
        <div className="ph-main">
          <h1>{personName(teacher)}</h1>
          <div className="ph-meta">
            <span><Icon name="teachers" />{teacherRole(teacher)}</span>
            <span><Icon name="award" />{t(en ? `Rating ${teacher.rating.toFixed(1)} / 5 · ${teacher.feedbackCount} reviews` : `အဆင့်သတ်မှတ်ချက် ${teacher.rating.toFixed(1)} / 5 · ${teacher.feedbackCount} ကြိမ် အကဲဖြတ်`)}</span>
          </div>
          <div className="ph-meta" style={{ marginTop: 8 }}>
            <Stars rating={teacher.rating} />
          </div>
        </div>
        <div className="ph-side">
          <Ring value={x.performance * 100} size={108} stroke={9} sub={t('စွမ်းဆောင်ရည်')} />
        </div>
      </div>

      <div className="kpi-grid">
        <Kpi label={t('အတန်း')} icon="classes" value={x.classCount} sub={t('ကွန်ပျူတာသိပ္ပံ')} />
        <Kpi label={t('ကျောင်းသား')} icon="students" value={x.students} sub={en ? 'Across all classes' : 'အတန်းအားလုံး စုစုပေါင်း'} />
        <Kpi label={t('ပျမ်းမျှ တိုးတက်မှု')} icon="target" tone="gold" value={pct(x.progress)} unit="%" sub={t('ကျောင်းသား တိုးတက်မှု')} />
        <Kpi label={t('ပျမ်းမျှ အမှတ်')} icon="award" tone="blue" value={pct(x.assessment)} unit="%" sub={t('အကဲဖြတ်မှု အားလုံး', 'All assessments')} />
        <Kpi label={t('တက်ရောက်မှု')} icon="calendar" tone="amber" value={pct(x.attendance)} unit="%" sub={t('ကျောင်းသား တက်ရောက်မှု', 'Student attendance')} />
        <Kpi
          label={t('သင်ကြားမှု ကြိမ်')}
          icon="clock"
          value={x.sessions}
          sub={en ? `Since ${fmtDate(teacher.joined)}` : `${fmtDate(teacher.joined)} မှစ၍`}
        />
      </div>

      <div className="detail-grid">
        <div className="detail-stack">
          <section className="card">
            <div className="card-head">
              <div>
                <div className="card-title">{t('သင်ကြားမှု မှတ်တမ်း')}</div>
                <div className="card-sub">{t('အတန်း အလိုက် သင်ခန်းစာ၊ တက်ရောက်မှုနှင့် ပြီးစီးမှု (နောက်ဆုံး ၁၂ ကြိမ်)', 'Lesson, attendance and completion by class (latest 12 sessions)')}</div>
              </div>
              <span className="badge info">{t(`${x.history.length} ကြိမ်`)}</span>
            </div>
            <div className="table-wrap">
              <table className="table">
                <thead>
                  <tr>
                    <th>{t('ရက်စွဲ', 'Date')}</th>
                    <th>{t('အတန်း')}</th>
                    <th>{t('သင်ခန်းစာ')}</th>
                    <th>{t('တက်ရောက်')}</th>
                    <th>{t('ပြီးစီးမှု', 'Completion')}</th>
                  </tr>
                </thead>
                <tbody>
                  {history.map((h, i) => (
                    <tr key={`${h.date}-${i}`}>
                      <td className="num" style={{ whiteSpace: 'nowrap' }}>
                        {fmtShort(h.date)} {new Date(`${h.date}T00:00:00`).getFullYear()}
                        <div className="sub">{weekday(h.date)}</div>
                      </td>
                      <td><span className="badge muted">{cn(h.cls)}</span></td>
                      <td>
                        <div className="cu-name" style={{ maxWidth: 230 }}>{h.lesson ? ln(h.lesson) : '—'}</div>
                        <div className="cu-sub">{h.lesson ? (en ? h.lesson.title : h.lesson.titleEn) : ''}</div>
                      </td>
                      <td className="num">
                        {h.present + h.late}/{h.total}
                        <div className="sub">{en ? `${h.absent} absent` : `${h.absent} ပျက်ကွက်`}</div>
                      </td>
                      <td><MiniProgress value={h.total ? (h.completed / h.total) * 100 : 0} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
          <Card title={t('ကျောင်းသား အမှတ် လမ်းကြောင်း')} sub={t('အကဲဖြတ်မှု တစ်ခုချင်းအလိုက် ပျမ်းမျှ ရာခိုင်နှုန်း')}>
            <LineChart points={x.trend} height={190} />
          </Card>
        </div>
        <div className="detail-stack">
          <Card
            title={t('စွမ်းဆောင်ရည် ခွဲခြမ်းစိတ်ဖြာမှု')}
            sub={en ? 'Progress 45% · Score 40% · Attendance 15%' : 'တိုးတက်မှု ၄၅% · အမှတ် ၄၀% · တက်ရောက်မှု ၁၅%'}
          >
            <div className="bar-list">
              <div className="bar-row">
                <div className="bar-label">{t('ကျောင်းသား တိုးတက်မှု')}<span className="sub">{t('အလေးချိန် ၄၅%')}</span></div>
                <div className="bar-value">{pct(x.progress)}%</div>
                <div className="progress"><span style={{ width: `${x.progress * 100}%` }} /></div>
              </div>
              <div className="bar-row">
                <div className="bar-label">{t('အကဲဖြတ် အမှတ်')}<span className="sub">{t('အလေးချိန် ၄၀%')}</span></div>
                <div className="bar-value">{pct(x.assessment)}%</div>
                <div className="progress"><span style={{ width: `${x.assessment * 100}%` }} /></div>
              </div>
              <div className="bar-row">
                <div className="bar-label">{t('တက်ရောက်မှု')}<span className="sub">{t('အလေးချိန် ၁၅%')}</span></div>
                <div className="bar-value">{pct(x.attendance)}%</div>
                <div className="progress amber"><span style={{ width: `${x.attendance * 100}%` }} /></div>
              </div>
            </div>
          </Card>
          <Card title={t('အတန်း စွမ်းဆောင်ရည်')} sub={t('တာဝန်ယူထားသော အတန်းများ')}>
            <BarList items={classBars} empty={t('အတန်း မရှိပါ')} />
          </Card>
          <Card
            title={t('ဆရာ အချက်အလက်')}
            action={
              <button type="button" className="link-more" onClick={() => setEditingPhone((v) => !v)}>
                <Icon name="edit" /> {t('တည်းဖြတ်ရန်', 'Edit')}
              </button>
            }
          >
            <div className="info-list">
              <div className="kv"><span>{t('ရာထူး')}</span><strong>{teacherRole(teacher)}</strong></div>
              <div className="kv"><span>{t('ပညာအရည်အချင်း')}</span><strong>{teacher.qualification}</strong></div>
              <div className="kv"><span>{t('ဌာန')}</span><strong>Computer Science</strong></div>
              <div className="kv"><span>{t('အီးမေးလ်')}</span><strong style={{ fontFamily: 'var(--font)' }}>{teacher.email}</strong></div>
              <div className="kv"><span>{t('ဖုန်း')}</span><PhoneCell phone={teacher.phone} notify={notify} /></div>
              <div className="kv"><span>{t('စတင် တာဝန်ထမ်း')}</span><strong>{fmtDate(teacher.joined)}</strong></div>
            </div>
            {editingPhone ? (
              <TeacherPhoneEditor
                teacher={teacher}
                onCancel={() => setEditingPhone(false)}
                onSave={(phone) => {
                  updateTeacherPhone(teacher.id, phone);
                  setEditingPhone(false);
                  notify(t('ဖုန်းနံပါတ် သိမ်းဆည်းပြီး', 'Phone number saved'));
                }}
              />
            ) : null}
          </Card>
        </div>
      </div>
    </>
  );
}

function TeacherPhoneEditor({ teacher, onSave, onCancel }) {
  const { t } = useI18n();
  const [phone, setPhone] = useState(teacher.phone || '');
  const [error, setError] = useState('');

  const submit = (e) => {
    e.preventDefault();
    if (!isValidPhone(phone)) {
      setError(t('ဖုန်းနံပါတ် မှားယွင်းနေပါသည်။', 'Invalid phone number.'));
      return;
    }
    setError('');
    onSave(phone);
  };

  return (
    <form className="contact-editor single" onSubmit={submit}>
      <div className="field">
        <label className="mm-label">{t('ဆရာ၊ ဆရာမ ဖုန်း', 'Teacher phone')}</label>
        <input
          className="input"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          inputMode="tel"
          placeholder="09-xxx-xxx-xxx"
        />
      </div>
      {error ? <div className="contact-error">{error}</div> : null}
      <div className="form-actions">
        <button type="button" className="btn ghost sm" onClick={onCancel}>
          {t('မလုပ်တော့ပါ', 'Cancel')}
        </button>
        <button type="submit" className="btn primary sm">
          {t('သိမ်းဆည်းရန်', 'Save')}
        </button>
      </div>
    </form>
  );
}
