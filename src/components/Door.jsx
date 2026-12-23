import { useState } from 'react';
import { DAYS } from '../data/days.js';
import { useI18n } from '../i18n/index.js';
import Icon from './Icon.jsx';

export default function Door({ day, unlocked, opened, opening, isToday, onClick }) {
  const { t } = useI18n();
  const [shaking, setShaking] = useState(false);

  const classes = [
    'door',
    unlocked ? 'is-ready' : 'is-locked',
    opened && 'is-opened',
    opening && 'is-opening',
    isToday && 'is-today',
    DAYS[day].final && 'is-final',
    shaking && 'shake',
  ];
  let label = 'doorLocked';
  if (opened) label = 'doorOpened';
  else if (unlocked) label = 'doorReady';

  const handleClick = () => {
    if (!unlocked) setShaking(true);
    onClick(day);
  };

  return (
    <li>
      <button
        type="button"
        data-day={day}
        className={classes.filter(Boolean).join(' ')}
        aria-label={t(label, { d: day })}
        onClick={handleClick}
        onAnimationEnd={() => setShaking(false)}
      >
        <span className="inside">
          <Icon name={DAYS[day].icon} />
          <span className="tag">
            <svg viewBox="0 0 16 16" fill="none" stroke="#7df0ac" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M2.5 8.5l3.5 4 7.5-9" />
            </svg>
            {day}
          </span>
        </span>
        <span className="leaf">
          <span className="front">
            <span className="num">{day}</span>
            <span className="lamp" />
          </span>
          <span className="back">{day}</span>
        </span>
      </button>
    </li>
  );
}
