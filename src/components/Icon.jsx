import { ICONS } from '../data/icons.js';

/** 圖示內容是專案內的固定 SVG 字串，並非使用者輸入。 */
export default function Icon({ name }) {
  return (
    <svg
      className="ico"
      viewBox="0 0 64 64"
      aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: ICONS[name] ?? ICONS.star }}
    />
  );
}
