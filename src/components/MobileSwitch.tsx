import React, { useSyncExternalStore } from 'react';

const QUERY = '(min-width: 1024px)';
const subscribe = (onChange: () => void) => {
  const media = window.matchMedia(QUERY);
  media.addEventListener('change', onChange);
  return () => media.removeEventListener('change', onChange);
};

/** Escritorio desde 1024 px, el mismo corte que usan los estilos. */
export const useDesktop = () => useSyncExternalStore(subscribe, () => window.matchMedia(QUERY).matches) as boolean;
