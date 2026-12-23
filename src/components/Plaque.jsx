import { useI18n } from '../i18n/index.js';

/** 標題牌匾。中文字較方正，使用不同字體與字距；西文固定寬度以貼合弧線。 */
export default function Plaque() {
  const { lang, t } = useI18n();
  const cjk = lang === 'zh-TW';
  const titleProps = cjk ? { letterSpacing: 26 } : { textLength: 650, lengthAdjust: 'spacingAndGlyphs' };

  return (
    <h1 className="plaque">
      <svg viewBox="0 0 900 280" role="img" aria-label={`${t('title')} ${t('subtitle')}`}>
        <defs>
          <linearGradient id="gGold" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#fbe3a6" />
            <stop offset=".55" stopColor="#e6b85c" />
            <stop offset="1" stopColor="#c8913a" />
          </linearGradient>
          <linearGradient id="gNavy" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#0c2a66" />
            <stop offset="1" stopColor="#06183f" />
          </linearGradient>
          <path id="arc" d="M60 146Q450 82 840 146" />
        </defs>
        <path
          d="M22 62Q60 58 96 38Q260 8 450 8T804 38Q840 58 878 62Q894 118 878 180Q800 182 744 214Q690 240 560 244Q500 246 450 272Q400 246 340 244Q210 240 156 214Q100 182 22 180Q6 118 22 62Z"
          fill="url(#gNavy)"
          stroke="url(#gGold)"
          strokeWidth="3"
        />
        <path
          d="M34 72Q70 68 102 48Q264 18 450 18T798 48Q830 68 866 72Q880 118 868 170Q794 173 738 205Q686 230 558 234Q496 236 450 260Q404 236 342 234Q214 230 162 205Q106 173 32 170Q20 118 34 72Z"
          fill="none"
          stroke="#e6b85c"
          strokeWidth="1"
          opacity=".65"
        />
        <text className={cjk ? 't1 cjk' : 't1'} textAnchor="middle" fontSize={cjk ? 88 : 90} {...titleProps}>
          <textPath href="#arc" startOffset="50%">
            {t('title')}
          </textPath>
        </text>
        <g fill="#e6b85c" transform="translate(372 143)">
          <path d="M0 24h64l4 8H0zM4 10h42v14H4zM12 0h8v10h-8zM28 4h9v6h-9zM46 2h22v4H46zM49 6h16v18H49zM76 8h60v18H76zM72 26h68v5H72z" />
          <path d="M53 9h8v7h-8zM82 12h10v7H82zM97 12h10v7H97zM112 12h10v7h-10z" fill="#0a2456" />
          <g stroke="#0a2456" strokeWidth="1.500">
            <circle cx="12" cy="33" r="6" />
            <circle cx="27" cy="33" r="6" />
            <circle cx="42" cy="33" r="6" />
            <circle cx="57" cy="33" r="6" />
            <circle cx="86" cy="34" r="5" />
            <circle cx="98" cy="34" r="5" />
            <circle cx="116" cy="34" r="5" />
            <circle cx="128" cy="34" r="5" />
          </g>
        </g>
        <g fill="none" stroke="#e6b85c" strokeWidth="1.800">
          <path d="M300 184h300M352 172q-40 6-74-8t-88 6M548 172q40 6 74-8t88 6" />
        </g>
        <text className="t2" x="450" y="224" textAnchor="middle" fontSize={cjk ? 34 : 37} letterSpacing={cjk ? 10 : 3}>
          {t('subtitle')}
        </text>
        <path d="M450 234l3 7 7 1-5 5 1 7-6-4-6 4 1-7-5-5 7-1z" fill="#f8dc9a" />
      </svg>
    </h1>
  );
}
