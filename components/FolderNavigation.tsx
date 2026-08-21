import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { styles } from '../styles';

export function FolderNavigation({
  view,
  onFolders,
  onAdd,
  onAllLinks,
}: {
  view: 'folders' | 'all';
  onFolders: () => void;
  onAdd: () => void;
  onAllLinks: () => void;
}) {
  return (
    <View style={styles.folderNavigation}>
      <Pressable
        style={[styles.folderNavItem, view === 'folders' && styles.folderNavItemActive]}
        onPress={onFolders}
      >
        <Text style={styles.folderNavIcon}>▰</Text>
        <Text style={[styles.folderNavText, view === 'folders' && styles.folderNavTextActive]}>
          Folders
        </Text>
      </Pressable>
      <Pressable style={styles.folderNavAdd} onPress={onAdd} accessibilityLabel="Save a link">
        <Text style={styles.folderNavAddText}>＋</Text>
      </Pressable>
      <Pressable
        style={[styles.folderNavItem, view === 'all' && styles.folderNavItemActive]}
        onPress={onAllLinks}
      >
        <Text style={styles.folderNavIcon}>◷</Text>
        <Text style={[styles.folderNavText, view === 'all' && styles.folderNavTextActive]}>
          All Links
        </Text>
      </Pressable>
    </View>
  );
}
