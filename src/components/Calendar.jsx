import { useLayoutEffect, useRef } from 'react';
import { CONFIG } from '../config.js';

const setPx = (el, vars) => {
  for (const [name, value] of Object.entries(vars)) el.style.setProperty(`--${name}`, `${value}px`);
};

/** 底圖對位：讓每扇門的正面剛好是底圖的那一塊，掀開時像真的紙製月曆。 */
function alignScene(calendar) {
  const { w, h } = CONFIG.SCENE_SIZE;
  const width = calendar.clientWidth;
  const height = calendar.clientHeight;
  const scale = Math.max(width / w, height / h);
  const sw = w * scale;
  const sh = h * scale;
  setPx(calendar, { sw, sh, ox: (width - sw) * 0.46, oy: (height - sh) * 0.72 });

  const base = calendar.getBoundingClientRect();
  const cells = [...calendar.querySelectorAll('li')];
  const rects = cells.map((cell) => cell.getBoundingClientRect());
  cells.forEach((cell, i) => setPx(cell, { dx: rects[i].left - base.left, dy: rects[i].top - base.top }));
}

export default function Calendar({ children }) {
  const ref = useRef(null);

  useLayoutEffect(() => {
    const calendar = ref.current;
    alignScene(calendar);
    const observer = new ResizeObserver(() => alignScene(calendar));
    observer.observe(calendar);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="calendar" ref={ref}>
      <div className="scene" />
      <ol className="grid24">{children}</ol>
    </div>
  );
}
