import React from 'react';
import { Alert, Pressable, ScrollView, Text, View } from 'react-native';
import { styles } from '../styles';

export function FolderBar({
  folders,
  onSelect,
  onAdd,
}: {
  folders: string[];
  onSelect: (folder: string) => void;
  onAdd: (folder: string) => void;
}) {
  const addFolder = () => Alert.prompt('New folder', 'Name', (name) => name && onAdd(name));
  return (
    <View style={styles.folderRow}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {folders.map((folder) => (
          <Pressable key={folder} onPress={() => onSelect(folder)} style={styles.folder}>
            <Text style={styles.folderIcon}>▰</Text>
            <Text style={styles.folderText}>{folder}</Text>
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
