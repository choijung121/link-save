import React from 'react';
import { StyleProp, View, ViewStyle } from 'react-native';
import { BlurView } from 'expo-blur';
import { useAccessibilityPreferences } from '../hooks/useAccessibilityPreferences';
import { styles } from '../styles';
import { tokens } from '../theme/tokens';

export function GlassSurface({
  children,
  style,
}: {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
}) {
  const { solidMaterials } = useAccessibilityPreferences();
  return (
    <View style={[styles.glassSurface, style]}>
      {solidMaterials ? (
        <View style={styles.solidMaterial} />
      ) : (
        <>
          <BlurView
            tint="systemChromeMaterial"
            intensity={tokens.material.intensity}
            style={styles.materialFill}
          />
          <View style={styles.glassTint} />
        </>
      )}
      {children}
    </View>
  );
}
