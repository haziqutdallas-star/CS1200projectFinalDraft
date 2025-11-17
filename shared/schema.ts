import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  email: text("email").notNull().unique(),
  password: text("password").notNull(),
  firstName: text("first_name").notNull(),
  lastName: text("last_name").notNull(),
  authProvider: text("auth_provider").notNull().default("local"),
});

export const quizResults = pgTable("quiz_results", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull(),
  answers: jsonb("answers").notNull().$type<number[]>(),
  learningStyleType: text("learning_style_type").notNull(),
  characteristics: jsonb("characteristics").notNull().$type<string[]>(),
  studyTips: jsonb("study_tips").notNull().$type<string[]>(),
  createdAt: timestamp("created_at").notNull().default(sql`now()`),
});

export const insertUserSchema = createInsertSchema(users).omit({
  id: true,
});

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

export const googleDemoLoginSchema = z.object({
  email: z.string().email(),
});

export const submitQuizSchema = z.object({
  answers: z.array(z.number()),
});

export const insertQuizResultSchema = createInsertSchema(quizResults).omit({
  id: true,
  createdAt: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type LoginUser = z.infer<typeof loginSchema>;
export type GoogleDemoLogin = z.infer<typeof googleDemoLoginSchema>;
export type User = typeof users.$inferSelect;
export type QuizResult = typeof quizResults.$inferSelect;
export type InsertQuizResult = z.infer<typeof insertQuizResultSchema>;
export type SubmitQuiz = z.infer<typeof submitQuizSchema>;

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
}
