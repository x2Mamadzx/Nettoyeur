import { pgTable, text, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const submissionsTable = pgTable("submissions", {
  id: text("id").primaryKey(),
  date: timestamp("date", { withTimezone: true }).notNull().defaultNow(),
  status: text("status").notNull().default("Nouveau"),
  entreprise: text("entreprise").notNull().default(""),
  type: text("type").notNull().default(""),
  employes: text("employes").notNull().default(""),
  frequence: text("frequence").notNull().default(""),
  contact: text("contact").notNull().default(""),
  email: text("email").notNull().default(""),
  telephone: text("telephone").notNull().default(""),
  notes: text("notes").notNull().default(""),
});

export const insertSubmissionSchema = createInsertSchema(submissionsTable).omit({ date: true });
export type InsertSubmission = z.infer<typeof insertSubmissionSchema>;
export type Submission = typeof submissionsTable.$inferSelect;
