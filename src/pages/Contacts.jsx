import { useState } from 'react';
import { useI18n } from '../i18n';
import {
  Avatar,
  EmptyState,
  Icon,
  Kpi,
  PageHead,
  PhoneCell
} from '../components/ui';
import { classById, scopeStudents } from '../lib/model';
import { exportContactsCsv } from '../lib/exportContacts';

export default function Contacts({ db, user, navigate, notify }) {
  const { t, en, lang, cn, personName, teacherRole } = useI18n();
  const [tab, setTab] = useState('guardians');
  const [search, setSearch] = useState('');
  const students = scopeStudents(db, user);
  const teachers = db.teachers;

  const guardianCount = students.filter((s) => s.guardianPhone).length;
  const teacherCount = teachers.filter((t) => t.phone).length;
  const missingCount =
    students.filter((s) => !s.guardianPhone).length + teachers.filter((t) => !t.phone).length;

  const query = search.trim().toLowerCase();
  const guardianRows = students
    .map((s) => ({ s, cls: classById(db, s.classId) }))
    .filter(({ s, cls }) => {
      if (!query) return true;
      return [s.name, s.nameEn, s.guardian, s.guardianPhone, s.phone, cls?.code, cls?.name, cls?.nameMm]
        .join(' ')
        .toLowerCase()
        .includes(query);
    })
    .sort((a, b) => String(a.s.nameEn).localeCompare(String(b.s.nameEn)));

  const teacherRows = teachers
    .filter((x) => {
      if (!query) return true;
      return [x.name, x.nameEn, x.phone, x.designation, x.designationEn]
        .join(' ')
        .toLowerCase()
        .includes(query);
    })
    .sort((a, b) => String(a.nameEn).localeCompare(String(b.nameEn)));

  const onExport = () => {
    exportContactsCsv(db, user, lang);
    notify(t('ဆက်သွယ်ရေး CSV ဒေါင်းလုဒ် စတင်ပါပြီ', 'Contact CSV download started'));
  };

  return (
    <>
      <PageHead
        eyebrow="Contact directory"
        title={t('ဆက်သွယ်ရန်')}
        sub={t(
          'ကျောင်းသားများ၏ အုပ်ထိန်းသူ ဖုန်းနံပါတ်များနှင့် ဆရာ၊ ဆရာမများ၏ ဖုန်းနံပါတ်များ။ ကျောင်းဝန်ထမ်းများအတွက်သာ။',
          'Guardian phone numbers for students and phone numbers for teachers. Visible to school staff only.'
        )}
        actions={
          <button type="button" className="btn primary" onClick={onExport}>
            <Icon name="download" /> {t('CSV ဒေါင်းလုဒ်')}
          </button>
        }
      />

      <div className="kpi-grid">
        <Kpi
          label={t('အုပ်ထိန်းသူ ဖုန်း', 'Guardian numbers')}
          icon="phone"
          value={guardianCount}
          sub={t(`${students.length} ကျောင်းသားအနက်`, `of ${students.length} student${students.length === 1 ? '' : 's'}`)}
        />
        <Kpi
          label={t('ဆရာ၊ ဆရာမ ဖုန်း', 'Teacher numbers')}
          icon="teachers"
          tone="blue"
          value={teacherCount}
          sub={t(`${teachers.length} ဦးအနက်`, `of ${teachers.length} teacher${teachers.length === 1 ? '' : 's'}`)}
        />
        <Kpi
          label={t('ဖုန်းနံပါတ် မရှိ', 'Missing numbers')}
          icon="alert"
          tone={missingCount ? 'amber' : ''}
          value={missingCount}
          sub={t('ဖြည့်စွက်ရန် လိုအပ်သည်', 'Needs to be completed')}
        />
      </div>

      <section className="card">
        <div className="toolbar">
          <div className="tabs" style={{ marginRight: 4 }}>
            <button
              type="button"
              className={`tab ${tab === 'guardians' ? 'active' : ''}`}
              onClick={() => setTab('guardians')}
            >
              {t('အုပ်ထိန်းသူများ', 'Guardians')} ({students.length})
            </button>
            <button
              type="button"
              className={`tab ${tab === 'teachers' ? 'active' : ''}`}
              onClick={() => setTab('teachers')}
            >
              {t('ဆရာ၊ ဆရာမများ')} ({teachers.length})
            </button>
          </div>
          <div className="search">
            <Icon name="search" />
            <input
              type="search"
              placeholder={t('အမည် သို့မဟုတ် ဖုန်းနံပါတ် ရှာရန်', 'Search name or phone number')}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <span className="spacer" />
          <span className="count">
            {tab === 'guardians'
              ? t(`${guardianRows.length} ဦး`, `${guardianRows.length} student${guardianRows.length === 1 ? '' : 's'}`)
              : t(`${teacherRows.length} ဦး`, `${teacherRows.length} teacher${teacherRows.length === 1 ? '' : 's'}`)}
          </span>
        </div>

        {tab === 'guardians' ? (
          <div className="table-wrap">
            <table className="table contact-table">
              <thead>
                <tr>
                  <th>{t('ကျောင်းသား')}</th>
                  <th>{t('အတန်း')}</th>
                  <th>{t('အုပ်ထိန်းသူ')}</th>
                  <th>{t('ဆက်ဆံရေး', 'Relationship')}</th>
                  <th>{t('အုပ်ထိန်းသူ ဖုန်း')}</th>
                  <th>{t('ကျောင်းသား ဖုန်း', 'Student phone')}</th>
                  <th />
                </tr>
              </thead>
              <tbody>
                {guardianRows.map(({ s, cls }) => (
                  <tr key={s.id}>
                    <td>
                      <div className="cell-user">
                        <Avatar person={s} size={32} />
                        <div>
                          <div className="cu-name">{personName(s)}</div>
                          <div className="cu-sub">{t('အမှတ်စဉ်')} {s.roll}</div>
                        </div>
                      </div>
                    </td>
                    <td>{cls ? <span className="badge muted">{cn(cls)}</span> : '—'}</td>
                    <td>{s.guardian || '—'}</td>
                    <td>{s.guardianRelation ? t(s.guardianRelation) : '—'}</td>
                    <td><PhoneCell phone={s.guardianPhone} notify={notify} /></td>
                    <td><PhoneCell phone={s.phone} notify={notify} /></td>
                    <td className="right">
                      <button
                        type="button"
                        className="btn ghost sm"
                        onClick={() => navigate(`#/students/${s.id}`)}
                      >
                        {t('ကြည့်ရန်', 'View')}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {!guardianRows.length ? (
              <EmptyState title={t('ဆက်သွယ်ရန် အချက်အလက် မတွေ့ပါ', 'No contacts found')} />
            ) : null}
          </div>
        ) : (
          <div className="table-wrap">
            <table className="table contact-table">
              <thead>
                <tr>
                  <th>{t('ဆရာ၊ ဆရာမ')}</th>
                  <th>{t('ရာထူး')}</th>
                  <th>{t('ဌာန')}</th>
                  <th>{t('ဖုန်း')}</th>
                  <th />
                </tr>
              </thead>
              <tbody>
                {teacherRows.map((x) => (
                  <tr key={x.id}>
                    <td>
                      <div className="cell-user">
                        <Avatar person={x} size={32} />
                        <div>
                          <div className="cu-name">{personName(x)}</div>
                          <div className="cu-sub">{en ? x.name : x.nameEn}</div>
                        </div>
                      </div>
                    </td>
                    <td>{teacherRole(x)}</td>
                    <td>Computer Science</td>
                    <td><PhoneCell phone={x.phone} notify={notify} /></td>
                    <td className="right">
                      {user.role === 'admin' ? (
                        <button
                          type="button"
                          className="btn ghost sm"
                          onClick={() => navigate(`#/teachers/${x.id}`)}
                        >
                          {t('ကြည့်ရန်', 'View')}
                        </button>
                      ) : null}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {!teacherRows.length ? (
              <EmptyState title={t('ဆက်သွယ်ရန် အချက်အလက် မတွေ့ပါ', 'No contacts found')} />
            ) : null}
          </div>
        )}
      </section>
    </>
  );
}
