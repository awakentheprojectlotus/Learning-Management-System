import { useI18n } from '../i18n';
import { Icon } from './ui';

export const MOOD_KEYS = ['ready', 'okay', 'tired', 'anxious', 'sad'];

export function MoodPicker({ value, onChange }) {
  const { t } = useI18n();
  const labels = {
    ready: t('အားတက်နေသည်', 'Ready'),
    okay: t('အဆင်ပြေသည်', 'Okay'),
    tired: t('ပင်ပန်းနေသည်', 'Tired'),
    anxious: t('စိတ်ပူနေသည်', 'Anxious'),
    sad: t('စိတ်မကောင်းဖြစ်နေသည်', 'Not great')
  };
  return (
    <div className="mood-picker">
      {MOOD_KEYS.map((mood) => (
        <button
          key={mood}
          type="button"
          data-mood={mood}
          className={`mood-btn ${value === mood ? 'active' : ''}`}
          onClick={() => onChange(mood)}
        >
          <Icon name={mood} />
          <span>{labels[mood]}</span>
        </button>
      ))}
    </div>
  );
}

export function RatingScale({ value, onChange, labels, tone = 'brand' }) {
  const { t } = useI18n();
  const defaults = [
    t('နားမလည်ဘူး', 'Not yet'),
    t('အနည်းငယ်', 'A little'),
    t('တစ်ဝက်လောက်', 'Halfway'),
    t('အများစု', 'Mostly'),
    t('အပြည့်အဝ', 'Fully')
  ];
  const items = labels || defaults;
  return (
    <div className={`rating-scale tone-${tone}`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <button
          key={n}
          type="button"
          className={`rating-btn ${value === n ? 'active' : ''}`}
          onClick={() => onChange(n)}
        >
          <b>{n}</b>
          <span>{items[n - 1]}</span>
        </button>
      ))}
    </div>
  );
}

export function PacingPicker({ value, onChange }) {
  const { t } = useI18n();
  const options = [
    ['slow', t('နှေးသည်', 'Too slow')],
    ['right', t('သင့်တော်သည်', 'Right')],
    ['fast', t('မြန်သည်', 'Too fast')]
  ];
  return (
    <div className="pacing-picker">
      {options.map(([key, label]) => (
        <button
          key={key}
          type="button"
          className={value === key ? 'active' : ''}
          onClick={() => onChange(key)}
        >
          {label}
        </button>
      ))}
    </div>
  );
}

export function MoodBreakdown({ summary }) {
  const { t } = useI18n();
  const labels = {
    ready: t('အားတက်နေသည်', 'Ready'),
    okay: t('အဆင်ပြေသည်', 'Okay'),
    tired: t('ပင်ပန်းနေသည်', 'Tired'),
    anxious: t('စိတ်ပူနေသည်', 'Anxious'),
    sad: t('စိတ်မကောင်းဖြစ်နေသည်', 'Not great')
  };
  return (
    <div className="mood-breakdown">
      {MOOD_KEYS.map((mood) => (
        <div className={`mood-count mood-${mood}`} key={mood}>
          <Icon name={mood} />
          <span>{labels[mood]}</span>
          <b>{summary.counts[mood] || 0}</b>
        </div>
      ))}
    </div>
  );
}
