import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { styles } from '../styles';

export function Header({
  view,
  folderName,
  onBack,
}: {
  view: 'folders' | 'all' | 'folder';
  folderName: string;
  onBack: () => void;
}) {
  return (
    <View style={[styles.header, styles.darkHeader, view === 'folders' && styles.folderHeader]}>
      {view === 'folder' && (
        <Pressable style={styles.backButton} onPress={onBack} accessibilityLabel="Back to folders">
          <Text style={styles.backButtonText}>‹</Text>
        </Pressable>
      )}
      <Text
        style={[
          styles.title,
          styles.darkTitle,
          view === 'folders' && styles.folderTitle,
          view === 'folder' && styles.folderPageTitle,
        ]}
      >
      </Text>
    </View>
  );
}
