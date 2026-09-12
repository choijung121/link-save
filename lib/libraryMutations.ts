import { Library, newId } from './library';
import { Link } from '../types';

export function addFolder(library: Library, input: string): Library {
  const name = input.trim();
  if (!name) throw new Error('Enter a folder name.');
  if (library.folders.some((folder) => folder.name.toLowerCase() === name.toLowerCase())) {
    throw new Error('A folder with this name already exists.');
  }
  return { ...library, folders: [...library.folders, { id: newId(), name }] };
}

export function saveLibraryLink(library: Library, link: Link, editing: boolean): Library {
  if (
    link.folderId !== undefined &&
    !library.folders.some((folder) => folder.id === link.folderId)
  ) {
    throw new Error('This folder no longer exists.');
  }
  if (editing && !library.links.some((item) => item.id === link.id)) {
    throw new Error('This link no longer exists.');
  }
  if (!editing && library.links.some((item) => item.id === link.id)) {
    throw new Error('This link already exists.');
  }
  return {
    ...library,
    links: editing
      ? library.links.map((item) =>
          item.id === link.id ? { ...link, lastVisited: item.lastVisited } : item
        )
      : [link, ...library.links],
  };
}
