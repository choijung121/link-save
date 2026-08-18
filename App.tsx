import AsyncStorage from '@react-native-async-storage/async-storage';
import { StatusBar } from 'expo-status-bar';
import React, { useEffect, useMemo, useState } from 'react';
import { SafeAreaView } from 'react-native';
import { Composer } from './components/Composer';
import { FloatingSaveButton } from './components/FloatingSaveButton';
import { FolderBar } from './components/FolderBar';
import { Header } from './components/Header';
import { LinkList } from './components/LinkList';
import { SearchBar } from './components/SearchBar';
import { styles } from './styles';
import { Link } from './types';

const STORAGE_KEY = 'link-save.links';
const STARTER_LINKS: Link[] = [
  {
    id: 'demo',
    url: 'https://www.youtube.com/watch?v=demo',
    title: 'A useful video to watch later',
    tags: ['watch', 'ideas'],
    folder: 'Inbox',
    thumbnail: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=800',
    createdAt: new Date().toISOString(),
  },
];

export default function App() {
  const [links, setLinks] = useState<Link[]>([]);
  const [query, setQuery] = useState('');
  const [showComposer, setShowComposer] = useState(false);
  const [editing, setEditing] = useState<Link | null>(null);
  const [folders, setFolders] = useState(['Inbox', 'Watch later', 'Recipes']);
  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY).then((value) =>
      setLinks(value ? JSON.parse(value) : STARTER_LINKS)
    );
  }, []);
  const visibleLinks = useMemo(
    () =>
      links.filter((link) =>
        [link.title, link.url, link.folder, ...link.tags]
          .join(' ')
          .toLowerCase()
          .includes(query.toLowerCase())
      ),
    [links, query]
  );
  const openNew = () => {
    setEditing(null);
    setShowComposer(true);
  };
  const openEdit = (link: Link) => {
    setEditing(link);
    setShowComposer(true);
  };
  const saveLinks = (next: Link[]) => {
    setLinks(next);
    void AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  };
  const saveLink = (link: Link) => {
    saveLinks(
      editing ? links.map((item) => (item.id === link.id ? link : item)) : [link, ...links]
    );
    setShowComposer(false);
  };
  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar style="dark" />
      <Header onAdd={openNew} />
      <SearchBar query={query} onChange={setQuery} />
      <FolderBar
        folders={folders}
        onSelect={setQuery}
        onAdd={(folder) => setFolders((current) => [...current, folder])}
      />
      <LinkList links={visibleLinks} onEdit={openEdit} />
      <FloatingSaveButton onPress={openNew} />
      <Composer
        visible={showComposer}
        folders={folders}
        initial={editing}
        onClose={() => setShowComposer(false)}
        onSave={saveLink}
      />
    </SafeAreaView>
  );
}
