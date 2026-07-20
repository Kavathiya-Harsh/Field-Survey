import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Alert } from 'react-native';
import * as Haptics from 'expo-haptics';
import { useRouter } from 'expo-router';
import { useSurveyStore } from '@/store/survey.store';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/EmptyState';
import { Toast } from '@/components/ui/Toast';
import { Typography, Spacing } from '@/theme';
import { useTheme } from '@/hooks/useTheme';
import { Ionicons } from '@expo/vector-icons';
import { MiniMap } from '@/features/location/components/MiniMap';

export default function SurveyPreviewScreen() {
  const { draft, addSurvey } = useSurveyStore();
  const { colors } = useTheme();
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [toastMsg, setToastMsg] = useState('');

  if (!draft) {
    return (
      <View style={[styles.centered, { backgroundColor: colors.background }]}>
        <EmptyState
          icon="document-outline"
          title="No Draft Found"
          description="It looks like you haven't started a survey yet."
          actionLabel="Create Survey"
          onAction={() => router.replace('/survey/create')}
        />
      </View>
    );
  }

  const handleSubmit = () => {
    Alert.alert(
      "Submit Survey",
      "Are you sure you want to finalize and submit this survey? Please verify all information is correct.",
      [
        { text: "Review Again", style: "cancel" },
        { 
          text: "Confirm Submit", 
          style: "default",
          onPress: () => processSubmission()
        }
      ]
    );
  };

  const processSubmission = () => {
    setIsSubmitting(true);
    // Simulate slight network delay
    setTimeout(() => {
      addSurvey(draft as any); // The store takes Omit<Survey, id|createdAt...>, which draft satisfies
      setIsSubmitting(false);
      setToastMsg('Survey submitted successfully!');
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      
      setTimeout(() => {
        router.replace('/(drawer)/(tabs)');
      }, 800);
    }, 1000);
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={[Typography.styles.h2, { color: colors.text, marginBottom: Spacing.sm }]}>Review Survey</Text>
        <Text style={[Typography.styles.body, { color: colors.textSecondary, marginBottom: Spacing.lg }]}>
          Please verify all information before submitting.
        </Text>
        
        <Card>
          <View style={styles.row}>
            <Text style={[Typography.styles.label, { color: colors.textSecondary, flex: 1 }]}>Site Name</Text>
            <Text style={[Typography.styles.body, { color: colors.text, flex: 2 }]}>{draft.siteName}</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.row}>
            <Text style={[Typography.styles.label, { color: colors.textSecondary, flex: 1 }]}>Client</Text>
            <Text style={[Typography.styles.body, { color: colors.text, flex: 2 }]}>{draft.clientName}</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.row}>
            <Text style={[Typography.styles.label, { color: colors.textSecondary, flex: 1 }]}>Priority</Text>
            <Text style={[Typography.styles.body, { color: colors.text, flex: 2, textTransform: 'capitalize' }]}>{draft.priority}</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.row}>
            <Text style={[Typography.styles.label, { color: colors.textSecondary, flex: 1 }]}>Date</Text>
            <Text style={[Typography.styles.body, { color: colors.text, flex: 2 }]}>{draft.date ? new Date(draft.date).toLocaleDateString() : 'N/A'}</Text>
          </View>
        </Card>

        {draft.location && (
          <>
            <Text style={[Typography.styles.h3, { color: colors.text, marginVertical: Spacing.md }]}>Location</Text>
            <MiniMap location={draft.location as import('@/features/location/types').LocationData} />
          </>
        )}

        {draft.contact && (
          <>
            <Text style={[Typography.styles.h3, { color: colors.text, marginVertical: Spacing.md }]}>Primary Contact</Text>
            <Card>
              <View style={styles.row}>
                <Ionicons name="person" size={20} color={colors.primary} style={{ marginRight: Spacing.sm }} />
                <View style={{ flex: 1 }}>
                  <Text style={[Typography.styles.body, { color: colors.text, fontWeight: '600' }]}>
                    {draft.contact.name}
                  </Text>
                  {draft.contact.phoneNumber && (
                    <Text style={[Typography.styles.caption, { color: colors.textSecondary, marginTop: 2 }]}>
                      {draft.contact.phoneNumber}
                    </Text>
                  )}
                </View>
              </View>
            </Card>
          </>
        )}

        <Text style={[Typography.styles.h3, { color: colors.text, marginVertical: Spacing.md }]}>Description</Text>
        <Card>
          <Text style={[Typography.styles.body, { color: colors.text }]}>{draft.description || 'No description provided.'}</Text>
        </Card>

        {draft.notes && (
          <>
            <Text style={[Typography.styles.h3, { color: colors.text, marginVertical: Spacing.md }]}>Additional Notes</Text>
            <Card>
              <Text style={[Typography.styles.body, { color: colors.text }]}>{draft.notes}</Text>
            </Card>
          </>
        )}

        <View style={styles.actions}>
          <Button
            title="Edit Survey"
            variant="outline"
            onPress={() => router.back()}
            style={styles.actionBtn}
            disabled={isSubmitting}
          />
          <Button
            title="Submit Survey"
            onPress={handleSubmit}
            loading={isSubmitting}
            style={styles.actionBtn}
          />
        </View>
      </ScrollView>

      <Toast 
        visible={!!toastMsg}
        message={toastMsg}
        type="success"
        onHide={() => setToastMsg('')}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: Spacing.md, paddingBottom: Spacing.xxxl },
  centered: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  row: { flexDirection: 'row', paddingVertical: Spacing.sm, alignItems: 'center' },
  divider: { height: 1, backgroundColor: '#e2e8f0', marginVertical: Spacing.xs },
  actions: { flexDirection: 'row', gap: Spacing.md, marginTop: Spacing.xl },
  actionBtn: { flex: 1 },
});
