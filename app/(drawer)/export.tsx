import React from 'react';
import { View, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '@/hooks/useTheme';
import { Header } from '@/components/ui/Header';
import { EmptyState } from '@/components/ui/EmptyState';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

export default function ExportScreen() {
  const { colors } = useTheme();
  const router = useRouter();

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['bottom']}>
      <Header
        title="Export Data"
        leftElement={
          <Ionicons name="arrow-back" size={24} color={colors.text} onPress={() => router.back()} />
        }
      />
      <EmptyState
        icon="download-outline"
        title="Export Module"
        description="Select surveys or history date ranges to export as PDF or CSV."
        actionLabel="Export All Data"
        onAction={() => {}}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({ container: { flex: 1 } });
