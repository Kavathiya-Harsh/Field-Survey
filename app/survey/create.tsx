import React, { useRef, useState } from 'react';
import { View, StyleSheet, ScrollView, Text, TouchableOpacity, KeyboardAvoidingView, Platform, TextInput, Pressable, ActivityIndicator } from 'react-native';
import { useRouter } from 'expo-router';
import * as Location from 'expo-location';
import * as Clipboard from 'expo-clipboard';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm, Controller } from 'react-hook-form';
import DateTimePicker from '@react-native-community/datetimepicker';
import Animated, { FadeInUp, Layout } from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import { PhotoSection } from '@/features/survey/components/PhotoSection';

import { surveySchema, SurveyFormData } from '@/features/survey/validation';
import { useSurveyStore } from '@/store/survey.store';
import { TextField } from '@/components/ui/TextField';
import { Button } from '@/components/ui/Button';
import { Toast } from '@/components/ui/Toast';
import { LocationSelectorCard } from '@/features/location/components/LocationSelectorCard';
import { ContactPickerModal } from '@/components/ui/ContactPickerModal';
import { Card } from '@/components/ui/Card';
import { Header } from '@/components/ui/Header';
import { Typography, Spacing, Radius, Shadows } from '@/theme';
import { useTheme } from '@/hooks/useTheme';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function CreateSurveyScreen() {
  const { colors, isDark } = useTheme();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { draft, setDraft, pendingLocation, setPendingLocation } = useSurveyStore();

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [toastMsg, setToastMsg] = useState('');
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showContactPicker, setShowContactPicker] = useState(false);

  const clientRef = useRef<TextInput>(null);
  const descRef = useRef<TextInput>(null);
  const notesRef = useRef<TextInput>(null);

  const { control, handleSubmit, formState: { errors }, setValue, watch } = useForm<SurveyFormData>({
    resolver: zodResolver(surveySchema),
    defaultValues: {
      siteName: draft?.siteName || '',
      clientName: draft?.clientName || '',
      description: draft?.description || '',
      priority: draft?.priority || 'medium',
      date: draft?.date || new Date().toISOString().split('T')[0],
      status: 'pending',
      notes: draft?.notes || '',
      photos: draft?.photos || [],
      location: draft?.location,
      contact: draft?.contact,
    }
  });

  const attachedLocation = watch('location');
  const attachedContact = watch('contact');

  React.useEffect(() => {
    if (pendingLocation) {
      setValue('location', pendingLocation);
      setPendingLocation(null);
      setToastMsg('Location updated!');
    }
  }, [pendingLocation, setValue, setPendingLocation]);

  const handlePasteNotes = async () => {
    try {
      const text = await Clipboard.getStringAsync();
      if (text) {
        const currentNotes = watch('notes') || '';
        const newNotes = currentNotes ? `${currentNotes}\n${text}` : text;
        setValue('notes', newNotes);
        setToastMsg('Notes pasted!');
      } else {
        setToastMsg('Clipboard is empty');
      }
    } catch (e) {
      setToastMsg('Failed to read clipboard');
    }
  };

  const onSubmit = (data: SurveyFormData) => {
    setIsSubmitting(true);
    setTimeout(() => {
      setDraft(data);
      setIsSubmitting(false);
      router.push('/survey/preview');
    }, 300);
  };

  const getPriorityColor = (p: string) => {
    if (p === 'low') return colors.success;
    if (p === 'medium') return colors.warning;
    if (p === 'high') return colors.error;
    return colors.primary;
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Header
        title="New Survey"
        leftElement={
          <Ionicons name="arrow-back" size={24} color={colors.text} onPress={() => router.back()} />
        }
      />

      <KeyboardAvoidingView 
        style={{ flex: 1 }} 
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView 
          contentContainerStyle={[styles.scrollContent, { paddingBottom: insets.bottom + 120 }]} 
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* Basic Info Section */}
          <Animated.View entering={FadeInUp.duration(400).delay(100)}>
            <Text style={[styles.sectionTitle, { color: colors.textSecondary }]}>Basic Information</Text>
            <Card style={styles.cardSection} elevated={false}>
              <Controller
                control={control}
                name="siteName"
                render={({ field: { onChange, onBlur, value } }) => (
                  <View style={styles.inputSpacing}>
                    <TextField
                      label="Site Name"
                      placeholder="e.g. Downtown Office"
                      onBlur={onBlur}
                      onChangeText={onChange}
                      value={value}
                      error={errors.siteName?.message}
                      returnKeyType="next"
                      onSubmitEditing={() => clientRef.current?.focus()}
                      blurOnSubmit={false}
                    />
                  </View>
                )}
              />
              <Controller
                control={control}
                name="clientName"
                render={({ field: { onChange, onBlur, value } }) => (
                  <View style={styles.inputSpacing}>
                    <TextField
                      ref={clientRef}
                      label="Client Name"
                      placeholder="e.g. Acme Corp"
                      onBlur={onBlur}
                      onChangeText={onChange}
                      value={value}
                      error={errors.clientName?.message}
                      returnKeyType="next"
                      onSubmitEditing={() => descRef.current?.focus()}
                      blurOnSubmit={false}
                    />
                  </View>
                )}
              />
              <Controller
                control={control}
                name="description"
                render={({ field: { onChange, onBlur, value } }) => (
                  <View>
                    <TextField
                      ref={descRef}
                      label="Description"
                      placeholder="Detailed description..."
                      onBlur={onBlur}
                      onChangeText={onChange}
                      value={value}
                      error={errors.description?.message}
                      multiline
                      numberOfLines={3}
                      style={{ height: 80 }}
                    />
                  </View>
                )}
              />
            </Card>
          </Animated.View>

          {/* Details Section */}
          <Animated.View entering={FadeInUp.duration(400).delay(200)}>
            <Text style={[styles.sectionTitle, { color: colors.textSecondary }]}>Schedule & Priority</Text>
            <Card style={styles.cardSection} elevated={false}>
              <Controller
                control={control}
                name="priority"
                render={({ field: { onChange, value } }) => (
                  <View style={styles.inputSpacing}>
                    <Text style={[Typography.styles.label, { color: colors.text, marginBottom: Spacing.sm }]}>Priority Level</Text>
                    <View style={[styles.segmentContainer, { backgroundColor: isDark ? colors.border : '#F3F4F6' }]}>
                      {['low', 'medium', 'high'].map((p) => {
                        const isActive = value === p;
                        const activeColor = getPriorityColor(p);
                        return (
                          <TouchableOpacity
                            key={p}
                            style={[
                              styles.segmentBtn,
                              isActive && { backgroundColor: activeColor, ...Shadows.sm }
                            ]}
                            onPress={() => onChange(p)}
                            activeOpacity={0.8}
                          >
                            <Text style={[
                              Typography.styles.label,
                              { color: isActive ? '#fff' : colors.textSecondary }
                            ]}>
                              {p.charAt(0).toUpperCase() + p.slice(1)}
                            </Text>
                          </TouchableOpacity>
                        );
                      })}
                    </View>
                  </View>
                )}
              />

              <Controller
                control={control}
                name="date"
                render={({ field: { value } }) => (
                  <View>
                    <Text style={[Typography.styles.label, { color: colors.text, marginBottom: Spacing.sm }]}>Scheduled Date</Text>
                    <TouchableOpacity
                      activeOpacity={0.7}
                      style={[styles.dateButton, { borderColor: colors.border, backgroundColor: isDark ? colors.background : '#fff' }]}
                      onPress={() => setShowDatePicker(true)}
                    >
                      <Ionicons name="calendar-outline" size={20} color={colors.primary} />
                      <Text style={[Typography.styles.body, { color: colors.text, marginLeft: Spacing.sm }]}>
                        {new Date(value).toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                      </Text>
                    </TouchableOpacity>
                    {showDatePicker && (
                      <DateTimePicker
                        value={new Date(value)}
                        mode="date"
                        display="default"
                        onChange={(event, selectedDate) => {
                          setShowDatePicker(false);
                          if (selectedDate) {
                            setValue('date', selectedDate.toISOString().split('T')[0]);
                          }
                        }}
                      />
                    )}
                  </View>
                )}
              />
            </Card>
          </Animated.View>

          {/* Photo Section */}
          <PhotoSection
            photos={watch('photos') || []}
            onPhotosChange={(updatedPhotos) => setValue('photos', updatedPhotos)}
          />

          {/* Attachments Section */}
          <Animated.View entering={FadeInUp.duration(400).delay(300)}>
            <Text style={[styles.sectionTitle, { color: colors.textSecondary }]}>Attachments & Notes</Text>
            <Card style={styles.cardSection} elevated={false}>
              
              <View style={styles.attachmentRow}>
                <LocationSelectorCard 
                  location={attachedLocation} 
                  onPress={() => router.push('/survey/location-modal')} 
                />
              </View>

              <View style={[styles.attachmentRow, { marginBottom: Spacing.lg }]}>
                {attachedContact ? (
                  <View style={[styles.attachmentCard, { backgroundColor: colors.primary + '10', borderColor: colors.primary + '30' }]}>
                    <View style={[styles.iconCircle, { backgroundColor: colors.primary + '20' }]}>
                      <Ionicons name="person" size={20} color={colors.primary} />
                    </View>
                    <View style={styles.attachmentInfo}>
                      <Text style={[Typography.styles.label, { color: colors.text }]}>{attachedContact.name}</Text>
                      <Text style={[Typography.styles.caption, { color: colors.textSecondary }]} numberOfLines={1}>
                        {attachedContact.phoneNumber || 'No phone number'}
                      </Text>
                    </View>
                    <TouchableOpacity onPress={() => setValue('contact', undefined)} style={styles.clearBtn}>
                      <Ionicons name="close-circle" size={20} color={colors.textTertiary} />
                    </TouchableOpacity>
                  </View>
                ) : (
                  <TouchableOpacity activeOpacity={0.7} style={[styles.attachmentCard, styles.attachmentCardEmpty, { borderColor: colors.border }]} onPress={() => setShowContactPicker(true)}>
                    <View style={[styles.iconCircle, { backgroundColor: colors.secondary + '15' }]}>
                      <Ionicons name="people" size={20} color={colors.secondary} />
                    </View>
                    <Text style={[Typography.styles.body, { color: colors.text, marginLeft: Spacing.sm }]}>Add Contact</Text>
                  </TouchableOpacity>
                )}
              </View>

              <Controller
                control={control}
                name="notes"
                render={({ field: { onChange, onBlur, value } }) => (
                  <View>
                    <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: Spacing.xs }}>
                      <Text style={[Typography.styles.label, { color: colors.text }]}>Additional Notes</Text>
                      <TouchableOpacity onPress={handlePasteNotes} style={{ flexDirection: 'row', alignItems: 'center' }}>
                        <Ionicons name="clipboard-outline" size={14} color={colors.primary} />
                        <Text style={[Typography.styles.caption, { color: colors.primary, marginLeft: 4 }]}>Paste</Text>
                      </TouchableOpacity>
                    </View>
                    <TextField
                      ref={notesRef}
                      placeholder="Enter any extra details..."
                      onBlur={onBlur}
                      onChangeText={onChange}
                      value={value}
                      multiline
                      numberOfLines={4}
                      style={{ height: 100 }}
                    />
                  </View>
                )}
              />
            </Card>
          </Animated.View>
        </ScrollView>
      </KeyboardAvoidingView>

      {/* Sticky Floating Action Bar */}
      <View style={[styles.stickyFooter, { paddingBottom: insets.bottom || Spacing.lg }]}>
        <LinearGradient
          colors={[colors.background + '00', colors.background]}
          style={StyleSheet.absoluteFillObject}
          pointerEvents="none"
        />
        <Button
          title="Review & Proceed"
          onPress={handleSubmit(onSubmit)}
          loading={isSubmitting}
          fullWidth
          style={{ ...Shadows.md }}
        />
      </View>

      <Toast 
        visible={!!toastMsg}
        message={toastMsg}
        type="success"
        onHide={() => setToastMsg('')}
      />

      <ContactPickerModal 
        visible={showContactPicker} 
        onClose={() => setShowContactPicker(false)}
        onSelect={(contact) => {
          setValue('contact', contact);
          setShowContactPicker(false);
          setToastMsg('Contact attached!');
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scrollContent: { padding: Spacing.md },
  sectionTitle: {
    ...Typography.styles.label,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: Spacing.sm,
    marginLeft: Spacing.xs,
  },
  cardSection: {
    padding: Spacing.lg,
    borderWidth: 1,
    marginBottom: Spacing.xl,
  },
  inputSpacing: {
    marginBottom: Spacing.lg,
  },
  segmentContainer: {
    flexDirection: 'row',
    borderRadius: Radius.lg,
    padding: 4,
  },
  segmentBtn: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
    borderRadius: Radius.md,
  },
  dateButton: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.md,
    borderWidth: 1,
    borderRadius: Radius.md,
  },
  attachmentRow: {
    marginBottom: Spacing.md,
  },
  attachmentCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.md,
    borderRadius: Radius.md,
    borderWidth: 1,
  },
  attachmentCardEmpty: {
    borderStyle: 'dashed',
  },
  iconCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  attachmentInfo: {
    flex: 1,
    marginLeft: Spacing.md,
  },
  clearBtn: {
    padding: Spacing.xs,
  },
  stickyFooter: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: Spacing.lg,
    paddingTop: Spacing.xxxl,
  },
});
