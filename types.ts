export type Folder = { id: string; name: string };
export type Link = {
  id: string;
  url: string;
  title: string;
  tags: string[];
  folderId?: string;
  /** Legacy storage only; migrated to folderId when loaded. */
  folder?: string;
  thumbnail?: string;
  createdAt: string;
  lastVisited?: string;
};
