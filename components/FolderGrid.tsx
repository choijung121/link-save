import { AppText as Text } from './AppText';
import React from 'react';
import { Pressable, ScrollView, useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Folder } from '../types';
import { styles } from '../styles';
import { tokens } from '../theme/tokens';
import { Icon } from './Icon';
export function FolderGrid({
  folders,
  counts,
  onSelect,
  onAdd,
  onActions,
}: {
  folders: Folder[];
  counts: Record<string, number>;
  onSelect: (folder: string) => void;
  onAdd: () => void;
  onActions: (folder: Folder) => void;
}) {
  const { width, fontScale } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const columns = Math.max(
    1,
    Math.min(4, Math.floor((width - insets.left - insets.right - 32) / (100 * fontScale)))
  );
  return (
    <ScrollView
      keyboardDismissMode="on-drag"
      keyboardShouldPersistTaps="handled"
      contentContainerStyle={[
        styles.folderGrid,
        { paddingBottom: insets.bottom + 100 + 28 * fontScale },
      ]}
    >
      {folders.map((folder) => (
        <Pressable
          key={folder.id}
          accessibilityRole="button"
          accessibilityLabel={`${folder.name}, ${counts[folder.id] || 0} ${counts[folder.id] === 1 ? 'link' : 'links'}`}
          accessibilityHint="Opens folder. Touch and hold for folder actions."
          onLongPress={() => onActions(folder)}
          delayLongPress={450}
          accessibilityActions={[{ name: 'longpress', label: 'Folder actions' }]}
          onAccessibilityAction={(event) => {
            if (event.nativeEvent.actionName === 'longpress') onActions(folder);
          }}
          onPress={() => onSelect(folder.id)}
          style={({ pressed }) => [
            styles.folderTile,
            { width: `${100 / columns}%` },
            pressed && styles.controlDimmed,
          ]}
        >
          <Icon name="folderFilled" size={64} color={tokens.color.folder} />
          <Text style={styles.folderTileName}>{folder.name}</Text>
          <Text style={styles.folderTileCount}>
            {counts[folder.id] || 0} {counts[folder.id] === 1 ? 'link' : 'links'}
          </Text>
        </Pressable>
      ))}
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Create folder"
        onPress={onAdd}
        style={({ pressed }) => [
          styles.folderTile,
          { width: `${100 / columns}%` },
          pressed && styles.controlDimmed,
        ]}
      >
        <Icon name="newFolder" size={64} />
        <Text style={[styles.folderTileName, styles.folderNavTextActive]}>New folder</Text>
      </Pressable>
    </ScrollView>
  );
}
