import React from 'react';
import { FlatList } from 'react-native';
import { styles } from '../styles';
import { Link } from '../types';
import { LinkListEmptyState } from './LinkListEmptyState';
import { LinkListHeader } from './LinkListHeader';
import { LinkRow } from './LinkRow';

type Props = {
  links: Link[];
  query: string;
  activeFolder: string;
  onOpen: (link: Link) => void;
  onEdit: (link: Link) => void;
  onAdd: () => void;
  dark?: boolean;
};

export function LinkList({
  links,
  query,
  activeFolder,
  onOpen,
  onEdit,
  onAdd,
  dark = false,
}: Props) {
  return (
    <FlatList
      data={links}
      keyExtractor={(link) => link.id}
      contentContainerStyle={[styles.list, dark && styles.darkList]}
      ListHeaderComponent={dark ? null : <LinkListHeader count={links.length} />}
      renderItem={({ item }) => <LinkRow link={item} dark={dark} onOpen={onOpen} onEdit={onEdit} />}
      ListEmptyComponent={
        <LinkListEmptyState query={query} activeFolder={activeFolder} dark={dark} onAdd={onAdd} />
      }
    />
  );
}
