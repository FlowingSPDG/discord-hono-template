import { DiscordHono } from 'discord-hono'
import { count } from 'drizzle-orm'
import type { AppEnv } from './utils/types.js'
import { getDb, schema } from './db/index.js'

const app = new DiscordHono<AppEnv>().command('ping', async (c) => {
  const db = getDb(c.env.DB)
  const [row] = await db.select({ n: count() }).from(schema.appMeta)
  return c.res({
    content: `Pong — D1 \`app_meta\` rows: ${String(row?.n ?? 0)}`,
  })
})

export default app
