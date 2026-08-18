import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { styles } from '../styles';

export function Header({ onAdd }: { onAdd: () => void }) {
  return (
    <View style={styles.header}>
      <View>
        <Text style={styles.kicker}>YOUR LIBRARY</Text>
        <Text style={styles.title}>Saved links</Text>
      </View>
      <Pressable style={styles.add} onPress={onAdd}>
        <Text style={styles.addText}>＋</Text>
      </Pressable>
    </View>
  );
}
