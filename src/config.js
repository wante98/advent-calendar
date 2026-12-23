import scene from './assets/scene.webp';

export const CONFIG = {
  // 是否顯示「開發者測試模式」開關。
  // npm run dev 時顯示，npm run build 產生的正式版不會顯示，訪客無法提前開門。
  SHOW_DEV_PANEL: import.meta.env.DEV,

  // 模擬今天的日期，用來測試鎖定邏輯，例如 '2026-12-05'。正常使用請保持 null。
  FAKE_TODAY: null,

  // 底圖。換圖時請同步修改 SCENE_SIZE，以及 data/days.js 裡的 crop 座標。
  SCENE_IMAGE: scene,
  SCENE_SIZE: { w: 908, h: 1636 },

  DEFAULT_LANG: 'zh-TW', // 瀏覽器語言不是中/德/英時使用
};
