import React, { useMemo } from 'react';
import { View, StyleSheet, ScrollView, Text, TouchableOpacity, ImageBackground } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useSurveyStore } from '@/store/survey.store';
import { useFavorites } from '@/features/favorites/hooks/useFavorites';
import { Typography, Spacing, Radius } from '@/theme';
import { useTheme } from '@/hooks/useTheme';
import { Ionicons } from '@expo/vector-icons';
import * as Clipboard from 'expo-clipboard';
import { Toast } from '@/components/ui/Toast';
import { MiniMapPreview } from '@/features/history/components/MiniMapPreview';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, { FadeIn, FadeInUp } from 'react-native-reanimated';

export default function SurveyDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { surveys } = useSurveyStore();
  const { isFavorite, toggleFavorite } = useFavorites();
  const { colors, isDark } = useTheme();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  
  const [toastMsg, setToastMsg] = React.useState('');
  const survey = useMemo(() => surveys.find(s => s.id === id), [surveys, id]);

  if (!survey) {
    return (
      <View style={[styles.centered, { backgroundColor: colors.background }]}>
        <Ionicons name="alert-circle-outline" size={48} color={colors.textTertiary} />
        <Text style={[Typography.styles.h3, { color: colors.textTertiary, marginTop: Spacing.md }]}>Survey not found</Text>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Text style={{ color: colors.primary, fontWeight: '600' }}>Go Back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const isFav = isFavorite(survey.id);
  const coverPhoto = survey.photos?.[0];

  const copyToClipboard = async (text: string, message: string) => {
    await Clipboard.setStringAsync(text);
    setToastMsg(message);
  };

  const formattedDate = new Date(survey.createdAt).toLocaleString('en-US', {
    month: 'long', day: 'numeric', year: 'numeric', hour: 'numeric', minute: '2-digit'
  });

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 100 }}>
        {/* HERO IMAGE HEADER */}
        <Animated.View entering={FadeIn.duration(400)}>
          {coverPhoto ? (
            <ImageBackground source={{ uri: coverPhoto.uri }} style={{ width: '100%', height: 280 }}>
              <LinearGradient colors={['rgba(0,0,0,0.5)', 'transparent', 'rgba(0,0,0,0.8)']} style={StyleSheet.absoluteFillObject} />
              
              {/* Top Navigation Bar inside Hero */}
              <View style={[styles.heroNav, { paddingTop: insets.top || Spacing.md }]}>
                <TouchableOpacity onPress={() => router.back()} style={styles.iconCircle}>
                  <Ionicons name="arrow-back" size={24} color="#fff" />
                </TouchableOpacity>
                <View style={styles.headerActions}>
                  <TouchableOpacity onPress={() => copyToClipboard(survey.id, 'Survey ID Copied')} style={styles.iconCircle}>
                    <Ionicons name="share-outline" size={20} color="#fff" />
                  </TouchableOpacity>
                  <TouchableOpacity onPress={() => toggleFavorite(survey.id)} style={[styles.iconCircle, { marginLeft: Spacing.md }]}>
                    <Ionicons name={isFav ? "star" : "star-outline"} size={20} color={isFav ? "#F59E0B" : "#fff"} />
                  </TouchableOpacity>
                </View>
              </View>

              {/* Title Section inside Hero */}
              <View style={styles.heroTitleContainer}>
                <View style={styles.heroBadgeRow}>
                  <View style={[styles.heroBadge, { backgroundColor: survey.status === 'completed' ? colors.success : colors.warning }]}>
                    <Text style={styles.heroBadgeText}>{survey.status.toUpperCase()}</Text>
                  </View>
                  <View style={[styles.heroBadge, { backgroundColor: 'rgba(255,255,255,0.2)' }]}>
                    <Text style={styles.heroBadgeText}>{survey.surveyNumber || `#${survey.id.slice(0,6)}`}</Text>
                  </View>
                </View>
                <Text style={[Typography.styles.h1, { color: '#ffffff', marginBottom: 4 }]} numberOfLines={2}>{survey.siteName}</Text>
                <Text style={[Typography.styles.body, { color: 'rgba(255,255,255,0.8)' }]}>{survey.clientName}</Text>
              </View>
            </ImageBackground>
          ) : (
            <View style={[{ width: '100%', height: 180 + insets.top, backgroundColor: isDark ? colors.surface : colors.primary, paddingTop: insets.top }]}>
              {/* Top Navigation Bar inside Solid Header */}
              <View style={styles.heroNav}>
                <TouchableOpacity onPress={() => router.back()} style={styles.iconCircle}>
                  <Ionicons name="arrow-back" size={24} color="#fff" />
                </TouchableOpacity>
                <View style={styles.headerActions}>
                  <TouchableOpacity onPress={() => toggleFavorite(survey.id)} style={styles.iconCircle}>
                    <Ionicons name={isFav ? "star" : "star-outline"} size={20} color={isFav ? "#F59E0B" : "#fff"} />
                  </TouchableOpacity>
                </View>
              </View>
              
              <View style={[styles.heroTitleContainer, { bottom: Spacing.lg }]}>
                <Text style={[Typography.styles.h1, { color: '#ffffff', marginBottom: 4 }]} numberOfLines={2}>{survey.siteName}</Text>
                <Text style={[Typography.styles.body, { color: 'rgba(255,255,255,0.8)' }]}>{survey.clientName}</Text>
              </View>
            </View>
          )}
        </Animated.View>

        <Animated.View entering={FadeInUp.delay(200).duration(400).springify()} style={styles.content}>
          {/* LOCATION SECTION */}
          {survey.location && (
            <View style={styles.section}>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: Spacing.md }}>
                <Text style={[Typography.styles.h3, { color: colors.text }]}>Location</Text>
                <TouchableOpacity onPress={() => router.push(`/survey/location-detail?id=${survey.id}`)}>
                  <Text style={[Typography.styles.caption, { color: colors.primary, fontWeight: '600' }]}>View Full Location</Text>
                </TouchableOpacity>
              </View>
              <TouchableOpacity activeOpacity={0.8} onPress={() => router.push(`/survey/location-detail?id=${survey.id}`)}>
                <MiniMapPreview 
                  latitude={survey.location.latitude} 
                  longitude={survey.location.longitude} 
                  address={survey.location.addressDetails?.formattedAddress || survey.location.addressDetails?.city}
                  height={160}
                />
              </TouchableOpacity>
            </View>
          )}

          {/* METADATA SECTION */}
          <View style={styles.section}>
            <Text style={[Typography.styles.h3, { color: colors.text, marginBottom: Spacing.md }]}>Survey Information</Text>
            <View style={[styles.card, { backgroundColor: isDark ? colors.surface : '#fff', borderColor: colors.border }]}>
              <View style={styles.infoRow}>
                <Ionicons name="calendar-outline" size={20} color={colors.textTertiary} />
                <View style={styles.infoContent}>
                  <Text style={[Typography.styles.caption, { color: colors.textTertiary }]}>Created On</Text>
                  <Text style={[Typography.styles.body, { color: colors.text, fontWeight: '500' }]}>{formattedDate}</Text>
                </View>
              </View>
              <View style={styles.divider} />
              <View style={styles.infoRow}>
                <Ionicons name="flag-outline" size={20} color={colors.textTertiary} />
                <View style={styles.infoContent}>
                  <Text style={[Typography.styles.caption, { color: colors.textTertiary }]}>Priority</Text>
                  <Text style={[Typography.styles.body, { color: colors.text, fontWeight: '500', textTransform: 'capitalize' }]}>{survey.priority}</Text>
                </View>
              </View>
            </View>
          </View>

          {/* CONTACT SECTION */}
          {survey.contact?.name && (
            <View style={styles.section}>
              <Text style={[Typography.styles.h3, { color: colors.text, marginBottom: Spacing.md }]}>Contact Details</Text>
              <View style={[styles.card, { backgroundColor: isDark ? colors.surface : '#fff', borderColor: colors.border }]}>
                <View style={styles.infoRow}>
                  <View style={[styles.avatar, { backgroundColor: colors.primary + '20' }]}>
                    <Text style={{ color: colors.primary, fontWeight: 'bold' }}>{survey.contact.name.charAt(0)}</Text>
                  </View>
                  <View style={styles.infoContent}>
                    <Text style={[Typography.styles.body, { color: colors.text, fontWeight: '600' }]}>{survey.contact.name}</Text>
                    {survey.contact.phoneNumber && (
                      <Text style={[Typography.styles.caption, { color: colors.textSecondary }]}>{survey.contact.phoneNumber}</Text>
                    )}
                  </View>
                  {survey.contact.phoneNumber && (
                    <TouchableOpacity onPress={() => copyToClipboard(survey.contact!.phoneNumber!, 'Phone number copied!')} style={styles.iconCircleDark}>
                      <Ionicons name="copy-outline" size={18} color={colors.textSecondary} />
                    </TouchableOpacity>
                  )}
                </View>
              </View>
            </View>
          )}

          {/* NOTES SECTION */}
          {(survey.description || survey.notes) && (
            <View style={styles.section}>
              <Text style={[Typography.styles.h3, { color: colors.text, marginBottom: Spacing.md }]}>Notes & Description</Text>
              <View style={[styles.card, { backgroundColor: isDark ? colors.surface : '#fff', borderColor: colors.border }]}>
                {survey.description && (
                  <Text style={[Typography.styles.body, { color: colors.text, marginBottom: survey.notes ? Spacing.md : 0, lineHeight: 22 }]}>
                    {survey.description}
                  </Text>
                )}
                {survey.description && survey.notes && <View style={[styles.divider, { marginVertical: Spacing.md }]} />}
                {survey.notes && (
                  <Text style={[Typography.styles.body, { color: colors.text, lineHeight: 22 }]}>
                    {survey.notes}
                  </Text>
                )}
              </View>
            </View>
          )}

        </Animated.View>
      </ScrollView>

      {/* FIXED BOTTOM ACTIONS */}
      <View style={[styles.bottomActionRow, { backgroundColor: isDark ? colors.surface : '#fff', borderTopColor: colors.border }]}>
        <TouchableOpacity style={styles.secondaryBtn} onPress={() => {/* TODO: Edit */}}>
          <Ionicons name="pencil" size={20} color={colors.text} />
          <Text style={[Typography.styles.button, { color: colors.text, marginLeft: 8 }]}>Edit</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.primaryBtn, { backgroundColor: colors.primary }]} onPress={() => router.back()}>
          <Ionicons name="checkmark-done" size={20} color="#fff" />
          <Text style={[Typography.styles.button, { color: '#fff', marginLeft: 8 }]}>Done</Text>
        </TouchableOpacity>
      </View>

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
  centered: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  backBtn: { marginTop: Spacing.xl, padding: Spacing.md },
  heroNav: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
  },
  headerActions: { flexDirection: 'row' },
  iconCircle: {
    width: 40, height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(0,0,0,0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconCircleDark: {
    width: 36, height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(150,150,150,0.1)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  heroTitleContainer: {
    position: 'absolute',
    bottom: Spacing.xl,
    left: Spacing.lg,
    right: Spacing.lg,
  },
  heroBadgeRow: { flexDirection: 'row', marginBottom: Spacing.sm },
  heroBadge: {
    paddingHorizontal: 8, paddingVertical: 4,
    borderRadius: 4,
    marginRight: Spacing.sm,
  },
  heroBadgeText: { color: '#fff', fontSize: 10, fontWeight: '700', letterSpacing: 0.5 },
  content: { padding: Spacing.lg },
  section: { marginBottom: Spacing.xl },
  card: {
    borderRadius: Radius.lg,
    borderWidth: 1,
    padding: Spacing.lg,
  },
  infoRow: { flexDirection: 'row', alignItems: 'center' },
  infoContent: { flex: 1, marginLeft: Spacing.md },
  divider: { height: 1, backgroundColor: 'rgba(150,150,150,0.2)', marginVertical: Spacing.md },
  avatar: { width: 44, height: 44, borderRadius: 22, justifyContent: 'center', alignItems: 'center' },
  bottomActionRow: {
    position: 'absolute', bottom: 0, left: 0, right: 0,
    flexDirection: 'row',
    padding: Spacing.lg,
    borderTopWidth: 1,
    paddingBottom: 40, // Safe area approx
  },
  secondaryBtn: {
    flex: 1, flexDirection: 'row', justifyContent: 'center', alignItems: 'center',
    paddingVertical: Spacing.md,
    borderRadius: Radius.button,
    borderWidth: 1,
    borderColor: 'rgba(150,150,150,0.3)',
    marginRight: Spacing.md,
  },
  primaryBtn: {
    flex: 1, flexDirection: 'row', justifyContent: 'center', alignItems: 'center',
    paddingVertical: Spacing.md,
    borderRadius: Radius.button,
  },
});
