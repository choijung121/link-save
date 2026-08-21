export type Link = {
  id: string;
  url: string;
  title: string;
  tags: string[];
  folder?: string;
  thumbnail?: string;
  createdAt: string;
  lastVisited?: string;
};
