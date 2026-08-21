import React from 'react';
import { Image, Pressable, Text, View } from 'react-native';
import { styles } from '../styles';
import { Link } from '../types';

export function LinkRow({
  link,
  dark = false,
  onOpen,
  onEdit,
}: {
  link: Link;
  dark?: boolean;
  onOpen: (link: Link) => void;
  onEdit: (link: Link) => void;
}) {
  return (
    <Pressable
      style={[styles.card, dark && styles.darkCard]}
      onPress={() => onOpen(link)}
      onLongPress={() => onEdit(link)}
      accessibilityLabel={`Open ${link.title}`}
    >
      <Image
        source={{ uri: link.thumbnail || `https://image.thum.io/get/${link.url}` }}
        style={[styles.thumb, dark && styles.darkThumb]}
      />
      <View style={[styles.cardBody, dark && styles.darkCardBody]}>
        <Text style={[styles.cardTitle, dark && styles.darkCardTitle]} numberOfLines={2}>
          {link.title || link.url}
        </Text>
        <Text style={[styles.domain, dark && styles.darkDomain]} numberOfLines={1}>
          {link.url.replace(/^https?:\/\//, '')}
        </Text>
        {!dark && (
          <View style={styles.meta}>
            {link.folder && <Text style={styles.pill}>{link.folder}</Text>}
            {link.tags.slice(0, 2).map((tag) => (
              <Text key={tag} style={styles.tag}>
                #{tag}
              </Text>
            ))}
          </View>
        )}
      </View>
    </Pressable>
  );
}
