# ⛏ Minecraft Monitors  [![ko-fi](https://ko-fi.com/img/githubbutton_sm.svg)](https://ko-fi.com/Y8Y21BRQ8H)

A Telegram bot and Mini App that watches a Minecraft Java server (built with Aternos in mind).
It runs for free on Google Apps Script, so your computer can stay off.

🇮🇹 [Versione italiana](#-italiano)

![Welcome](assets/welcome.png)

## Features

- 🟢 Alerts when the server goes online or offline
- 🎮 Optional alerts when a player joins
- 📊 Online time and sessions (24 hours and 7 days)
- 📜 History saved in Google Sheets
- 📱 Telegram Mini App with chart and settings
- 🌙 Do not disturb with custom hours
- 🗓 Daily report (21:00)
- 🎧 Discord alerts through a webhook or a real bot, with role permissions and role pings
- 🚀 Announcements when a new release of this project is published
- 🤖 Optional [AFK bot](afk-bot) for your own server
- 🇬🇧 🇮🇹 English (default) and Italian

## How it works

1. A time-driven trigger checks the server every 2 minutes through [mcstatus.io](https://mcstatus.io).
2. A change is recorded only after 3 identical checks, to avoid false alerts.
3. Each change is written to a Google Sheet and sent to Telegram.
4. Commands reach the script through a Telegram webhook, protected by a random secret key.
5. The Mini App is a static page. The script verifies Telegram's signature and answers only the owner.

Aternos can answer pings while the server is off, so the script also reads the status text
("Offline", "Starting"…) and the maximum player count.

## Setup

1. **Bot:** create one with [@BotFather](https://t.me/BotFather), copy the token and send your bot a message.
2. **Sheet:** create a Google Sheet with the header `Date,Status` in the first tab.
3. **Script:** open *Extensions → Apps Script* and paste `apps-script/Code.gs`.
4. **Token:** in *Project Settings → Script properties* add `TOKEN`. Never put it in the code.
5. **Configure** `SERVER` and `FOGLIO_ID` (the ID in the sheet URL).
6. **Deploy:** *Deploy → New deployment → Web app*, execute as **Me**, access **Anyone**. Copy the `/exec` URL.
7. **Mini App:** put that URL in `API` inside `miniapp/index.html`, then publish the `miniapp` folder
   (for example by dragging it into [Netlify](https://app.netlify.com/drop)).
8. Fill in `URL_APP` (the `/exec` URL) and `URL_MINIAPP` (your site), save, and publish a **new version** of the deployment.
9. Run the `avvia` function once and authorise it.

## Discord

**Webhook (simplest):** create a channel webhook and paste it in the Discord tab of the Mini App.

**Bot:**
1. Create an application in the [Discord Developer Portal](https://discord.com/developers/applications) and copy the bot token.
2. Choose a long random secret. Put it in `CHIAVE_PONTE` (script) and in the Netlify variable `BRIDGE_SECRET`.
3. Add the Netlify variable `SCRIPT_URL` with your `/exec` URL.
4. Deploy `miniapp` **with its function**: link the repository in Netlify (base directory `miniapp`) or use the Netlify CLI. Set `API` in `index.html` first, for example in your own fork.
5. In the Mini App paste the token, invite the bot, move its role up and type `/setup` in the alerts channel.
6. Choose which roles can use commands and which roles to ping.

Administrators can always use the commands; `/setup` and `/server` are for administrators only.

After changing the code, always publish a new version of the deployment.

## Commands

| English | Italian | What it does |
|---|---|---|
| `/status` | `/stato` | Server status, players, version |
| `/players` | `/giocatori` | Who is playing |
| `/notifications` | `/notifiche` | Turn alerts on or off |
| `/stats` | `/statistiche` | Online time |
| `/log` | `/log` | Last 10 changes |
| `/ip` | `/ip` | Server address |
| `/language` | `/lingua` | Change language |
| `/help` | `/aiuto` | Main menu |
| `/dnd` | `/nondisturbare` | Do not disturb hours |
| `/channels` | `/canali` | Telegram, Discord or both |
| `/discord` | `/discord` | Discord connection |
| `/afk` | `/afk` | AFK bot |
| `/github` | `/github` | Project page and latest version |

## Do not disturb

Messages still arrive, but without sound. Set the hours from `/dnd` or the Mini App,
or type `/dnd 22:30 07:15`. Use `/dnd off` to turn it off.

## Troubleshooting

| Problem | Fix |
|---|---|
| Bot does not answer | Run `diagnosi` and read the execution log |
| Mini App says "Load failed" | Publish a new deployment version with access **Anyone** |
| Which version is online? | Open the `/exec` URL in a browser |

## Limits

- Alerts arrive about 6 minutes after a change.
- Player names depend on what the server exposes.
- Apps Script and mcstatus.io have their own free-usage limits.

![Mini App preview, sample data](assets/miniapp-preview.png)

## 🇮🇹 Italiano

Bot Telegram con Mini App che controlla un server Minecraft Java, pensato per Aternos.
Gira gratis su Google Apps Script, anche a computer spento: controlla il server ogni 2 minuti,
segna un cambio dopo 3 controlli uguali, lo scrive in un foglio Google e ti avvisa su Telegram.

**Installazione:** crea il bot con @BotFather, crea un foglio Google, incolla `apps-script/Code.gs`
in Apps Script, aggiungi la proprietà `TOKEN`, imposta `SERVER` e `FOGLIO_ID`, pubblica come App web
(esegui come **Me**, accesso **Chiunque**), pubblica la cartella `miniapp`, inserisci gli indirizzi,
crea una nuova versione del deployment ed esegui `avvia`.

## License

[MIT](LICENSE). Not affiliated with Mojang, Microsoft or Aternos.
