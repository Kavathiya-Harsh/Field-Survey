import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView, BackHandler, TouchableOpacity, Text, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/hooks/useTheme';
import { Spacing } from '@/theme';
import { useProfileStore } from '@/store/profile.store';
import { Header } from '@/components/ui/Header';

import { profileSchema, ProfileFormValues } from '@/features/profile/validation/profile.schema';
import { ProfileHeader } from '@/features/profile/components/ProfileHeader';
import { ProfilePhotoPicker } from '@/features/profile/components/ProfilePhotoPicker';
import { ProfilePreviewCard } from '@/features/profile/components/ProfilePreviewCard';
import { PersonalInfoSection } from '@/features/profile/components/PersonalInfoSection';
import { ProfessionalInfoSection } from '@/features/profile/components/ProfessionalInfoSection';
import { AddressSection } from '@/features/profile/components/AddressSection';
import { EmergencyContactSection } from '@/features/profile/components/EmergencyContactSection';
import { PreferencesSection } from '@/features/profile/components/PreferencesSection';
import { SaveActionBar } from '@/features/profile/components/SaveActionBar';
import { DiscardChangesDialog } from '@/features/profile/components/DiscardChangesDialog';
import { SuccessAnimation } from '@/features/profile/components/SuccessAnimation';

type ProfileTab = 'Personal' | 'Professional' | 'Address' | 'Emergency' | 'Preferences';
const TABS: ProfileTab[] = ['Personal', 'Professional', 'Address', 'Emergency', 'Preferences'];
export const EditProfileScreen = () => {
  const { colors } = useTheme();
  const router = useRouter();
  const { profile, updateProfile } = useProfileStore();

  const [isPhotoPickerVisible, setPhotoPickerVisible] = useState(false);
  const [isDiscardDialogVisible, setDiscardDialogVisible] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [activeTab, setActiveTab] = useState<ProfileTab>('Personal');

  // Initialize form
  const {
    control,
    handleSubmit,
    setValue,
    watch,
    formState: { isDirty, isValid },
  } = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: { ...profile },
    mode: 'onChange',
  });

  const formValues = watch();

  // Handle hardware back button
  useEffect(() => {
    const onBackPress = () => {
      if (isDirty && !isSuccess) {
        setDiscardDialogVisible(true);
        return true;
      }
      return false;
    };
    const subscription = BackHandler.addEventListener('hardwareBackPress', onBackPress);
    return () => subscription.remove();
  }, [isDirty, isSuccess]);

  const handleBackNavigation = () => {
    if (isDirty && !isSuccess) {
      setDiscardDialogVisible(true);
    } else {
      router.back();
    }
  };

  const handleSave = async (data: ProfileFormValues) => {
    setIsSaving(true);
    try {
      // Simulate network delay for premium feel
      await new Promise((resolve) => setTimeout(resolve, 800));
      
      updateProfile(data);
      
      setIsSuccess(true);
    } catch (error) {
      Alert.alert('Save Failed', 'We could not save your profile changes. Please try again later.');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Header
        title="Edit Profile"
        leftElement={
          <Ionicons
            name="arrow-back"
            size={24}
            color={colors.text}
            onPress={handleBackNavigation}
          />
        }
        elevated
      />

      <ScrollView 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <ProfileHeader 
          profile={formValues as any} 
          onEditPhoto={() => setPhotoPickerVisible(true)} 
        />

        <View style={[styles.tabContainer, { borderBottomColor: colors.border }]}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.tabScrollContent}>
            {TABS.map((tab) => (
              <TouchableOpacity
                key={tab}
                style={[
                  styles.tabButton, 
                  activeTab === tab && [styles.activeTabButton, { borderColor: colors.primary, backgroundColor: colors.primary + '15' }]
                ]}
                onPress={() => setActiveTab(tab)}
              >
                <Text style={[styles.tabText, { color: activeTab === tab ? colors.primary : colors.textSecondary }]}>
                  {tab}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        <View style={styles.formContainer}>
          <ProfilePreviewCard values={formValues} />
          
          {activeTab === 'Personal' && <PersonalInfoSection control={control} />}
          {activeTab === 'Professional' && <ProfessionalInfoSection control={control} />}
          {activeTab === 'Address' && <AddressSection control={control} setValue={setValue} />}
          {activeTab === 'Emergency' && <EmergencyContactSection control={control} />}
          {activeTab === 'Preferences' && <PreferencesSection control={control} />}
        </View>
      </ScrollView>

      <SaveActionBar
        onSave={handleSubmit(handleSave)}
        onCancel={handleBackNavigation}
        isSaving={isSaving}
        isSuccess={isSuccess}
        isValid={isValid}
      />

      <ProfilePhotoPicker
        visible={isPhotoPickerVisible}
        onClose={() => setPhotoPickerVisible(false)}
        onPhotoSelected={(uri) => setValue('photoUri', uri, { shouldDirty: true, shouldValidate: true })}
      />

      <DiscardChangesDialog
        visible={isDiscardDialogVisible}
        onKeepEditing={() => setDiscardDialogVisible(false)}
        onDiscard={() => {
          setDiscardDialogVisible(false);
          router.back();
        }}
      />

      <SuccessAnimation
        visible={isSuccess}
        onContinue={() => {
          setIsSuccess(false);
          router.back();
        }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: Spacing.xxxl,
  },
  formContainer: {
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.xl,
    gap: Spacing.xl,
  },
  tabContainer: {
    paddingVertical: Spacing.md,
    borderBottomWidth: 1,
  },
  tabScrollContent: {
    paddingHorizontal: Spacing.lg,
    gap: Spacing.sm,
  },
  tabButton: {
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.md,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'transparent',
    backgroundColor: 'rgba(0,0,0,0.02)',
  },
  activeTabButton: {
  },
  tabText: {
    fontSize: 14,
    fontWeight: '600',
  },
});
