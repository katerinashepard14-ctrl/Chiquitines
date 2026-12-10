import type { DatabaseSync } from 'node:sqlite';

type Value = string | number | boolean | null | Value[] | { [key: string]: Value };
export type Change = { path: (string | number)[]; before?: Value; after?: Value };
const same = (a: unknown, b: unknown) => JSON.stringify(a) === JSON.stringify(b);
const record = (v: Value | undefined): v is Record<string, Value> => !!v && typeof v === 'object' && !Array.isArray(v);

export function changes(before?: Value, after?: Value, path: Change['path'] = []): Change[] {
  if (same(before, after)) return [];
  if (record(before) && record(after)) {
    return [...new Set([...Object.keys(before), ...Object.keys(after)])]
      .flatMap((key) => changes(before[key], after[key], [...path, key]));
  }
  if (Array.isArray(before) && Array.isArray(after) && before.every(record) && after.every(record)
      && same(before.map((row) => row.id), after.map((row) => row.id))) {
    return before.flatMap((row, index) => changes(row, after[index], [...path, index]));
  }
  return [{ path, before, after }];
}

export function reverseChange(current: Value, change: Change, published: Value) {
  const read = (value: Value, path: Change['path']) => path.reduce<Value | undefined>(
    (node, key) => node && typeof node === 'object' ? (node as Record<string, Value>)[key] : undefined, value);
  // Array positions must still refer to the same records after a reorder.
  change.path.forEach((key, i) => {
    if (typeof key === 'number') {
      const path = change.path.slice(0, i + 1).concat('id');
      if (!same(read(current, path), read(published, path))) throw new Error('conflict');
    }
  });
  if (!same(read(current, change.path), change.after)) throw new Error('conflict');
  const parent = read(current, change.path.slice(0, -1)) as Record<string, Value> | undefined;
  if (!parent || typeof parent !== 'object' || !change.path.length) throw new Error('conflict');
  const key = change.path.at(-1)!;
  if (change.before === undefined) delete parent[key];
  else parent[key] = change.before;
  return current;
}

export function saveRevision(db: DatabaseSync, body: string, version: number, kind: string) {
  db.exec('BEGIN IMMEDIATE');
  try {
    const current = db.prepare('SELECT body, version FROM content WHERE id = 1').get() as { body: string; version: number };
    if (version !== current.version) { db.exec('ROLLBACK'); return undefined; }
    if (same(JSON.parse(body), JSON.parse(current.body))) { db.exec('COMMIT'); return current.version; }
    const next = version + 1;
    db.prepare('UPDATE content SET body = ?, version = ? WHERE id = 1').run(body, next);
    db.prepare('INSERT INTO revisions (version, recorded, kind, before, after) VALUES (?, ?, ?, ?, ?)')
      .run(next, new Date().toISOString(), kind, current.body, body);
    db.exec('COMMIT');
    return next;
  } catch (error) {
    db.exec('ROLLBACK');
    throw error;
  }
}
