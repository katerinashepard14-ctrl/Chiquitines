import { useState, type ImgHTMLAttributes } from 'react';
import MARIPOSA from '../assets/illustrations/mariposa.svg';

export function mediaUrl(src: string, small = false) {
  return /^\/media\/[a-f0-9]{64}$/.test(src) ? src + (small ? '/360.webp' : '.webp') : src;
}

export function mediaSrcSet(src?: string) {
  if (!src || mediaUrl(src) === src) return undefined;
  return mediaUrl(src, true) + ' 360w, ' + mediaUrl(src) + ' 800w';
}

export function PhotoPlaceholder({ loading = false }: { loading?: boolean }) {
  return <span className="flex h-full w-full flex-col items-center justify-center gap-2 bg-brand-sky p-2">
    <img src={MARIPOSA} alt="" className={'max-h-[65%] w-3/5 max-w-[150px] object-contain ' + (loading ? 'motion-safe:animate-pulse' : '')} />
    <span className="text-center text-[10px] font-bold uppercase tracking-wider text-brand-blue">{loading ? 'Cargando imagen' : 'Foto próximamente'}</span>
  </span>;
}

export default function CatalogImage({ src, frameClassName, className, ...props }: ImgHTMLAttributes<HTMLImageElement> & { frameClassName: string }) {
  const [loaded, setLoaded] = useState<string>();
  const [failed, setFailed] = useState<string>();
  return <span className={'relative block overflow-hidden ' + frameClassName}>
    {(!src || loaded !== src) && <span className="absolute inset-0"><PhotoPlaceholder loading={Boolean(src && failed !== src)} /></span>}
    {src && <img {...props} src={src} hidden={failed === src} onLoad={() => setLoaded(src)}
      onError={() => setFailed(src)} className={className + (loaded === src ? '' : ' opacity-0')} />}
  </span>;
}
