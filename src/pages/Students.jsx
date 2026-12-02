import { useState } from 'react';
import { useI18n, fmtDate } from '../i18n';
import {
  Icon,
  Avatar,
  PageHead,
  Kpi,
  Ring,
  StatusBadge,
  MiniProgress,
  EmptyState,
  Card,
  PhoneCell,
  GenderBadge
} from '../components/ui';
import {
  classRanking,
  pct,
  scopeClasses,
  scopeStudents,
  studentById,
  studentMetrics,
  teacherById
} from '../lib/model';
import { isValidPhone } from '../lib/phone';

export function StudentsList({ db, user, navigate, onExport, notify }) {
  const { t, en, cn, personName } = useI18n();
  const [search, setSearch] = useState('');
  const [classFilter, setClassFilter] = useState('all');
  const [genderFilter, setGenderFilter] = useState('all');
  const [sort, setSort] = useState('progress');
  const classes = scopeClasses(db, user);
  const all = scopeStudents(db, user).map((s) => ({ s, m: studentMetrics(db, s) }));

  const filtered = all.filter((x) => {
    if (classFilter !== 'all' && x.s.classId !== classFilter) return false;
    if (genderFilter !== 'all' && x.s.gender !== genderFilter) return false;
    if (!search.trim()) return true;
    const q = search.trim().toLowerCase();
    return [x.s.name, x.s.nameEn, x.s.id, x.m.cls.code].join(' ').toLowerCase().includes(q);
  });

  const sorters = {
    progress: (a, b) => b.m.progress - a.m.progress,
    progressAsc: (a, b) => a.m.progress - b.m.progress,
    score: (a, b) => b.m.assessment - a.m.assessment,
    attendance: (a, b) => b.m.attendance - a.m.attendance,
    name: (a, b) => String(a.s.nameEn).localeCompare(String(b.s.nameEn))
  };
  const rows = [...filtered].sort(sorters[sort] || sorters.progress);

  return (
    <>
      <PageHead
        eyebrow="Student progress tracking"
        title={t('ကျောင်းသားများ')}
        sub={t('ကျောင်းသား တစ်ဦးချင်းစီ၏ သင်ခန်းစာ တိုးတက်မှု၊ အမှတ်နှင့် တက်ရောက်မှုကို ခြေရာခံပါ။')}
        actions={
          <button type="button" className="btn ghost" onClick={onExport}>
            <Icon name="download" /> {t('CSV ဒေါင်းလုဒ်')}
          </button>
        }
      />
      <section className="card">
        <div className="toolbar">
          <div className="search">
            <Icon name="search" />
            <input
              type="search"
              placeholder={t('အမည် သို့မဟုတ် အမှတ်စဉ် ရှာရန်')}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <select className="select" value={classFilter} onChange={(e) => setClassFilter(e.target.value)}>
            <option value="all">{t('အတန်းအားလုံး')}</option>
            {classes.map((c) => (
              <option key={c.id} value={c.id}>
                {cn(c)} · {c.code}
              </option>
            ))}
          </select>
          <select className="select" value={genderFilter} onChange={(e) => setGenderFilter(e.target.value)}>
            <option value="all">{t('ကျား/မ အားလုံး')}</option>
            <option value="male">{t('ကျား')}</option>
            <option value="female">{t('မိန်းမ')}</option>
          </select>
          <select className="select" value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="progress">{t('တိုးတက်မှု (အမြင့်→အနိမ့်)')}</option>
            <option value="progressAsc">{t('တိုးတက်မှု (အနိမ့်→အမြင့်)')}</option>
            <option value="score">{t('ပျမ်းမျှ အမှတ်')}</option>
            <option value="attendance">{t('တက်ရောက်မှု')}</option>
            <option value="name">{t('အမည် အက္ခရာစဉ်')}</option>
          </select>
          <span className="spacer" />
          <span className="count">{t(`${filtered.length} ဦး`)}</span>
        </div>
        <div className="table-wrap">
          <table className="table students-table">
            <thead>
              <tr>
                <th>{t('ကျောင်းသား')}</th>
                <th>{t('ကျား/မ')}</th>
                <th>{t('အတန်း')}</th>
                <th>{t('ဆက်သွယ်ရေး')}</th>
                <th>{t('တိုးတက်မှု')}</th>
                <th>{t('ပျမ်းမျှ အမှတ်')}</th>
                <th>{t('တက်ရောက်မှု')}</th>
                <th>{t('အခြေအနေ')}</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {rows.map((x) => (
                <tr key={x.s.id} className="row-link" onClick={() => navigate(`#/students/${x.s.id}`)}>
                  <td>
                    <div className="cell-user">
                      <Avatar person={x.s} size={36} />
                      <div>
                        <div className="cu-name">{personName(x.s)}</div>
                        <div className="cu-sub">
                          {x.s.nameEn !== personName(x.s) ? x.s.nameEn : x.s.name} · {t('အမှတ်စဉ်')} {x.s.roll}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td><GenderBadge gender={x.s.gender} /></td>
                  <td>
                    <span className="badge muted">{cn(x.m.cls)}</span>
                  </td>
                  <td>
                    <div className="contact-stack">
                      <div className="contact-line" title={t('ကျောင်းသား ဖုန်း', 'Student phone')}>
                        <Icon name="user" className="contact-icon" />
                        <PhoneCell phone={x.s.phone} notify={notify} />
                      </div>
                      <div className="contact-line" title={t('အုပ်ထိန်းသူ ဖုန်း')}>
                        <Icon name="shield" className="contact-icon" />
                        <PhoneCell phone={x.s.guardianPhone} notify={notify} />
                      </div>
                    </div>
                  </td>
                  <td><MiniProgress value={x.m.progress * 100} /></td>
                  <td className="num">
                    {pct(x.m.assessment)}%
                    <div className="sub">
                      {en ? `${x.m.scored.length} assessments` : `${x.m.scored.length} ခု`}
                    </div>
                  </td>
                  <td className="num">
                    {pct(x.m.attendance)}%
                    <div className="sub">{x.m.present + x.m.late}/{x.m.sessions} {t('ကြိမ်')}</div>
                  </td>
                  <td><StatusBadge status={x.m.status} /></td>
                  <td className="right"><Icon name="chevronRight" className="chev" /></td>
                </tr>
              ))}
            </tbody>
          </table>
          {!rows.length ? (
            <div className="empty">
              <h4>{t('ရှာဖွေမှု ရလဒ် မတွေ့ပါ')}</h4>
              <p>{t('အခြားအမည် သို့မဟုတ် အတန်းကို စမ်းကြည့်ပါ။')}</p>
            </div>
          ) : null}
        </div>
      </section>
    </>
  );
}

export function StudentDetail({ db, id, navigate, user, notify, updateStudentContact }) {
  const { t, en, cn, personName, an, asub, ln, lsub, gender } = useI18n();
  const student = studentById(db, id);
  if (!student) return <EmptyState title={t('ကျောင်းသား မတွေ့ပါ', 'Student not found')} />;
  const m = studentMetrics(db, student);
  const cls = m.cls;
  const teacher = teacherById(db, cls.teacherId);
  const ranking = classRanking(db, cls);
  const rank = ranking.findIndex((x) => x.student.id === student.id) + 1;
  const topPercent = ranking.length ? Math.max(1, Math.round((rank / ranking.length) * 100)) : 0;

  const assessmentRows = cls.assessments.map((a) => {
    const score = a.scores[student.id];
    const has = typeof score === 'number';
    const p = has ? (score / a.maxScore) * 100 : 0;
    const upcoming = a.date > db.meta.today;
    return (
      <div className="bar-row" key={a.id}>
        <div className="bar-label">
          {an(a)}
          <span className="sub">{asub(a)} · {fmtDate(a.date)}</span>
        </div>
        <div className="bar-value">{has ? `${score}/${a.maxScore}` : upcoming ? t('မကျင်းပရသေး') : '—'}</div>
        <div className={`progress ${has ? (p < 45 ? 'danger' : p < 60 ? 'amber' : '') : 'blue'}`}>
          <span style={{ width: `${has ? p : 0}%` }} />
        </div>
      </div>
    );
  });

  const attDots = cls.sessions.map((s) => {
    const st = s.records[student.id] || 'none';
    const label =
      st === 'present' ? t('တက်ရောက်') : st === 'late' ? t('နောက်ကျ') : st === 'absent' ? t('မတက်ရောက်') : t('မမှတ်တမ်းတင်');
    return <span key={s.id} className={`dot ${st}`} title={`${fmtDate(s.date)} · ${label}`} />;
  });

  return (
    <>
      <button type="button" className="back-link" onClick={() => navigate('#/students')}>
        <Icon name="arrowLeft" /> {t('ကျောင်းသားများ')}
      </button>
      <div className="profile-head">
        <Avatar person={student} size={66} />
        <div className="ph-main">
          <h1>{personName(student)}</h1>
          <div className="ph-meta">
            <span><Icon name="classes" />{cn(cls)} · {cls.code}</span>
            <span><Icon name="user" />{t('အမှတ်စဉ်')} {student.roll}</span>
            <span><Icon name={student.gender} />{gender(student.gender)}</span>
            <span><Icon name="cap" />{en ? `Rank ${rank} / ${ranking.length}` : `အတန်း ${rank} / ${ranking.length}`}</span>
          </div>
        </div>
        <div className="ph-side">
          <Ring value={m.progress * 100} size={108} stroke={9} sub={t('တိုးတက်မှု')} />
        </div>
      </div>

      <div className="kpi-grid">
        <Kpi
          label={t('ပြီးစီး သင်ခန်းစာ')}
          icon="book"
          value={`${m.completed}/${m.delivered}`}
          sub={t(`${m.totalLessons} သင်ခန်းစာ`)}
        />
        <Kpi
          label={t('ပျမ်းမျှ အမှတ်')}
          icon="award"
          tone="blue"
          value={pct(m.assessment)}
          unit="%"
          sub={t(`${m.scored.length} ကြိမ် အကဲဖြတ်ပြီး`)}
        />
        <Kpi
          label={t('တက်ရောက်မှု')}
          icon="calendar"
          tone="amber"
          value={pct(m.attendance)}
          unit="%"
          sub={en ? `${m.present} present · ${m.late} late · ${m.absent} absent` : `${m.present} တက် · ${m.late} နောက်ကျ · ${m.absent} ပျက်ကွက်`}
        />
        <Kpi
          label={t('အတန်းအဆင့်')}
          icon="star"
          tone="gold"
          value={rank}
          sub={en ? `Of ${ranking.length} students · top ${topPercent}%` : `အတန်း ${ranking.length} ဦးအနက် · ထိပ်တန်း ${topPercent}%`}
        />
      </div>

      <div className="detail-grid">
        <div className="detail-stack">
          <Card
            title={t('အကဲဖြတ်မှု ရလဒ်များ')}
            sub={t('အစမ်းမေးခွန်း · လက်တွေ့ · စာမေးပွဲ')}
            action={<StatusBadge status={m.status} />}
          >
            <div className="bar-list">{assessmentRows}</div>
          </Card>
          <Card
            title={t('သင်ခန်းစာ တိုးတက်မှု')}
            sub={`${m.completed} / ${m.delivered} ${t('သင်ခန်းစာ ပြီးစီး')}`}
            action={<span className="badge info">{pct(m.completion)}%</span>}
          >
            <div className="lesson-list">
              {cls.lessons.map((l) => {
                const done = l.completedBy.includes(student.id);
                const upcoming = l.date > db.meta.today;
                return (
                  <div className={`lesson-row ${done ? 'done' : upcoming ? 'upcoming' : ''}`} key={l.id}>
                    <span className="lesson-order">{done ? <Icon name="check" /> : l.order}</span>
                    <div className="lesson-info">
                      <strong>{ln(l)}</strong>
                      <span>{lsub(l)} · {fmtDate(l.date)}</span>
                    </div>
                    <div className="lesson-meta">
                      {done ? <span className="badge good">{t('ပြီးစီး')}</span> : upcoming ? <span className="badge gold">{t('မတိုင်မီ')}</span> : <span className="badge muted">{t('မပြီးစီး')}</span>}
                    </div>
                  </div>
                );
              })}
            </div>
          </Card>
        </div>
        <div className="detail-stack">
          <Card title={t('တက်ရောက်မှု မှတ်တမ်း')} sub={en ? `${m.sessions} classes attended` : `${m.sessions} ကြိမ် အတန်းတက်`}>
            <div className="att-dots">{attDots}</div>
            <div className="att-legend mt-2">
              <span><i style={{ background: '#35a377' }} />{t('တက်ရောက်')}</span>
              <span><i style={{ background: '#d9a441' }} />{t('နောက်ကျ')}</span>
              <span><i style={{ background: '#c95851' }} />{t('မတက်')}</span>
            </div>
            <div className="stat-row mt-3">
              <div className="stat"><div className="stat-value">{m.present}</div><div className="stat-label">{t('တက်ရောက်')}</div></div>
              <div className="stat"><div className="stat-value">{m.late}</div><div className="stat-label">{t('နောက်ကျ')}</div></div>
              <div className="stat"><div className="stat-value">{m.absent}</div><div className="stat-label">{t('မတက်')}</div></div>
            </div>
          </Card>
          <StudentContactCard
            key={student.id}
            student={student}
            teacher={teacher}
            user={user}
            notify={notify}
            onSave={updateStudentContact}
          />
        </div>
      </div>
    </>
  );
}

function StudentContactCard({ student, teacher, user, notify, onSave }) {
  const { t, en, personName, gender } = useI18n();
  const [editing, setEditing] = useState(false);
  const canEdit = user && user.role === 'admin';

  return (
    <Card
      title={t('ကျောင်းသား အချက်အလက်')}
      action={
        canEdit ? (
          <button type="button" className="link-more" onClick={() => setEditing((v) => !v)}>
            <Icon name="edit" /> {t('တည်းဖြတ်ရန်', 'Edit')}
          </button>
        ) : null
      }
    >
      <div className="info-list">
        <div className="kv">
          <span>{en ? 'Name (Myanmar)' : 'အမည် (English)'}</span>
          <strong>{en ? student.name : student.nameEn}</strong>
        </div>
        <div className="kv">
          <span>{t('အီးမေးလ်')}</span>
          <strong style={{ fontFamily: 'var(--font)' }}>{student.email}</strong>
        </div>
        <div className="kv">
          <span>{t('ကျား/မ')}</span>
          <strong className="gender-inline"><Icon name={student.gender} />{gender(student.gender)}</strong>
        </div>
        <div className="kv">
          <span>{t('ဖုန်း')}</span>
          <PhoneCell phone={student.phone} notify={notify} />
        </div>
        <div className="kv">
          <span>{t('အုပ်ထိန်းသူ')}</span>
          <strong>{student.guardian || '—'}</strong>
        </div>
        <div className="kv">
          <span>{t('ဆက်ဆံရေး', 'Relationship')}</span>
          <strong>{student.guardianRelation ? t(student.guardianRelation) : '—'}</strong>
        </div>
        <div className="kv">
          <span>{t('အုပ်ထိန်းသူ ဖုန်း')}</span>
          <PhoneCell phone={student.guardianPhone} notify={notify} />
        </div>
        <div className="kv">
          <span>{t('စာသင်နှစ် စတင်')}</span>
          <strong>{fmtDate(student.joined)}</strong>
        </div>
        <div className="kv">
          <span>{t('အတန်းပိုင်ဆရာ')}</span>
          <strong>{teacher ? personName(teacher) : '—'}</strong>
        </div>
      </div>
      {editing ? (
        <GuardianEditor
          student={student}
          onCancel={() => setEditing(false)}
          onSave={(patch) => {
            onSave(student.id, patch);
            setEditing(false);
            notify(t('ဆက်သွယ်ရေး အချက်အလက် သိမ်းဆည်းပြီး', 'Contact details saved'));
          }}
        />
      ) : null}
    </Card>
  );
}

function GuardianEditor({ student, onSave, onCancel }) {
  const { t } = useI18n();
  const [form, setForm] = useState({
    guardian: student.guardian || '',
    guardianRelation: student.guardianRelation || '',
    guardianPhone: student.guardianPhone || '',
    phone: student.phone || ''
  });
  const [error, setError] = useState('');

  const set = (key) => (e) => setForm((prev) => ({ ...prev, [key]: e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    if (!isValidPhone(form.guardianPhone) || !isValidPhone(form.phone)) {
      setError(t('ဖုန်းနံပါတ် မှားယွင်းနေပါသည်။', 'Invalid phone number.'));
      return;
    }
    setError('');
    onSave(form);
  };

  return (
    <form className="contact-editor" onSubmit={submit}>
      <div className="field">
        <label className="mm-label">{t('အုပ်ထိန်းသူ အမည်', 'Guardian name')}</label>
        <input className="input" value={form.guardian} onChange={set('guardian')} />
      </div>
      <div className="field">
        <label className="mm-label">{t('ဆက်ဆံရေး', 'Relationship')}</label>
        <input className="input" value={form.guardianRelation} onChange={set('guardianRelation')} />
      </div>
      <div className="field">
        <label className="mm-label">{t('အုပ်ထိန်းသူ ဖုန်း')}</label>
        <input
          className="input"
          value={form.guardianPhone}
          onChange={set('guardianPhone')}
          inputMode="tel"
          placeholder="09-xxx-xxx-xxx"
        />
      </div>
      <div className="field">
        <label className="mm-label">{t('ကျောင်းသား ဖုန်း', 'Student phone')}</label>
        <input
          className="input"
          value={form.phone}
          onChange={set('phone')}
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
