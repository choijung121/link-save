import React, { useEffect, useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from 'react-native';
import { styles } from '../styles';
import { Link } from '../types';

type Props = {
  visible: boolean;
  folders: string[];
  defaultFolder?: string;
  initial: Link | null;
  onClose: () => void;
  onSave: (link: Link) => void;
};

export function Composer({ visible, folders, initial, defaultFolder, onClose, onSave }: Props) {
  const [url, setUrl] = useState('');
  const [title, setTitle] = useState('');
  const [tags, setTags] = useState('');
  const [folder, setFolder] = useState('No folder');
  useEffect(() => {
    setUrl(initial?.url || '');
    setTitle(initial?.title || '');
    setTags(initial?.tags.join(', ') || '');
    setFolder(initial?.folder || defaultFolder || 'No folder');
  }, [initial, visible, folders, defaultFolder]);
  const submit = () => {
    if (!url.trim()) return Alert.alert('Add a link', 'Paste a URL to continue.');
    const normalizedUrl = url.startsWith('http') ? url : `https://${url}`;
    onSave({
      id: initial?.id || Date.now().toString(),
      url: normalizedUrl,
      title: title.trim() || normalizedUrl,
      tags: tags
        .split(',')
        .map((tag) => tag.trim())
        .filter(Boolean),
      folder: folder === 'No folder' ? undefined : folder,
      thumbnail: initial?.thumbnail,
      createdAt: initial?.createdAt || new Date().toISOString(),
    });
  };
  return (
    <Modal visible={visible} animationType="slide" transparent>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.overlay}
      >
        <View style={styles.sheet}>
          <View style={styles.sheetHead}>
            <Text style={styles.sheetTitle}>{initial ? 'Edit link' : 'Save a link'}</Text>
            <Pressable onPress={onClose}>
              <Text style={styles.close}>×</Text>
            </Pressable>
          </View>
          <Field
            label="LINK URL"
            value={url}
            onChange={setUrl}
            placeholder="Paste a link here"
            autoFocus={!initial}
          />
          <Field
            label="TITLE"
            value={title}
            onChange={setTitle}
            placeholder="Give it a helpful name"
          />
          <Field
            label={
              <Text>
                TAGS <Text style={styles.hint}>(comma separated)</Text>
              </Text>
            }
            value={tags}
            onChange={setTags}
            placeholder="design, inspiration"
          />
          <Text style={styles.label}>FOLDER</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {['No folder', ...folders].map((item) => (
              <Pressable
                key={item}
                onPress={() => setFolder(item)}
                style={[styles.choice, folder === item && styles.choiceActive]}
              >
                <Text style={[styles.choiceText, folder === item && styles.choiceTextActive]}>
                  {item}
                </Text>
              </Pressable>
            ))}
          </ScrollView>
          <Pressable style={styles.saveButton} onPress={submit}>
            <Text style={styles.saveText}>Save link</Text>
          </Pressable>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

function Field({
  label,
  value,
  onChange,
  placeholder,
  autoFocus = false,
}: {
  label: React.ReactNode;
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  autoFocus?: boolean;
}) {
  return (
    <>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        autoFocus={autoFocus}
        value={value}
        onChangeText={onChange}
        placeholder={placeholder}
        autoCapitalize="none"
        style={styles.input}
      />
    </>
  );
}
