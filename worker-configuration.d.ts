/* eslint-disable */
/** Minimal bindings; run `npm run types` after editing wrangler.toml to regenerate richer types. */
declare namespace Cloudflare {
  interface Env {
    KV: KVNamespace
    DB: D1Database
    GUILD_ID: string
    DISCORD_APPLICATION_ID: string
    DISCORD_PUBLIC_KEY: string
    DISCORD_TOKEN: string
  }
}
interface Env extends Cloudflare.Env {}
