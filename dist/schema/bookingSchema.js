import { z } from 'zod';
export const bookingSchema = z.object({
    carName: z.string(),
    days: z.number(),
    rentPerDay: z.number()
}).strict();
export const updatedBookingSchema = z.object({
    carName: z.string(),
    days: z.number(),
    rentPerDay: z.number(),
    status: z.enum(['booked', 'completed', 'cancelled'])
})
    .partial()
    .strict()
    .transform(data => ({
    car_name: data.carName,
    days: data.days,
    rent_per_day: data.rentPerDay,
    status: data.status
}));
