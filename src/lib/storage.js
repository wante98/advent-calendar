// localStorage 包裝。隱私模式等情況下不可用時，網站仍可正常瀏覽。
const PREFIX = 'bahnAdvent.';

export function load(key, fallback) {
  try {
    const value = localStorage.getItem(PREFIX + key);
    return value === null ? fallback : JSON.parse(value);
  } catch {
    return fallback;
  }
}

export function save(key, value) {
  try {
    localStorage.setItem(PREFIX + key, JSON.stringify(value));
  } catch {
    // 無法儲存時忽略
  }
}
