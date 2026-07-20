import { z } from 'zod';

export const profileSchema = z.object({
  firstName: z.string().min(2, 'First name is too short').max(50, 'First name is too long'),
  lastName: z.string().min(2, 'Last name is too short').max(50, 'Last name is too long'),
  email: z.string().email('Invalid email address'),
  phone: z.string().min(10, 'Phone number must be at least 10 digits').max(15, 'Phone number is too long'),
  dob: z.string().nullable(),
  gender: z.enum(['Male', 'Female', 'Other', 'Prefer not to say', '']),
  photoUri: z.string().nullable(),

  employeeId: z.string().min(2, 'Employee ID is required'),
  jobTitle: z.string().min(2, 'Job Title is required'),
  department: z.string().min(2, 'Department is required'),
  company: z.string().min(2, 'Company is required'),
  experienceYears: z.string(),
  skills: z.array(z.string()),

  country: z.string().min(2, 'Country is required'),
  state: z.string().min(2, 'State is required'),
  city: z.string().min(2, 'City is required'),
  pinCode: z.string().min(4, 'PIN Code must be at least 4 characters'),
  street: z.string().min(5, 'Street address is too short'),

  emergencyContactName: z.string().min(2, 'Emergency contact name is required'),
  emergencyContactRelationship: z.string().min(2, 'Relationship is required'),
  emergencyContactPhone: z.string().min(10, 'Phone number must be at least 10 digits'),

  theme: z.enum(['Light', 'Dark', 'System']),
  notificationsEnabled: z.boolean(),
  autoSaveSurveys: z.boolean(),
  gpsAccuracyMode: z.enum(['High', 'Balanced', 'Low']),
  imageCompression: z.boolean(),
});

export type ProfileFormValues = z.infer<typeof profileSchema>;
