import { Folder, Link } from '../types';

export type Library = { version: 1; folders: Folder[]; links: Link[] };
export const STORAGE_KEY = 'link-save.library.v1';
export const LEGACY_KEY = 'link-save.links';
export const newId = () => `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 12)}`;
export const emptyLibrary = (): Library => ({
  version: 1,
  folders: ['Inbox', 'Watch later', 'Recipes'].map((name, index) => ({
    id: `default-${index}`,
    name,
  })),
  links: [],
});

export function validateUrl(input: string): string {
  const value = input.trim();
  if (!value || /\s/.test(value)) throw new Error('Enter a valid website URL without spaces.');
  const url = /^[a-z][a-z\d+.-]*:/i.test(value) ? value : `https://${value}`;
  let parsed: URL;
  try {
    parsed = new URL(url);
  } catch {
    throw new Error('Enter a valid website URL.');
  }
  if (
    !['http:', 'https:'].includes(parsed.protocol) ||
    !parsed.hostname ||
    !parsed.hostname.includes('.') ||
    parsed.username ||
    parsed.password
  ) {
    throw new Error('Use an http:// or https:// website address.');
  }
  return url;
}

function isLink(value: unknown): value is Link {
  if (!value || typeof value !== 'object') return false;
  const link = value as Link;
  return (
    typeof link.id === 'string' &&
    typeof link.url === 'string' &&
    typeof link.title === 'string' &&
    Array.isArray(link.tags) &&
    link.tags.every((tag) => typeof tag === 'string') &&
    typeof link.createdAt === 'string' &&
    Number.isFinite(Date.parse(link.createdAt)) &&
    ['folder', 'folderId', 'thumbnail', 'lastVisited'].every((key) => {
      const field = (link as unknown as Record<string, unknown>)[key];
      return field === undefined || typeof field === 'string';
    })
  );
}
export function parseLibrary(raw: string | null, legacy: string | null): Library {
  if (raw !== null) {
    const data = JSON.parse(raw) as Library;
    if (
      !data ||
      data.version !== 1 ||
      !Array.isArray(data.folders) ||
      !Array.isArray(data.links) ||
      !data.links.every(isLink) ||
      !data.folders.every((f) => f && typeof f.id === 'string' && typeof f.name === 'string') ||
      new Set(data.folders.map((f) => f.id)).size !== data.folders.length ||
      new Set(data.links.map((l) => l.id)).size !== data.links.length ||
      data.links.some(
        (l) => l.folderId !== undefined && !data.folders.some((f) => f.id === l.folderId)
      )
    ) {
      throw new Error('The saved library could not be read.');
    }
    return data;
  }
  const data = emptyLibrary();
  if (legacy === null) return data;
  const links: unknown = JSON.parse(legacy);
  if (!Array.isArray(links) || !links.every(isLink))
    throw new Error('The saved links could not be read.');
  data.links = links.map((link) => {
    let folder = data.folders.find((f) => f.name === link.folder);
    if (link.folder && !folder) {
      folder = { id: newId(), name: link.folder };
      data.folders.push(folder);
    }
    const { folder: oldFolder, ...rest } = link;
    return { ...rest, folderId: folder?.id };
  });
  // Apply the same integrity checks before committing migrated data.
  return parseLibrary(JSON.stringify(data), null);
}

export function filterLinks(
  library: Library,
  folderId: string | null,
  query: string,
  newest: boolean
): Link[] {
  const names = new Map(library.folders.map((folder) => [folder.id, folder.name]));
  const search = query.trim().toLowerCase();
  return library.links
    .filter(
      (link) =>
        (folderId === null || link.folderId === folderId) &&
        [link.title, link.url, names.get(link.folderId || ''), ...link.tags]
          .join(' ')
          .toLowerCase()
          .includes(search)
    )
    .sort((a, b) =>
      newest ? Date.parse(b.createdAt) - Date.parse(a.createdAt) : a.title.localeCompare(b.title)
    );
}

export type FolderSort = 'name' | 'newest' | 'count';

export function sortFolders(
  folders: Folder[],
  counts: Record<string, number>,
  sort: FolderSort
): Folder[] {
  if (sort === 'newest') return [...folders].reverse();
  return [...folders].sort(
    (a, b) =>
      (sort === 'count' ? (counts[b.id] || 0) - (counts[a.id] || 0) : 0) ||
      a.name.localeCompare(b.name, undefined, { numeric: true, sensitivity: 'base' })
  );
}

export function removeFolder(library: Library, id: string): Library {
  return {
    ...library,
    folders: library.folders.filter((folder) => folder.id !== id),
    links: library.links.map((link) => {
      if (link.folderId !== id) return link;
      const { folderId, folder, ...savedLink } = link;
      return savedLink;
    }),
  };
}
