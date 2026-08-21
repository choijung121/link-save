import React from 'react';
import { Text, View } from 'react-native';
import { styles } from '../styles';

export function LinkListHeader({ count }: { count: number }) {
  return (
    <View style={styles.listHeader}>
      <Text style={styles.count}>{count} saved</Text>
    </View>
  );
}
