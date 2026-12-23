import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import { CONFIG } from './config.js';
import './styles/index.css';

// 底圖網址放進 CSS 變數，供月曆、門扇正面與彈窗共用
const sceneUrl = new URL(CONFIG.SCENE_IMAGE, document.baseURI).href;
document.documentElement.style.setProperty('--scene', `url("${sceneUrl}")`);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
