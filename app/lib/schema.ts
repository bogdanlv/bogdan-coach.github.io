import { sqliteTable, text, integer } from 'drizzle-orm/sqlite-core';
import { z } from 'zod';

export const bookings = sqliteTable('bookings', {
  id: integer('id').primaryKey(),
  userName: text('user_name').notNull(),
  userContact: text('user_contact').notNull(), // Telegram/Phone
  trainingType: text('training_type').notNull(),
  slotDateTime: text('slot_date_time').notNull(),
  locale: text('locale').default('ru'),
});

export const BookingSchema = z.object({
  name: z.string().min(2),
  contact: z.string().min(5),
  date: z.date(),
  type: z.enum(['swimming', 'yoga', 'fitness', 'posture']),
});