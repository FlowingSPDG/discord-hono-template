/**
 * dotenvx で読み込んだ Worker 用シークレットを `wrangler secret put` で投入する。
 * Usage: npx @dotenvx/dotenvx run -f .env.dev -- node scripts/wrangler-secrets-put.js dev
 */
import { spawnSync } from 'node:child_process'

const KEYS = ['DISCORD_TOKEN', 'DISCORD_PUBLIC_KEY', 'DISCORD_APPLICATION_ID']

const wranglerEnv = process.argv[2]
if (wranglerEnv !== 'dev' && wranglerEnv !== 'prod') {
  console.error('Usage: node scripts/wrangler-secrets-put.js <dev|prod>')
  process.exit(1)
}

for (const name of KEYS) {
  const raw = process.env[name]
  const val = typeof raw === 'string' ? raw.trim() : ''
  if (!val) {
    console.error(`Missing or empty ${name} in environment (check your dotenvx .env file).`)
    process.exit(1)
  }

  const r = spawnSync('npx', ['wrangler', 'secret', 'put', name, '--env', wranglerEnv], {
    cwd: process.cwd(),
    input: val,
    stdio: ['pipe', 'inherit', 'inherit'],
  })

  if (r.error) {
    console.error(r.error)
    process.exit(1)
  }
  if (r.status !== 0) {
    process.exit(r.status ?? 1)
  }
}

console.log(`Wrangler secrets updated for --env ${wranglerEnv}: ${KEYS.join(', ')}`)
