import { createContext, useContext } from 'react';
import { CONFIG } from '../config.js';
import { load } from '../lib/storage.js';
import { I18N } from './translations.js';

export const LANGS = Object.keys(I18N);

/** translate('de', 'opened', { n: 3 })；"day(s)"、"Tag(e)" 依數量處理單複數。 */
export function translate(lang, key, vars = {}) {
  let text = I18N[lang][key] ?? I18N.en[key] ?? key;
  if ('n' in vars) text = text.replace(/\((s|e|en)\)/g, vars.n === 1 ? '' : '$1');
  return text.replace(/\{(\w+)\}/g, (_, name) => vars[name]);
}

export function initialLang() {
  const saved = load('lang', null);
  if (LANGS.includes(saved)) return saved;
  const browser = (navigator.language || '').toLowerCase();
  if (browser.startsWith('zh')) return 'zh-TW';
  if (browser.startsWith('de')) return 'de';
  if (browser.startsWith('en')) return 'en';
  return CONFIG.DEFAULT_LANG;
}

/** 提供 { lang, setLang, t } */
export const I18nContext = createContext(null);
export const useI18n = () => useContext(I18nContext);
