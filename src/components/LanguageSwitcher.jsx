import { LANGS, useI18n } from '../i18n/index.js';
import { I18N } from '../i18n/translations.js';

export default function LanguageSwitcher() {
  const { lang, setLang, t } = useI18n();
  return (
    <div className="langs" role="group" aria-label={t('langLabel')}>
      {LANGS.map((code) => (
        <button key={code} type="button" data-lang={code} aria-pressed={code === lang} onClick={() => setLang(code)}>
          {I18N[code].langName}
        </button>
      ))}
    </div>
  );
}
