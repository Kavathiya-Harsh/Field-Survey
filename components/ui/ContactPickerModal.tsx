import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { View, StyleSheet, FlatList, Text, TouchableOpacity, Modal } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as Contacts from 'expo-contacts';
import { Card } from '@/components/ui/Card';
import { EmptyState } from '@/components/ui/EmptyState';
import { SearchBar } from '@/components/ui/SearchBar';
import { Button } from '@/components/ui/Button';
import { Typography, Spacing, Radius } from '@/theme';
import { useTheme } from '@/hooks/useTheme';
import { Ionicons } from '@expo/vector-icons';
import { ContactData } from '@/features/survey/types';

export interface ContactPickerModalProps {
  visible: boolean;
  onClose: () => void;
  onSelect: (contact: ContactData) => void;
}

export function ContactPickerModal({ visible, onClose, onSelect }: ContactPickerModalProps) {
  const { colors, isDark } = useTheme();
  const [contacts, setContacts] = useState<Contacts.Contact[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [permissionGranted, setPermissionGranted] = useState<boolean | null>(null);
  const [loading, setLoading] = useState(false);

  const loadContacts = useCallback(async () => {
    setLoading(true);
    const { status } = await Contacts.requestPermissionsAsync();
    
    if (status === 'granted') {
      setPermissionGranted(true);
      const { data } = await Contacts.getContactsAsync({
        fields: [Contacts.Fields.PhoneNumbers],
      });
      const sorted = data.sort((a, b) => (a.name || '').localeCompare(b.name || ''));
      setContacts(sorted);
    } else {
      setPermissionGranted(false);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    if (visible && contacts.length === 0) {
      loadContacts();
    }
  }, [visible]);

  const filteredContacts = useMemo(() => {
    if (!searchQuery) return contacts;
    const query = searchQuery.toLowerCase();
    return contacts.filter((c) => {
      const nameMatch = c.name?.toLowerCase().includes(query);
      const phoneMatch = c.phoneNumbers?.some(p => p.number?.includes(query));
      return nameMatch || phoneMatch;
    });
  }, [contacts, searchQuery]);

  const getInitials = (name?: string) => {
    if (!name) return '#';
    const parts = name.split(' ');
    if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
    return name.substring(0, 2).toUpperCase();
  };

  const handleSelect = (item: Contacts.Contact) => {
    const phone = item.phoneNumbers && item.phoneNumbers.length > 0 ? item.phoneNumbers[0].number : undefined;
    onSelect({
      id: (item as any).id || Math.random().toString(),
      name: item.name || 'Unknown',
      phoneNumber: phone,
    });
  };

  const renderContact = ({ item }: { item: Contacts.Contact }) => {
    const phone = item.phoneNumbers && item.phoneNumbers.length > 0 ? item.phoneNumbers[0].number : null;

    return (
      <TouchableOpacity onPress={() => handleSelect(item)} activeOpacity={0.7}>
        <Card style={styles.contactCard} elevated={false}>
          <View style={styles.contactRow}>
            <View style={[styles.avatar, { backgroundColor: colors.primaryLight }]}>
              <Text style={[Typography.styles.label, { color: colors.primaryDark }]}>
                {getInitials(item.name)}
              </Text>
            </View>
            
            <View style={styles.contactInfo}>
              <Text style={[Typography.styles.body, { color: colors.text, fontWeight: '600' }]} numberOfLines={1}>
                {item.name || 'Unknown Contact'}
              </Text>
              {phone && (
                <Text style={[Typography.styles.caption, { color: colors.textSecondary, marginTop: 2 }]} numberOfLines={1}>
                  {phone}
                </Text>
              )}
            </View>
          </View>
        </Card>
      </TouchableOpacity>
    );
  };

  return (
    <Modal visible={visible} animationType="slide" presentationStyle="pageSheet" onRequestClose={onClose}>
      <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
        <View style={[styles.header, { borderBottomColor: colors.border }]}>
          <Text style={[Typography.styles.h2, { color: colors.text, flex: 1 }]}>Select Contact</Text>
          <Button variant="ghost" title="Cancel" onPress={onClose} size="sm" />
        </View>

        {permissionGranted === false ? (
          <EmptyState
            icon="people-outline"
            title="Contacts Permission Required"
            description="We need access to your contacts to help you assign surveys."
            actionLabel="Grant Permission"
            onAction={loadContacts}
          />
        ) : (
          <>
            <View style={{ padding: Spacing.md }}>
              <SearchBar 
                value={searchQuery}
                onChangeText={setSearchQuery}
                placeholder="Search by name or phone..."
              />
            </View>

            <FlatList
              data={filteredContacts}
              keyExtractor={(item) => (item as any).id || Math.random().toString()}
              renderItem={renderContact}
              contentContainerStyle={styles.listContent}
              ListEmptyComponent={
                !loading ? (
                  <EmptyState
                    icon="search-outline"
                    title="No contacts found"
                    description={searchQuery ? "Try a different search term" : "Your device has no contacts"}
                  />
                ) : null
              }
            />
          </>
        )}
      </SafeAreaView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'center', padding: Spacing.md, borderBottomWidth: 1 },
  listContent: { padding: Spacing.md, paddingBottom: Spacing.xxxl },
  contactCard: { marginBottom: Spacing.sm, padding: Spacing.md },
  contactRow: { flexDirection: 'row', alignItems: 'center' },
  avatar: { width: 44, height: 44, borderRadius: 22, marginRight: Spacing.md, justifyContent: 'center', alignItems: 'center' },
  contactInfo: { flex: 1 },
});
