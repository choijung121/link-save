import React from 'react';
import { FlatList, Image, Pressable, Text, View } from 'react-native';
import { styles } from '../styles';
import { Link } from '../types';

export function LinkList({ links, onEdit }: { links: Link[]; onEdit: (link: Link) => void }) {
  return (
    <FlatList
      data={links}
      keyExtractor={(link) => link.id}
      contentContainerStyle={styles.list}
      ListHeaderComponent={
        <View style={styles.listHeader}>
          <Text style={styles.section}>ALL LINKS</Text>
          <Text style={styles.count}>{links.length} saved</Text>
        </View>
      }
      renderItem={({ item }) => (
        <Pressable style={styles.card} onPress={() => onEdit(item)}>
          <Image
            source={{ uri: item.thumbnail || `https://image.thum.io/get/${item.url}` }}
            style={styles.thumb}
          />
          <View style={styles.cardBody}>
            <Text style={styles.cardTitle} numberOfLines={2}>
              {item.title || item.url}
            </Text>
            <Text style={styles.domain} numberOfLines={1}>
              {item.url.replace(/^https?:\/\//, '')}
            </Text>
            <View style={styles.meta}>
              <Text style={styles.pill}>{item.folder}</Text>
              {item.tags.slice(0, 2).map((tag) => (
                <Text key={tag} style={styles.tag}>
                  #{tag}
                </Text>
              ))}
            </View>
          </View>
        </Pressable>
      )}
      ListEmptyComponent={<Text style={styles.empty}>No saved links yet. Tap ＋ to add one.</Text>}
    />
  );
}
