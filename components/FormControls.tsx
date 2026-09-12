import { AppText as Text } from './AppText';
import React from 'react';
import {
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  TextInput,
  View,
  useWindowDimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAccessibilityPreferences } from '../hooks/useAccessibilityPreferences';
import { styles } from '../styles';
import { tokens } from '../theme/tokens';
export function Button({
  label,
  onPress,
  disabled = false,
}: {
  label: string;
  onPress: () => void;
  disabled?: boolean;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled, busy: disabled }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [styles.saveButton, (disabled || pressed) && styles.controlDimmed]}
    >
      <Text style={styles.saveText}>{label}</Text>
    </Pressable>
  );
}
export function Field({
  label,
  value,
  onChange,
  onBlur,
  placeholder,
  autoFocus = false,
  url = false,
  disabled = false,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  onBlur?: () => void;
  placeholder: string;
  autoFocus?: boolean;
  url?: boolean;
  disabled?: boolean;
}) {
  const { fontScale } = useWindowDimensions();
  return (
    <>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        accessibilityLabel={label}
        editable={!disabled}
        autoFocus={autoFocus}
        value={value}
        onChangeText={onChange}
        onBlur={onBlur}
        placeholder={placeholder}
        placeholderTextColor={tokens.color.secondary}
        autoCapitalize={url ? 'none' : 'sentences'}
        autoCorrect={!url}
        keyboardType={url ? 'url' : 'default'}
        returnKeyType="done"
        allowFontScaling={false}
        style={[
          styles.input,
          {
            fontSize: tokens.type.body * fontScale,
            minHeight: Math.max(
              tokens.layout.field,
              tokens.typography.bodyLeading * fontScale + tokens.space.xl
            ),
          },
        ]}
      />
    </>
  );
}
export function FormSheet({
  visible,
  title,
  busy,
  onClose,
  children,
}: {
  visible: boolean;
  title: string;
  busy: boolean;
  onClose: () => void;
  children: React.ReactNode;
}) {
  const { reduceMotion } = useAccessibilityPreferences();
  return (
    <Modal
      visible={visible}
      animationType={reduceMotion ? 'none' : 'slide'}
      presentationStyle={Platform.OS === 'ios' ? 'pageSheet' : 'fullScreen'}
      onRequestClose={() => {
        if (!busy) onClose();
      }}
    >
      <SafeAreaView
        edges={
          Platform.OS === 'ios' ? ['bottom', 'left', 'right'] : ['top', 'bottom', 'left', 'right']
        }
        style={styles.sheetScreen}
      >
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={styles.sheetScreen}
        >
          <View style={styles.sheetNavigation}>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Cancel editing"
              disabled={busy}
              onPress={onClose}
              style={({ pressed }) => [
                styles.cancelButton,
                (busy || pressed) && styles.controlDimmed,
              ]}
            >
              <Text style={styles.cancelText}>Cancel</Text>
            </Pressable>
            <Text accessibilityRole="header" style={styles.sheetTitle}>
              {title}
            </Text>
          </View>
          <ScrollView
            keyboardShouldPersistTaps="handled"
            keyboardDismissMode="interactive"
            contentContainerStyle={styles.sheetContent}
          >
            {children}
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </Modal>
  );
}
