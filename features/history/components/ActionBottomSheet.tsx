import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Modal, Pressable } from 'react-native';
import Animated, { FadeIn, SlideInDown } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/hooks/useTheme';
import { Spacing, Radius, Shadows } from '@/theme';
import { Survey } from '@/features/survey/types';

interface ActionBottomSheetProps {
  visible: boolean;
  survey: Survey | null;
  onClose: () => void;
  onView: (survey: Survey) => void;
  onEdit: (survey: Survey) => void;
  onDelete: (id: string) => void;
}

interface ActionRowProps {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  color?: string;
  onPress: () => void;
  isLast?: boolean;
}

function ActionRow({ icon, label, color, onPress, isLast = false }: ActionRowProps) {
  const { colors, isDark } = useTheme();
  const textColor = color || colors.text;

  return (
    <TouchableOpacity
      activeOpacity={0.6}
      onPress={onPress}
      style={[styles.actionRow, !isLast && { borderBottomWidth: 1, borderBottomColor: isDark ? colors.border : '#F1F5F9' }]}
    >
      <Ionicons name={icon} size={22} color={textColor} style={styles.actionIcon} />
      <Text style={[styles.actionLabel, { color: textColor }]}>{label}</Text>
    </TouchableOpacity>
  );
}

export const ActionBottomSheet = React.memo(function ActionBottomSheet({
  visible,
  survey,
  onClose,
  onView,
  onEdit,
  onDelete,
}: ActionBottomSheetProps) {
  const { colors, isDark } = useTheme();

  if (!survey) return null;

  return (
    <Modal visible={visible} transparent animationType="none" onRequestClose={onClose}>
      <Pressable style={styles.backdrop} onPress={onClose}>
        <Animated.View entering={FadeIn.duration(200)} style={styles.backdropBg} />
      </Pressable>

      <Animated.View
        entering={SlideInDown.duration(350).springify().damping(18)}
        style={[styles.sheet, { backgroundColor: isDark ? colors.surface : '#ffffff' }]}
      >
        {/* Survey Info Header */}
        <View style={styles.sheetHeader}>
          <View style={styles.handle} />
          <Text style={[styles.sheetTitle, { color: colors.text }]}>{survey.siteName}</Text>
          <Text style={[styles.sheetSubtitle, { color: colors.textSecondary }]}>{survey.clientName} · {survey.id.slice(0, 8)}</Text>
        </View>

        {/* Actions */}
        <View style={[styles.actionsContainer, { borderTopColor: isDark ? colors.border : '#F1F5F9' }]}>
          <ActionRow icon="eye-outline" label="View Details" onPress={() => { onClose(); onView(survey); }} />
          <ActionRow icon="pencil-outline" label="Edit Survey" onPress={() => { onClose(); onEdit(survey); }} />
          <ActionRow icon="share-social-outline" label="Share Survey" onPress={() => { onClose(); }} />
          <ActionRow icon="copy-outline" label="Duplicate" onPress={() => { onClose(); }} />
          <ActionRow icon="trash-outline" label="Delete Survey" color={colors.error} onPress={() => { onClose(); onDelete(survey.id); }} isLast />
        </View>

        {/* Cancel */}
        <TouchableOpacity
          activeOpacity={0.7}
          onPress={onClose}
          style={[styles.cancelBtn, { backgroundColor: isDark ? colors.border : '#F1F5F9' }]}
        >
          <Text style={[styles.cancelText, { color: colors.text }]}>Cancel</Text>
        </TouchableOpacity>
      </Animated.View>
    </Modal>
  );
});

const styles = StyleSheet.create({
  backdrop: {
    ...StyleSheet.absoluteFillObject,
  },
  backdropBg: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.45)',
  },
  sheet: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    borderTopLeftRadius: Radius.sheet,
    borderTopRightRadius: Radius.sheet,
    paddingBottom: 40,
    ...Shadows.xl,
  },
  sheetHeader: {
    alignItems: 'center',
    paddingTop: Spacing.md,
    paddingBottom: Spacing.lg,
    paddingHorizontal: Spacing.xl,
  },
  handle: {
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#D1D5DB',
    marginBottom: Spacing.lg,
  },
  sheetTitle: {
    fontSize: 18,
    fontWeight: '600',
    textAlign: 'center',
  },
  sheetSubtitle: {
    fontSize: 13,
    fontWeight: '500',
    marginTop: 4,
    textAlign: 'center',
  },
  actionsContainer: {
    borderTopWidth: 1,
    marginHorizontal: Spacing.lg,
  },
  actionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Spacing.lg,
  },
  actionIcon: {
    marginRight: Spacing.md,
  },
  actionLabel: {
    fontSize: 16,
    fontWeight: '500',
  },
  cancelBtn: {
    marginHorizontal: Spacing.lg,
    marginTop: Spacing.lg,
    paddingVertical: Spacing.lg,
    borderRadius: Radius.button,
    alignItems: 'center',
  },
  cancelText: {
    fontSize: 16,
    fontWeight: '600',
  },
});
