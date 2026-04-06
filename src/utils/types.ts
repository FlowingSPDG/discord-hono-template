/**
 * Cloudflare bindings and Discord secrets (Wrangler vars / secrets).
 * Add your own `[env.*.vars]` keys here and in worker-configuration.d.ts as you grow the bot.
 */
export type Bindings = {
  DB: D1Database
  KV: KVNamespace
  DISCORD_APPLICATION_ID: string
  DISCORD_PUBLIC_KEY: string
  DISCORD_TOKEN: string
  GUILD_ID: string
}

export type AppEnv = {
  Bindings: Bindings
  Variables: Record<string, string | undefined>
}
