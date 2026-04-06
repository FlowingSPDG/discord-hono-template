const DISCORD_API = 'https://discord.com/api/v10'

const CHAT_INPUT = 1

const commands = [
  {
    name: 'ping',
    description: 'Health check (includes D1 row count)',
    type: CHAT_INPUT,
  },
]

async function registerCommands() {
  const appId = process.env.DISCORD_APPLICATION_ID
  const token = process.env.DISCORD_TOKEN
  const guildId = process.env.DISCORD_GUILD_ID ?? process.env.GUILD_ID

  if (!appId || !token) {
    console.error('DISCORD_APPLICATION_ID and DISCORD_TOKEN are required')
    process.exit(1)
  }

  const url = guildId
    ? `${DISCORD_API}/applications/${appId}/guilds/${guildId}/commands`
    : `${DISCORD_API}/applications/${appId}/commands`

  console.log(`Registering ${commands.length} commands to: ${url}`)

  const res = await fetch(url, {
    method: 'PUT',
    headers: {
      Authorization: `Bot ${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(commands),
  })

  if (!res.ok) {
    const err = await res.text()
    console.error(`Failed to register commands: ${res.status} ${err}`)
    process.exit(1)
  }

  const data = (await res.json()) as unknown[]
  console.log(`Registered ${data.length} commands successfully.`)
}

registerCommands()
