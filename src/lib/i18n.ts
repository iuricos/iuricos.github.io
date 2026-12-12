export const LANGS = ['pt', 'en', 'fr'] as const;
export type Lang = (typeof LANGS)[number];
export type T<V = string> = Partial<Record<Lang, V>>;

/** getStaticPaths para páginas em [...lang]: "/" (pt), "/en", "/fr". */
export const langPaths = () =>
  LANGS.map((l) => ({ params: { lang: l === 'pt' ? undefined : l }, props: { lang: l } }));

export const toLang = (p?: string): Lang => ((LANGS as readonly string[]).includes(p ?? '') ? (p as Lang) : 'pt');

/** Escolhe o texto no idioma pedido; se faltar, usa pt e depois en. */
export function tr<V>(o: T<V> | V, lang: Lang): V {
  if (o && typeof o === 'object' && !Array.isArray(o) && Object.keys(o).length === 0) return '' as V;
  if (o && typeof o === 'object' && !Array.isArray(o) && ('pt' in o || 'en' in o || 'fr' in o)) {
    const r = o as T<V>;
    return (r[lang] ?? r.pt ?? r.en ?? r.fr) as V;
  }
  return o as V;
}

/** Monta um link interno respeitando o idioma e o BASE_PATH do GitHub Pages. */
export function href(lang: Lang, path = ''): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const prefix = lang === 'pt' ? '' : `/${lang}`;
  const clean = path.replace(/^\/+/, '');
  const url = `${base}${prefix}/${clean}`.replace(/\/{2,}/g, '/');
  return url;
}

/** Arquivo estático em public/ (respeita o BASE_PATH). */
export const asset = (path: string) =>
  `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${path.replace(/^\/+/, '')}`;

const MESES: Record<Lang, string[]> = {
  pt: ['jan.', 'fev.', 'mar.', 'abr.', 'mai.', 'jun.', 'jul.', 'ago.', 'set.', 'out.', 'nov.', 'dez.'],
  en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  fr: ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'],
};
export const fmtDate = (d: Date, lang: Lang) =>
  `${d.getUTCDate()} ${MESES[lang][d.getUTCMonth()]} ${d.getUTCFullYear()}`;
