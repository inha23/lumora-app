import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, real, timestamp, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id")
    .primaryKey()
    .default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

export const performancePosts = pgTable("performance_posts", {
  id: varchar("id")
    .primaryKey()
    .default(sql`gen_random_uuid()`),
  nicho: text("nicho").notNull(),
  tipo: text("tipo").notNull(),
  gancho: text("gancho").notNull(),
  emocao: text("emocao").notNull().default("curiosidade"),
  estrutura: jsonb("estrutura").$type<string[]>().notNull().default(sql`'[]'::jsonb`),
  conteudo: text("conteudo").notNull(),
  framework: text("framework").default(""),
  objetivo: text("objetivo").default(""),
  tomDeVoz: text("tom_de_voz").default(""),
  engajamento: integer("engajamento").notNull().default(0),
  salvamentos: integer("salvamentos").notNull().default(0),
  comentarios: integer("comentarios").notNull().default(0),
  conversoes: integer("conversoes").notNull().default(0),
  score: real("score").notNull().default(0),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertPerformancePostSchema = createInsertSchema(performancePosts).omit({
  id: true,
  score: true,
  createdAt: true,
});

export type InsertPerformancePost = z.infer<typeof insertPerformancePostSchema>;
export type PerformancePost = typeof performancePosts.$inferSelect;

export const nichoWeights = pgTable("nicho_weights", {
  id: varchar("id")
    .primaryKey()
    .default(sql`gen_random_uuid()`),
  nicho: text("nicho").notNull().unique(),
  urgencia: real("urgencia").notNull().default(1),
  curiosidade: real("curiosidade").notNull().default(1),
  prova: real("prova").notNull().default(1),
  autoridade: real("autoridade").notNull().default(1),
  empatia: real("empatia").notNull().default(1),
  provocacao: real("provocacao").notNull().default(1),
  emocaoDominante: text("emocao_dominante").default("curiosidade"),
  estruturaDominante: text("estrutura_dominante").default("gancho-dor-solucao-prova-cta"),
  melhorTipo: text("melhor_tipo").default("Reel"),
  melhorFramework: text("melhor_framework").default("PAS"),
  totalPosts: integer("total_posts").notNull().default(0),
  mediaScore: real("media_score").notNull().default(0),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export type NichoWeight = typeof nichoWeights.$inferSelect;
