import { useCallback, useEffect, useRef, useState } from 'react';
import { CONFIG } from '../config.js';
import { DAYS } from '../data/days.js';
import { useI18n } from '../i18n/index.js';
import { prefersReducedMotion } from '../lib/motion.js';
import Icon from './Icon.jsx';
import LanguageSwitcher from './LanguageSwitcher.jsx';
import Snow from './Snow.jsx';

/** 彈窗頂部圖片：有 image 就用它，否則取底圖的一塊。 */
function heroStyle({ image, crop }, ratio) {
  if (image) return { backgroundImage: `url("${image}")`, backgroundSize: 'cover', backgroundPosition: 'center' };
  const { w, h } = CONFIG.SCENE_SIZE;
  const position = (center, size, full) => Math.min(100, Math.max(0, ((center - size / 2) / (full - size)) * 100));
  return {
    backgroundImage: 'var(--scene)',
    backgroundSize: `${(w / crop.w) * 100}% auto`,
    backgroundPosition: `${position(crop.x, crop.w, w)}% ${position(crop.y, crop.w / ratio, h)}%`,
  };
}

const Paragraphs = ({ items }) => items.map((text) => <p key={text}>{text}</p>);

/** 第 1–23 天 */
function DailyStory({ content }) {
  const { t } = useI18n();
  return (
    <>
      <p className="lead">{content.lead}</p>
      <Paragraphs items={content.body} />
      {content.figures && (
        <dl className="figures">
          {content.figures.map(([value, label]) => (
            <div key={label}>
              <dt>{value}</dt>
              <dd>{label}</dd>
            </div>
          ))}
        </dl>
      )}
      {content.fun && (
        <div className="fun">
          <strong>{t('funTitle')}</strong>
          <p>{content.fun}</p>
        </div>
      )}
    </>
  );
}

/** 第 24 天：聖誕節的由來 */
function FinalStory({ content }) {
  return (
    <>
      <p className="lead">{content.lead}</p>
      {content.sections.map((section) => (
        <section key={section.title}>
          <Icon name={section.icon} />
          <h3>{section.title}</h3>
          <div>
            <Paragraphs items={section.body} />
          </div>
        </section>
      ))}
      <ul className="years">
        {content.timeline.map(([year, text]) => (
          <li key={year}>
            <b>{year}</b>
            <span>{text}</span>
          </li>
        ))}
      </ul>
      <div className="wish">{content.wish}</div>
    </>
  );
}

export default function StoryDialog({ day, onClosed }) {
  const { lang, t } = useI18n();
  const dialogRef = useRef(null);
  const bodyRef = useRef(null);
  const [closing, setClosing] = useState(false);
  const data = DAYS[day];
  const content = data[lang];

  useEffect(() => {
    const dialog = dialogRef.current;
    dialog.showModal();
    bodyRef.current.focus({ preventScroll: true });
    document.body.classList.add('modal-open');
    return () => {
      dialog.close();
      document.body.classList.remove('modal-open');
      // 彈窗關閉後，焦點回到對應的門（必須在 close() 之後，否則門仍被彈窗鎖住）
      document.querySelector(`[data-day="${day}"]`)?.focus({ preventScroll: true });
    };
  }, [day]);

  // 先播放淡出動畫，再真正關閉
  useEffect(() => {
    if (!closing) return undefined;
    const timer = setTimeout(onClosed, prefersReducedMotion() ? 0 : 220);
    return () => clearTimeout(timer);
  }, [closing, onClosed]);

  const requestClose = useCallback(() => setClosing(true), []);

  let story = <DailyStory content={content} />;
  if (data.final) story = <FinalStory content={content} />;
  else if (data.placeholder) story = <div className="todo">{t('todoText')}</div>;

  return (
    <dialog
      id="modal"
      ref={dialogRef}
      aria-labelledby="modalTitle"
      className={[data.final && 'gala', closing && 'closing'].filter(Boolean).join(' ')}
      onCancel={(event) => {
        event.preventDefault();
        requestClose();
      }}
      onClose={() => {
        // 瀏覽器強制關閉時（例如連按 Esc）也要同步狀態
        if (!dialogRef.current?.open) requestClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) requestClose();
      }}
    >
      <div className="sheet">
        <div className="bar">
          <LanguageSwitcher />
          <button className="close" id="closeBtn" type="button" aria-label={t('close')} onClick={requestClose}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
              <path d="M5 5l14 14M19 5L5 19" />
            </svg>
          </button>
        </div>
        <div className="scroll" id="modalBody" tabIndex={-1} ref={bodyRef}>
          <div className="hero" style={heroStyle(data, data.final ? 2 : 2.5)} />
          <div className="story">
            <div className="route">
              <span className="zug">{t('train', { d: day })}</span>
              <span>{t('date', { d: day })}</span>
              <span>{t('platform', { d: day })}</span>
            </div>
            <h2 id="modalTitle">{content.title}</h2>
            {story}
            <div className="mt-6 text-center">
              <button className="btn" type="button" onClick={requestClose}>
                {t('done')}
              </button>
            </div>
          </div>
        </div>
      </div>
      {data.final && <Snow id="snow24" density={6500} max={220} />}
    </dialog>
  );
}
