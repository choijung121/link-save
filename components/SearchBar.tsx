import React from 'react';
import { Text, TextInput, View } from 'react-native';
import { styles } from '../styles';

export function SearchBar({
  query,
  onChange,
  dark = false,
}: {
  query: string;
  onChange: (value: string) => void;
  dark?: boolean;
}) {
  return (
    <View style={[styles.search, dark && styles.searchDark]}>
      <Text style={[styles.searchIcon, dark && styles.searchIconDark]}>⌕</Text>
      <TextInput
        value={query}
        onChangeText={onChange}
        placeholderTextColor={dark ? '#A4A4AA' : '#8B8B8B'}
        style={[styles.searchInput, dark && styles.searchInputDark]}
      />
    </View>
  );
}
