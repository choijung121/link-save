import { AppText as Text } from './AppText';
import React from 'react';
import { Pressable, View, useWindowDimensions } from 'react-native';
import { styles } from '../styles';
import { Icon } from './Icon';
export function Header({
  view,
  folderName,
  onBack,
  onAdd,
}: {
  view: 'folders' | 'all' | 'folder';
  folderName: string;
  onBack: () => void;
  onAdd?: () => void;
}) {
  const { fontScale } = useWindowDimensions();
  return (
    <View style={styles.pageHeader}>
      {view === 'folder' && (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Back to folders"
          onPress={onBack}
          style={({ pressed }) => [styles.backControl, pressed && styles.controlDimmed]}
        >
          <Icon name="back" size={20} />
          <Text style={styles.backLabel}>Folders</Text>
        </Pressable>
      )}
      <View style={styles.headingRow}>
        <Text
          style={[styles.title, styles.headingText, fontScale > 1.5 && styles.accessibleTitle]}
          accessibilityRole="header"
        >
          {view === 'folders' ? 'Folders' : view === 'all' ? 'All Links' : folderName}
        </Text>
        {fontScale > 1.5 && onAdd ? (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Save a link"
            onPress={onAdd}
            style={({ pressed }) => [styles.iconButton, pressed && styles.controlDimmed]}
          >
            <Icon name="plus" size={28} />
          </Pressable>
        ) : null}
      </View>
    </View>
  );
}
