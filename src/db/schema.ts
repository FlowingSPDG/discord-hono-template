import { integer, sqliteTable, text, uniqueIndex } from 'drizzle-orm/sqlite-core'
import { sql } from 'drizzle-orm'

/**
 * サンプルテーブル。差し替え後は `drizzle-kit generate` でマイグレーションを追加してください。
 */
export const appMeta = sqliteTable(
  'app_meta',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    key: text('key').notNull(),
    value: text('value').notNull(),
    updatedAt: text('updated_at')
      .notNull()
      .default(sql`(datetime('now'))`),
  },
  (t) => [uniqueIndex('app_meta_key_unique').on(t.key)],
)
