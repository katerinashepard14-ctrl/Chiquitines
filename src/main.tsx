import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import { ContentContext } from './content';
import type { Content } from './contentSchema';
import './index.css';

const root = createRoot(document.getElementById('root')!);

async function start() {
  const embedded = document.getElementById('site-content')?.textContent;
  const content = embedded ? JSON.parse(embedded) as Content : await fetch('/api/content').then((res) => {
    if (!res.ok) throw new Error('No se pudo cargar la web.');
    return res.json() as Promise<Content>;
  });
  root.render(<StrictMode><ContentContext.Provider value={content}><App /></ContentContext.Provider></StrictMode>);
}

void start().catch((error) => {
  console.error(error);
  root.render(<p role="alert">No pudimos cargar Chiquitines. Probá recargando la página.</p>);
});
