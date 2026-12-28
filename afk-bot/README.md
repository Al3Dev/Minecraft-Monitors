# AFK bot

Keeps a player connected to **your own** Minecraft Java server, reconnecting if it drops.

> Do not use it on Aternos or any host that forbids AFK bots. Aternos addresses are blocked.

## Run
1. Install [Node.js](https://nodejs.org) 22 or newer.
2. Edit `config.json` (`host`, `port`, `username`).
3. `npm install`
4. `npm start`

`auth` is `offline` for servers with `online-mode=false`, or `microsoft` to sign in with a real account.
Set `password` only if your server uses a `/login` plugin.

## Control from Telegram (optional)
Send `/afk` to your monitor bot and copy the address it shows into `controlUrl`.

Inspired by the idea of [ManucrackYT/aternos-afkbot](https://github.com/ManucrackYT/aternos-afkbot). The code here is written from scratch.
