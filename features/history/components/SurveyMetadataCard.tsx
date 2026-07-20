import React from 'react';
import { View, StyleSheet, Text } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { FileText } from 'lucide-react-native';
import { useTheme } from '@/hooks/useTheme';
import { Typography, Spacing, Radius, Shadows } from '@/theme';

interface SurveyMetadataCardProps {
  surveyId: string;
  surveyName: string;
  clientName: string;
  priority: string;
  delay?: number;
}

export const SurveyMetadataCard: React.FC<SurveyMetadataCardProps> = ({ surveyId, surveyName, clientName, priority, delay = 0 }) => {
  const { colors, isDark } = useTheme();

  return (
    <Animated.View 
      entering={FadeInDown.delay(delay).springify()}
      style={[styles.card, { backgroundColor: isDark ? colors.surface : '#ffffff', ...Shadows.sm }]}
    >
      <View style={styles.header}>
        <FileText size={20} color={colors.primary} style={{ marginRight: 8 }} />
        <Text style={[Typography.styles.h3, { color: colors.text }]}>Survey Information</Text>
      </View>
      
      <View style={styles.row}>
        <Text style={[Typography.styles.caption, { color: colors.textSecondary, flex: 1 }]}>Survey Name</Text>
        <Text style={[Typography.styles.body, { color: colors.text, flex: 2, textAlign: 'right' }]} numberOfLines={1}>
          {surveyName}
        </Text>
      </View>
      
      <View style={styles.row}>
        <Text style={[Typography.styles.caption, { color: colors.textSecondary, flex: 1 }]}>Client</Text>
        <Text style={[Typography.styles.body, { color: colors.text, flex: 2, textAlign: 'right' }]} numberOfLines={1}>
          {clientName}
        </Text>
      </View>

      <View style={styles.row}>
        <Text style={[Typography.styles.caption, { color: colors.textSecondary, flex: 1 }]}>Priority</Text>
        <Text style={[Typography.styles.body, { color: priority === 'high' ? colors.error : colors.text, flex: 2, textAlign: 'right', textTransform: 'capitalize' }]}>
          {priority}
        </Text>
      </View>
      
      <View style={[styles.row, { borderBottomWidth: 0, paddingBottom: 0 }]}>
        <Text style={[Typography.styles.caption, { color: colors.textSecondary, flex: 1 }]}>ID</Text>
        <Text style={[Typography.styles.caption, { color: colors.textTertiary, flex: 2, textAlign: 'right' }]} numberOfLines={1}>
          {surveyId}
        </Text>
      </View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  card: {
    marginHorizontal: Spacing.lg,
    padding: Spacing.lg,
    borderRadius: Radius.lg,
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.03)',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: Spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0,0,0,0.05)',
  }
});
