import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/hooks/useTheme';
import { Spacing, Radius, Shadows } from '@/theme';
import { Survey } from '@/features/survey/types';

interface RecentSurveyListProps {
  surveys: Survey[];
  onSurveyPress: (survey: Survey) => void;
  onSeeAll: () => void;
}

function SurveyRow({ survey, index, onPress }: { survey: Survey; index: number; onPress: () => void }) {
  const { colors, isDark } = useTheme();

  const priorityColor = survey.priority === 'high' ? colors.error
    : survey.priority === 'medium' ? colors.warning : colors.primary;

  const statusColor = survey.status === 'completed' ? colors.success : colors.warning;
  const dateStr = new Date(survey.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });

  return (
    <Animated.View entering={FadeInDown.delay(500 + index * 80).duration(400).springify()}>
      <TouchableOpacity
        activeOpacity={0.7}
        onPress={onPress}
        style={[styles.row, { backgroundColor: isDark ? colors.surface : '#ffffff', borderColor: isDark ? colors.border : '#F1F5F9', ...Shadows.sm }]}
      >
        {/* Priority indicator */}
        <View style={[styles.priorityBar, { backgroundColor: priorityColor }]} />

        <View style={styles.rowContent}>
          <View style={styles.rowTop}>
            <Text style={[styles.siteName, { color: colors.text }]} numberOfLines={1}>{survey.siteName}</Text>
            <View style={[styles.statusDot, { backgroundColor: statusColor + '20' }]}>
              <View style={[styles.statusDotInner, { backgroundColor: statusColor }]} />
            </View>
          </View>
          <Text style={[styles.clientName, { color: colors.textSecondary }]} numberOfLines={1}>{survey.clientName}</Text>
          <View style={styles.rowBottom}>
            <Text style={[styles.dateText, { color: colors.textTertiary }]}>{dateStr}</Text>
            {survey.photos && survey.photos.length > 0 && (
              <View style={styles.photoBadge}>
                <Ionicons name="camera-outline" size={12} color={colors.textTertiary} />
                <Text style={[styles.photoCount, { color: colors.textTertiary }]}>{survey.photos.length}</Text>
              </View>
            )}
          </View>
        </View>

        <Ionicons name="chevron-forward" size={18} color={colors.textDisabled} />
      </TouchableOpacity>
    </Animated.View>
  );
}

export const RecentSurveyList = React.memo(function RecentSurveyList({ surveys, onSurveyPress, onSeeAll }: RecentSurveyListProps) {
  const { colors, isDark } = useTheme();

  return (
    <View style={styles.container}>
      <View style={styles.sectionHeader}>
        <Text style={[styles.sectionTitle, { color: colors.textSecondary }]}>Recent Activity</Text>
        <TouchableOpacity onPress={onSeeAll}>
          <Text style={[styles.seeAll, { color: colors.primary }]}>See All</Text>
        </TouchableOpacity>
      </View>

      {surveys.length === 0 ? (
        <View style={[styles.emptyCard, { borderColor: colors.border, backgroundColor: isDark ? colors.surface : '#F8FAFC' }]}>
          <Ionicons name="folder-open-outline" size={36} color={colors.textDisabled} />
          <Text style={[styles.emptyText, { color: colors.textSecondary }]}>No surveys yet</Text>
          <Text style={[styles.emptyDesc, { color: colors.textTertiary }]}>Create your first survey to see it here</Text>
        </View>
      ) : (
        surveys.map((survey, idx) => (
          <SurveyRow key={survey.id} survey={survey} index={idx} onPress={() => onSurveyPress(survey)} />
        ))
      )}
    </View>
  );
});

const styles = StyleSheet.create({
  container: { paddingHorizontal: Spacing.lg, marginBottom: Spacing.lg },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: Spacing.md },
  sectionTitle: { fontSize: 13, fontWeight: '700', textTransform: 'uppercase', letterSpacing: 0.8 },
  seeAll: { fontSize: 14, fontWeight: '600' },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: Radius.card,
    borderWidth: 1,
    marginBottom: Spacing.sm,
    overflow: 'hidden',
  },
  priorityBar: { width: 4, alignSelf: 'stretch' },
  rowContent: { flex: 1, padding: Spacing.md, paddingLeft: Spacing.md },
  rowTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  siteName: { fontSize: 16, fontWeight: '600', flex: 1, marginRight: Spacing.sm },
  statusDot: { width: 20, height: 20, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  statusDotInner: { width: 8, height: 8, borderRadius: 4 },
  clientName: { fontSize: 14, fontWeight: '400', marginTop: 2 },
  rowBottom: { flexDirection: 'row', alignItems: 'center', marginTop: Spacing.xs, gap: Spacing.md },
  dateText: { fontSize: 12, fontWeight: '500' },
  photoBadge: { flexDirection: 'row', alignItems: 'center', gap: 3 },
  photoCount: { fontSize: 11, fontWeight: '600' },
  emptyCard: { borderWidth: 1, borderStyle: 'dashed', borderRadius: Radius.card, padding: Spacing.xxl, alignItems: 'center' },
  emptyText: { fontSize: 16, fontWeight: '600', marginTop: Spacing.md },
  emptyDesc: { fontSize: 13, marginTop: Spacing.xs, textAlign: 'center' },
});
