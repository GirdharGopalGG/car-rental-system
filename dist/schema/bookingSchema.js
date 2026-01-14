import { z } from 'zod';
export const bookingSchema = z.object({
    carName: z.string(),
    days: z.number(),
    rentPerDay: z.number()
}).strict();
