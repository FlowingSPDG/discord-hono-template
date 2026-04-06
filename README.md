# discord-hono-template

Cloudflare Workers 上で動く Discord Interactions ボットのテンプレート。

**スタック:** discord-hono、Drizzle、Wrangler、dotenvx。`main` / `development` への push は `.github/workflows/deploy.yml` でデプロイ。

**エントリ:** Worker は `src/index.ts` の default export。スラッシュコマンドの登録は `src/register.ts`（`npm run register:dev` 等）。

## 環境変数（アプリ・ローカル）

暗号化した `.env.dev` / `.env.prod` をリポジトリに置く想定（平文はコミットしない）。中身の例は `.env.example`。

| 変数 | 用途 |
|------|------|
| `DISCORD_APPLICATION_ID` | Discord API（登録スクリプト・Worker） |
| `DISCORD_TOKEN` | Bot トークン（登録スクリプト・Worker。Wrangler secret にも同値を投入） |
| `DISCORD_PUBLIC_KEY` | 署名検証（Worker。Wrangler secret） |
| `DISCORD_GUILD_ID` | `register.ts` でギルドコマンドにする場合（任意。未設定ならグローバル） |
| `DISCORD_WEBHOOK_URL` | デプロイ時の Discord 通知（CI が dotenvx で読む） |

**取得元:** [Discord Developer Portal](https://discord.com/developers/applications) の対象アプリから Application ID / Public Key / Bot Token。Webhook はサーバー該当チャンネル → 連携サービス → ウェブフック。

**Wrangler のシークレット（本番相当）:** `DISCORD_TOKEN`、`DISCORD_PUBLIC_KEY`、`DISCORD_APPLICATION_ID` を `npm run secrets:put:dev` / `secrets:put:prod` または `wrangler secret put` で各 `--env` に設定。

**Wrangler の vars:** `wrangler.toml` の `[env.*.vars]`（例: `GUILD_ID`）はダッシュボードで決めたギルド ID などを直書き。

**任意（drizzle-kit の D1 HTTP）:** `CLOUDFLARE_ACCOUNT_ID`、`CLOUDFLARE_D1_DATABASE_ID`、`CLOUDFLARE_D1_TOKEN` — Cloudflare ダッシュボードと API トークン（D1 用）から。

**dotenvx:** 復号用の秘密鍵は `.env.keys` に置かず、GitHub に登録する分だけ下記 Secrets にコピー。

## GitHub Actions が使う Secrets

リポジトリ **Settings → Secrets and variables → Actions** に設定。

| Secret | 用途 |
|--------|------|
| `CLOUDFLARE_API_TOKEN` | `wrangler d1 migrations apply` / `wrangler deploy`（Workers + D1 権限のトークン） |
| `CLOUDFLARE_ACCOUNT_ID` | 同上 |
| `DOTENV_PRIVATE_KEY_DEV` | CI 上で `.env.dev` を復号（dotenvx） |
| `DOTENV_PRIVATE_KEY_PROD` | CI 上で `.env.prod` を復号（dotenvx） |

**取得元:** Cloudflare ダッシュボードのアカウント ID、**My Profile → API Tokens** で Workers 編集相当のトークン。dotenvx の秘密鍵はローカルで `dotenvx` が出力する dev/prod 用キー（`.env.keys` と対応）。

MIT
