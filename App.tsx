import { StatusBar } from 'expo-status-bar';
import * as Updates from 'expo-updates';
import { SafeAreaView, StyleSheet, Text, View } from 'react-native';

import { BranchSwitcher } from './src/BranchSwitcher';

function Info({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.row}>
      <Text style={styles.rowLabel}>{label}</Text>
      <Text style={styles.rowValue}>{value}</Text>
    </View>
  );
}

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="auto" />
      <Text style={styles.h1}>QA Switcher Test</Text>
      <Text style={styles.tagline}>
        Edit this banner text, re-publish, and watch it change.
      </Text>

      <View style={styles.banner}>
        <Text style={styles.bannerText}>👋 staging branch — v3 dev</Text>
      </View>

      <View style={styles.infoBox}>
        <Info label="Channel" value={Updates.channel ?? '—'} />
        <Info label="Runtime version" value={Updates.runtimeVersion ?? '—'} />
        <Info label="Update ID" value={Updates.updateId ?? 'embedded'} />
        <Info
          label="Embedded launch"
          value={String(Updates.isEmbeddedLaunch)}
        />
        <Info label="Updates enabled" value={String(Updates.isEnabled)} />
      </View>

      <BranchSwitcher />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 20,
    gap: 16,
    justifyContent: 'center',
  },
  h1: { fontSize: 24, fontWeight: '800', textAlign: 'center' },
  tagline: { fontSize: 13, color: '#666', textAlign: 'center' },
  banner: {
    backgroundColor: '#E6F4FE',
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
  },
  bannerText: { fontSize: 18, fontWeight: '700' },
  infoBox: {
    borderWidth: 1,
    borderColor: '#eee',
    borderRadius: 12,
    padding: 12,
    gap: 6,
  },
  row: { flexDirection: 'row', justifyContent: 'space-between' },
  rowLabel: { color: '#666' },
  rowValue: { fontWeight: '600', maxWidth: '60%', textAlign: 'right' },
});
