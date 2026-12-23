import { useI18n } from '../i18n/index.js';

/** 把句子裡的第一個數字（或「3 / 24」）放大顯示。 */
function BigNumber({ text }) {
  const match = text.match(/\d+( \/ 24)?/);
  if (!match) return <span>{text}</span>;
  return (
    <span>
      {text.slice(0, match.index)}
      <b>{match[0]}</b>
      {text.slice(match.index + match[0].length)}
    </span>
  );
}

export default function StatusBar({ openedCount, untilStart, untilEve, todayDoor, todayOpened, canReset, onToday, onReset }) {
  const { t } = useI18n();

  let countdown;
  if (untilStart > 0) countdown = t('untilStart', { n: untilStart });
  else if (untilEve > 0) countdown = t('untilEve', { n: untilEve });
  else countdown = t(untilEve === 0 ? 'isEve' : 'afterEve');

  return (
    <div className="board-info mb-6">
      <BigNumber text={t('opened', { n: openedCount })} />
      <BigNumber text={countdown} />
      {todayDoor && (
        <button className="btn" id="todayBtn" type="button" onClick={onToday}>
          {t(todayOpened ? 'readToday' : 'openToday')}
        </button>
      )}
      <button className="ghost" id="resetBtn" type="button" disabled={!canReset} onClick={onReset}>
        {t('reset')}
      </button>
    </div>
  );
}
