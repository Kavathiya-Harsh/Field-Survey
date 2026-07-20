import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { AlertTriangle } from 'lucide-react-native';
import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';
import { useTheme } from '@/hooks/useTheme';
import { Typography, Spacing } from '@/theme';

interface DiscardChangesDialogProps {
  visible: boolean;
  onKeepEditing: () => void;
  onDiscard: () => void;
}

export const DiscardChangesDialog: React.FC<DiscardChangesDialogProps> = ({
  visible,
  onKeepEditing,
  onDiscard,
}) => {
  const { colors } = useTheme();

  return (
    <Modal
      visible={visible}
      onClose={onKeepEditing}
      title="Discard Changes?"
      footer={
        <View style={styles.footerContainer}>
          <Button
            title="Keep Editing"
            variant="outline"
            onPress={onKeepEditing}
            style={styles.button}
          />
          <Button
            title="Discard"
            variant="primary"
            onPress={onDiscard}
            style={[styles.button, { backgroundColor: colors.error, borderColor: colors.error }]}
          />
        </View>
      }
    >
      <View style={styles.content}>
        <View style={[styles.iconContainer, { backgroundColor: colors.error + '15' }]}>
          <AlertTriangle size={32} color={colors.error} />
        </View>
        <Text style={[Typography.styles.body, { color: colors.textSecondary, textAlign: 'center', marginTop: Spacing.md }]}>
          You have unsaved changes. Are you sure you want to discard them? Any edits you made will be lost.
        </Text>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  content: {
    alignItems: 'center',
    paddingVertical: Spacing.md,
  },
  iconContainer: {
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  footerContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    gap: Spacing.md,
  },
  button: {
    flex: 1,
  },
});
