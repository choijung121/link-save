import { AppText as Text } from './AppText';
import React, { useEffect, useRef, useState } from 'react';
import { Pressable, View } from 'react-native';
import { Icon } from './Icon';
import { tokens } from '../theme/tokens';
import { styles } from '../styles';
import { Folder, Link } from '../types';
import { newId, validateUrl } from '../lib/library';
import { Button, Field, FormSheet } from './FormControls';

type Props = {
  visible: boolean;
  folders: Folder[];
  defaultFolder?: string;
  initial: Link | null;
  onClose: () => void;
  onSave: (link: Link) => Promise<void>;
};
export function Composer({ visible, folders, initial, defaultFolder, onClose, onSave }: Props) {
  const [url, setUrl] = useState('');
  const [title, setTitle] = useState('');
  const [tags, setTags] = useState('');
  const [folder, setFolder] = useState<string | undefined>();
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const submitting = useRef(false);
  useEffect(() => {
    if (!visible) return;
    setUrl(initial?.url || '');
    setTitle(initial?.title || '');
    setTags(initial?.tags.join(', ') || '');
    setFolder(initial ? initial.folderId : defaultFolder);
    setError('');
  }, [initial, visible, defaultFolder]);
  const submit = async () => {
    if (submitting.current) return;
    let normalized: string;
    try {
      normalized = validateUrl(url);
    } catch (error) {
      setError((error as Error).message);
      return;
    }
    submitting.current = true;
    setBusy(true);
    setError('');
    try {
      await onSave({
        ...initial,
        id: initial?.id || newId(),
        url: normalized,
        title: title.trim() || normalized,
        tags: [
          ...new Set(
            tags
              .split(',')
              .map((tag) => tag.trim())
              .filter(Boolean)
          ),
        ],
        folderId: folder,
        thumbnail: initial?.url === normalized ? initial.thumbnail : undefined,
        createdAt: initial?.createdAt || new Date().toISOString(),
      });
    } catch {
      setError('Could not save this link. Your input is kept; please try again.');
    } finally {
      submitting.current = false;
      setBusy(false);
    }
  };
  return (
    <FormSheet
      visible={visible}
      title={initial ? 'Edit link' : 'Save a link'}
      busy={busy}
      onClose={onClose}
    >
      <Field
        label="Link URL"
        value={url}
        onChange={(value) => {
          setUrl(value);
          if (error) setError('');
        }}
        onBlur={() => {
          if (!url.trim()) return;
          try {
            validateUrl(url);
            setError('');
          } catch (error) {
            setError((error as Error).message);
          }
        }}
        placeholder="https://example.com"
        url
        disabled={busy}
      />
      <Field
        label="Title"
        value={title}
        onChange={setTitle}
        placeholder="Give it a helpful name"
        disabled={busy}
      />
      <Field
        label="Tags (comma separated)"
        value={tags}
        onChange={setTags}
        placeholder="design, inspiration"
        disabled={busy}
      />
      <Text style={styles.label}>Folder</Text>
      <View style={styles.choices}>
        {[{ id: undefined, name: 'No folder' }, ...folders].map((item) => (
          <Pressable
            key={item.id || 'unfiled'}
            accessibilityRole="button"
            accessibilityState={{ selected: folder === item.id, disabled: busy }}
            disabled={busy}
            onPress={() => setFolder(item.id)}
            style={({ pressed }) => [
              styles.choice,
              folder === item.id && styles.choiceActive,
              pressed && styles.controlDimmed,
            ]}
          >
            {folder === item.id ? (
              <Icon name="check" size={18} color={tokens.color.onAccent} />
            ) : null}
            <Text style={[styles.choiceText, folder === item.id && styles.choiceTextActive]}>
              {item.name}
            </Text>
          </Pressable>
        ))}
      </View>
      {error ? (
        <Text accessibilityRole="alert" style={styles.errorText}>
          {error}
        </Text>
      ) : null}
      <Button
        label={busy ? 'Saving…' : 'Save link'}
        disabled={busy}
        onPress={() => void submit()}
      />
    </FormSheet>
  );
}
