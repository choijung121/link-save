import { AppText as Text } from './AppText';
import React from 'react';
import { Pressable, View, useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { BlurView } from 'expo-blur';
import { useAccessibilityPreferences } from '../hooks/useAccessibilityPreferences';
import { styles } from '../styles';
import { tokens } from '../theme/tokens';
import { Icon } from './Icon';
export function FolderNavigation({
  view,
  onFolders,
  onAdd,
  onAllLinks,
}: {
  view: 'folders' | 'all';
  onFolders: () => void;
  onAdd: () => void;
  onAllLinks: () => void;
}) {
  const insets = useSafeAreaInsets();
  const { fontScale } = useWindowDimensions();
  const { solidMaterials } = useAccessibilityPreferences();
  return (
    <View
      pointerEvents="box-none"
      style={[
        styles.bottomChrome,
        {
          bottom: insets.bottom + tokens.space.sm,
          left: Math.max(insets.left, tokens.space.lg),
          right: Math.max(insets.right, tokens.space.lg),
        },
      ]}
    >
      <View style={styles.tabMaterial}>
        {solidMaterials ? (
          <View style={styles.solidMaterial} />
        ) : (
          <BlurView
            tint="systemChromeMaterial"
            intensity={tokens.material.intensity}
            style={styles.materialFill}
          />
        )}
        <View style={styles.tabItems}>
          {(
            [
              {
                id: 'folders',
                label: 'Folders',
                icon: 'folder',
                activeIcon: 'folderFilled',
                onPress: onFolders,
              },
              {
                id: 'all',
                label: 'All links',
                icon: 'links',
                activeIcon: 'links',
                onPress: onAllLinks,
              },
            ] as const
          ).map((tab) => (
            <Pressable
              key={tab.id}
              accessibilityRole="tab"
              accessibilityLabel={tab.label}
              accessibilityState={{ selected: view === tab.id }}
              onPress={tab.onPress}
              style={({ pressed }) => [
                styles.folderNavItem,
                view === tab.id && styles.folderNavItemActive,
                pressed && styles.controlDimmed,
              ]}
            >
              <Icon
                name={view === tab.id ? tab.activeIcon : tab.icon}
                size={24}
                color={view === tab.id ? tokens.color.accent : tokens.color.secondary}
              />
              <Text style={[styles.folderNavText, view === tab.id && styles.folderNavTextActive]}>
                {tab.label}
              </Text>
            </Pressable>
          ))}
        </View>
      </View>
      {fontScale <= 1.5 ? (
        <Pressable
          onPress={onAdd}
          accessibilityRole="button"
          accessibilityLabel="Save a link"
          accessibilityHint="Opens the link editor"
          style={({ pressed }) => [
            styles.composeAction,
            { minHeight: Math.max(58, 32 + 20 * fontScale) },
            pressed && styles.controlDimmed,
          ]}
        >
          <Icon name="plus" size={28} color={tokens.color.onAccent} />
        </Pressable>
      ) : null}
    </View>
  );
}
