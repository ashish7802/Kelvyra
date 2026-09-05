import { z } from 'zod';

export const leadSubmissionSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, 'Please enter your full name (minimum 2 characters)')
    .max(100, 'Name must be under 100 characters'),
  email: z
    .string()
    .trim()
    .email('Please enter a valid work email address')
    .max(150, 'Email must be under 150 characters'),
  phone: z
    .string()
    .trim()
    .max(30, 'Phone number must be under 30 characters')
    .optional()
    .or(z.literal('')),
  companyName: z
    .string()
    .trim()
    .max(120, 'Company name must be under 120 characters')
    .optional()
    .or(z.literal('')),
  websiteUrl: z
    .string()
    .trim()
    .max(200, 'Website URL must be under 200 characters')
    .optional()
    .or(z.literal(''))
    .refine(
      val => !val || val === '' || /^https?:\/\/[^\s$.?#].[^\s]*$/i.test(val) || /^[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/i.test(val),
      { message: 'Please enter a valid website URL or domain' }
    ),
  serviceInterests: z
    .array(z.string().min(1))
    .min(1, 'Please select at least one service vertical'),
  budgetRange: z
    .string()
    .min(1, 'Please select an approximate budget tier'),
  timeline: z
    .string()
    .min(1, 'Please specify your target deployment timeline'),
  businessChallenge: z
    .string()
    .trim()
    .max(1000, 'Challenge description must be under 1000 characters')
    .optional()
    .or(z.literal('')),
  projectDescription: z
    .string()
    .trim()
    .min(10, 'Please describe your project requirements in at least 10 characters')
    .max(3000, 'Project description must be under 3000 characters'),
  referralSource: z
    .string()
    .trim()
    .max(100)
    .optional()
    .or(z.literal('')),
  privacyConsent: z
    .boolean()
    .refine(val => val === true, {
      message: 'You must agree to the privacy policy to submit an inquiry',
    }),
  // Spam prevention fields
  website_confirm: z.string().max(0, 'Spam detected').optional().or(z.literal('')),
  formLoadedAt: z.union([z.number(), z.string()]).optional(),
});

export type LeadSubmissionData = z.infer<typeof leadSubmissionSchema>;

export const quickContactSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, 'Name is required')
    .max(100),
  email: z
    .string()
    .trim()
    .email('Valid email is required')
    .max(150),
  serviceType: z
    .string()
    .min(1, 'Please select a service'),
  message: z
    .string()
    .trim()
    .min(10, 'Message must be at least 10 characters')
    .max(2000),
  website_confirm: z.string().max(0, 'Spam detected').optional().or(z.literal('')),
});

export type QuickContactData = z.infer<typeof quickContactSchema>;
