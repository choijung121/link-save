import { AppText as Text } from './AppText';
import React, { useEffect, useRef, useState } from 'react';
import {} from 'react-native';
import { styles } from '../styles';
import { Button, Field, FormSheet } from './FormControls';
export function FolderEditor({
  visible,
  onClose,
  onSave,
}: {
  visible: boolean;
  onClose: () => void;
  onSave: (name: string) => Promise<void>;
}) {
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const submitting = useRef(false);
  useEffect(() => {
    if (visible) {
      setName('');
      setError('');
    }
  }, [visible]);
  const submit = async () => {
    if (submitting.current) return;
    if (!name.trim()) {
      setError('Enter a folder name.');
      return;
    }
    submitting.current = true;
    setBusy(true);
    setError('');
    try {
      await onSave(name.trim());
    } catch (error) {
      setError(
        error instanceof Error && error.message.includes('already exists')
          ? error.message
          : 'Could not save this folder. Please try again.'
      );
    } finally {
      submitting.current = false;
      setBusy(false);
    }
  };
  return (
    <FormSheet visible={visible} title="Create folder" busy={busy} onClose={onClose}>
      <Field
        label="Folder name"
        value={name}
        onChange={setName}
        placeholder="e.g. Travel"
        disabled={busy}
      />
      {error ? (
        <Text accessibilityRole="alert" style={styles.errorText}>
          {error}
        </Text>
      ) : null}
      <Button
        label={busy ? 'Saving…' : 'Create folder'}
        disabled={busy}
        onPress={() => void submit()}
      />
    </FormSheet>
  );
}
