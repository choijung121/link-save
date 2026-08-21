import React from 'react';
import { Alert, Pressable, ScrollView, Text, View } from 'react-native';
import { styles } from '../styles';

export function FolderBar({
  folders,
  activeFolder,
  onSelect,
  onAdd,
}: {
  folders: string[];
  onSelect: (folder: string) => void;
  onAdd: (folder: string) => void;
  activeFolder: string;
}) {
  const addFolder = () => Alert.prompt('New folder', 'Name', (name) => name && onAdd(name));
  return (
    <View style={styles.folderRow}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        <Pressable
          onPress={() => onSelect('All links')}
          style={[styles.folder, activeFolder === 'All links' && styles.folderActive]}
        >
          <Text
            style={[styles.folderIcon, activeFolder === 'All links' && styles.folderIconActive]}
          >
            ◈
          </Text>
          <Text
            style={[styles.folderText, activeFolder === 'All links' && styles.folderTextActive]}
          >
            All links
          </Text>
        </Pressable>
        {folders.map((folder) => (
          <Pressable
            key={folder}
            onPress={() => onSelect(folder)}
            style={[styles.folder, activeFolder === folder && styles.folderActive]}
          >
            <Text style={[styles.folderIcon, activeFolder === folder && styles.folderIconActive]}>
              ▰
            </Text>
            <Text style={[styles.folderText, activeFolder === folder && styles.folderTextActive]}>
              {folder}
            </Text>
          </Pressable>
        ))}
        <Pressable onPress={addFolder} style={styles.folder}>
          <Text style={styles.folderIcon}>＋</Text>
          <Text style={styles.folderText}>New folder</Text>
        </Pressable>
      </ScrollView>
    </View>
  );
}
