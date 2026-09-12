import React from 'react';
import { FlatList, useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { styles } from '../styles';
import { Link } from '../types';
import { LinkListEmptyState } from './LinkListEmptyState';
import { LinkRow } from './LinkRow';

type Props = {
  links: Link[];
  query: string;
  activeFolder: string | null;
  onOpen: (link: Link) => void;
  onEdit: (link: Link) => void;
  onAdd: () => void;
};

export function LinkList({ links, query, activeFolder, onOpen, onEdit, onAdd }: Props) {
  const { fontScale } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  return (
    <FlatList
      data={links}
      keyExtractor={(link) => link.id}
      keyboardDismissMode="on-drag"
      keyboardShouldPersistTaps="handled"
      contentContainerStyle={[styles.list, { paddingBottom: insets.bottom + 100 + 28 * fontScale }]}
      renderItem={({ item }) => <LinkRow link={item} onOpen={onOpen} onEdit={onEdit} />}
      ListEmptyComponent={
        <LinkListEmptyState query={query} activeFolder={activeFolder} onAdd={onAdd} />
      }
    />
  );
}
