import { z } from 'zod';

const photoSchema = z.object({
  id: z.string(),
  uri: z.string(),
  capturedAt: z.number(),
  location: z.object({
    latitude: z.number(),
    longitude: z.number(),
    accuracy: z.number().nullable(),
    address: z.string().optional(),
  }).optional(),
  size: z.number().optional(),
  width: z.number().optional(),
  height: z.number().optional(),
});

export const surveySchema = z.object({
  siteName: z.string().min(3, 'Site name must be at least 3 characters'),
  clientName: z.string().min(2, 'Client name must be at least 2 characters'),
  description: z.string().min(10, 'Description must be at least 10 characters'),
  priority: z.enum(['low', 'medium', 'high']),
  status: z.enum(['pending', 'completed']).default('pending'),
  date: z.string().min(1, 'Date is required'),
  notes: z.string().optional(),
  photos: z.array(photoSchema).max(10, 'Maximum 10 photos allowed').default([]),
  location: z.object({
    latitude: z.number(),
    longitude: z.number(),
    accuracy: z.number().nullable(),
    address: z.string().optional()
  }).optional(),
  contact: z.object({
    id: z.string(),
    name: z.string(),
    phoneNumber: z.string().optional()
  }).optional(),
});

export type SurveyFormData = z.infer<typeof surveySchema>;
