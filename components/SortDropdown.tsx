import React, { useState } from 'react';
import { Pressable, View } from 'react-native';
import { AppText as Text } from './AppText';
import { GlassSurface } from './GlassSurface';
import { Icon } from './Icon';
import { styles } from '../styles';

export type SortOption<Value extends string> = { value: Value; label: string };

export function SortDropdown<Value extends string>({
  label,
  summary,
  value,
  options,
  onChange,
}: {
  label: string;
  summary: string;
  value: Value;
  options: readonly SortOption<Value>[];
  onChange: (value: Value) => void;
}) {
  const [expanded, setExpanded] = useState(false);
  const selected = options.find((option) => option.value === value);
  return (
    <GlassSurface style={styles.sortToolbar}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`${label}: ${selected?.label ?? value}`}
        accessibilityHint="Shows sort options"
        accessibilityState={{ expanded }}
        onPress={() => setExpanded((current) => !current)}
        style={({ pressed }) => [styles.sortControl, pressed && styles.controlDimmed]}
      >
        <Text style={styles.sortLabel}>{summary}</Text>
        <View style={styles.sortSelection}>
          <Text style={styles.sortValue}>{selected?.label ?? value}</Text>
          <Icon name={expanded ? 'chevronUp' : 'chevronDown'} size={16} />
        </View>
      </Pressable>
      {expanded &&
        options.map((option) => (
          <Pressable
            key={option.value}
            accessibilityRole="radio"
            accessibilityLabel={option.label}
            accessibilityState={{ checked: value === option.value }}
            onPress={() => {
              onChange(option.value);
              setExpanded(false);
            }}
            style={({ pressed }) => [styles.sortControl, pressed && styles.controlDimmed]}
          >
            <Text style={styles.sortOptionText}>{option.label}</Text>
            {value === option.value && <Icon name="check" size={18} />}
          </Pressable>
        ))}
    </GlassSurface>
  );
}
