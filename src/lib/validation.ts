import { z } from 'zod';
import { ENQUIRY_SERVICE_OPTIONS } from '@/config/pricing';

const allowedServices = ENQUIRY_SERVICE_OPTIONS.map((o) => o.value) as [string, ...string[]];

function sanitizeSingleLine(value: string): string {
  return value
    .replace(/[\u0000-\u001F\u007F]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function sanitizeMultiline(value: string): string {
  return value
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .replace(/\r\n/g, '\n')
    .trim();
}

export const enquirySchema = z.object({
  fullName: z
    .string()
    .transform(sanitizeSingleLine)
    .pipe(
      z
        .string()
        .min(2, 'Please enter your full name (at least 2 characters).')
        .max(80, 'Name must be 80 characters or fewer.')
    ),
  businessName: z
    .string()
    .transform(sanitizeSingleLine)
    .pipe(
      z
        .string()
        .min(2, 'Please enter your restaurant or business name.')
        .max(120, 'Business name must be 120 characters or fewer.')
    ),
  phone: z
    .string()
    .transform(sanitizeSingleLine)
    .refine((val) => /^[+\d\s\-()]{10,20}$/.test(val), {
      message: 'Please enter a valid mobile or phone number.',
    })
    .refine((val) => {
      const digits = val.replace(/\D/g, '');
      return digits.length >= 10 && digits.length <= 15;
    }, {
      message: 'Phone number should contain between 10 and 15 digits.',
    }),
  city: z
    .string()
    .transform(sanitizeSingleLine)
    .pipe(
      z
        .string()
        .min(2, 'Please enter your city or town.')
        .max(80, 'City name must be 80 characters or fewer.')
    ),
  interestedService: z.enum(allowedServices, {
    errorMap: () => ({ message: 'Please choose a package or enquiry option.' }),
  }),
  message: z
    .string()
    .optional()
    .default('')
    .transform(sanitizeMultiline)
    .pipe(z.string().max(1000, 'Message must be 1,000 characters or fewer.')),
  consent: z.literal(true, {
    errorMap: () => ({
      message: 'Please confirm that loyallmenu may use these details to respond to your enquiry.',
    }),
  }),
  // Honeypot anti-spam field — kept empty by real users
  companyWebsite: z.string().max(200).optional().default(''),
  // Timestamp (ms) when the form opened, used for basic bot-speed checking
  startedAt: z.number().int().positive().optional(),
});

export type EnquiryInput = z.input<typeof enquirySchema>;
export type EnquiryValidated = z.output<typeof enquirySchema>;

export type EnquiryFieldErrors = Partial<
  Record<'fullName' | 'businessName' | 'phone' | 'city' | 'interestedService' | 'message' | 'consent', string>
>;
