import { AppText as Text } from './AppText';
import React from 'react';
import { TextInput, View, useWindowDimensions } from 'react-native';
import { tokens } from '../theme/tokens';
import { Icon } from './Icon';
import { styles } from '../styles';

export function SearchBar({
  query,
  onChange,
}: {
  query: string;
  onChange: (value: string) => void;
}) {
  const { fontScale } = useWindowDimensions();
  return (
    <View style={styles.search}>
      <Icon name="search" size={20} color={tokens.color.secondary} />
      <TextInput
        accessibilityLabel="Search links"
        placeholder="Search links"
        autoCapitalize="none"
        autoCorrect={false}
        clearButtonMode="while-editing"
        value={query}
        onChangeText={onChange}
        placeholderTextColor={tokens.color.secondary}
        allowFontScaling={false}
        style={[
          styles.searchInput,
          {
            fontSize: tokens.type.body * fontScale,
            minHeight: Math.max(
              tokens.layout.touch,
              tokens.typography.bodyLeading * fontScale + tokens.space.lg
            ),
          },
        ]}
      />
    </View>
  );
}
