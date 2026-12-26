import { z } from 'zod'

export const businessSchema = z.object({
  cooperation: z.enum(['supplier', 'purchase', 'partnership']),
  name: z.string().trim().min(1, 'required').max(80, 'tooLong'),
  email: z
    .string()
    .trim()
    .min(1, 'required')
    .max(254, 'tooLong')
    .pipe(z.email('email')),
  description: z.string().trim().min(1, 'required').max(2000, 'tooLong'),
  company: z.string().trim().max(120, 'tooLong'),
  contact: z.string().trim().max(160, 'tooLong'),
})
