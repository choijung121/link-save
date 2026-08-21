import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { styles } from '../styles';

export function LinkListEmptyState({
  query,
  activeFolder,
  dark = false,
  onAdd,
}: {
  query: string;
  activeFolder: string;
  dark?: boolean;
  onAdd: () => void;
}) {
  const title = query
    ? 'No matching links'
    : activeFolder === 'All links'
      ? 'Your library is ready'
      : `Nothing in ${activeFolder}`;

  return (
    <View style={[styles.emptyState, dark && styles.darkEmptyState]}>
      <Text style={styles.emptyIcon}>◌</Text>
      <Text style={[styles.emptyTitle, dark && styles.darkEmptyTitle]}>{title}</Text>
      <Text style={[styles.emptyBody, dark && styles.darkEmptyBody]}>
        {query
          ? 'Try a different search or clear the query.'
          : 'Save something useful and it will appear here.'}
      </Text>
      {!query && (
        <Pressable style={styles.emptyAction} onPress={onAdd}>
          <Text style={styles.emptyActionText}>Save a link</Text>
        </Pressable>
      )}
    </View>
  );
}
