import React, { useState } from 'react';
import { View, StyleSheet, Text, Modal, Pressable } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { LogOut } from 'lucide-react-native';
import { useTheme } from '@/hooks/useTheme';
import { Typography, Spacing, Shadows, Radius } from '@/theme';
import { SettingsRow } from './SettingsRow';

export const LogoutCard = () => {
  const { colors, isDark } = useTheme();
  const [modalVisible, setModalVisible] = useState(false);

  const handleLogout = () => {
    setModalVisible(false);
    // Real logout logic goes here
    console.log('Logging out...');
  };

  return (
    <View style={styles.container}>
      <Animated.View 
        entering={FadeInDown.delay(1100).springify()}
        style={[styles.group, { ...Shadows.sm }]}
      >
        <SettingsRow 
          icon={LogOut} 
          title="Log Out" 
          description="Sign out of this device securely"
          danger 
          isFirst 
          isLast 
          onPress={() => setModalVisible(true)} 
        />
      </Animated.View>

      <Modal
        animationType="fade"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={[styles.modalContent, { backgroundColor: isDark ? colors.surface : '#fff', ...Shadows.lg }]}>
            <View style={[styles.iconCircle, { backgroundColor: colors.error + '15' }]}>
              <LogOut size={32} color={colors.error} />
            </View>
            <Text style={[Typography.styles.h2, { color: colors.text, marginTop: Spacing.md, textAlign: 'center' }]}>
              Log Out?
            </Text>
            <Text style={[Typography.styles.body, { color: colors.textSecondary, marginTop: Spacing.sm, textAlign: 'center' }]}>
              Are you sure you want to log out? You will need to re-enter your credentials to access your surveys.
            </Text>
            
            <View style={styles.buttonRow}>
              <Pressable 
                style={[styles.cancelBtn, { backgroundColor: colors.border }]} 
                onPress={() => setModalVisible(false)}
              >
                <Text style={[Typography.styles.button, { color: colors.text }]}>Cancel</Text>
              </Pressable>
              
              <Pressable 
                style={[styles.confirmBtn, { backgroundColor: colors.error }]} 
                onPress={handleLogout}
              >
                <Text style={[Typography.styles.button, { color: '#fff' }]}>Yes, Log Out</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginTop: Spacing.xl,
    marginBottom: Spacing.xxxl * 2, // Extra space at bottom of profile
  },
  group: {
    marginHorizontal: Spacing.lg,
    borderRadius: 16,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: Spacing.xl,
  },
  modalContent: {
    width: '100%',
    borderRadius: Radius.xl,
    padding: Spacing.xl,
    alignItems: 'center',
  },
  iconCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonRow: {
    flexDirection: 'row',
    marginTop: Spacing.xl,
    gap: Spacing.md,
  },
  cancelBtn: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: Radius.full,
    alignItems: 'center',
  },
  confirmBtn: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: Radius.full,
    alignItems: 'center',
  }
});
