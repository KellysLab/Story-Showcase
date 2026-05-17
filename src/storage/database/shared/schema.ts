import { pgTable, serial, varchar, text, timestamp, integer, jsonb, index } from "drizzle-orm/pg-core"
import { sql } from "drizzle-orm"

// 系统表 - 禁止删除
export const healthCheck = pgTable("health_check", {
  id: serial().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true, mode: 'string' }).defaultNow(),
});

// 创作手记
export const journals = pgTable(
  "journals",
  {
    id: varchar("id", { length: 36 }).primaryKey().default(sql`gen_random_uuid()`),
    type: varchar("type", { length: 20 }).notNull().default("essay"), // essay | sketch | process | collage
    title_zh: text("title_zh").notNull(),
    title_en: text("title_en").notNull(),
    content_zh: jsonb("content_zh").notNull(),
    content_en: jsonb("content_en").notNull(),
    cover_image: text("cover_image"),
    media: jsonb("media"),
    published_at: timestamp("published_at", { withTimezone: true }).defaultNow().notNull(),
    created_at: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
    updated_at: timestamp("updated_at", { withTimezone: true }),
  },
  (table) => [
    index("journals_type_idx").on(table.type),
    index("journals_published_at_idx").on(table.published_at),
  ]
);

// 故事线
export const storylines = pgTable(
  "storylines",
  {
    id: varchar("id", { length: 36 }).primaryKey().default(sql`gen_random_uuid()`),
    title_zh: text("title_zh").notNull(),
    title_en: text("title_en").notNull(),
    seed_content_zh: text("seed_content_zh").notNull(),
    seed_content_en: text("seed_content_en").notNull(),
    cover_image: text("cover_image"),
    created_at: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
    updated_at: timestamp("updated_at", { withTimezone: true }),
  },
  (table) => [
    index("storylines_created_at_idx").on(table.created_at),
  ]
);

// 访客互动
export const interactions = pgTable(
  "interactions",
  {
    id: varchar("id", { length: 36 }).primaryKey().default(sql`gen_random_uuid()`),
    target_id: varchar("target_id", { length: 36 }).notNull(),
    target_type: varchar("target_type", { length: 20 }).notNull(), // journal | storyline
    type: varchar("type", { length: 20 }).notNull(), // like | comment | submission | continuation
    content: text("content"),
    author_name: varchar("author_name", { length: 128 }),
    media_url: text("media_url"),
    created_at: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => [
    index("interactions_target_id_idx").on(table.target_id),
    index("interactions_target_type_idx").on(table.target_type),
    index("interactions_type_idx").on(table.type),
    index("interactions_created_at_idx").on(table.created_at),
    index("interactions_target_composite_idx").on(table.target_id, table.target_type),
  ]
);

// 联系消息
export const contact_messages = pgTable(
  "contact_messages",
  {
    id: varchar("id", { length: 36 }).primaryKey().default(sql`gen_random_uuid()`),
    name: varchar("name", { length: 128 }).notNull(),
    email: varchar("email", { length: 255 }).notNull(),
    message: text("message").notNull(),
    created_at: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => [
    index("contact_messages_created_at_idx").on(table.created_at),
  ]
);

// 站点配置（艺术家自述等）
export const site_config = pgTable(
  "site_config",
  {
    id: varchar("id", { length: 36 }).primaryKey().default(sql`gen_random_uuid()`),
    key: varchar("key", { length: 100 }).notNull().unique(),
    value_zh: jsonb("value_zh"),
    value_en: jsonb("value_en"),
    updated_at: timestamp("updated_at", { withTimezone: true }),
  },
  (table) => [
    index("site_config_key_idx").on(table.key),
  ]
);
