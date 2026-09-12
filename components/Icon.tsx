import React from 'react';
import { ColorValue, Platform } from 'react-native';
import { SymbolView } from 'expo-symbols';
import Ionicons from '@expo/vector-icons/Ionicons';
import { tokens } from '../theme/tokens';
const symbols = {
  folder: ['folder', 'folder-outline'],
  folderFilled: ['folder.fill', 'folder'],
  newFolder: ['folder.badge.plus', 'folder-open-outline'],
  links: ['link', 'link-outline'],
  search: ['magnifyingglass', 'search-outline'],
  plus: ['plus', 'add'],
  back: ['chevron.left', 'chevron-back'],
  close: ['xmark', 'close'],
  more: ['ellipsis', 'ellipsis-horizontal'],
  chevronUp: ['chevron.up', 'chevron-up'],
  chevronDown: ['chevron.down', 'chevron-down'],
  check: ['checkmark', 'checkmark'],
} as const;
export function Icon({
  name,
  size = 24,
  color = tokens.color.accent,
}: {
  name: keyof typeof symbols;
  size?: number;
  color?: ColorValue;
}) {
  if (Platform.OS !== 'ios')
    return (
      <Ionicons name={symbols[name][1]} size={size} color={color as string} accessible={false} />
    );
  return (
    <SymbolView
      name={symbols[name][0]}
      tintColor={color}
      size={size}
      weight="regular"
      style={{ width: size, height: size }}
      accessible={false}
    />
  );
}
