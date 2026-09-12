import { AppText as Text } from './components/AppText';
import { StatusBar } from 'expo-status-bar';
import React, { useMemo, useState } from 'react';
import { ActivityIndicator, Alert, Linking, Pressable, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { Composer } from './components/Composer';
import { FolderGrid } from './components/FolderGrid';
import { FolderNavigation } from './components/FolderNavigation';
import { FolderEditor } from './components/FolderEditor';
import { Header } from './components/Header';
import { LinkList } from './components/LinkList';
import { SearchBar } from './components/SearchBar';
import { filterLinks, validateUrl, removeFolder, FolderSort, sortFolders } from './lib/library';
import { addFolder, saveLibraryLink } from './lib/libraryMutations';
import { useLibrary } from './hooks/useLibrary';
import { showActionMenu } from './utils/actionMenu';
import { SortDropdown } from './components/SortDropdown';
import { styles } from './styles';
import { Folder, Link } from './types';

const FOLDER_SORT_OPTIONS = [
  { value: 'name', label: 'Name' },
  { value: 'newest', label: 'Newest folder' },
  { value: 'count', label: 'Link count' },
] as const;
const LINK_SORT_OPTIONS = [
  { value: 'newest', label: 'Date added' },
  { value: 'name', label: 'Name' },
] as const;

export default function App() {
  return (
    <SafeAreaProvider>
      <LibraryApp />
    </SafeAreaProvider>
  );
}

function LibraryApp() {
  const { library, loading, loadError, update, retry } = useLibrary();
  const [query, setQuery] = useState('');
  const [showComposer, setShowComposer] = useState(false);
  const [showFolderEditor, setShowFolderEditor] = useState(false);
  const [editing, setEditing] = useState<Link | null>(null);
  const [activeFolder, setActiveFolder] = useState<string | null>(null);
  const [view, setView] = useState<'folders' | 'all' | 'folder'>('folders');
  const [folderSort, setFolderSort] = useState<FolderSort>('name');
  const [sortNewest, setSortNewest] = useState(true);
  const folderName =
    library.folders.find((folder) => folder.id === activeFolder)?.name || 'All links';
  const visibleLinks = useMemo(
    () => filterLinks(library, activeFolder, query, sortNewest),
    [library, activeFolder, query, sortNewest]
  );
  const counts = useMemo(() => {
    const result: Record<string, number> = Object.create(null);
    library.links.forEach((link) => {
      if (link.folderId) result[link.folderId] = (result[link.folderId] || 0) + 1;
    });
    return result;
  }, [library.links]);
  const openNew = () => {
    setEditing(null);
    setShowComposer(true);
  };
  const openEdit = (link: Link) => {
    setEditing(link);
    setShowComposer(true);
  };
  const saveLink = async (link: Link) => {
    await update((current) => saveLibraryLink(current, link, editing !== null));
    setShowComposer(false);
  };
  const deleteLink = (link: Link) =>
    Alert.alert('Delete link?', `Delete “${link.title}” from your library?`, [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: () => {
          void update((current) => ({
            ...current,
            links: current.links.filter((item) => item.id !== link.id),
          })).catch(() =>
            Alert.alert('Could not delete', 'Your link is still saved. Please try again.')
          );
        },
      },
    ]);
  const showActions = (link: Link) =>
    showActionMenu(link.title, [
      { label: 'Edit or move', onPress: () => openEdit(link) },
      { label: 'Delete link', destructive: true, onPress: () => deleteLink(link) },
    ]);
  const showFolderActions = (folder: Folder) => {
    const confirmDelete = () =>
      Alert.alert(`Delete “${folder.name}”?`, 'Your saved links will stay in All links.', [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete folder',
          style: 'destructive',
          onPress: () => {
            void update((current) => removeFolder(current, folder.id)).catch(() =>
              Alert.alert(
                'Could not delete folder',
                'Your folder is still saved. Please try again.'
              )
            );
          },
        },
      ]);
    showActionMenu(folder.name, [
      { label: 'Delete folder', destructive: true, onPress: confirmDelete },
    ]);
  };
  const openLink = async (link: Link) => {
    try {
      await Linking.openURL(validateUrl(link.url));
    } catch {
      Alert.alert('Could not open link', 'Check the address by editing this link.');
      return;
    }
    try {
      await update((current) => ({
        ...current,
        links: current.links.map((item) =>
          item.id === link.id ? { ...item, lastVisited: new Date().toISOString() } : item
        ),
      }));
    } catch {
      Alert.alert('Visit not saved', 'The link opened, but its visit date could not be saved.');
    }
  };
  const goFolders = () => {
    setQuery('');
    setActiveFolder(null);
    setView('folders');
  };
  return (
    <SafeAreaView edges={['top', 'left', 'right']} style={styles.screen}>
      <StatusBar style="auto" />
      <Header
        view={view}
        folderName={folderName}
        onBack={goFolders}
        onAdd={loading || loadError ? undefined : openNew}
      />
      {loading || loadError ? (
        <View style={styles.emptyState}>
          {loading ? (
            <ActivityIndicator accessibilityLabel="Loading library" />
          ) : (
            <>
              <Text style={styles.emptyTitle}>Your library could not be loaded.</Text>
              <Text style={styles.emptyBody}>Your saved data has been kept. Try again.</Text>
              <Pressable
                accessibilityRole="button"
                style={({ pressed }) => [styles.emptyAction, pressed && styles.controlDimmed]}
                onPress={retry}
              >
                <Text style={styles.emptyActionText}>Retry</Text>
              </Pressable>
            </>
          )}
        </View>
      ) : (
        <>
          <SearchBar query={query} onChange={setQuery} />
          {view === 'folders' && !query.trim() ? (
            <>
              <SortDropdown
                label="Sort folders"
                summary={`${library.folders.length} ${library.folders.length === 1 ? 'folder' : 'folders'}`}
                value={folderSort}
                options={FOLDER_SORT_OPTIONS}
                onChange={setFolderSort}
              />
              <FolderGrid
                folders={sortFolders(library.folders, counts, folderSort)}
                counts={counts}
                onActions={showFolderActions}
                onSelect={(id) => {
                  setActiveFolder(id);
                  setQuery('');
                  setView('folder');
                }}
                onAdd={() => setShowFolderEditor(true)}
              />
            </>
          ) : (
            <>
              <SortDropdown
                label="Sort links"
                summary="Sort by"
                value={sortNewest ? 'newest' : 'name'}
                options={LINK_SORT_OPTIONS}
                onChange={(value) => setSortNewest(value === 'newest')}
              />
              <LinkList
                links={visibleLinks}
                query={query.trim()}
                activeFolder={activeFolder === null ? null : folderName}
                onOpen={(link) => void openLink(link)}
                onEdit={showActions}
                onAdd={openNew}
              />
            </>
          )}
          <FolderNavigation
            view={view === 'all' ? 'all' : 'folders'}
            onFolders={goFolders}
            onAdd={openNew}
            onAllLinks={() => {
              setQuery('');
              setActiveFolder(null);
              setView('all');
            }}
          />
          <Composer
            visible={showComposer}
            folders={library.folders}
            defaultFolder={view === 'folder' ? activeFolder || undefined : undefined}
            initial={editing}
            onClose={() => setShowComposer(false)}
            onSave={saveLink}
          />
          <FolderEditor
            visible={showFolderEditor}
            onClose={() => setShowFolderEditor(false)}
            onSave={async (name) => {
              await update((current) => addFolder(current, name));
              setShowFolderEditor(false);
            }}
          />
        </>
      )}
    </SafeAreaView>
  );
}
