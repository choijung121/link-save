import { Library, STORAGE_KEY, LEGACY_KEY, parseLibrary } from './library';
export type Storage = {
  getItem: (key: string) => Promise<string | null>;
  setItem: (key: string, value: string) => Promise<void>;
};
export async function loadLibrary(storage: Storage): Promise<Library> {
  const raw = await storage.getItem(STORAGE_KEY);
  const library = parseLibrary(raw, raw === null ? await storage.getItem(LEGACY_KEY) : null);
  if (raw === null) await storage.setItem(STORAGE_KEY, JSON.stringify(library));
  return library;
}
export function createLibraryWriter(
  storage: Storage,
  initial: Library,
  onSaved: (library: Library) => void
) {
  let current = initial;
  let queue = Promise.resolve();
  return (update: (library: Library) => Library): Promise<void> => {
    const operation = queue.then(async () => {
      const next = update(current);
      await storage.setItem(STORAGE_KEY, JSON.stringify(next));
      current = next;
      onSaved(next);
    });
    queue = operation.catch(() => {});
    return operation;
  };
}
