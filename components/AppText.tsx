import React from 'react';
import { Text, TextProps, useWindowDimensions } from 'react-native';
/** Refresh native text measurements when Dynamic Type changes while the app is open. */
export function AppText(props: TextProps) {
  const { fontScale } = useWindowDimensions();
  return <Text key={fontScale} {...props} />;
}
