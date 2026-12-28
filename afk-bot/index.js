// AFK bot per un server Minecraft Java di tua proprietà.
const mineflayer = require('mineflayer');
const config = require(process.env.CONFIG || './config.json');

// Aternos vieta i bot AFK: questo programma non si collega ai suoi server.
if (/(^|\.)aternos\.(me|org|host)\.?$/i.test(config.host)) {
  console.error('Aternos vieta i bot AFK. Usa questo bot solo su un tuo hosting.');
  process.exit(1);
}

let bot = null, timer = null, attesa = 5000, acceso = !config.controlUrl;
const log = (testo) => console.log(`[${new Date().toLocaleString('it-IT')}] ${testo}`);

function entra() {
  if (bot || !acceso) return;
  log(`Mi collego a ${config.host}:${config.port}...`);
  bot = mineflayer.createBot({
    host: config.host, port: config.port, username: config.username,
    auth: config.auth, version: config.version || false,
  });
  bot.once('spawn', () => {
    log('Sono nel server.');
    attesa = 5000;
    // Per server offline con plugin di login.
    if (config.password) bot.chat(`/login ${config.password}`);
    muoviti();
  });
  bot.on('death', () => log('Sono morto, rientro in gioco.'));
  bot.on('kicked', (motivo) => log(`Espulso: ${JSON.stringify(motivo)}`));
  bot.on('error', (errore) => log(`Errore: ${errore.message}`));
  bot.once('end', () => {
    clearTimeout(timer);
    bot = null;
    if (!acceso) return log('Disconnesso.');
    log(`Disconnesso, riprovo tra ${attesa / 1000} secondi.`);
    setTimeout(entra, attesa);
    attesa = Math.min(attesa * 2, 300000);   // al massimo 5 minuti
  });
}

// Un piccolo movimento casuale ogni 20-40 secondi.
function muoviti() {
  timer = setTimeout(() => {
    if (!bot || !bot.entity) return;
    const azione = ['jump', 'sneak', 'gira', 'braccio'][Math.floor(Math.random() * 4)];
    if (azione === 'gira') bot.look(Math.random() * Math.PI * 2, 0);
    else if (azione === 'braccio') bot.swingArm();
    else {
      bot.setControlState(azione, true);
      setTimeout(() => bot && bot.setControlState(azione, false), 500);
    }
    muoviti();
  }, 20000 + Math.random() * 20000);
}

// Controllo facoltativo da Telegram (comando /afk del monitor).
async function chiediTelegram() {
  try {
    const risposta = await fetch(config.controlUrl, { signal: AbortSignal.timeout(20000) });
    const dati = await risposta.json();
    if (typeof dati.on !== 'boolean') throw new Error('chiave non valida');
    if (dati.on !== acceso) log(`Da Telegram: bot ${dati.on ? 'acceso' : 'spento'}.`);
    acceso = dati.on;
    if (acceso) entra();
    else if (bot) bot.quit();
  } catch (errore) {
    log(`Controllo Telegram non riuscito: ${errore.message}`);
  }
  setTimeout(chiediTelegram, 30000);
}

if (config.controlUrl) chiediTelegram();
else entra();
