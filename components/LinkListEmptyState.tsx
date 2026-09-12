import { AppText as Text } from './AppText';
import React from 'react';
import { Pressable, View } from 'react-native';
import { Icon } from './Icon';
import { styles } from '../styles';

export function LinkListEmptyState({
  query,
  activeFolder,
  onAdd,
}: {
  query: string;
  activeFolder: string | null;
  onAdd: () => void;
}) {
  const title = query
    ? 'No matching links'
    : activeFolder === null
      ? 'Your library is ready'
      : `Nothing in ${activeFolder}`;

  return (
    <View style={styles.emptyState}>
      <Icon name={query ? 'search' : 'links'} size={40} />
      <Text style={styles.emptyTitle}>{title}</Text>
      <Text style={styles.emptyBody}>
        {query
          ? 'Try a different search or clear the query.'
          : 'Save something useful and it will appear here.'}
      </Text>
      {!query && (
        <Pressable
          accessibilityRole="button"
          style={({ pressed }) => [styles.emptyAction, pressed && styles.controlDimmed]}
          onPress={onAdd}
        >
          <Text style={styles.emptyActionText}>Save a link</Text>
        </Pressable>
      )}
    </View>
  );
}
