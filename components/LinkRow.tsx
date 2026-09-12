import { AppText as Text } from './AppText';
import React, { useEffect, useState } from 'react';
import { Image, Pressable, View } from 'react-native';
import { Icon } from './Icon';
import { styles } from '../styles';
import { Link } from '../types';
export function LinkRow({
  link,
  onOpen,
  onEdit,
}: {
  link: Link;
  onOpen: (link: Link) => void;
  onEdit: (link: Link) => void;
}) {
  const [failed, setFailed] = useState(false);
  useEffect(() => setFailed(false), [link.thumbnail, link.url]);
  let domain = link.url;
  try {
    domain = new URL(link.url).hostname;
  } catch {}
  return (
    <View style={styles.linkRow}>
      <Pressable
        accessibilityRole="link"
        style={({ pressed }) => [styles.linkMain, pressed && styles.controlDimmed]}
        onPress={() => onOpen(link)}
        onLongPress={() => onEdit(link)}
        accessibilityLabel={`Open ${link.title}`}
      >
        {link.thumbnail && !failed ? (
          <Image
            source={{ uri: link.thumbnail }}
            onError={() => setFailed(true)}
            style={styles.thumbnail}
          />
        ) : (
          <View style={[styles.thumbnail, styles.previewPlaceholder]}>
            <Text style={styles.previewLetter}>{domain.charAt(0).toUpperCase()}</Text>
          </View>
        )}
        <View style={styles.linkBody}>
          <Text style={styles.linkTitle}>{link.title || link.url}</Text>
          <Text style={styles.domain} numberOfLines={1}>
            {domain}
          </Text>
        </View>
      </Pressable>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`More actions for ${link.title}`}
        onPress={() => onEdit(link)}
        style={({ pressed }) => [styles.iconButton, pressed && styles.controlDimmed]}
      >
        <Icon name="more" size={22} />
      </Pressable>
    </View>
  );
}
