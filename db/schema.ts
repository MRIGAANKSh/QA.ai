

import { integer, pgTable, serial, text, timestamp } from "drizzle-orm/pg-core";

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  name: text("name"),
  email: text("email").notNull().unique(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  credits:integer("credits").default(100).notNull()
});


export const repositories=pgTable("repositories",{
  id:serial("id").primaryKey(),
  userId:integer("user_id").references(()=>users.id).notNull(),
  repoId:integer("repo_id").notNull(),
  name:text("name").notNull(),
  fullName:text("full-name").notNull(),
  private:integer("private").notNull(),
  htmlUrl:text("html_url").notNull(),
  description:text("description"),
  updatedAt:timestamp("updated_at").notNull(),
  owner:text("owner").notNull()
});


export type User = typeof users.$inferSelect;
export type NewUser = typeof users.$inferInsert;
