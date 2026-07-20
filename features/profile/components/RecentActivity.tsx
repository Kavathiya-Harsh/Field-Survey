import React from 'react';
import { View, StyleSheet, Text } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { FileText, MapPin, CheckCircle, UploadCloud, Edit, Star } from 'lucide-react-native';
import { useTheme } from '@/hooks/useTheme';
import { Typography, Spacing, Radius, Shadows } from '@/theme';
import { useRecentActivity } from '../hooks/useRecentActivity';

export const RecentActivity = () => {
  const { colors, isDark } = useTheme();
  const activity = useRecentActivity();

  if (activity.length === 0) return null;

  const getIconForType = (type: string, color: string) => {
    switch (type) {
      case 'survey_created': return <FileText size={20} color={color} />;
      case 'survey_edited': return <CheckCircle size={20} color={color} />;
      case 'location_added': return <MapPin size={20} color={color} />;
      case 'photo_uploaded': return <UploadCloud size={20} color={color} />;
      case 'profile_updated': return <Edit size={20} color={color} />;
      case 'favorite_added': return <Star size={20} color={color} />;
      default: return <FileText size={20} color={color} />;
    }
  };

  const getColorForType = (type: string) => {
    switch (type) {
      case 'survey_created': return colors.primary;
      case 'survey_edited': return colors.success;
      case 'location_added': return colors.warning;
      case 'favorite_added': return colors.accent;
      default: return colors.textSecondary;
    }
  };

  return (
    <View style={styles.container}>
      <Text style={[Typography.styles.h3, { color: colors.text, marginHorizontal: Spacing.lg, marginBottom: Spacing.md }]}>
        Recent Activity
      </Text>
      
      <Animated.View 
        entering={FadeInDown.delay(600).springify()}
        style={[styles.card, { backgroundColor: isDark ? colors.surface : '#ffffff', ...Shadows.sm }]}
      >
        {activity.slice(0, 5).map((item, index) => {
          const itemColor = getColorForType(item.type);
          const isLast = index === Math.min(activity.length - 1, 4);
          
          return (
            <View key={item.id} style={styles.activityItem}>
              <View style={styles.timelineLeft}>
                <View style={[styles.iconWrapper, { backgroundColor: itemColor + '15' }]}>
                  {getIconForType(item.type, itemColor)}
                </View>
                {!isLast && <View style={[styles.timelineLine, { backgroundColor: colors.border }]} />}
              </View>
              
              <View style={[styles.contentWrapper, !isLast && { borderBottomWidth: 1, borderBottomColor: colors.border }]}>
                <Text style={[Typography.styles.body, { color: colors.text, fontWeight: '500' }]} numberOfLines={1}>
                  {item.title}
                </Text>
                <View style={styles.metaRow}>
                  <Text style={[Typography.styles.caption, { color: colors.textSecondary }]}>
                    {item.type.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                  </Text>
                  <Text style={[Typography.styles.caption, { color: colors.textTertiary }]}>
                    {new Date(item.timestamp).toLocaleDateString(undefined, { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                  </Text>
                </View>
              </View>
            </View>
          );
        })}
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginTop: Spacing.xl,
  },
  card: {
    marginHorizontal: Spacing.lg,
    borderRadius: Radius.lg,
    padding: Spacing.lg,
    paddingBottom: Spacing.sm,
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.03)',
  },
  activityItem: {
    flexDirection: 'row',
  },
  timelineLeft: {
    alignItems: 'center',
    marginRight: Spacing.md,
  },
  iconWrapper: {
    width: 36,
    height: 36,
    borderRadius: 18,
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
  metaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 4,
  }
});
