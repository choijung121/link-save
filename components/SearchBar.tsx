import React from 'react';
import { Text, TextInput, View } from 'react-native';
import { styles } from '../styles';

export function SearchBar({
  query,
  onChange,
}: {
  query: string;
  onChange: (value: string) => void;
}) {
  return (
    <View style={styles.search}>
      <Text style={styles.searchIcon}>⌕</Text>
      <TextInput
        placeholder="Search links, tags, folders..."
        value={query}
        onChangeText={onChange}
        style={styles.searchInput}
      />
    </View>
  );
}
