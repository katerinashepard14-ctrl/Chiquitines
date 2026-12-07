import AJUAR from '../FotosSilvia/Ajuar/WhatsApp Image 2026-06-19 at 15.04.55.jpeg';
import VESTIDO from '../FotosSilvia/Ropa_Urbana/WhatsApp Image 2026-06-19 at 15.19.26.jpeg';
import NO_CAMINANTE from '../FotosSilvia/Zapatos/WhatsApp Image 2026-06-19 at 15.23.38.jpeg';
import GUILLERMINA from '../FotosSilvia/Zapatos/WhatsApp Image 2026-06-19 at 15.25.38.jpeg';

/**
 * Nuevos ingresos: única lista a editar.
 * La clave es el id del producto del catálogo y el valor, la foto que se muestra.
 * Cada producto de esta lista lleva además el sello "New" en Colecciones.
 */
export const NEW_ARRIVALS: Record<string, string> = {
  '1': AJUAR,
  '4': VESTIDO,
  '8': NO_CAMINANTE,
  '9': GUILLERMINA,
};
