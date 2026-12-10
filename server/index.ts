import { changes, reverseChange, saveRevision } from './history.ts';
import express, { type Request, type Response, type NextFunction } from 'express';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import { createHash, randomBytes, scrypt, timingSafeEqual } from 'node:crypto';
import { promisify } from 'node:util';
import { mkdir, readFile } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { contentSchema } from '../src/contentSchema.ts';
import { seed, storePhoto } from './seed.ts';

const origin = new URL(process.env.PUBLIC_ORIGIN ?? 'http://localhost:3000').origin;
const secure = origin.startsWith('https:');
const cookieName = secure ? '__Host-chiquitines' : 'chiquitines';
const data = resolve(process.env.DATA_DIR ?? 'data');
const port = Number(process.env.PORT ?? 3000);
const ttl = 8 * 60 * 60 * 1000;
const derive = promisify(scrypt);
const digest = (value: string) => createHash('sha256').update(value).digest('hex');
const cookieOptions = { httpOnly: true, secure, sameSite: 'strict' as const, path: '/' };

async function passwordHash(password: string) {
  const salt = randomBytes(16).toString('hex');
  const key = await derive(password, salt, 64) as Buffer;
  return salt + ':' + key.toString('hex');
}

async function matches(password: string, stored: string) {
  const [salt, hash] = stored.split(':');
  return timingSafeEqual(Buffer.from(hash, 'hex'), await derive(password, salt, 64) as Buffer);
}

await mkdir(data, { recursive: true, mode: 0o700 });
const db = new DatabaseSync(join(data, 'chiquitines.sqlite'));
db.exec(`
  PRAGMA journal_mode = WAL;
  PRAGMA busy_timeout = 5000;
  CREATE TABLE IF NOT EXISTS photos (hash TEXT PRIMARY KEY, full BLOB NOT NULL, small BLOB NOT NULL);
  CREATE TABLE IF NOT EXISTS content (id INTEGER PRIMARY KEY CHECK (id = 1), body TEXT NOT NULL, version INTEGER NOT NULL DEFAULT 1);
  CREATE TABLE IF NOT EXISTS seed_content (id INTEGER PRIMARY KEY CHECK (id = 1), body TEXT NOT NULL);
  CREATE TABLE IF NOT EXISTS revisions (version INTEGER PRIMARY KEY, recorded TEXT NOT NULL, kind TEXT NOT NULL, before TEXT NOT NULL, after TEXT NOT NULL);
  CREATE TABLE IF NOT EXISTS accounts (id INTEGER PRIMARY KEY CHECK (id = 1), hash TEXT NOT NULL, initial INTEGER NOT NULL DEFAULT 1);
  CREATE TABLE IF NOT EXISTS sessions (token TEXT PRIMARY KEY, expires INTEGER NOT NULL);
`);
if (!db.prepare('SELECT 1 FROM accounts WHERE id = 1').get()) {
  const initial = process.env.ADMIN_INITIAL_PASSWORD;
  if (!initial || initial.length < 12) throw new Error('Set ADMIN_INITIAL_PASSWORD for the first startup.');
  db.prepare('INSERT INTO accounts (id, hash) VALUES (1, ?)').run(await passwordHash(initial));
}
await seed(db);
const [index, admin] = await Promise.all([readFile('dist/index.html', 'utf8'), readFile('dist/admin.html', 'utf8')]);
const getContent = () => db.prepare('SELECT body, version FROM content WHERE id = 1').get() as { body: string; version: number };
const getAccount = () => db.prepare('SELECT hash, initial FROM accounts WHERE id = 1').get() as { hash: string; initial: number };
const sessionToken = (req: Request) => {
  const token = req.headers.cookie?.split(/;\s*/).find((part) => part.startsWith(cookieName + '='))?.slice(cookieName.length + 1);
  return token && /^[a-f0-9]{64}$/.test(token) ? digest(token) : '';
};
function issueSession(res: Response) {
  const token = randomBytes(32).toString('hex');
  db.prepare('DELETE FROM sessions WHERE expires <= ?').run(Date.now());
  db.prepare('INSERT INTO sessions VALUES (?, ?)').run(digest(token), Date.now() + ttl);
  res.cookie(cookieName, token, { ...cookieOptions, maxAge: ttl });
}

const app = express();
app.disable('x-powered-by');
app.set('query parser', false);
if (process.env.TRUST_PROXY === '1') app.set('trust proxy', 1);
app.use(helmet({
  contentSecurityPolicy: { directives: {
    defaultSrc: ["'self'"], scriptSrc: ["'self'"], styleSrc: ["'self'", "'unsafe-inline'"],
    imgSrc: ["'self'", 'data:', 'blob:'], frameSrc: ['https://www.google.com', 'https://maps.google.com'],
    upgradeInsecureRequests: secure ? [] : null,
  } },
  strictTransportSecurity: secure ? undefined : false,
}));
app.use('/api/admin', (req, res, next) => {
  res.set('Cache-Control', 'no-store');
  if (!['GET', 'HEAD'].includes(req.method) && (req.get('origin') !== origin || req.get('x-chiquitines-request') !== 'admin')) {
    return res.status(403).json({ error: 'Solicitud de origen inválido.' });
  }
  next();
});
const json = express.json({ limit: '256kb' });
function authenticated(req: Request, res: Response, next: NextFunction) {
  if (!db.prepare('SELECT 1 FROM sessions WHERE token = ? AND expires > ?').get(sessionToken(req), Date.now())) {
    return res.status(401).json({ error: 'Iniciá sesión para continuar.' });
  }
  next();
}
function passwordChanged(_req: Request, res: Response, next: NextFunction) {
  if (getAccount().initial) return res.status(403).json({ error: 'Primero cambiá la contraseña inicial.' });
  next();
}
const authLimit = rateLimit({
  windowMs: 15 * 60_000, limit: 12, skipSuccessfulRequests: true,
  standardHeaders: 'draft-7', legacyHeaders: false,
  message: { error: 'Demasiados intentos. Volvé a probar en 15 minutos.' },
});
app.post('/api/admin/login', authLimit, json, async (req, res, next) => {
  try {
    const { username, password } = req.body ?? {};
    if (typeof password !== 'string' || !password.length || password.length > 128 || typeof username !== 'string') {
      return res.status(400).json({ error: 'Ingresá usuario y contraseña.' });
    }
    const account = getAccount();
    if (!(await matches(password, account.hash)) || username !== 'silvia') {
      return res.status(401).json({ error: 'Usuario o contraseña incorrectos.' });
    }
    if (account.hash !== getAccount().hash) return res.sendStatus(409);
    db.prepare('DELETE FROM sessions WHERE token = ?').run(sessionToken(req));
    issueSession(res);
    res.json({ changePassword: Boolean(account.initial) });
  } catch (error) { next(error); }
});
app.get('/api/admin/session', authenticated, (_req, res) => res.json({ changePassword: Boolean(getAccount().initial) }));
app.post('/api/admin/logout', (req, res) => {
  db.prepare('DELETE FROM sessions WHERE token = ?').run(sessionToken(req));
  res.clearCookie(cookieName, cookieOptions).sendStatus(204);
});
app.post('/api/admin/password', authenticated, authLimit, json, async (req, res, next) => {
  try {
    const { current, password } = req.body ?? {};
    if (typeof current !== 'string' || current.length > 128 || typeof password !== 'string' || password.length < 12 || password.length > 128 || current === password) {
      return res.status(400).json({ error: 'Elegí una contraseña nueva de entre 12 y 128 caracteres.' });
    }
    const account = getAccount();
    if (!(await matches(current, account.hash))) return res.status(401).json({ error: 'La contraseña actual es incorrecta.' });
    const hash = await passwordHash(password);
    if (account.hash !== getAccount().hash) return res.status(409).json({ error: 'La contraseña ya cambió.' });
    db.exec('BEGIN');
    try {
      db.prepare('UPDATE accounts SET hash = ?, initial = 0 WHERE id = 1').run(hash);
      db.exec('DELETE FROM sessions');
      issueSession(res);
      db.exec('COMMIT');
    } catch (error) {
      db.exec('ROLLBACK');
      throw error;
    }
    res.json({ changePassword: false });
  } catch (error) { next(error); }
});

app.get('/api/content', (_req, res) => {
  const { body } = getContent();
  res.set('Cache-Control', 'public, max-age=0, must-revalidate').type('application/json').send(body);
});
app.use(['/api/admin/content', '/api/admin/photos', '/api/admin/history'], authenticated, passwordChanged);
app.get('/api/admin/content', (_req, res) => {
  const { body, version } = getContent();
  res.json({ content: JSON.parse(body), version });
});
app.put('/api/admin/content', json, (req, res) => {
  const parsed = contentSchema.safeParse(req.body?.content);
  if (!parsed.success || !Number.isSafeInteger(req.body?.version)) {
    const issue = parsed.success ? undefined : parsed.error.issues[0];
    return res.status(400).json({ error: issue ? [issue.path.join(' › '), issue.message].filter(Boolean).join(' · ') : 'Versión inválida.' });
  }
  const images = [...parsed.data.arrivals, ...Object.values(parsed.data.collections).flat()].flatMap((photo) => photo.src ? [photo.src.slice(7)] : []);
  const find = db.prepare('SELECT 1 FROM photos WHERE hash = ?');
  if ([...new Set(images)].some((hash) => !find.get(hash))) return res.status(400).json({ error: 'Una foto no está disponible.' });
  const version = saveRevision(db, JSON.stringify(parsed.data), req.body.version, 'Publicación');
  if (version === undefined) return res.status(409).json({ error: 'El contenido cambió en otra sesión. Recargá antes de publicar.' });
  res.json({ content: parsed.data, version });
});
app.get('/api/admin/history', (req, res) => {
  const cursor = Number(new URL(req.originalUrl, origin).searchParams.get('before') ?? Number.MAX_SAFE_INTEGER);
  if (!Number.isSafeInteger(cursor) || cursor < 1) return res.sendStatus(400);
  const rows = db.prepare('SELECT version, recorded, kind FROM revisions WHERE version < ? ORDER BY version DESC LIMIT 21').all(cursor);
  res.json({ rows: rows.slice(0, 20), more: rows.length > 20 });
});
const revision = (version: string) => db.prepare('SELECT * FROM revisions WHERE version = ?').get(Number(version)) as
  { version: number; before: string; after: string } | undefined;
app.get('/api/admin/history/:version', (req, res) => {
  const row = revision(req.params.version);
  if (!row) return res.sendStatus(404);
  res.json({ changes: changes(JSON.parse(row.before), JSON.parse(row.after)) });
});
app.post('/api/admin/history/:version', json, (req, res) => {
  const row = revision(req.params.version);
  if (!row) return res.sendStatus(404);
  const current = getContent();
  const conflict = () => res.status(409).json({ error: 'Este dato tiene cambios posteriores. Recargá el historial o restaurá la versión completa.' });
  if (req.body?.version !== current.version) return conflict();
  let body = row.before;
  const index = req.body?.change;
  if (index !== undefined) {
    const published = JSON.parse(row.after);
    const change = changes(JSON.parse(row.before), published)[index];
    if (!Number.isSafeInteger(index) || index < 0 || !change) return res.sendStatus(400);
    try { body = JSON.stringify(reverseChange(JSON.parse(current.body), change, published)); }
    catch { return conflict(); }
  }
  const parsed = contentSchema.safeParse(JSON.parse(body));
  if (!parsed.success) return conflict();
  const next = saveRevision(db, JSON.stringify(parsed.data), current.version,
    (index === undefined ? 'Restauración' : 'Cambio deshecho') + ' · versión ' + row.version);
  if (next === undefined) return conflict();
  res.json({ content: parsed.data, version: next });
});
let uploads = 0;
app.post('/api/admin/photos', rateLimit({ windowMs: 60_000, limit: 45 }),
  (_req, res, next) => {
    if (uploads >= 3) return res.status(429).json({ error: 'Hay otras fotos en proceso. Probá de nuevo.' });
    uploads++;
    res.on('close', () => { uploads--; });
    next();
  },
  express.raw({ type: 'application/octet-stream', limit: '12mb', inflate: false }), async (req, res, next) => {
    if (!Buffer.isBuffer(req.body) || !req.body.length) return res.status(400).json({ error: 'Seleccioná una foto.' });
    let src;
    try { src = await storePhoto(db, req.body); } catch (error) {
      if ((error as NodeJS.ErrnoException).code?.startsWith('ERR_SQLITE')) return next(error);
      return res.status(422).json({ error: 'La foto es inválida o supera los 30 megapíxeles. Usá JPG, PNG, WebP o HEIC.' });
    }
    res.status(201).json({ src });
  });
app.get('/media/:hash{/:size}', (req, res) => {
  const hash = req.params.size ? req.params.hash : req.params.hash.replace(/\.webp$/, '');
  const size = req.params.size?.replace(/\.webp$/, '');
  if (!/^[a-f0-9]{64}$/.test(hash) || (size && size !== '360')) return res.sendStatus(404);
  const tag = '"' + hash + (size ? '-360' : '') + '"';
  const row = (size ? db.prepare('SELECT small AS bytes FROM photos WHERE hash = ?') :
    db.prepare('SELECT full AS bytes FROM photos WHERE hash = ?')).get(hash) as { bytes: Uint8Array } | undefined;
  if (!row) return res.sendStatus(404);
  res.set({ ETag: tag, 'Cache-Control': 'public, max-age=31536000, immutable' }).type('image/webp').send(Buffer.from(row.bytes));
});
app.get('/healthz', (_req, res) => res.json({ ok: Boolean(getContent()) }));
app.use(['/api', '/media'], (_req, res) => res.status(404).json({ error: 'Ruta inexistente.' }));
app.use('/assets', express.static('dist/assets', { immutable: true, maxAge: '1y', fallthrough: false }));
app.get('/', (_req, res) => {
  const encoded = getContent().body.replaceAll('<', '\\u003c');
  res.set('Cache-Control', 'no-cache').type('html').send(index.replace('</head>', () => '<script type="application/json" id="site-content">' + encoded + '</script></head>'));
});
app.get('/admin', (_req, res) => {
  res.set({ 'Cache-Control': 'no-store, no-transform', 'X-Robots-Tag': 'noindex, nofollow' }).type('html').send(admin);
});
app.get('/index.html', (_req, res) => res.redirect(301, '/'));
app.get('/admin.html', (_req, res) => res.redirect(301, '/admin'));
app.use((_req, res) => res.sendStatus(404));
app.use((error: { status?: number }, _req: Request, res: Response, _next: NextFunction) => {
  const status = error.status && error.status >= 400 && error.status < 500 ? error.status : 500;
  if (status === 500) console.error(error);
  res.status(status).json({ error: status === 413 ? 'El archivo supera el límite permitido.' : 'No se pudo procesar la solicitud.' });
});
app.listen(port, process.env.HOST ?? '0.0.0.0', () => console.info('Chiquitines listo en el puerto ' + port));
