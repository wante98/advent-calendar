import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { CONFIG } from './config.js';
import { I18nContext, initialLang, translate } from './i18n/index.js';
import { daysUntil, getSeason } from './lib/dates.js';
import { prefersReducedMotion } from './lib/motion.js';
import { load, save } from './lib/storage.js';
import { useToday } from './lib/useToday.js';
import Calendar from './components/Calendar.jsx';
import Door from './components/Door.jsx';
import LanguageSwitcher from './components/LanguageSwitcher.jsx';
import Plaque from './components/Plaque.jsx';
import Snow from './components/Snow.jsx';
import StatusBar from './components/StatusBar.jsx';
import StoryDialog from './components/StoryDialog.jsx';
import Toast from './components/Toast.jsx';

const ALL_DAYS = Array.from({ length: 24 }, (_, i) => i + 1);
const OPEN_MS = 1050; // 門扇翻開後才跳出彈窗，需略長於 CSS 的 --open
const TOAST_MS = 3600;

const openedKey = (season) => `opened.${season}`;
const loadOpened = (season) => {
  const saved = load(openedKey(season), []);
  return Array.isArray(saved) ? saved : [];
};
const findDoor = (day) => document.querySelector(`[data-day="${day}"]`);

export default function App() {
  const today = useToday();
  const season = getSeason(today);

  const [lang, setLangState] = useState(initialLang);
  const [dev, setDev] = useState(() => CONFIG.SHOW_DEV_PANEL && load('dev', false) === true);
  const [opened, setOpened] = useState(() => loadOpened(season));
  const [openingDay, setOpeningDay] = useState(null); // 翻門動畫進行中的日期
  const [storyDay, setStoryDay] = useState(null); // 彈窗顯示中的日期
  const [toast, setToast] = useState({ show: false, title: '', text: '' });
  const toastTimer = useRef(0);

  const t = useCallback((key, vars) => translate(lang, key, vars), [lang]);
  const hideToast = useCallback(() => setToast((prev) => ({ ...prev, show: false })), []);

  const setLang = useCallback(
    (next) => {
      setLangState(next);
      save('lang', next);
      hideToast();
    },
    [hideToast],
  );
  const i18n = useMemo(() => ({ lang, setLang, t }), [lang, setLang, t]);

  useEffect(() => {
    document.documentElement.lang = lang === 'zh-TW' ? 'zh-Hant-TW' : lang;
    document.title = t('pageTitle');
  }, [lang, t]);

  // 進入新一季時改讀該季的紀錄
  useEffect(() => setOpened(loadOpened(season)), [season]);

  // 翻門動畫結束後跳出故事
  useEffect(() => {
    if (openingDay === null) return undefined;
    const timer = setTimeout(
      () => {
        setOpeningDay(null);
        setStoryDay(openingDay);
        hideToast();
      },
      prefersReducedMotion() ? 60 : OPEN_MS,
    );
    return () => clearTimeout(timer);
  }, [openingDay, hideToast]);

  const showToast = (title, text = '') => {
    clearTimeout(toastTimer.current);
    setToast({ show: true, title, text });
    toastTimer.current = setTimeout(hideToast, TOAST_MS);
  };

  const isUnlocked = (day) => dev || daysUntil(day, today) <= 0;
  const updateOpened = (next) => {
    setOpened(next);
    save(openedKey(season), next);
  };

  const handleDoor = (day) => {
    if (openingDay !== null) return;
    if (!isUnlocked(day)) {
      showToast(t('lockedTitle'), t('lockedText', { d: day, n: daysUntil(day, today) }));
    } else if (opened.includes(day)) {
      hideToast();
      setStoryDay(day);
    } else {
      updateOpened([...opened, day].sort((a, b) => a - b));
      setOpeningDay(day);
    }
  };

  const untilEve = daysUntil(24, today);
  const todayDoor = untilEve >= 0 && untilEve <= 23 ? 24 - untilEve : null;

  const handleToday = () => {
    const smooth = !prefersReducedMotion();
    findDoor(todayDoor).scrollIntoView({ block: 'center', behavior: smooth ? 'smooth' : 'auto' });
    // 先捲動到門的位置，讓使用者看得到翻門動畫
    const wait = smooth && !opened.includes(todayDoor) ? 550 : 0;
    setTimeout(() => findDoor(todayDoor)?.click(), wait);
  };

  const handleReset = () => {
    if (openingDay !== null) return;
    updateOpened([]);
    showToast(t('resetDone'));
  };

  const handleClosed = useCallback(() => setStoryDay(null), []);

  const toggleDev = (event) => {
    setDev(event.target.checked);
    save('dev', event.target.checked);
  };

  return (
    <I18nContext.Provider value={i18n}>
      <Snow id="snow" density={16000} max={90} active={storyDay === null} />

      <header className="wrap flex justify-end pt-3 pb-2 relative z-20">
        <LanguageSwitcher />
      </header>

      <main className="wrap">
        <p className="mx-auto mt-1 mb-4 max-w-2xl text-center text-base sm:text-lg">{t('intro')}</p>
        <StatusBar
          openedCount={opened.filter(isUnlocked).length}
          untilStart={daysUntil(1, today)}
          untilEve={untilEve}
          todayDoor={todayDoor}
          todayOpened={opened.includes(todayDoor)}
          canReset={opened.length > 0}
          onToday={handleToday}
          onReset={handleReset}
        />
        <Plaque />
        <Calendar>
          {ALL_DAYS.map((day) => (
            <Door
              key={day}
              day={day}
              unlocked={isUnlocked(day)}
              opened={isUnlocked(day) && opened.includes(day)}
              opening={openingDay === day}
              isToday={todayDoor === day}
              onClick={handleDoor}
            />
          ))}
        </Calendar>
      </main>

      <footer className="wrap py-8 text-center">
        <p className="mb-5">{t('legend')}</p>
        {CONFIG.SHOW_DEV_PANEL && (
          <label className="switch">
            <input type="checkbox" role="switch" id="devToggle" checked={dev} onChange={toggleDev} />
            <span>{t('devMode')}</span>
          </label>
        )}
      </footer>

      <Toast message={toast} />
      {storyDay !== null && <StoryDialog day={storyDay} onClosed={handleClosed} />}
    </I18nContext.Provider>
  );
}
