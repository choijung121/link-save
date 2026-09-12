import { AppText as Text } from './components/AppText';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { StatusBar } from 'expo-status-bar';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Linking,
  Pressable,
  ActionSheetIOS,
  Platform,
  View,
} from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { Composer } from './components/Composer';
import { FolderGrid } from './components/FolderGrid';
import { FolderNavigation } from './components/FolderNavigation';
import { FolderEditor } from './components/FolderEditor';
import { Header } from './components/Header';
import { LinkList } from './components/LinkList';
import { SearchBar } from './components/SearchBar';
import { Library, emptyLibrary, filterLinks, newId, validateUrl } from './lib/library';
import { createLibraryWriter, loadLibrary } from './lib/storage';
import { styles } from './styles';
import { Link } from './types';

export default function App() {
  return (
    <SafeAreaProvider>
      <LibraryApp />
    </SafeAreaProvider>
  );
}

function LibraryApp() {
  const [library, setLibrary] = useState<Library>(emptyLibrary);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);
  const [reload, setReload] = useState(0);
  const writer = useRef<ReturnType<typeof createLibraryWriter> | null>(null);
  const [query, setQuery] = useState('');
  const [showComposer, setShowComposer] = useState(false);
  const [showFolderEditor, setShowFolderEditor] = useState(false);
  const [editing, setEditing] = useState<Link | null>(null);
  const [activeFolder, setActiveFolder] = useState<string | null>(null);
  const [view, setView] = useState<'folders' | 'all' | 'folder'>('folders');
  const [sortNewest, setSortNewest] = useState(true);
  const folderName =
    library.folders.find((folder) => folder.id === activeFolder)?.name || 'All links';
  useEffect(() => {
    let alive = true;
    setLoading(true);
    setLoadError(false);
    loadLibrary(AsyncStorage)
      .then((data) => {
        if (!alive) return;
        setLibrary(data);
        writer.current = createLibraryWriter(AsyncStorage, data, setLibrary);
      })
      .catch(() => {
        if (alive) setLoadError(true);
      })
      .finally(() => {
        if (alive) setLoading(false);
      });
    return () => {
      alive = false;
    };
  }, [reload]);
  const visibleLinks = useMemo(
    () => filterLinks(library, activeFolder, query, sortNewest),
    [library, activeFolder, query, sortNewest]
  );
  const counts = useMemo(() => {
    const result: Record<string, number> = {};
    library.links.forEach((link) => {
      if (link.folderId) result[link.folderId] = (result[link.folderId] || 0) + 1;
    });
    return result;
  }, [library.links]);
  const update = async (change: (current: Library) => Library) => {
    if (!writer.current) throw new Error('Your library is still loading.');
    await writer.current(change);
  };
  const openNew = () => {
    setEditing(null);
    setShowComposer(true);
  };
  const openEdit = (link: Link) => {
    setEditing(link);
    setShowComposer(true);
  };
  const saveLink = async (link: Link) => {
    await update((current) => ({
      ...current,
      links: editing
        ? current.links.map((item) => (item.id === link.id ? link : item))
        : [link, ...current.links],
    }));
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
  const showActions = (link: Link) => {
    if (Platform.OS === 'ios') {
      ActionSheetIOS.showActionSheetWithOptions(
        {
          title: link.title,
          options: ['Cancel', 'Edit or move', 'Delete link'],
          cancelButtonIndex: 0,
          destructiveButtonIndex: 2,
        },
        (index) => {
          if (index === 1) openEdit(link);
          if (index === 2) deleteLink(link);
        }
      );
    } else {
      Alert.alert(link.title, 'Manage this saved link', [
        { text: 'Edit or move', onPress: () => openEdit(link) },
        { text: 'Delete', style: 'destructive', onPress: () => deleteLink(link) },
        { text: 'Cancel', style: 'cancel' },
      ]);
    }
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
                onPress={() => setReload((value) => value + 1)}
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
            <FolderGrid
              folders={library.folders}
              counts={counts}
              onSelect={(id) => {
                setActiveFolder(id);
                setQuery('');
                setView('folder');
              }}
              onAdd={() => setShowFolderEditor(true)}
            />
          ) : (
            <>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel={`Sort by ${sortNewest ? 'date added' : 'name'}. Change sort order`}
                style={({ pressed }) => [styles.sortBar, pressed && styles.controlDimmed]}
                onPress={() => setSortNewest((value) => !value)}
              >
                <Text style={styles.sortLabel}>Sort by</Text>
                <Text style={styles.sortValue}>{sortNewest ? 'Date added' : 'Name'} ›</Text>
              </Pressable>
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
              await update((current) => {
                if (
                  current.folders.some((folder) => folder.name.toLowerCase() === name.toLowerCase())
                )
                  throw new Error('A folder with this name already exists.');
                return { ...current, folders: [...current.folders, { id: newId(), name }] };
              });
              setShowFolderEditor(false);
            }}
          />
        </>
      )}
    </SafeAreaView>
  );
}
