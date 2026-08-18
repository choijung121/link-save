import React from 'react';
import { Pressable, Text } from 'react-native';
import { styles } from '../styles';

export function FloatingSaveButton({ onPress }: { onPress: () => void }) {
  return (
    <Pressable style={styles.floating} onPress={onPress}>
      <Text style={styles.floatingText}>＋ Save a link</Text>
    </Pressable>
  );
}
