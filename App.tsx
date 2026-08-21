import AsyncStorage from '@react-native-async-storage/async-storage';
import { StatusBar } from 'expo-status-bar';
import React, { useEffect, useMemo, useState } from 'react';
import { Alert, Pressable, SafeAreaView, Text } from 'react-native';
import { Linking } from 'react-native';
import { Composer } from './components/Composer';
import { FolderGrid } from './components/FolderGrid';
import { FolderNavigation } from './components/FolderNavigation';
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
  const [activeFolder, setActiveFolder] = useState('All links');
  const [view, setView] = useState<'folders' | 'all' | 'folder'>('folders');
  const [sortNewest, setSortNewest] = useState(true);
  const [folders, setFolders] = useState(['Inbox', 'Watch later', 'Recipes']);
  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY).then((value) =>
      setLinks(value ? JSON.parse(value) : STARTER_LINKS)
    );
  }, []);
  const visibleLinks = useMemo(
    () =>
      links
        .filter(
          (link) =>
            (activeFolder === 'All links' || link.folder === activeFolder) &&
            [link.title, link.url, link.folder, ...link.tags]
              .join(' ')
              .toLowerCase()
              .includes(query.toLowerCase())
        )
        .sort((a, b) =>
          sortNewest
            ? +new Date(b.createdAt) - +new Date(a.createdAt)
            : a.title.localeCompare(b.title)
        ),
    [links, query, activeFolder, view, sortNewest]
  );
  const openNew = () => {
    setEditing(null);
    setShowComposer(true);
  };
  const openEdit = (link: Link) => {
    setEditing(link);
    setShowComposer(true);
  };
  const createFolder = () => {
    Alert.prompt('New Folder', 'Give your folder a name.', (name) => {
      const folder = name?.trim();
      if (!folder) return;
      if (folders.some((item) => item.toLowerCase() === folder.toLowerCase())) {
        Alert.alert('Folder already exists', 'Choose a different folder name.');
        return;
      }
      setFolders((current) => [...current, folder]);
    });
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
    <SafeAreaView style={styles.safeFolders}>
      <StatusBar style="light" />
      <Header
        view={view}
        folderName={activeFolder}
        onBack={() => {
          setQuery('');
          setActiveFolder('All links');
          setView('folders');
        }}
      />
      <SearchBar query={query} onChange={setQuery} dark />
      {view === 'folders' && !query ? (
        <FolderGrid
          folders={folders}
          counts={folders.reduce<Record<string, number>>(
            (counts, folder) => ({
              ...counts,
              [folder]: links.filter((link) => link.folder === folder).length,
            }),
            {}
          )}
          onSelect={(folder) => {
            setActiveFolder(folder);
            setQuery('');
            setView('folder');
          }}
          onAdd={createFolder}
        />
      ) : (
        <Pressable style={styles.sortBar} onPress={() => setSortNewest((current) => !current)}>
          <Text style={styles.sortLabel}>Sort by</Text>
          <Text style={styles.sortValue}>{sortNewest ? 'Date added' : 'Name'} ›</Text>
        </Pressable>
      )}
      {(view === 'all' || view === 'folder' || Boolean(query)) && (
        <LinkList
          links={visibleLinks}
          query={query}
          activeFolder={query && view === 'folders' ? 'All links' : activeFolder}
          onOpen={(link) => void Linking.openURL(link.url)}
          onEdit={openEdit}
          onAdd={openNew}
          dark
        />
      )}
      <FolderNavigation
        view={view === 'all' ? 'all' : 'folders'}
        onFolders={() => {
          setQuery('');
          setActiveFolder('All links');
          setView('folders');
        }}
        onAdd={openNew}
        onAllLinks={() => {
          setActiveFolder('All links');
          setView('all');
        }}
      />
      <Composer
        visible={showComposer}
        folders={folders}
        defaultFolder={view === 'folder' ? activeFolder : undefined}
        initial={editing}
        onClose={() => setShowComposer(false)}
        onSave={saveLink}
      />
    </SafeAreaView>
  );
}
