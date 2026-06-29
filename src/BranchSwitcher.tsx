import { useState } from 'react';
import {
  ActivityIndicator,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

import { resetBranchOverride, switchToBranch } from './qaBranchSwitch';

type BtnProps = {
  label: string;
  onPress: () => void;
  disabled?: boolean;
  variant?: 'solid' | 'outline' | 'ghost';
};

function Btn({ label, onPress, disabled, variant = 'solid' }: BtnProps) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={[
        styles.btn,
        variant === 'solid' && styles.btnSolid,
        variant === 'outline' && styles.btnOutline,
        variant === 'ghost' && styles.btnGhost,
        disabled && styles.btnDisabled,
      ]}>
      <Text style={[styles.btnText, variant !== 'solid' && styles.btnTextDark]}>{label}</Text>
    </Pressable>
  );
}

export function BranchSwitcher() {
  const [open, setOpen] = useState(false);
  const [branch, setBranch] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const run = async (action: () => Promise<void>) => {
    setBusy(true);
    setError(null);
    try {
      await action();
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Something went wrong');
      setBusy(false);
    }
  };

  return (
    <>
      <Btn label="Open branch switcher" onPress={() => setOpen(true)} />

      <Modal visible={open} transparent animationType="fade" onRequestClose={() => setOpen(false)}>
        <View style={styles.backdrop}>
          <View style={styles.card}>
            <Text style={styles.title}>Switch QA branch</Text>
            <Text style={styles.subtitle}>Enter the branch / channel name a dev shared.</Text>

            <TextInput
              value={branch}
              onChangeText={setBranch}
              autoCapitalize="none"
              autoCorrect={false}
              editable={!busy}
              placeholder="e.g. feat-x"
              placeholderTextColor="#999"
              style={styles.input}
            />

            {error ? <Text style={styles.error}>{error}</Text> : null}

            {busy ? (
              <ActivityIndicator style={{ marginTop: 12 }} />
            ) : (
              <View style={{ gap: 8, marginTop: 8 }}>
                <Btn
                  label="Switch & reload"
                  disabled={!branch.trim()}
                  onPress={() => run(() => switchToBranch(branch))}
                />
                <Btn
                  label="Reset to default"
                  variant="outline"
                  onPress={() => run(resetBranchOverride)}
                />
                <Btn label="Close" variant="ghost" onPress={() => setOpen(false)} />
              </View>
            )}
          </View>
        </View>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  card: { backgroundColor: '#fff', borderRadius: 16, padding: 20, gap: 8 },
  title: { fontSize: 18, fontWeight: '700' },
  subtitle: { fontSize: 13, color: '#666' },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 10,
    padding: 12,
    marginTop: 4,
  },
  error: { color: '#d00', marginTop: 4 },
  btn: { borderRadius: 10, paddingVertical: 12, paddingHorizontal: 16, alignItems: 'center' },
  btnSolid: { backgroundColor: '#0a7ea4' },
  btnOutline: { borderWidth: 1, borderColor: '#0a7ea4' },
  btnGhost: { backgroundColor: 'transparent' },
  btnDisabled: { opacity: 0.4 },
  btnText: { color: '#fff', fontWeight: '600' },
  btnTextDark: { color: '#0a7ea4' },
});
