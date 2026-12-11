import { Injectable, signal } from '@angular/core';
import { EN } from './en';
import { ES } from './es';

export type Lang = 'en' | 'es';

const DICTS: Record<Lang, Record<string, string>> = { en: EN, es: ES };

@Injectable({ providedIn: 'root' })
export class I18nService {
  lang = signal<Lang>(this.initialLang());

  constructor() {
    document.documentElement.lang = this.lang();
  }

  private initialLang(): Lang {
    try {
      const saved = localStorage.getItem('lang');
      if (saved === 'en' || saved === 'es') return saved;
    } catch { /* storage unavailable */ }
    return navigator.language?.toLowerCase().startsWith('es') ? 'es' : 'en';
  }

  setLang(lang: Lang): void {
    this.lang.set(lang);
    document.documentElement.lang = lang;
    try { localStorage.setItem('lang', lang); } catch { /* ignore */ }
  }

  /** Translate a key. Falls back to English, then to the key itself. */
  t(key: string, params?: Record<string, string | number>): string {
    let text = DICTS[this.lang()][key] ?? DICTS['en'][key] ?? key;
    if (params) {
      for (const [name, value] of Object.entries(params)) {
        text = text.split(`{${name}}`).join(String(value));
      }
    }
    return text;
  }
}
