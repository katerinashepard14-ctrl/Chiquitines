import { useEffect } from 'react';

// Resolución de escritorio de referencia: ancho de página y alto libre bajo la barra.
const REF_WIDTH = 1885;
const REF_HEIGHT = 820;

const visualHeight = (el: Element | null) => (el ? el.getBoundingClientRect().height : 0);

/**
 * Cada sección ocupa exactamente la pantalla. En escritorio el diseño de referencia se
 * escala entero (mismo orden y proporciones) y, si en alguna resolución no entra, se reduce.
 *   data-fit="screen"  el contenido debe entrar en una pantalla
 *   data-fit="scale"   solo toma la escala general (catálogo de varias pantallas)
 */
export function useFitScreens() {
  useEffect(() => {
    let timer = 0;

    const fit = () => {
      const root = document.documentElement;
      const width = root.clientWidth;
      const nav = document.querySelector('header > div')?.parentElement?.offsetHeight ?? 80;
      const screen = window.innerHeight - nav;
      const desktop = window.innerWidth >= 1024; // igual que el corte "lg" de los estilos
      // Con un piso para que la letra no quede ilegible en las pantallas de escritorio más chicas.
      const base = desktop ? Math.max(0.68, Math.min(width / REF_WIDTH, screen / REF_HEIGHT)) : 1;
      root.style.setProperty('--nav', `${nav}px`);

      const fitOne = (el: HTMLElement) => {
        el.style.zoom = String(base);
        if (el.dataset.fit === 'scale') {
          el.style.setProperty('--screen', `${screen / base}px`);
          el.style.setProperty('--head', `${visualHeight(el.querySelector('[data-head]')) / base}px`);
          el.style.setProperty('--tail', `${visualHeight(el.querySelector('[data-tail]')) / base}px`);
          return;
        }
        const box = el.closest('[data-screen]') as HTMLElement | null;
        if (!box) return;
        const style = getComputedStyle(box);
        let free = screen - parseFloat(style.paddingTop) - parseFloat(style.paddingBottom);
        // En escritorio el contacto comparte la última pantalla con el pie.
        if (desktop && box.dataset.screen === 'with-footer') free -= visualHeight(document.querySelector('footer'));
        let zoom = base;
        for (let i = 0; i < 6; i++) {
          const height = visualHeight(el);
          if (height <= free + 0.5) break;
          zoom *= Math.max(0.6, free / height);
          el.style.zoom = String(zoom);
        }
      };

      const footer = document.querySelector('footer [data-fit]') as HTMLElement | null;
      if (footer) {
        footer.dataset.fit = desktop ? 'scale' : 'screen';
        fitOne(footer);
      }
      root.style.setProperty('--footer', `${desktop ? visualHeight(document.querySelector('footer')) : 0}px`);
      document.querySelectorAll<HTMLElement>('[data-fit]').forEach((el) => el !== footer && fitOne(el));
    };

    const schedule = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(fit, 30);
    };

    const sizes = new ResizeObserver(schedule);
    document.querySelectorAll('[data-fit]').forEach((el) => sizes.observe(el));
    window.addEventListener('resize', schedule);
    document.fonts?.ready.then(schedule);
    schedule();

    return () => {
      window.clearTimeout(timer);
      sizes.disconnect();
      window.removeEventListener('resize', schedule);
    };
  }, []);
}
