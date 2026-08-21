import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { styles } from '../styles';

export function FolderGrid({
  folders,
  counts,
  onSelect,
  onAdd,
}: {
  folders: string[];
  counts: Record<string, number>;
  onSelect: (folder: string) => void;
  onAdd: () => void;
}) {
  return (
    <View style={styles.folderGrid}>
      {folders.map((folder) => (
        <Pressable key={folder} style={styles.folderTile} onPress={() => onSelect(folder)}>
          <View style={styles.folderGlyph}>
            <View style={styles.folderTab} />
          </View>
          <Text style={styles.folderTileName} numberOfLines={1}>
            {folder}
          </Text>
          <Text style={styles.folderTileCount}>
            {counts[folder] || 0} {counts[folder] === 1 ? 'link' : 'links'}
          </Text>
        </Pressable>
      ))}
      <Pressable style={styles.folderTile} onPress={onAdd}>
        <View style={[styles.folderGlyph, styles.newFolderGlyph]}>
          <Text style={styles.newFolderPlus}>+</Text>
        </View>
        <Text style={styles.folderTileName}>New Folder</Text>
      </Pressable>
    </View>
  );
}
