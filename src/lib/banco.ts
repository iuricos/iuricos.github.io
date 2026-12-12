// Acesso ao banco de experiências exportado por `npm run sync`
// (src/data/banco.json, já sem dados sensíveis).
import banco from '../data/banco.json';
import type { Lang } from './i18n';

export type Item = Record<string, any> & { id: string; secao: string };

export const perfil = banco.perfil as Record<string, any>;
export const itens = banco.itens as Item[];
const secoes = banco.secoes as Record<string, Record<string, string>>;

export function item(id: string): Item {
  const i = itens.find((x) => x.id === id);
  if (!i) throw new Error(`Item "${id}" não existe no banco (rode npm run sync?)`);
  return i;
}

export const porSecao = (secao: string) => itens.filter((i) => i.secao === secao);

/** Campo no idioma pedido, com recuo para en/pt/fr e depois o campo sem idioma. */
export function campo(i: Record<string, any>, nome: string, lang: Lang): string {
  for (const l of [lang, 'en', 'pt', 'fr']) {
    const v = i[`${nome}_${l}`];
    if (v) return v;
  }
  return i[nome] ?? '';
}

export const tituloSecao = (secao: string, lang: Lang) => campo(secoes[secao], 'titulo', lang);

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** Texto do banco -> HTML seguro (escapa e converte **negrito**). */
export const rich = (s: string) => esc(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');

/** Divide um texto longo (detalhes_*) em parágrafos. */
export const paragrafos = (s: string) =>
  s.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);
