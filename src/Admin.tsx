import CatalogImage, { mediaUrl } from './components/CatalogImage';
import type { Change } from '../server/history';
import { CheckCircle2, LogOut, Send, Undo2 } from 'lucide-react';
import AdminPreview, { tabs, type Tab } from './AdminPreview';
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { InkCard } from './components/InkFrame';
import { collectionNames, drawingNames, type Content } from './contentSchema';
import { CATALOG_ITEMS, productById } from './products';
import { drawings } from './content';
import logo from './assets/brand/logo-chiquitines-azul.svg';

const button = 'cursor-pointer rounded-full border border-brand-blue px-4 py-2 text-sm font-bold text-brand-blue hover:bg-brand-sky disabled:cursor-not-allowed disabled:opacity-40';
const primary = button + ' !bg-brand-blue !text-white';
const input = 'w-full rounded-xl border border-brand-blue-soft bg-white px-3 py-2 text-sm text-brand-text';

async function request<T>(path: string, method = 'GET', body?: object | File): Promise<T> {
  const headers = new Headers({ 'x-chiquitines-request': 'admin' });
  const file = body instanceof File;
  if (body) headers.set('Content-Type', file ? 'application/octet-stream' : 'application/json');
  const res = await fetch('/api/admin/' + path, { method, headers, body: !body ? undefined : file ? body : JSON.stringify(body) });
  if (res.status === 204) return undefined as T;
  const data = await res.json();
  if (!res.ok) throw Object.assign(new Error(data.error ?? 'No se pudo completar la acción.'), { status: res.status });
  return data;
}

function Field({ label, value, onChange, type = 'text', multiline = false }: {
  label: string; value: string; onChange: (value: string) => void; type?: string; multiline?: boolean;
}) {
  return <label className="block space-y-1 text-sm font-bold">
    <span>{label}</span>
    {multiline
      ? <textarea value={value} onChange={(e) => onChange(e.target.value)} rows={3} className={input} />
      : <input value={value} onChange={(e) => onChange(e.target.value)} type={type} className={input} />}
  </label>;
}

function Select({ label, value, onChange, options }: {
  label: string; value: string; onChange: (value: string) => void; options: [string, string][];
}) {
  return <label className="block space-y-1 text-sm font-bold">
    <span>{label}</span>
    <select className={input} value={value} onChange={(e) => onChange(e.target.value)}>
      {options.map(([id, name]) => <option key={id} value={id}>{name}</option>)}
    </select>
  </label>;
}

function List<T extends { id: string }>({ rows, update, create, render, confirm }: {
  rows: T[]; update: (rows: T[]) => void; create: () => T; render: (row: T, set: (row: T) => void) => ReactNode;
  confirm: (message: string, action: () => void) => void;
}) {
  const limit = 8;
  const [page, setPage] = useState(0);
  const pages = Math.max(1, Math.ceil(rows.length / limit));
  const current = Math.min(page, pages - 1);
  function move(index: number, delta: number) {
    const next = [...rows];
    [next[index], next[index + delta]] = [next[index + delta], next[index]];
    update(next);
    setPage(Math.floor((index + delta) / limit));
  }
  return <div className="space-y-4">
    <button className={button} onClick={() => { update([...rows, create()]); setPage(Math.floor(rows.length / limit)); }}>Agregar</button>
    {rows.slice(current * limit, (current + 1) * limit).map((row, offset) => {
      const index = current * limit + offset;
      return <article key={row.id} className="space-y-3 rounded-2xl border border-brand-blue-soft bg-white p-4">
        {render(row, (next) => update(rows.map((item) => item.id === row.id ? next : item)))}
        <div className="flex flex-wrap gap-2">
          <button className={button} disabled={!index} onClick={() => move(index, -1)}>Subir</button>
          <button className={button} disabled={index === rows.length - 1} onClick={() => move(index, 1)}>Bajar</button>
          <button className={button + ' !border-red-700 !bg-red-700 !text-white hover:!bg-red-800'} onClick={() => confirm('¿Quitar este elemento? Se aplicará al publicar.', () => update(rows.filter((item) => item.id !== row.id)))}>Quitar</button>
        </div>
      </article>;
    })}
    {!rows.length && <p>Sin elementos.</p>}
    {pages > 1 && <nav className="flex flex-wrap items-center gap-3" aria-label="Paginación">
      <button className={button} disabled={current === 0} onClick={() => setPage(current - 1)}>Anterior</button>
      <span>{current + 1} de {pages}</span>
      <button className={button} disabled={current >= pages - 1} onClick={() => setPage(current + 1)}>Siguiente</button>
    </nav>}
  </div>;
}

type Photo = Content['collections']['bebes'][number];
type Group = keyof typeof collectionNames;
type Brand = Content['brands']['secondary'][number];
type Draft = { content: Content; version: number };
type Confirmation = { message: string; action: () => void };

function PhotoEditor({ photo, update, upload, allowPlaceholder, selected, select }: {
  photo: Photo; update: (photo: Photo) => void; upload: (file: File, update: (src: string) => void) => Promise<void>; allowPlaceholder: boolean; selected: boolean; select: () => void;
}) {
  const [pending, setPending] = useState<File>();
  const [localUrl, setLocalUrl] = useState<string>();
  useEffect(() => {
    if (!pending) return;
    const url = URL.createObjectURL(pending);
    setLocalUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [pending]);
  const product = productById(photo.product);
  return <div onFocusCapture={select} className="flex flex-wrap items-start gap-4">
    {(pending || photo.src) && <div>
      <CatalogImage key={pending ? localUrl : photo.src} src={pending ? localUrl : mediaUrl(photo.src!, true)}
        alt="Foto de la ficha" frameClassName="h-28 w-28 rounded-xl" className="h-full w-full object-cover" />
      {pending && <p role="status" className="mt-1 text-xs font-bold">Cargando imagen…</p>}
    </div>}
    <div className="min-w-0 flex-1 space-y-3">
      <Select label="Producto" value={photo.product} onChange={(product) => update({ ...photo, product, brand: undefined, sizes: undefined })} options={CATALOG_ITEMS.map((item) => [item.id, item.name])} />
      {allowPlaceholder && <>
        <button type="button" className={button} aria-pressed={selected} onClick={select}>{selected ? 'En la vista previa' : 'Ver ficha'}</button>
        <Field label="Marca de la ficha" value={photo.brand ?? product.brand ?? ''} onChange={(brand) => update({ ...photo, brand })} />
        <Field label="Talles de la ficha (uno por línea)" multiline value={lines(photo.sizes ?? product.sizes)}
          onChange={(value) => update({ ...photo, sizes: value.split('\n') })} />
        <button type="button" className={button} disabled={photo.brand === undefined && photo.sizes === undefined}
          onClick={() => update({ ...photo, brand: undefined, sizes: undefined })}>Restablecer datos del producto</button>
      </>}
      <label className="block space-y-1 text-sm font-bold">
        <span>{photo.src ? 'Reemplazar foto' : 'Elegir foto'}</span>
        <input className={input} type="file" accept=".jpg,.jpeg,.png,.webp,.heic,.heif" onChange={(e) => {
          const file = e.target.files?.[0];
          e.target.value = '';
          if (file) {
            setPending(file);
            void upload(file, (src) => update({ ...photo, src })).finally(() => {
              setPending(undefined);
              setLocalUrl(undefined);
            });
          }
        }} />
      </label>
      {allowPlaceholder && photo.src && <button className={button} onClick={() => update({ ...photo, src: undefined })}>Dejar ficha sin foto</button>}
    </div>
  </div>;
}

const brandFields = { name: 'Nombre', badge: 'Etiqueta', style: 'Estilo', description: 'Descripción', sizes: 'Talles' };
function BrandEditor({ row, set }: { row: Brand; set: (row: Brand) => void }) {
  return <div className="space-y-3">
    {Object.entries(brandFields).map(([key, label]) => {
      const field = key as keyof typeof brandFields;
      return <Field key={key} label={label} value={row[field]} multiline={field === 'description'} onChange={(value) => set({ ...row, [field]: value })} />;
    })}
    <div className="flex items-end gap-3">
      <img src={drawings[row.drawing]} alt="" className="h-14 w-14 object-contain" />
      <Select label="Ilustración" value={row.drawing} options={Object.entries(drawingNames)} onChange={(drawing) => set({ ...row, drawing: drawing as Brand['drawing'] })} />
    </div>
  </div>;
}

const hourFields = {
  days: 'Días abiertos', display: 'Horario visible', closedDays: 'Días cerrados', closedDisplay: 'Texto de cierre',
  opens: 'Hora de apertura', closes: 'Hora de cierre', footer: 'Horario en el footer', comfort: 'Información del local',
};
const addressFields = { title: 'Dirección', subtitle: 'Galería y ciudad', footer: 'Dirección en el footer', clipboard: 'Texto para copiar', map: 'Enlace del mapa' };
const lines = (value: string[]) => value.join('\n');

export default function Admin() {
  const [mode, setMode] = useState<'loading' | 'login' | 'password' | 'editor'>('loading');
  const [saved, setSaved] = useState<Draft>();
  const [draft, setDraft] = useState<Content>();
  const [tab, setTab] = useState<Tab>(tabs[0]);
  const [photoId, setPhotoId] = useState('');
  const [group, setGroup] = useState<Group>('bebes');
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [busy, setBusy] = useState(false);
  const [confirmation, setConfirmation] = useState<Confirmation>();
  const dialog = useRef<HTMLDialogElement>(null);
  const changed = Boolean(saved && draft && JSON.stringify(saved.content) !== JSON.stringify(draft));

  const [history, setHistory] = useState<{ version: number; recorded: string; kind: string }[]>();
  const [moreHistory, setMoreHistory] = useState(false);
  const [revision, setRevision] = useState<{ version: number; changes: Change[] }>();

  function openHistory(before?: number) {
    void run(async () => {
      const page = await request<{ rows: NonNullable<typeof history>; more: boolean }>(
        'history' + (before ? '?before=' + before : ''));
      setHistory((previous) => before ? [...(previous ?? []), ...page.rows] : page.rows);
      setMoreHistory(page.more);
      if (!before) setRevision(undefined);
    });
  }

  function inspectRevision(version: number) {
    void run(async () => {
      const { changes } = await request<{ changes: Change[] }>('history/' + version);
      setRevision({ version, changes });
    });
  }

  function restore(version: number, change?: number) {
    if (!saved || changed) return;
    confirm(change === undefined ? '¿Restaurar el contenido anterior a esta versión?' : '¿Deshacer este cambio?', () => {
      void run(async () => {
        const data = await request<Draft>('history/' + version, 'POST', { version: saved.version, change });
        setSaved(data);
        setDraft(data.content);
        const page = await request<{ rows: NonNullable<typeof history>; more: boolean }>('history');
        setHistory(page.rows);
        setMoreHistory(page.more);
        setRevision(undefined);
        setNotice('Restauración registrada en el historial.');
      });
    });
  }

  async function load() {
    const data = await request<Draft>('content');
    setSaved(data);
    setDraft(data.content);
    setMode('editor');
  }
  useEffect(() => {
    request<{ changePassword: boolean }>('session')
      .then((session) => session.changePassword ? setMode('password') : load())
      .catch((failure) => {
        setMode('login');
        if (failure.status !== 401) setError(failure.message);
      });
  }, []);
  useEffect(() => {
    if (confirmation && !dialog.current?.open) dialog.current?.showModal();
    if (!confirmation && dialog.current?.open) dialog.current.close();
  }, [confirmation]);
  useEffect(() => {
    if (!changed) return;
    const prevent = (event: BeforeUnloadEvent) => { event.preventDefault(); };
    window.addEventListener('beforeunload', prevent);
    return () => window.removeEventListener('beforeunload', prevent);
  }, [changed]);

  async function run(action: () => Promise<void>, expires = true) {
    setBusy(true);
    setError('');
    setNotice('');
    try { await action(); } catch (failure) {
      const problem = failure as Error & { status?: number };
      setError(problem.message);
      if (problem.status === 401 && expires) setMode('login');
    } finally { setBusy(false); }
  }

  function auth(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const fields = Object.fromEntries(new FormData(event.currentTarget));
    void run(async () => {
      const session = await request<{ changePassword: boolean }>(mode === 'login' ? 'login' : 'password', 'POST', fields);
      if (session.changePassword) setMode('password');
      else await load();
    }, false);
  }

  const confirm = (message: string, action: () => void) => setConfirmation({ message, action });
  const update = <K extends keyof Content>(key: K, value: Content[K]) => setDraft((previous) => previous && ({ ...previous, [key]: value }));
  const upload = (file: File, assign: (src: string) => void) => run(async () => {
    if (file.size > 12 * 1024 * 1024) throw new Error('La foto supera los 12 MB.');
    const result = await request<{ src: string }>('photos', 'POST', file);
    assign(result.src);
    setNotice('Foto preparada. Publicá para que aparezca en la web.');
  });

  function renderSection(content: Content) {
    const { arrivals, collections, brands, official, hours, address } = content;
    const photoList = (rows: Photo[], set: (rows: Photo[]) => void, placeholders: boolean) =>
      <List key={tab + group} rows={rows} update={set} confirm={confirm}
        create={() => ({ id: crypto.randomUUID(), product: ({ bebes: '1', ajuar: '1', urbana: '4', calzado: '8', accesorios: '10' })[group] })}
        render={(photo, setPhoto) => <PhotoEditor photo={photo} update={setPhoto} upload={upload} allowPlaceholder={placeholders}
          select={() => placeholders && setPhotoId(photo.id)} selected={(rows.find((row) => row.id === photoId) ?? rows[0])?.id === photo.id} />} />;
    switch (tab) {
      case 'Nuevos ingresos':
        return photoList(arrivals, (rows) => update('arrivals', rows as Content['arrivals']), false);
      case 'Colecciones':
        return <>
          <Select label="Colección" value={group} onChange={(value) => setGroup(value as Group)} options={Object.entries(collectionNames)} />
          {photoList(collections[group], (rows) => update('collections', { ...collections, [group]: rows }), true)}
        </>;
      case 'Selección de marcas':
        return <>
          <Field label="Título destacado" value={brands.title} onChange={(title) => update('brands', { ...brands, title })} />
          <Field label="Etiqueta destacada" value={brands.badge} onChange={(badge) => update('brands', { ...brands, badge })} />
          <Field label="Descripción destacada" multiline value={brands.description} onChange={(description) => update('brands', { ...brands, description })} />
          <Field label="Distintivos (uno por línea)" multiline value={lines(brands.chips)} onChange={(value) => update('brands', { ...brands, chips: value.split('\n') })} />
          {(['exclusive', 'secondary'] as const).map((key) => <section className="space-y-3" key={key}>
            <h3 className="font-brand text-2xl">{key === 'exclusive' ? 'Exclusivas del local' : 'Marcas secundarias'}</h3>
            <List<Brand> rows={brands[key]} update={(rows) => {
              const remaining = new Set(rows.map((row) => row.id));
              const removed = new Map(brands[key].filter((row) => !remaining.has(row.id)).map((row) => [row.id, row.name]));
              setDraft((previous) => previous && ({
                ...previous, brands: { ...previous.brands, [key]: rows },
                official: previous.official.map((row) => removed.has(row.brandId) ? { ...row, name: removed.get(row.brandId)!, brandId: '' } : row),
              }));
            }} create={() => ({ id: crypto.randomUUID(), name: '', badge: '', style: '', description: '', sizes: '', drawing: 'mariposa' })}
              confirm={confirm} render={(row, set) => <BrandEditor row={row} set={set} />} />
          </section>)}
        </>;
      case 'Marcas oficiales':
        return <List rows={official} update={(rows) => update('official', rows)} confirm={confirm}
          create={() => ({ id: crypto.randomUUID(), brandId: '', featured: false, name: 'Nueva marca' })}
          render={(row, set) => <div className="space-y-3">
            <Select label="Origen del nombre" value={row.brandId} onChange={(brandId) => set({ ...row, brandId })}
              options={[[ '', 'Editar por separado' ], ...[...brands.exclusive, ...brands.secondary].map((brand): [string, string] => [brand.id, brand.name || 'Marca sin nombre'])]} />
            {!row.brandId && <Field label="Nombre en el footer" value={row.name} onChange={(name) => set({ ...row, name })} />}
            <label className="flex gap-2"><input type="checkbox" checked={row.featured} onChange={(e) => set({ ...row, featured: e.target.checked })} /> Destacar como exclusiva</label>
          </div>} />;
      case 'Horarios':
        return <>
          {Object.entries(hourFields).map(([key, label]) => {
            const field = key as keyof typeof hourFields;
            return <Field key={key} label={label} value={hours[field]} type={field === 'opens' || field === 'closes' ? 'time' : 'text'}
              onChange={(value) => update('hours', { ...hours, [field]: value })} />;
          })}
          <fieldset className="flex flex-wrap gap-3">
            <legend className="mb-2 font-bold">Días de apertura para el indicador en vivo</legend>
            {['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'].map((day, i) =>
              <label key={day} className="flex gap-1.5"><input type="checkbox" checked={hours.weekdays.includes(i)}
                onChange={(e) => update('hours', { ...hours, weekdays: e.target.checked ? [...hours.weekdays, i] : hours.weekdays.filter((value) => value !== i) })} />{day}</label>)}
          </fieldset>
          <Field label="Feriados y cierres (AAAA-MM-DD, uno por línea)" value={lines(hours.holidays)} multiline
            onChange={(value) => update('hours', { ...hours, holidays: value.split('\n') })} />
        </>;
      case 'Dirección':
        return <>
          {Object.entries(addressFields).map(([key, label]) => {
            const field = key as keyof typeof addressFields;
            return <Field key={key} label={label} value={address[field]} onChange={(value) => update('address', { ...address, [field]: value })} />;
          })}
          <Field label="Cómo llegar (un paso por línea)" multiline value={lines(address.steps)} onChange={(value) => update('address', { ...address, steps: value.split('\n') })} />
        </>;
    }
  }

  function publish() {
    if (!draft || !saved) return;
    const clean = (items: string[]) => items.map((item) => item.trim()).filter(Boolean);
    const content = {
      ...draft,
      collections: Object.fromEntries(Object.entries(draft.collections).map(([key, rows]) => [key, rows.map((photo) => {
        const sizes = clean(photo.sizes ?? []);
        return { ...photo, sizes: sizes.length ? sizes : undefined };
      })])) as Content['collections'],
      brands: { ...draft.brands, chips: clean(draft.brands.chips) },
      address: { ...draft.address, steps: clean(draft.address.steps) },
      hours: { ...draft.hours, holidays: clean(draft.hours.holidays) },
    };
    void run(async () => {
      const data = await request<Draft>('content', 'PUT', { content, version: saved.version });
      setSaved(data);
      setDraft(data.content);
      setNotice('Cambios publicados.');
    });
  }

  const logout = () => void run(async () => {
    await request('logout', 'POST');
    setHistory(undefined);
    setRevision(undefined);
    setSaved(undefined);
    setDraft(undefined);
    setMode('login');
  });

  return <main className="min-h-screen bg-brand-bg px-4 py-6 text-brand-blue">
    <div className="mx-auto max-w-[1500px] space-y-4">
      <header className="flex flex-wrap items-center justify-between gap-3 rounded-3xl bg-brand-blue px-5 py-4 text-white">
        <div className="flex flex-wrap items-center gap-4"><img src={logo} alt="Chiquitines" className="h-14 w-auto" /><h1 className="font-brand text-3xl">Administración</h1></div>
        <div className="flex items-center gap-4">
          <a href="/" className="text-sm font-bold underline">Ver la web</a>
          {mode === 'editor' && <button type="button" disabled={busy} className="inline-flex items-center gap-2 rounded-full border border-white/70 px-4 py-2 text-sm font-bold hover:bg-white/20"
            onClick={() => changed ? confirm('¿Cerrar sesión y descartar los cambios pendientes?', logout) : logout()}>
            <LogOut size={16} aria-hidden="true" />Cerrar sesión
          </button>}
        </div>
      </header>
      {error && <p role="alert" className="rounded-xl bg-red-100 p-3 text-sm font-bold text-red-900">{error}</p>}
      {notice && <p role="status" className="rounded-xl bg-brand-sky p-3 text-sm font-bold">{notice}</p>}
      {mode === 'loading' && <p role="status">Cargando…</p>}
      {(mode === 'login' || mode === 'password') && <InkCard seed={6} className="mx-auto w-full max-w-md">
        <form key={mode} onSubmit={auth} className="space-y-4 bg-white p-6">
          <h2 className="font-brand text-2xl">{mode === 'login' ? 'Ingresá al panel' : 'Cambiá la contraseña inicial'}</h2>
          {mode === 'login' && <label className="block text-sm font-bold">Usuario<input className={input} name="username" autoComplete="username" required maxLength={40} /></label>}
          <label className="block text-sm font-bold">{mode === 'login' ? 'Contraseña' : 'Contraseña actual'}
            <input className={input} name={mode === 'login' ? 'password' : 'current'} type="password" autoComplete="current-password" maxLength={128} required />
          </label>
          {mode === 'password' && <label className="block text-sm font-bold">Nueva contraseña (mínimo 12 caracteres)
            <input className={input} name="password" type="password" autoComplete="new-password" minLength={12} maxLength={128} required />
          </label>}
          <button className={primary} disabled={busy}>{mode === 'login' ? 'Ingresar' : 'Cambiar contraseña'}</button>
          {mode === 'password' && <button type="button" className={button} disabled={busy} onClick={logout}>Cerrar sesión</button>}
        </form>
      </InkCard>}
      {mode === 'editor' && draft && <fieldset disabled={busy} className="min-w-0 space-y-4">
        <nav aria-label="Secciones del panel" className="flex flex-wrap gap-2">
          <button type="button" className={history ? primary : button} aria-pressed={Boolean(history)} onClick={() => openHistory()}>Historial de cambios</button>
          {tabs.map((item) => <button key={item} className={!history && item === tab ? primary : button} aria-pressed={!history && item === tab} onClick={() => { setHistory(undefined); setTab(item); }}>{item}</button>)}
        </nav>
        <div className="sticky top-2 z-30 flex flex-wrap items-center justify-between gap-3 rounded-2xl border-2 border-brand-blue bg-white p-3 shadow-md">
          <div role="status" className="flex items-center gap-2 text-sm font-extrabold">
            {changed ? <span aria-hidden="true" className="h-3 w-3 rounded-full bg-amber-500" /> : <CheckCircle2 size={20} aria-hidden="true" />}
            {busy ? 'Procesando…' : changed ? 'Cambios sin publicar' : 'Todo publicado'}
          </div>
          <div className="flex flex-wrap gap-2">
            <button className={button + ' inline-flex min-h-11 items-center gap-2'} disabled={!changed}
              onClick={() => confirm('¿Deshacer todos los cambios pendientes?', () => setDraft(saved?.content))}><Undo2 size={17} aria-hidden="true" />Deshacer cambios</button>
            <button className={primary + ' inline-flex min-h-11 items-center gap-2 px-6 shadow-sm'} disabled={!changed}
              onClick={() => confirm('¿Publicar los cambios en la web?', publish)}><Send size={17} aria-hidden="true" />Publicar cambios</button>
          </div>
        </div>
        {history ? <section className="space-y-4 rounded-3xl border border-brand-blue-soft bg-white p-5">
          <h2 className="font-brand text-3xl">Historial de cambios</h2>
          {changed && <p>Publicá o deshacé el borrador para poder restaurar cambios del historial.</p>}
          {history.length === 0 && <p>Todavía no hay cambios registrados.</p>}
          <ul className="space-y-2">
            {history.map((row) => <li key={row.version} className="flex flex-wrap items-center gap-3 rounded-2xl border border-brand-blue-soft p-3">
              <span className="grow font-bold">{row.kind} · v{row.version} · {new Date(row.recorded).toLocaleString('es-AR', { timeZone: 'America/Argentina/Buenos_Aires' })}</span>
              <button type="button" className={button} onClick={() => inspectRevision(row.version)}>Ver cambios</button>
              <button type="button" className={button} disabled={changed} onClick={() => restore(row.version)}>Restaurar versión anterior</button>
              {revision?.version === row.version && <ol className="mt-2 w-full space-y-3">
                {revision.changes.map((change, i) => <li key={i} className="space-y-2 rounded-xl bg-brand-sky p-3">
                  <p className="font-bold">{change.path.map((key) => typeof key === 'number' ? 'Ficha ' + (key + 1) : key).join(' › ')}</p>
                  <p className="break-words text-sm">Antes · {JSON.stringify(change.before) ?? 'Vacío'}</p>
                  <p className="break-words text-sm">Después · {JSON.stringify(change.after) ?? 'Vacío'}</p>
                  <button type="button" className={button} disabled={changed} onClick={() => restore(row.version, i)}>Deshacer este cambio</button>
                </li>)}
              </ol>}
            </li>)}
          </ul>
          {moreHistory && <button type="button" className={button} onClick={() => openHistory(history.at(-1)?.version)}>Ver cambios anteriores</button>}
        </section> :         <div className="grid items-start gap-4 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
          <div className="min-w-0 space-y-4 rounded-3xl border border-brand-blue-soft bg-white/70 p-4 sm:p-6">
            <h2 className="font-brand text-3xl">{tab}</h2>
            {renderSection(draft)}
          </div>
          <AdminPreview draft={draft} tab={tab} group={group} photoId={photoId} />
        </div>}
      </fieldset>}
      <dialog ref={dialog} onCancel={() => setConfirmation(undefined)} aria-labelledby="confirm-title"
        className="m-auto max-w-sm rounded-3xl border border-brand-blue-soft bg-white p-6 text-brand-blue shadow-lg backdrop:bg-black/40">
        <h2 id="confirm-title" className="mb-4 font-brand text-2xl">{confirmation?.message}</h2>
        <div className="flex flex-wrap gap-2">
          <button className={button} autoFocus onClick={() => setConfirmation(undefined)}>Cancelar</button>
          <button className={primary} onClick={() => { setConfirmation(undefined); confirmation?.action(); }}>Confirmar</button>
        </div>
      </dialog>
    </div>
  </main>;
}
