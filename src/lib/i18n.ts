export type Lang = 'en' | 'ar';

/** Base path for each language: English at "/", Arabic at "/ar". */
export const base = (lang: Lang) => (lang === 'ar' ? '/ar' : '');

/** Build an internal link for the current language, e.g. href('ar', '/partners#msd') -> '/ar/partners#msd'. */
export const href = (lang: Lang, path: string) => {
  const b = base(lang);
  if (path.startsWith('#')) return `${b || '/'}${path}`;
  if (path === '/') return b || '/';
  return `${b}${path}`;
};

/** Same page in the other language (used by the language toggle). */
export const switchPath = (pathname: string, to: Lang) => {
  const stripped = pathname.replace(/^\/ar(?=\/|$)/, '') || '/';
  return to === 'ar' ? (stripped === '/' ? '/ar' : `/ar${stripped}`) : stripped;
};
