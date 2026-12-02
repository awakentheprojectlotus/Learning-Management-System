import { useId } from 'react';
import { useI18n, fmtShort, weekday } from '../i18n';
import { statusInfo } from '../lib/model';
import { copyText, telHref } from '../lib/phone';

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
  copy: '<rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
  male: '<circle cx="10" cy="14" r="4.4"/><path d="M13.5 10.5 20 4"/><path d="M15 4h5v5"/>',
  female: '<circle cx="12" cy="9" r="4.4"/><path d="M12 13.4V21"/><path d="M9 18h6"/>',
  ready: '<circle cx="12" cy="12" r="9"/><path d="M8.5 14c1 1.4 2.2 2.1 3.5 2.1s2.5-.7 3.5-2.1"/><path d="M9 9.5h.01"/><path d="M15 9.5h.01"/><path d="m18 3 .5 1.3L20 5l-1.5.6L18 7l-.5-1.4L16 5l1.5-.7L18 3Z"/>',
  okay: '<circle cx="12" cy="12" r="9"/><path d="M8.5 14c1 1.4 2.2 2.1 3.5 2.1s2.5-.7 3.5-2.1"/><path d="M9 9.5h.01"/><path d="M15 9.5h.01"/>',
  tired: '<circle cx="12" cy="12" r="9"/><path d="M8 15h8"/><path d="M9 9.5h.01"/><path d="M15 9.5h.01"/>',
  anxious: '<circle cx="12" cy="12" r="9"/><path d="M8 16c1-1 2.4-1.5 4-1.5s3 .5 4 1.5"/><path d="m8.5 8.5 2 1"/><path d="m15.5 8.5-2 1"/>',
  sad: '<circle cx="12" cy="12" r="9"/><path d="M8 16c1-1.4 2.4-2.1 4-2.1s3 .7 4 2.1"/><path d="M9 9.5h.01"/><path d="M15 9.5h.01"/>',
  edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4L16.5 3.5Z"/>',
  download: '<path d="M12 3v11"/><path d="m7.5 10.5 4.5 4 4.5-4"/><path d="M4 19h16"/>',
  star: '<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1L3.2 9.5l6.1-.9L12 3Z"/>',
  menu: '<path d="M4 7h16"/><path d="M4 12h16"/><path d="M4 17h16"/>',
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

export function Icon({ name, className }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: ICONS[name] || ICONS.dashboard }}
    />
  );
}

function hashTone(id) {
  let h = 0;
  const s = String(id || '');
  for (let i = 0; i < s.length; i += 1) h = (h * 31 + s.charCodeAt(i)) % 997;
  return h % 6;
}

export function Avatar({ person, size = 40 }) {
  const raw = (person && (person.nameEn || person.name)) || '?';
  const initials = raw
    .replace(/^(Maung|Ma|U|Daw)\s+/i, '')
    .split(/\s+/)
    .filter(Boolean)
    .map((w) => w[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();
  return (
    <span className={`avatar av-${hashTone(person && person.id)}`} style={{ '--av': `${size}px` }}>
      {initials || '?'}
    </span>
  );
}

export function Stars({ rating }) {
  const full = Math.round(rating);
  return (
    <span className="stars" title={`${rating} / 5`}>
      {'★'.repeat(full)}
      {'☆'.repeat(Math.max(0, 5 - full))}
    </span>
  );
}

export function Progress({ value, tone, thin }) {
  const p = Math.max(0, Math.min(100, Math.round(value)));
  return (
    <div className={`progress${tone ? ` ${tone}` : ''}${thin ? ' thin' : ''}`}>
      <span style={{ width: `${p}%` }} />
    </div>
  );
}

export function MiniProgress({ value }) {
  const p = Math.max(0, Math.min(100, Math.round(value)));
  const tone = p < 45 ? 'danger' : p < 60 ? 'amber' : '';
  return (
    <div className="mini-progress">
      <div className={`progress ${tone}`}>
        <span style={{ width: `${p}%` }} />
      </div>
      <b>{p}%</b>
    </div>
  );
}

export function Ring({ value, size = 120, stroke = 10, sub, tone = '' }) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const v = Math.max(0, Math.min(100, value));
  const offset = c * (1 - v / 100);
  return (
    <div className="ring" style={{ '--size': `${size}px` }}>
      <svg viewBox={`0 0 ${size} ${size}`} width={size} height={size}>
        <circle className="ring-track" cx={size / 2} cy={size / 2} r={r} fill="none" strokeWidth={stroke} />
        <circle
          className={`ring-fill ${tone}`}
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={c.toFixed(2)}
          strokeDashoffset={offset.toFixed(2)}
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
        />
      </svg>
      <div className="ring-center">
        <strong>
          {Math.round(v)}
          <span>%</span>
        </strong>
        {sub ? <small>{sub}</small> : null}
      </div>
    </div>
  );
}

export function BarList({ items, unit = '%', empty, showValue = true }) {
  if (!items.length) return <div className="sub">{empty}</div>;
  return (
    <div className="bar-list">
      {items.map((it, i) => {
        const value = Math.max(0, Math.min(100, it.value));
        const tone = it.tone || (value < 45 ? 'danger' : value < 60 ? 'amber' : '');
        return (
          <div className="bar-row" key={`${it.label}-${i}`}>
            <div className="bar-label">
              {it.label}
              {it.sub ? <span className="sub">{it.sub}</span> : null}
            </div>
            <div className="bar-value">{showValue ? `${Math.round(value)}${unit}` : ''}</div>
            <div className={`progress ${tone}`}>
              <span style={{ width: `${value}%` }} />
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function LineChart({ points, height = 188 }) {
  const gradId = useId().replace(/:/g, '');
  if (!points.length) {
    return <div className="empty"><p>—</p></div>;
  }
  const w = 600;
  const padX = 10;
  const padTop = 16;
  const padBottom = 10;
  const list = points.length === 1 ? [points[0], points[0]] : points;
  const x = (i) => padX + (i * (w - padX * 2)) / (list.length - 1);
  const y = (v) => padTop + (1 - Math.max(0, Math.min(100, v)) / 100) * (height - padTop - padBottom);
  const coords = list.map((p, i) => [x(i), y(p.value)]);
  const path = coords.map((pt, i) => `${i ? 'L' : 'M'}${pt[0].toFixed(1)},${pt[1].toFixed(1)}`).join(' ');
  const area = `${path} L${coords[coords.length - 1][0].toFixed(1)},${height - padBottom} L${coords[0][0].toFixed(1)},${height - padBottom} Z`;
  return (
    <>
      <svg className="line-chart" viewBox={`0 0 ${w} ${height}`} preserveAspectRatio="none" style={{ height }}>
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#178a5e" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#178a5e" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[25, 50, 75].map((g) => (
          <line key={g} className="grid-line" x1={padX} x2={w - padX} y1={y(g)} y2={y(g)} />
        ))}
        <path d={area} fill={`url(#${gradId})`} />
        <path className="line" d={path} vectorEffect="non-scaling-stroke" />
        {coords.map((pt, i) => (
          <circle key={i} className="point" cx={pt[0]} cy={pt[1]} r="3.4" />
        ))}
      </svg>
      <div className="chart-labels">
        {points.map((p, i) => (
          <span key={i}>{p.label || fmtShort(p.date)}</span>
        ))}
      </div>
    </>
  );
}

export function Kpi({ label, value, unit, sub, icon, tone }) {
  return (
    <div className="kpi">
      <div className={`kpi-icon ${tone || ''}`}>
        <Icon name={icon || 'chart'} />
      </div>
      <div className="kpi-label">{label}</div>
      <div className="kpi-value">
        {value}
        {unit ? <small>{unit}</small> : null}
      </div>
      {sub ? <div className="kpi-sub">{sub}</div> : null}
    </div>
  );
}

export function StatusBadge({ status }) {
  const { t } = useI18n();
  const info = statusInfo(status);
  return (
    <span className={`badge ${info.cls}`}>
      <i className="dot" />
      {t(info.label)}
    </span>
  );
}

export function GenderBadge({ gender }) {
  const { t } = useI18n();
  if (!gender) return <span className="badge muted">—</span>;
  return (
    <span className={`badge gender-${gender}`}>
      <Icon name={gender} />
      {gender === 'male' ? t('ကျား') : t('မိန်းမ')}
    </span>
  );
}

export function PhoneCell({ phone, notify }) {
  const { t } = useI18n();
  if (!phone) {
    return <span className="badge muted">{t('ဖုန်းနံပါတ် မရှိပါ', 'No phone number')}</span>;
  }
  const copy = async () => {
    const ok = await copyText(phone);
    if (notify) {
      notify(
        ok ? t('ဖုန်းနံပါတ် ကူးယူပြီး', 'Phone number copied') : t('ကူးယူ၍ မရပါ', 'Could not copy'),
        ok ? 'success' : 'error'
      );
    }
  };
  return (
    <div className="phone-cell" onClick={(e) => e.stopPropagation()}>
      <a className="phone-link" href={telHref(phone)} title={t('ဖုန်းခေါ်ရန်', 'Call')}>
        <Icon name="phone" />
        <span>{phone}</span>
      </a>
      <button type="button" className="icon-btn tiny" onClick={copy} title={t('ကူးယူရန်', 'Copy')}>
        <Icon name="copy" />
      </button>
    </div>
  );
}

export function EmptyState({ title, text }) {
  return (
    <div className="empty">
      <span className="crest-mark">
        <Icon name="book" />
      </span>
      <h4>{title}</h4>
      <p>{text || ''}</p>
    </div>
  );
}

export function LangSwitch() {
  const { lang, setLang } = useI18n();
  return (
    <div className="lang-switch" role="group" aria-label="Language">
      <button
        type="button"
        className={lang === 'my' ? 'active' : ''}
        onClick={() => setLang('my')}
        title="မြန်မာ"
        aria-label="Burmese"
        aria-pressed={lang === 'my'}
      >
        MM
      </button>
      <button
        type="button"
        className={lang === 'en' ? 'active' : ''}
        onClick={() => setLang('en')}
        title="English"
        aria-label="English"
        aria-pressed={lang === 'en'}
      >
        EN
      </button>
    </div>
  );
}

export function PageHead({ eyebrow, title, sub, actions }) {
  return (
    <div className="page-head">
      <div>
        {eyebrow ? <div className="eyebrow">{eyebrow}</div> : null}
        <h1>{title}</h1>
        {sub ? <p className="sub">{sub}</p> : null}
      </div>
      {actions ? <div className="head-actions">{actions}</div> : null}
    </div>
  );
}

export function Card({ title, sub, action, children, className = '', footer }) {
  return (
    <section className={`card ${className}`}>
      {title || sub || action ? (
        <div className="card-head">
          <div>
            {title ? <div className="card-title">{title}</div> : null}
            {sub ? <div className="card-sub">{sub}</div> : null}
          </div>
          {action || null}
        </div>
      ) : null}
      <div className="card-body">{children}</div>
      {footer ? <div className="card-foot">{footer}</div> : null}
    </section>
  );
}

export function Dist({ list }) {
  const { t } = useI18n();
  const good = list.filter((m) => m.status === 'good').length;
  const watch = list.filter((m) => m.status === 'watch').length;
  const risk = list.filter((m) => m.status === 'risk').length;
  const total = Math.max(list.length, 1);
  return (
    <>
      <div className="progress" style={{ height: 10, background: '#edf1ec', display: 'flex' }}>
        <span style={{ width: `${(good / total) * 100}%`, background: '#2f9a70' }} />
        <span style={{ width: `${(watch / total) * 100}%`, background: '#d9a441' }} />
        <span style={{ width: `${(risk / total) * 100}%`, background: '#c95851' }} />
      </div>
      <div className="legend-graduation mt-2">
        <div className="legend-row"><i className="swatch" style={{ background: '#2f9a70' }} />{t('ကောင်းမွန်')} <b>{good}</b></div>
        <div className="legend-row"><i className="swatch" style={{ background: '#d9a441' }} />{t('စောင့်ကြည့်ရန်')} <b>{watch}</b></div>
        <div className="legend-row"><i className="swatch" style={{ background: '#c95851' }} />{t('အာရုံစိုက်ရန်')} <b>{risk}</b></div>
      </div>
    </>
  );
}

export function DateLabels({ session }) {
  return (
    <>
      {fmtShort(session.date)}
      <div className="sub">{weekday(session.date)}</div>
    </>
  );
}
