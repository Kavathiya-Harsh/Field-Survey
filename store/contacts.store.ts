import { create } from 'zustand';

export interface ContactData {
  id: string;
  name: string;
  phoneNumber?: string;
}

interface ContactsState {
  selectedContact: ContactData | null;
  cachedContacts: ContactData[];
  hasPermission: boolean | null;
  
  setSelectedContact: (contact: ContactData) => void;
  setCachedContacts: (contacts: ContactData[]) => void;
  setPermission: (status: boolean) => void;
  clearContact: () => void;
}

export const useContactsStore = create<ContactsState>((set) => ({
  selectedContact: null,
  cachedContacts: [],
  hasPermission: null,
  
  setSelectedContact: (contact) => set({ selectedContact: contact }),
  
  setCachedContacts: (contacts) => set({ cachedContacts: contacts }),
  
  setPermission: (status) => set({ hasPermission: status }),
  
  clearContact: () => set({ selectedContact: null }),
}));
