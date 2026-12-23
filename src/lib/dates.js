// 日期規則。所有函式都接收 now，方便測試。
const DAY_MS = 864e5;

/** 1 月仍視為上一季，讓使用者能回顧；2 月起為當年 12 月的新一季。 */
export const getSeason = (now) => (now.getMonth() === 0 ? now.getFullYear() - 1 : now.getFullYear());

/** 距離 12 月 day 日還有幾天（負數代表已過）。用 UTC 計算以避開日光節約時間。 */
export const daysUntil = (day, now) =>
  Math.round((Date.UTC(getSeason(now), 11, day) - Date.UTC(now.getFullYear(), now.getMonth(), now.getDate())) / DAY_MS);
