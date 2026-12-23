import { z } from 'zod'

export const indianMobileSchema = z
  .string()
  .min(10, 'Mobile number must be 10 digits')
  .max(10, 'Mobile number must be 10 digits')
  .regex(/^[6-9]\d{9}$/, 'Please enter a valid Indian mobile number (starts with 6-9)')

export const leadFormSchema = z.object({
  customerName: z.string().min(2, 'Name must be at least 2 characters').max(100, 'Name too long').trim(),
  pickupLocation: z.string().min(3, 'Please enter pickup location').max(200, 'Location too long').trim(),
  dropLocation: z.string().max(200, 'Location too long').trim().optional(),
  email: z.union([z.literal(''), z.email('Enter a valid email').max(120)]).optional(),
  vehicleCount: z.number().int().min(1, 'At least 1 vehicle').max(100, 'Call us for more than 100 vehicles'),
  passengers: z.number().int().min(1).max(2000).optional(),
  tripStartDate: z.string().refine((date) => {
    if (!date) return false
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    return new Date(date) >= today
  }, 'Trip start date cannot be in the past'),
  tripEndDate: z.string().min(1, 'Please select trip end date'),
  tripStartTime: z.string().min(1, 'Please select start time'),
  tripEndTime: z.string().min(1, 'Please select end time'),
  vehicleType: z.enum(['Sedan', 'SUV', 'Luxury SUV', 'Tempo Traveller', 'Minibus', 'Bus']).refine(v => v !== undefined, { message: 'Please select a vehicle type' }),
  contactNumber: indianMobileSchema,
  additionalNotes: z.string().max(500, 'Notes too long').optional(),
}).refine(
  // ISO date and 24h time strings compare correctly as text
  (d) => !d.tripStartDate || !d.tripEndDate || `${d.tripEndDate}T${d.tripEndTime || '23:59'}` > `${d.tripStartDate}T${d.tripStartTime || '00:00'}`,
  { message: 'Return must be after pickup', path: ['tripEndDate'] },
)

export const otpRequestSchema = z.object({
  phone: indianMobileSchema,
})

export const otpVerifySchema = z.object({
  phone: indianMobileSchema,
  otp: z
    .string()
    .length(6, 'OTP must be 6 digits')
    .regex(/^\d{6}$/, 'OTP must be numeric'),
})

export const contactFormSchema = z.object({
  name: z.string().min(2, 'Name required').max(100).trim(),
  email: z.string().email('Invalid email address').trim(),
  phone: indianMobileSchema,
  subject: z.string().min(3, 'Subject required').max(200).trim(),
  message: z
    .string()
    .min(10, 'Message must be at least 10 characters')
    .max(1000)
    .trim(),
})

export type LeadFormData = z.infer<typeof leadFormSchema>
export type OtpRequestData = z.infer<typeof otpRequestSchema>
export type OtpVerifyData = z.infer<typeof otpVerifySchema>
export type ContactFormValues = z.infer<typeof contactFormSchema>
