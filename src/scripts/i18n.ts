import { META, SITE, type Lang } from '../data/content';

function getCurrentLang(): Lang {
  const attr = document.documentElement.getAttribute('data-lang');
  return attr === 'es' ? 'es' : 'en';
}

function applyLang(lang: Lang, persist: boolean): void {
  const html = document.documentElement;
  html.setAttribute('data-lang', lang);
  html.setAttribute('lang', lang);

  document.title = META.title[lang];

  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) {
    metaDesc.setAttribute('content', META.description[lang]);
  }

  // Sync direct CV PDF download links to active language
  const cvConfig = SITE.cv[lang];
  document.querySelectorAll<HTMLAnchorElement>('[data-cv-link]').forEach((link) => {
    link.setAttribute('href', cvConfig.href);
    link.setAttribute('download', cvConfig.filename);
  });

  // Update aria-pressed state for accessibility
  document.querySelectorAll<HTMLButtonElement>('[data-set-lang]').forEach((btn) => {
    const isTarget = btn.getAttribute('data-set-lang') === lang;
    btn.setAttribute('aria-pressed', String(isTarget));
  });

  if (persist) {
    try {
      localStorage.setItem('lang', lang);
    } catch {
      // Ignore storage errors (private mode / strict policies)
    }
  }
}

export function initI18n(): void {
  applyLang(getCurrentLang(), false);

  document.querySelectorAll<HTMLButtonElement>('[data-set-lang]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const next = btn.getAttribute('data-set-lang');
      if (next === 'en' || next === 'es') {
        applyLang(next, true);
      }
    });
  });
}
