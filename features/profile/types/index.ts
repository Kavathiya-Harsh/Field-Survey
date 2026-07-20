export interface UserProfile {
  // Personal
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  dob: string | null;
  gender: 'Male' | 'Female' | 'Other' | 'Prefer not to say' | '';
  photoUri: string | null;
  isVerified?: boolean;
  joinedDate?: string;

  // Professional
  employeeId: string;
  jobTitle: string;
  department: string;
  company: string;
  experienceYears: string;
  skills: string[];

  // Address
  country: string;
  state: string;
  city: string;
  pinCode: string;
  street: string;

  // Emergency Contact
  emergencyContactName: string;
  emergencyContactRelationship: string;
  emergencyContactPhone: string;

  // Preferences
  theme: 'Light' | 'Dark' | 'System';
  notificationsEnabled: boolean;
  autoSaveSurveys: boolean;
  gpsAccuracyMode: 'High' | 'Balanced' | 'Low';
  imageCompression: boolean;
}

export interface ProfileStats {
  completedSurveys: number;
  pendingSurveys: number;
  draftSurveys: number;
  favoriteSurveys: number;
  todaysSurveys: number;
  photosCaptured: number;
  locationsSaved: number;
  clipboardUsage: number;
  avgCompletionTime: string;
  productivityScore: number;
  streakDays: number;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  iconName: string;
  progress: number;
  maxProgress: number;
  isCompleted: boolean;
  dateUnlocked?: string;
}

export interface RecentActivityItem {
  id: string;
  type: 'survey_created' | 'survey_edited' | 'location_added' | 'photo_uploaded' | 'profile_updated' | 'favorite_added';
  title: string;
  timestamp: string;
  status?: string;
  iconName: string;
}

export const defaultProfile: UserProfile = {
  firstName: 'Harsh',
  lastName: 'Kavathiya',
  email: 'harsh@email.com',
  phone: '+91 98765 43210',
  dob: '2001-01-01',
  gender: 'Male',
  photoUri: 'https://i.pravatar.cc/150?img=11',
  isVerified: true,
  joinedDate: '2026-01-15',
  
  employeeId: '22012011107',
  jobTitle: 'Survey Engineer',
  department: 'Computer Science Engineering',
  company: 'ABC Institute of Technology',
  experienceYears: '3',
  skills: ['Inspection', 'Surveys', 'Safety', 'Reporting'],

  country: 'India',
  state: 'Gujarat',
  city: 'Ahmedabad',
  pinCode: '380001',
  street: '123 Tech Park, Innovation Hub',

  emergencyContactName: 'John Doe',
  emergencyContactRelationship: 'Friend',
  emergencyContactPhone: '+91 99999 88888',

  theme: 'System',
  notificationsEnabled: true,
  autoSaveSurveys: true,
  gpsAccuracyMode: 'High',
  imageCompression: true,
};
