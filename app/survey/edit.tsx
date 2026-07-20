import React, { useRef, useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView, Text, KeyboardAvoidingView, Platform, TextInput, TouchableOpacity } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import * as Location from 'expo-location';
import * as Clipboard from 'expo-clipboard';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm, Controller } from 'react-hook-form';
import DateTimePicker from '@react-native-community/datetimepicker';
import { surveySchema, SurveyFormData } from '@/features/survey/validation';
import { useSurveyStore } from '@/store/survey.store';
import { TextField } from '@/components/ui/TextField';
import { Button } from '@/components/ui/Button';
import { Toast } from '@/components/ui/Toast';
import { Header } from '@/components/ui/Header';
import { LocationSelectorCard } from '@/features/location/components/LocationSelectorCard';
import { ContactPickerModal } from '@/components/ui/ContactPickerModal';
import { Typography, Spacing } from '@/theme';
import { useTheme } from '@/hooks/useTheme';
import { Ionicons } from '@expo/vector-icons';

export default function EditSurveyScreen() {
  const { colors } = useTheme();
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { surveys, updateSurvey, pendingLocation, setPendingLocation } = useSurveyStore();

  const survey = surveys.find(s => s.id === id);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [toastMsg, setToastMsg] = useState('');
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showContactPicker, setShowContactPicker] = useState(false);

  // Refs for auto-focus
  const clientRef = useRef<TextInput>(null);
  const descRef = useRef<TextInput>(null);
  const notesRef = useRef<TextInput>(null);

  const { control, handleSubmit, formState: { errors }, setValue, watch } = useForm<SurveyFormData>({
    resolver: zodResolver(surveySchema),
    defaultValues: {
      siteName: survey?.siteName || '',
      clientName: survey?.clientName || '',
      description: survey?.description || '',
      priority: survey?.priority || 'medium',
      date: survey?.date || new Date().toISOString().split('T')[0],
      status: survey?.status || 'pending',
      notes: survey?.notes || '',
      location: survey?.location,
    }
  });

  const attachedLocation = watch('location');
  const attachedContact = watch('contact');

  if (!survey) {
    return (
      <View style={[styles.centered, { backgroundColor: colors.background }]}>
        <Text style={[Typography.styles.h3, { color: colors.textTertiary }]}>Survey not found.</Text>
        <Button title="Go Back" onPress={() => router.back()} style={{ marginTop: Spacing.lg }} />
      </View>
    );
  }

  useEffect(() => {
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
    // Simulate network delay
    setTimeout(() => {
      updateSurvey(survey.id, data);
      setIsSubmitting(false);
      setToastMsg('Survey updated successfully!');
      
      // Navigate back after toast
      setTimeout(() => {
        router.back();
      }, 1000);
    }, 1000);
  };

  return (
    <KeyboardAvoidingView 
      style={[styles.container, { backgroundColor: colors.background }]} 
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 88 : 0}
    >
      <Header
        title="Edit Survey"
        elevated
        leftElement={
          <Ionicons name="arrow-back" size={24} color={colors.text} onPress={() => router.back()} />
        }
      />
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <Text style={[Typography.styles.body, { color: colors.textSecondary, marginBottom: Spacing.xl }]}>Update the details of your survey.</Text>

        <Controller
          control={control}
          name="siteName"
          render={({ field: { onChange, onBlur, value } }) => (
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
              leftIcon={<Ionicons name="business-outline" size={20} color={colors.textSecondary} />}
            />
          )}
        />

        <Controller
          control={control}
          name="clientName"
          render={({ field: { onChange, onBlur, value } }) => (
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
              leftIcon={<Ionicons name="person-outline" size={20} color={colors.textSecondary} />}
            />
          )}
        />

        <Controller
          control={control}
          name="description"
          render={({ field: { onChange, onBlur, value } }) => (
            <TextField
              ref={descRef}
              label="Description"
              placeholder="Detailed description of the survey..."
              onBlur={onBlur}
              onChangeText={onChange}
              value={value}
              error={errors.description?.message}
              multiline
              numberOfLines={3}
              style={{ height: 80 }}
            />
          )}
        />

        <Controller
          control={control}
          name="priority"
          render={({ field: { onChange, value } }) => (
            <View style={styles.fieldContainer}>
              <Text style={[Typography.styles.label, { color: colors.textSecondary, marginBottom: Spacing.xs }]}>Priority</Text>
              <View style={styles.priorityRow}>
                {['low', 'medium', 'high'].map((p) => (
                  <Button
                    key={p}
                    title={p.charAt(0).toUpperCase() + p.slice(1)}
                    variant={value === p ? 'primary' : 'outline'}
                    onPress={() => onChange(p)}
                    style={styles.priorityBtn}
                  />
                ))}
              </View>
            </View>
          )}
        />

        <Controller
          control={control}
          name="date"
          render={({ field: { value } }) => (
            <View style={styles.fieldContainer}>
              <Text style={[Typography.styles.label, { color: colors.textSecondary, marginBottom: Spacing.xs }]}>Date</Text>
              <Button
                title={new Date(value).toLocaleDateString()}
                variant="outline"
                leftIcon={<Ionicons name="calendar-outline" size={20} color={colors.textSecondary} />}
                onPress={() => setShowDatePicker(true)}
                style={{ justifyContent: 'flex-start' }}
              />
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

        <Controller
          control={control}
          name="notes"
          render={({ field: { onChange, onBlur, value } }) => (
            <View style={styles.fieldContainer}>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: Spacing.xs }}>
                <Text style={[Typography.styles.label, { color: colors.textSecondary }]}>Additional Notes</Text>
                <TouchableOpacity onPress={handlePasteNotes} style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <Ionicons name="clipboard-outline" size={16} color={colors.primary} />
                  <Text style={[Typography.styles.caption, { color: colors.primary, marginLeft: 4 }]}>Paste</Text>
                </TouchableOpacity>
              </View>
              <TextField
                ref={notesRef}
                placeholder="Any extra details..."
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

        <LocationSelectorCard 
          location={attachedLocation} 
          onPress={() => router.push('/survey/location-modal')} 
        />

        <View style={styles.fieldContainer}>
          <Text style={[Typography.styles.label, { color: colors.textSecondary, marginBottom: Spacing.xs }]}>Primary Contact</Text>
          {attachedContact ? (
            <View style={[styles.locationBox, { backgroundColor: colors.primary + '15', borderColor: colors.primary }]}>
              <Ionicons name="person" size={24} color={colors.primary} />
              <View style={{ flex: 1, marginLeft: Spacing.sm }}>
                <Text style={[Typography.styles.label, { color: colors.text }]}>{attachedContact.name}</Text>
                {attachedContact.phoneNumber && (
                  <Text style={[Typography.styles.caption, { color: colors.textSecondary }]}>{attachedContact.phoneNumber}</Text>
                )}
              </View>
              <Button variant="ghost" size="small" leftIcon={<Ionicons name="close" size={16} color={colors.error} />} onPress={() => setValue('contact', undefined)} />
            </View>
          ) : (
            <Button
              title="Attach Contact"
              variant="outline"
              leftIcon={<Ionicons name="people" size={20} color={colors.primary} />}
              onPress={() => setShowContactPicker(true)}
              style={{ justifyContent: 'flex-start' }}
            />
          )}
        </View>

        <Button
          title="Save Changes"
          onPress={handleSubmit(onSubmit)}
          loading={isSubmitting}
          fullWidth
          style={styles.submitBtn}
        />
      </ScrollView>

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
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: Spacing.md, paddingBottom: Spacing.xxxl },
  centered: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  fieldContainer: { marginBottom: Spacing.md },
  priorityRow: { flexDirection: 'row', justifyContent: 'space-between' },
  priorityBtn: { flex: 1, marginHorizontal: 4 },
  locationBox: { flexDirection: 'row', alignItems: 'center', padding: Spacing.md, borderRadius: 8, borderWidth: 1 },
  submitBtn: { marginTop: Spacing.xl },
});
