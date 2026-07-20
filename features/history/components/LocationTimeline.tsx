import React from 'react';
import { View, StyleSheet, Text } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { MapPin, FileText, Activity } from 'lucide-react-native';
import { useTheme } from '@/hooks/useTheme';
import { Typography, Spacing, Radius, Shadows } from '@/theme';

interface LocationTimelineProps {
  locationCapturedAt?: number | null;
  surveyCreatedAt?: number | null;
  surveyUpdatedAt?: number | null;
  delay?: number;
}

export const LocationTimeline: React.FC<LocationTimelineProps> = ({ locationCapturedAt, surveyCreatedAt, surveyUpdatedAt, delay = 0 }) => {
  const { colors, isDark } = useTheme();

  return (
    <Animated.View 
      entering={FadeInDown.delay(delay).springify()}
      style={[styles.card, { backgroundColor: isDark ? colors.surface : '#ffffff', ...Shadows.sm }]}
    >
      <View style={styles.header}>
        <Activity size={20} color={colors.primary} style={{ marginRight: 8 }} />
        <Text style={[Typography.styles.h3, { color: colors.text }]}>Timeline</Text>
      </View>
      
      {locationCapturedAt && (
        <View style={styles.timelineItem}>
          <View style={styles.timelineLeft}>
            <View style={[styles.iconWrapper, { backgroundColor: colors.warning + '15' }]}>
              <MapPin size={16} color={colors.warning} />
            </View>
            <View style={[styles.timelineLine, { backgroundColor: colors.border }]} />
          </View>
          <View style={styles.contentWrapper}>
            <Text style={[Typography.styles.body, { color: colors.text, fontWeight: '500' }]}>Location Captured</Text>
            <Text style={[Typography.styles.caption, { color: colors.textSecondary }]}>
              {new Date(locationCapturedAt).toLocaleString()}
            </Text>
          </View>
        </View>
      )}

      {surveyCreatedAt && (
        <View style={styles.timelineItem}>
          <View style={styles.timelineLeft}>
            <View style={[styles.iconWrapper, { backgroundColor: colors.primary + '15' }]}>
              <FileText size={16} color={colors.primary} />
            </View>
            <View style={[styles.timelineLine, { backgroundColor: colors.border, opacity: surveyUpdatedAt ? 1 : 0 }]} />
          </View>
          <View style={[styles.contentWrapper, { borderBottomWidth: surveyUpdatedAt ? 1 : 0, borderBottomColor: colors.border }]}>
            <Text style={[Typography.styles.body, { color: colors.text, fontWeight: '500' }]}>Survey Created</Text>
            <Text style={[Typography.styles.caption, { color: colors.textSecondary }]}>
              {new Date(surveyCreatedAt).toLocaleString()}
            </Text>
          </View>
        </View>
      )}

      {surveyUpdatedAt && (
        <View style={styles.timelineItem}>
          <View style={styles.timelineLeft}>
            <View style={[styles.iconWrapper, { backgroundColor: colors.success + '15' }]}>
              <FileText size={16} color={colors.success} />
            </View>
          </View>
          <View style={styles.contentWrapper}>
            <Text style={[Typography.styles.body, { color: colors.text, fontWeight: '500' }]}>Last Updated</Text>
            <Text style={[Typography.styles.caption, { color: colors.textSecondary }]}>
              {new Date(surveyUpdatedAt).toLocaleString()}
            </Text>
          </View>
        </View>
      )}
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
  timelineItem: {
    flexDirection: 'row',
  },
  timelineLeft: {
    alignItems: 'center',
    marginRight: Spacing.md,
  },
  iconWrapper: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 2,
  },
  timelineLine: {
    width: 2,
    flex: 1,
    marginVertical: 4,
    zIndex: 1,
  },
  contentWrapper: {
    flex: 1,
    paddingBottom: Spacing.lg,
    justifyContent: 'center',
  },
});
