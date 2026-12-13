import copyJa from './ja.js?v=20261213pair';
import * as barcelonaJa from '../data/barcelona.js?v=20261213pair';
import * as japanJa from '../data/japan.js?v=20261213pair';
import * as worldJa from '../data/world-tactics.js?v=20261213pair';
import {people} from '../data/people.js?v=20261213pair';

const editions = new Map([
  ['ja', { locale: 'ja', copy: copyJa, graph: {types:barcelonaJa.types,nodes:[...barcelonaJa.nodes,...japanJa.nodes,...worldJa.nodes],edges:[...barcelonaJa.edges,...japanJa.edges,...worldJa.edges],people} }],
]);

export function selectEdition(language) {
  const baseLanguage = String(language || '').toLowerCase().split('-')[0];
  return editions.get(baseLanguage) ?? editions.get('ja');
}

export function normalizeSearch(text, locale) {
  const normalized = String(text ?? '').normalize('NFKC').toLocaleLowerCase(locale);
  return locale === 'ja'
    ? normalized.replace(/[\u30a1-\u30f6]/g, c => String.fromCharCode(c.charCodeAt(0) - 0x60))
    : normalized;
}
