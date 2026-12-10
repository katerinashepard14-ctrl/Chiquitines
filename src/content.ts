import { createContext, useContext } from 'react';
import type { Content } from './contentSchema';

const assets = import.meta.glob<string>('./assets/illustrations/*.svg', { eager: true, query: '?url', import: 'default' });
export const drawings = Object.fromEntries(Object.entries(assets).map(([path, url]) => [path.split('/').pop()!.slice(0, -4), url]));
export const ContentContext = createContext<Content | null>(null);
export function useContent() {
  const content = useContext(ContentContext);
  if (!content) throw new Error('Falta el contenido de Chiquitines.');
  return content;
}
