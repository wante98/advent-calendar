import { useEffect, useState } from 'react';
import { CONFIG } from '../config.js';

const readNow = () => (CONFIG.FAKE_TODAY ? new Date(`${CONFIG.FAKE_TODAY}T12:00:00`) : new Date());

/** 今天的日期。跨過午夜或切回分頁時自動更新。 */
export function useToday() {
  const [today, setToday] = useState(readNow);

  useEffect(() => {
    const check = () =>
      setToday((prev) => {
        const next = readNow();
        return next.toDateString() === prev.toDateString() ? prev : next;
      });
    const timer = setInterval(check, 30000);
    document.addEventListener('visibilitychange', check);
    return () => {
      clearInterval(timer);
      document.removeEventListener('visibilitychange', check);
    };
  }, []);

  return today;
}
