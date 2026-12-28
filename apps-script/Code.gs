// ===== IMPOSTAZIONI =====
const SERVER = 'your-server.aternos.me:12345';   // se Aternos cambia porta, aggiornala qui
const FOGLIO_ID = 'YOUR_SPREADSHEET_ID';
// Il token NON va nel codice: Impostazioni progetto → Proprietà dello script → TOKEN
const TOKEN = PropertiesService.getScriptProperties().getProperty('TOKEN');
const URL_APP = 'YOUR_APPS_SCRIPT_EXEC_URL';
const URL_MINIAPP = 'YOUR_MINIAPP_URL';   // il sito Netlify
const CHIAVE_PONTE = 'YOUR_BRIDGE_SECRET';   // uguale a BRIDGE_SECRET su Netlify
const OGNI_MINUTI = 2;   // ogni quanto controllare il server
const CONFERME = 3;   // controlli uguali di fila prima di segnare un cambio
const FUSO = 'Europe/Rome';
const REPO = 'https://github.com/Al3Dev/Minecraft-Monitors';

// Da spento, Aternos può rispondere comunque al ping con una di queste scritte.
const NON_ONLINE = /offline|starting|preparing|loading|stopping|saving|queue|sleeping/i;

// ===== TESTI (inglese di base) =====
const TESTI = {
  en: {
    comandi: [['status', '📡 Server status'], ['players', '👥 Who is playing'],
      ['notifications', '🔔 Turn alerts on or off'], ['stats', '📊 Online time'],
      ['log', '📜 Latest changes'], ['ip', '🌐 Server address'],
      ['language', '🗣 Change language'], ['help', '❓ Main menu'], ['dnd', '🌙 Do not disturb'], ['channels', '📣 Alert channels'], ['discord', '🎧 Connect Discord'], ['afk', '🤖 AFK bot'], ['github', '💻 GitHub project']],
    avvio: '✅ Monitor is running!', menu: 'What do you want to do?',
    online: 'ONLINE', offline: 'OFFLINE', attive: '✅ ON', spente: '❌ OFF',
    errore: '⚠️ I can\'t check the server right now, try again shortly.',
    stato: 'Server status', versione: 'Version', giocatori: 'Players', da: 'For',
    nessuno: 'Nobody is playing right now.', nomiNascosti: 'Names are not available.',
    spento: 'The server is offline.', notifiche: 'Notifications',
    avvisoStato: 'Server online/offline', avvisoGiocatori: 'Player joins',
    attiva: 'Turn on', disattiva: 'Turn off', domanda: 'Choose what you want to receive:',
    statistiche: 'Online time', oggi: 'Last 24 hours', settimana: 'Last 7 days',
    sessioni: 'Sessions', vuoto: 'The log is empty.', ultimi: 'Latest changes',
    indirizzo: 'Tap the address to copy it:', entrato: 'A player joined!',
    avvisoAggiornamenti: 'New versions', nuovaVersione: 'New update available!', ultimaVersione: 'Latest version', codice: 'Source code, guide and releases:', apriRepo: '💻 Open GitHub', note: '📝 What\'s new',
    noPermesso: 'You do not have a role that can use this command.', aggiorna: '🔄 Refresh', apri: '📱 Open app', notte: 'Do not disturb', canali: 'Where to send alerts', botAiuto: 'Bot mode: add the token in the app (Discord tab), invite the bot, then type <code>/setup</code> in the Discord channel for alerts.', pannello: 'Live status panel', menzione: 'Mention', discordNonRiuscito: 'Discord did not accept the last message, code', afk: 'AFK bot (your own host)', afkAcceso: '✅ ON', afkSpento: '❌ OFF', afkVisto: 'Bot last seen', afkMai: 'The bot has never connected.', afkAiuto: 'Put this address in <code>controlUrl</code> of config.json. Keep it secret.', entrambi: 'Both', discordOk: '✅ Discord connected.', discordNo: '❌ Discord not connected.', discordAiuto: 'In Discord: channel settings → Integrations → Webhooks → copy the URL, then send here:\n<code>/discord URL</code>\nRemove it with <code>/discord off</code>', discordErrore: '⚠️ Discord did not accept this webhook. Check the URL.', prova: '🧪 Send test', provaTesto: 'Test message from Minecraft Monitors', inviato: '✅ Test sent.', inizio: 'From', fine: 'To', dndAiuto: 'Messages still arrive, but without sound.\nFor an exact time type: <code>/dnd 22:30 07:15</code>', dndErrore: '⚠️ Use: <code>/dnd 22:30 07:15</code> or <code>/dnd off</code>', report: 'Daily report (21:00)', riepilogo: 'Today on your server', indietro: '⬅️ Menu', scegli: 'Choose your language:',
    lingua: 'Language set to English.'
  },
  it: {
    comandi: [['stato', '📡 Stato del server'], ['giocatori', '👥 Chi sta giocando'],
      ['notifiche', '🔔 Attiva o disattiva avvisi'], ['statistiche', '📊 Tempo online'],
      ['log', '📜 Ultimi cambi'], ['ip', '🌐 Indirizzo del server'],
      ['lingua', '🗣 Cambia lingua'], ['aiuto', '❓ Menu principale'], ['nondisturbare', '🌙 Non disturbare'], ['canali', '📣 Canali avvisi'], ['discord', '🎧 Collega Discord'], ['afk', '🤖 Bot AFK'], ['github', '💻 Progetto GitHub']],
    avvio: '✅ Monitor attivo!', menu: 'Cosa vuoi fare?',
    online: 'ONLINE', offline: 'OFFLINE', attive: '✅ ATTIVE', spente: '❌ DISATTIVATE',
    errore: '⚠️ Ora non riesco a controllare il server, riprova tra poco.',
    stato: 'Stato del server', versione: 'Versione', giocatori: 'Giocatori', da: 'Da',
    nessuno: 'Non sta giocando nessuno.', nomiNascosti: 'Nomi non disponibili.',
    spento: 'Il server è offline.', notifiche: 'Notifiche',
    avvisoStato: 'Server online/offline', avvisoGiocatori: 'Ingresso giocatori',
    attiva: 'Attiva', disattiva: 'Disattiva', domanda: 'Scegli cosa vuoi ricevere:',
    statistiche: 'Tempo online', oggi: 'Ultime 24 ore', settimana: 'Ultimi 7 giorni',
    sessioni: 'Sessioni', vuoto: 'Il log è vuoto.', ultimi: 'Ultimi cambi',
    indirizzo: 'Tocca l\'indirizzo per copiarlo:', entrato: 'È entrato un giocatore!',
    avvisoAggiornamenti: 'Nuove versioni', nuovaVersione: 'È uscito un aggiornamento!', ultimaVersione: 'Ultima versione', codice: 'Codice, guida e versioni:', apriRepo: '💻 Apri GitHub', note: '📝 Novità',
    noPermesso: 'Non hai un ruolo che può usare questo comando.', aggiorna: '🔄 Aggiorna', apri: '📱 Apri app', notte: 'Non disturbare', canali: 'Dove mandare gli avvisi', botAiuto: 'Modalità bot: inserisci il token nell\'app (scheda Discord), invita il bot, poi scrivi <code>/setup</code> nel canale Discord degli avvisi.', pannello: 'Pannello di stato dal vivo', menzione: 'Menzione', discordNonRiuscito: 'Discord non ha accettato l\'ultimo messaggio, codice', afk: 'Bot AFK (tuo hosting)', afkAcceso: '✅ ACCESO', afkSpento: '❌ SPENTO', afkVisto: 'Ultimo contatto del bot', afkMai: 'Il bot non si è mai collegato.', afkAiuto: 'Metti questo indirizzo in <code>controlUrl</code> di config.json. Non condividerlo.', entrambi: 'Entrambi', discordOk: '✅ Discord collegato.', discordNo: '❌ Discord non collegato.', discordAiuto: 'Su Discord: impostazioni del canale → Integrazioni → Webhook → copia l\'URL, poi scrivi qui:\n<code>/discord URL</code>\nPer scollegarlo: <code>/discord off</code>', discordErrore: '⚠️ Discord non ha accettato il webhook. Controlla l\'URL.', prova: '🧪 Invia prova', provaTesto: 'Messaggio di prova da Minecraft Monitors', inviato: '✅ Prova inviata.', inizio: 'Dalle', fine: 'Alle', dndAiuto: 'I messaggi arrivano comunque, ma senza suono.\nPer un orario preciso scrivi: <code>/nondisturbare 22:30 07:15</code>', dndErrore: '⚠️ Scrivi: <code>/nondisturbare 22:30 07:15</code> oppure <code>/nondisturbare off</code>', report: 'Report giornaliero (21:00)', riepilogo: 'Oggi sul tuo server', indietro: '⬅️ Menu', scegli: 'Scegli la lingua:',
    lingua: 'Lingua impostata: italiano.'
  }
};

const ALIAS = {
  stato: 'status', giocatori: 'players', notifiche: 'notifications',
  statistiche: 'stats', lingua: 'language', aiuto: 'help', start: 'help', nondisturbare: 'dnd', canali: 'channels'
};

// ===== AVVIO E CONTROLLO =====
function memoria() { return PropertiesService.getScriptProperties(); }
function testi() { return TESTI[memoria().getProperty('lingua') || 'en']; }

// Esegui questa dopo aver pubblicato l'app web.
function avvia() {
  // Ri-registra i comandi Discord, così le novità arrivano senza reinserire il token.
  if (memoria().getProperty('tokenDiscord')) {
    collegaBot(memoria().getProperty('tokenDiscord'));
    aggiornaRuoli();
  }
  if (!TOKEN) throw new Error('Aggiungi la proprietà TOKEN in Impostazioni progetto → Proprietà dello script');
  if (!api('getMe').ok) throw new Error('Il TOKEN non è valido: ricopialo da BotFather');
  if (!memoria().getProperty('chat')) {
    api('deleteWebhook');
    const ultimo = api('getUpdates').result.filter(u => u.message).pop();
    if (!ultimo) throw new Error('Scrivi "ciao" al tuo bot su Telegram, poi riesegui avvia');
    memoria().setProperty('chat', String(ultimo.message.chat.id));
  }
  // Chiave segreta: solo Telegram può mandare comandi allo script.
  if (!memoria().getProperty('chiave')) memoria().setProperty('chiave', Utilities.getUuid());
  SpreadsheetApp.openById(FOGLIO_ID).setSpreadsheetTimeZone(FUSO);
  aggiornaMenu();
  const esito = api('setWebhook', {url: indirizzoWebhook(), drop_pending_updates: 'true',
    allowed_updates: JSON.stringify(['message', 'callback_query'])});
  if (!esito.ok) throw new Error('Telegram: ' + esito.description);
  api('setChatMenuButton', {chat_id: memoria().getProperty('chat'), menu_button: JSON.stringify(
    {type: 'web_app', text: 'App', web_app: {url: URL_MINIAPP}})});
  ScriptApp.getProjectTriggers().forEach(t => ScriptApp.deleteTrigger(t));
  ScriptApp.newTrigger('controlla').timeBased().everyMinutes(1).create();
  invia(menu(testi().avvio));
  controlla();
}

function indirizzoWebhook() { return URL_APP + '?k=' + memoria().getProperty('chiave'); }

function aggiornaMenu() {
  api('setMyCommands', {commands: JSON.stringify(
    testi().comandi.map(c => ({command: c[0], description: c[1]})))});
}

function controlla() {
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(1000)) return;
  // Google non permette un timer di 2 minuti: parte ogni minuto e salta i giri in più.
  // I 10 secondi di margine compensano i piccoli ritardi del timer.
  const m = memoria();
  const tocca = Date.now() - Number(m.getProperty('ultimoControllo') || 0) >= OGNI_MINUTI * 60000 - 10000;
  if (tocca) m.setProperty('ultimoControllo', String(Date.now()));
  const info = tocca && leggiServer();
  if (info) {
    registra(info);
    avvisaGiocatori(info);
    aggiornaPannello(info);
  }
  svuotaCoda();
  reportGiornaliero();
  controllaAggiornamenti();
}

// ===== AGGIORNAMENTI DEL PROGETTO =====
// Legge il feed delle release di GitHub (non serve nessuna chiave).
function leggiRelease() {
  const r = UrlFetchApp.fetch(REPO + '/releases.atom', {muteHttpExceptions: true});
  if (r.getResponseCode() !== 200) return null;
  return r.getContentText().split('<entry>').slice(1).map(e => ({
    id: (e.match(/<id>([^<]+)<\/id>/) || [])[1],
    nome: ((e.match(/<title>([^<]*)<\/title>/) || [])[1] || '').slice(0, 100),
    link: (e.match(/<link[^>]*href="([^"]+)"/) || [])[1]
  })).filter(v => v.id && v.link && v.link.indexOf(REPO + '/releases/') === 0);
}

function controllaAggiornamenti() {
  const m = memoria();
  if (Date.now() - Number(m.getProperty('releaseControllo') || 0) < 3600000) return;   // una volta l'ora
  m.setProperty('releaseControllo', String(Date.now()));
  try {
    const lista = leggiRelease();
    if (!lista) return;
    const viste = m.getProperty('releaseViste');   // null = primo controllo: non annuncio le vecchie
    const gia = leggiLista('releaseViste');
    const nuove = lista.filter(v => gia.indexOf(v.id) < 0);
    if (lista[0]) m.setProperty('releaseNome', lista[0].nome);
    m.setProperty('releaseViste', JSON.stringify(nuove.map(v => v.id).concat(gia).slice(0, 20)));
    if (viste === null || !nuove.length || m.getProperty('avvisiAggiornamenti') === 'no') return;
    const t = testi();
    avvisa({testo: '🚀 <b>' + t.nuovaVersione + '</b>\n\n' + nuove[0].nome + '\n\n' + t.note + ':\n' + nuove[0].link,
      tasti: [[{text: t.note, url: nuove[0].link}]]});
  } catch (errore) { console.error(errore); }
}

function reportGiornaliero() {
  const m = memoria();
  const oggi = Utilities.formatDate(new Date(), FUSO, 'yyyy-MM-dd');
  if (m.getProperty('report') !== 'si' || m.getProperty('ultimoReport') === oggi ||
      Number(Utilities.formatDate(new Date(), FUSO, 'H')) !== 21) return;
  m.setProperty('ultimoReport', oggi);
  const t = testi();
  const s = calcola(leggiLog(), mezzanotte(), Date.now());
  avvisa({testo: '🗓 <b>' + t.riepilogo + '</b>\n\n⏱ ' + durata(s.totale) + '\n🔁 ' + t.sessioni + ': ' + s.sessioni});
}

function mezzanotte() {
  const p = Utilities.formatDate(new Date(), FUSO, 'H:m:s').split(':').map(Number);
  return Date.now() - ((p[0] * 60 + p[1]) * 60 + p[2]) * 1000;
}

function leggiServer() {
  const r = UrlFetchApp.fetch(
    'https://api.mcstatus.io/v2/status/java/' + indirizzoServer(), {muteHttpExceptions: true});
  if (r.getResponseCode() !== 200) return null;
  const d = JSON.parse(r.getContentText());
  const versione = (d.version && d.version.name_clean) || '';
  const online = d.online === true && !NON_ONLINE.test(versione) &&
                 !!d.players && d.players.max > 0;
  return {
    stato: online ? 'ONLINE' : 'OFFLINE',
    versione: versione,
    presenti: online ? d.players.online : 0,
    massimo: online ? d.players.max : 0,
    nomi: online ? (d.players.list || []).map(p => p.name_clean) : []
  };
}

function registra(info) {
  const m = memoria();
  const salvato = m.getProperty('stato');
  const foglio = SpreadsheetApp.openById(FOGLIO_ID).getSheets()[0];
  const vuoto = foglio.getLastRow() < 2;   // solo l'intestazione: scrivi subito
  if (salvato === info.stato) {
    m.setProperty('conteggio', '0');
    if (vuoto) scriviRiga(foglio, new Date(), info.stato);
    return;
  }
  if (salvato) {
    const n = Number(m.getProperty('conteggio') || 0) + 1;
    m.setProperty('conteggio', String(n));
    if (n < conferme()) return;
  }
  const adesso = new Date();
  scriviRiga(foglio, adesso, info.stato);
  m.setProperty('conteggio', '0');
  m.setProperty('stato', info.stato);
  m.setProperty('da', String(adesso.getTime()));
  if (m.getProperty('muto') !== 'si') {
    const t = testi();
    avvisa({testo: icona(info.stato) + ' <b>Server ' + t[info.stato.toLowerCase()] + '</b>\n🕒 ' + orario(adesso),
      tasti: [[tasto(t.comandi[0][1], 'status')]]}, campiServer(info), true);
  }
}

function scriviRiga(foglio, quando, stato) {
  foglio.appendRow([quando, stato]);
  foglio.getRange(foglio.getLastRow(), 1).setNumberFormat('dd/MM/yyyy HH:mm:ss');
}

function avvisaGiocatori(info) {
  const m = memoria();
  const prima = Number(m.getProperty('presenti') || 0);
  m.setProperty('presenti', String(info.presenti));
  if (info.presenti > prima && m.getProperty('avvisiGiocatori') === 'si') {
    const t = testi();
    avvisa({testo: '🎮 <b>' + t.entrato + '</b>\n👥 ' + info.presenti + '/' + info.massimo + elenco(info.nomi)});
  }
}

// ===== MESSAGGI DEL BOT E RICHIESTE DELLA MINI APP =====
// Apri l'indirizzo /exec nel browser per vedere quale versione è pubblicata.
function doGet(e) {
  const chiave = memoria().getProperty('chiaveAfk');
  if (chiave && e && e.parameter && e.parameter.afk === chiave) {
    memoria().setProperty('afkVisto', String(Date.now()));
    return ContentService.createTextOutput(JSON.stringify({on: memoria().getProperty('afk') === 'si'}))
      .setMimeType(ContentService.MimeType.JSON);
  }
  return ContentService.createTextOutput('Minecraft Monitor versione 14 - token ' + (TOKEN ? 'presente' : 'MANCANTE'));
}

function doPost(e) {
  const u = JSON.parse(e.postData.contents);
  if (u.discord) return richiestaDiscord(u);
  if (u.app) {
    try {
      return rispostaApp(u);
    } catch (errore) {   // mostra l'errore vero nella Mini App invece di "Load failed"
      console.error(errore.stack || errore);
      return ContentService.createTextOutput(JSON.stringify({ok: false, errore: String(errore)}))
        .setMimeType(ContentService.MimeType.JSON);
    }
  }
  if (e.parameter.k !== memoria().getProperty('chiave')) return HtmlService.createHtmlOutput('no');
  try {
    gestisci(u);
  } catch (errore) {   // un errore non deve far ripetere il messaggio a Telegram
    console.error(errore.stack || errore);
  }
  return HtmlService.createHtmlOutput('ok');
}

function gestisci(u) {
  const pulsante = u.callback_query;
  const msg = pulsante ? pulsante.message : u.message;
  if (!msg || String(msg.chat.id) !== memoria().getProperty('chat') ||
      u.update_id <= Number(memoria().getProperty('ultimo') || 0)) return;
  memoria().setProperty('ultimo', String(u.update_id));
  if (pulsante) {
    api('answerCallbackQuery', {callback_query_id: pulsante.id});
    premuto(pulsante.data, msg.message_id);
  } else if (msg.text) {
    const parole = msg.text.trim().split(/\s+/);
    const c = parole[0].split('@')[0].toLowerCase().replace('/', '');
    const nome = ALIAS[c] || c;
    if (nome === 'dnd' && parole.length > 1) return comandoDnd(parole.slice(1));
    if (nome === 'discord' && parole.length > 1) return comandoDiscord(parole[1], msg.message_id);
    invia(pagina(nome));
  }
}

// Controlla la firma di Telegram: la Mini App risponde solo a te.
function utenteValido(initData) {
  const campi = {};
  String(initData || '').split('&').forEach(pezzo => {
    const i = pezzo.indexOf('=');
    if (i > 0) campi[pezzo.slice(0, i)] = decodeURIComponent(pezzo.slice(i + 1));
  });
  const firma = campi.hash;
  delete campi.hash;
  const testo = Object.keys(campi).sort().map(k => k + '=' + campi[k]).join('\n');
  const byte = s => Utilities.newBlob(s).getBytes();
  const segreto = Utilities.computeHmacSha256Signature(byte(TOKEN), byte('WebAppData'));
  const calcolata = Utilities.computeHmacSha256Signature(byte(testo), segreto)
    .map(b => ((b + 256) % 256).toString(16).padStart(2, '0')).join('');
  if (!firma || calcolata !== firma) return false;
  if (Date.now() / 1000 - Number(campi.auth_date) > 86400) return false;
  return String(JSON.parse(campi.user || '{}').id) === memoria().getProperty('chat');
}

function rispostaApp(u) {
  const json = o => ContentService.createTextOutput(JSON.stringify(o))
    .setMimeType(ContentService.MimeType.JSON);
  if (!utenteValido(u.initData)) return json({ok: false});
  if (u.chiave) imposta(u.chiave, u.valore);
  return json(datiApp());
}

function datiApp() {
  const m = memoria();
  const info = leggiServer();
  const righe = leggiLog();
  const adesso = Date.now(), inizioOggi = mezzanotte();
  const giorni = [6, 5, 4, 3, 2, 1, 0].map(n => {
    const da = inizioOggi - n * 86400000;
    return {giorno: Utilities.formatDate(new Date(da), FUSO, 'dd/MM'),
      ms: calcola(righe, da, Math.min(da + 86400000, adesso)).totale};
  });
  return {
    ok: true, server: indirizzoServer(), conferme: conferme(), info: info,
    da: info && m.getProperty('stato') === info.stato ? Number(m.getProperty('da') || 0) : 0,
    giorni: giorni,
    oggi: calcola(righe, adesso - 86400000, adesso),
    settimana: calcola(righe, adesso - 7 * 86400000, adesso),
    discord: statoDiscord(),
    afk: {on: m.getProperty('afk') === 'si', visto: Number(m.getProperty('afkVisto') || 0)},
    log: righe.slice(-30).reverse().map(r => ({stato: r.stato, quando: orario(r.quando)})),
    impostazioni: impostazioni()
  };
}

// ===== IMPOSTAZIONI (usate dal bot e dalla Mini App) =====
function impostazioni() {
  const m = memoria();
  return {
    stato: m.getProperty('muto') !== 'si',
    canale: m.getProperty('canale') || 'telegram',
    discord: !!destinazione(),
    modo: m.getProperty('modo') === 'bot' ? 'bot' : 'webhook',
    invito: m.getProperty('invito') || '',
    botToken: !!m.getProperty('tokenDiscord'),
    botErrore: m.getProperty('botErrore') || '',
    botServer: !!m.getProperty('gilda'),
    pannello: m.getProperty('pannello') === 'si',
    menzione: m.getProperty('menzione') || '',
    ruoli: leggiLista('ruoliLista'),
    ruoliComandi: leggiLista('ruoliComandi'),
    ruoliPing: leggiLista('ruoliPing'),
    ruoliErrore: m.getProperty('ruoliErrore') || '',
    nomeDiscord: m.getProperty('nomeDiscord') || '',
    da: m.getProperty('dndDa') || '23:00',
    a: m.getProperty('dndA') || '08:00',
    player: m.getProperty('avvisiGiocatori') === 'si',
    notte: m.getProperty('notte') === 'si',
    report: m.getProperty('report') === 'si',
    aggiornamenti: m.getProperty('avvisiAggiornamenti') !== 'no',
    lang: m.getProperty('lingua') || 'en'
  };
}

function imposta(chiave, valore) {
  const m = memoria();
  const si = valore === true || valore === 'on';
  if (chiave === 'stato') m.setProperty('muto', si ? 'no' : 'si');
  if (chiave === 'player') m.setProperty('avvisiGiocatori', si ? 'si' : 'no');
  if (chiave === 'notte') m.setProperty('notte', si ? 'si' : 'no');
  if (chiave === 'da' && orarioValido(valore)) m.setProperty('dndDa', completa(valore));
  if (chiave === 'a' && orarioValido(valore)) m.setProperty('dndA', completa(valore));
  if (chiave === 'canale' && ['telegram', 'discord', 'both'].includes(valore)) m.setProperty('canale', valore);
  if (chiave === 'discord') collegaDiscord(valore);
  if (chiave === 'tokenBot') collegaBot(valore);
  if (chiave === 'ruoli') aggiornaRuoli();
  if ((chiave === 'ruoliComandi' || chiave === 'ruoliPing') && Array.isArray(valore)) {
    const noti = leggiLista('ruoliLista').map(r => r.id);
    m.setProperty(chiave, JSON.stringify(valore.filter(v => noti.indexOf(v) >= 0).slice(0, 10)));
  }
  if (chiave === 'modo' && ['webhook', 'bot'].includes(valore)) {
    m.setProperty('modo', valore);
    ['pannelloId', 'pannelloFirma', 'discordCoda', 'discordErrore', 'discordPausa'].forEach(k => m.deleteProperty(k));
  }
  if (chiave === 'server') cambiaServer(valore);
  if (chiave === 'pannello') {
    m.setProperty('pannello', si ? 'si' : 'no');
    m.deleteProperty('pannelloFirma');
  }
  if (chiave === 'menzione') m.setProperty('menzione', ['here', 'everyone'].includes(valore) ? valore : '');
  if (chiave === 'nomeDiscord') {
    const nome = String(valore).trim().slice(0, 40);
    if (!/discord|clyde/i.test(nome)) m.setProperty('nomeDiscord', nome);   // nomi vietati da Discord
  }
  if (chiave === 'prova') provaDiscord();
  if (chiave === 'afk') m.setProperty('afk', si ? 'si' : 'no');
  if (chiave === 'conferme' && /^([1-9]|10)$/.test(String(valore))) m.setProperty('conferme', String(valore));
  if (chiave === 'aggiornamenti') m.setProperty('avvisiAggiornamenti', si ? 'si' : 'no');
  if (chiave === 'report') m.setProperty('report', si ? 'si' : 'no');
  if (chiave === 'lang' && TESTI[valore]) {
    m.setProperty('lingua', valore);
    aggiornaMenu();
  }
}

// ===== SERVER =====
function indirizzoServer() { return memoria().getProperty('server') || SERVER; }
function conferme() { return Number(memoria().getProperty('conferme') || CONFERME); }

function cambiaServer(valore) {
  const v = String(valore).trim().toLowerCase();
  if (!/^[a-z0-9-]+(\.[a-z0-9-]+)+(:\d{1,5})?$/.test(v) || v === indirizzoServer()) return;
  const m = memoria();
  m.setProperty('server', v);
  // Server nuovo: lo stato precedente non vale più.
  ['stato', 'conteggio', 'presenti', 'da'].forEach(k => m.deleteProperty(k));
}

// ===== DISCORD E CANALI =====
function collegaDiscord(valore) {
  const v = String(valore).trim().replace(/^<|>$/g, '')
    .replace(/^https:\/\/(canary\.|ptb\.)/, 'https://').replace(/\/$/, '');
  const m = memoria();
  if (v === 'off') {
    ['discord', 'pannelloId', 'pannelloFirma', 'discordCoda', 'discordErrore', 'discordPausa']
      .forEach(k => m.deleteProperty(k));
    m.setProperty('canale', 'telegram');
    return true;
  }
  if (!/^https:\/\/(discord|discordapp)\.com\/api(\/v\d+)?\/webhooks\/\d+\/[\w-]+$/.test(v)) return false;
  const r = chiamaDiscord('post', v, messaggio(embed('✅ ' + testi().discordOk.replace('✅ ', ''))));
  // 429 o errore del server: l'indirizzo può essere giusto, lo salvo e riprovo dopo.
  if (r.codice >= 400 && r.codice < 500 && r.codice !== 429) return false;
  m.setProperty('discord', v);
  m.deleteProperty('pannelloId');
  if (!m.getProperty('canale')) m.setProperty('canale', 'both');
  return true;
}

function comandoDiscord(valore, idMessaggio) {
  // Cancella il messaggio: l'URL del webhook è segreto.
  if (valore !== 'off') api('deleteMessage', {chat_id: memoria().getProperty('chat'), message_id: String(idMessaggio)});
  if (!collegaDiscord(valore)) return invia({testo: testi().discordErrore});
  invia(pagina('channels'));
}

function destinazione() {
  const m = memoria();
  if (m.getProperty('modo') !== 'bot') return m.getProperty('discord') || '';
  return m.getProperty('canaleBot') && m.getProperty('tokenDiscord') ? 'bot:' + m.getProperty('canaleBot') : '';
}

// ===== BOT DISCORD (tramite il ponte su Netlify) =====
function chiamaPonte(dati) {
  const r = UrlFetchApp.fetch(URL_MINIAPP + '/api/discord', {method: 'post', contentType: 'application/json',
    payload: JSON.stringify(Object.assign({secret: CHIAVE_PONTE, token: memoria().getProperty('tokenDiscord')}, dati)),
    muteHttpExceptions: true});
  if (r.getResponseCode() !== 200) return {codice: r.getResponseCode(), corpo: {}};
  return JSON.parse(r.getContentText());
}

// Riceve il token dalla dashboard e configura tutto il bot Discord.
function collegaBot(valore) {
  const m = memoria();
  const token = String(valore).trim();
  const pulisci = () => ['tokenDiscord', 'canaleBot', 'gilda', 'invito', 'botErrore', 'pannelloId', 'pannelloFirma',
    'ruoliLista', 'ruoliComandi', 'ruoliPing', 'ruoliErrore']
    .forEach(k => m.deleteProperty(k));
  if (token === 'off') return pulisci();
  if (!/^[\w-]{20,}\.[\w-]{4,}\.[\w-]{20,}$/.test(token)) return m.setProperty('botErrore', 'token');
  if (token !== m.getProperty('tokenDiscord')) pulisci();
  m.setProperty('tokenDiscord', token);
  let r = {codice: 0, corpo: {}};
  try { r = chiamaPonte({op: 'registra'}); } catch (errore) { console.error(errore); }
  if (r.corpo.invito) m.setProperty('invito', r.corpo.invito);
  if (r.codice >= 200 && r.codice < 300) return m.deleteProperty('botErrore');
  m.setProperty('botErrore', String(r.codice));
  if (r.codice === 401) m.deleteProperty('tokenDiscord');   // token sbagliato
}

function leggiLista(chiave) { return JSON.parse(memoria().getProperty(chiave) || '[]'); }

// Scarica i ruoli del server Discord (serve il bot collegato con /setup).
function aggiornaRuoli() {
  const m = memoria();
  if (!m.getProperty('tokenDiscord') || !m.getProperty('gilda')) return;
  let r = {codice: 0, corpo: []};
  try { r = chiamaPonte({op: 'ruoli', gilda: m.getProperty('gilda')}); } catch (errore) { console.error(errore); }
  if (r.codice !== 200 || !Array.isArray(r.corpo)) return m.setProperty('ruoliErrore', String(r.codice));
  m.deleteProperty('ruoliErrore');
  m.setProperty('ruoliLista', JSON.stringify(r.corpo));
  // Toglie dalle scelte i ruoli cancellati su Discord.
  const noti = r.corpo.map(x => x.id);
  ['ruoliComandi', 'ruoliPing'].forEach(k =>
    m.setProperty(k, JSON.stringify(leggiLista(k).filter(v => noti.indexOf(v) >= 0))));
}

function richiestaDiscord(u) {
  const json = o => ContentService.createTextOutput(JSON.stringify(o))
    .setMimeType(ContentService.MimeType.JSON);
  const m = memoria();
  if (u.secret !== CHIAVE_PONTE) return json({content: '⛔'});
  // Gli amministratori possono tutto; gli altri solo con un ruolo scelto nella dashboard.
  const permessi = leggiLista('ruoliComandi');
  const conRuolo = (u.ruoli || []).some(r => permessi.indexOf(r) >= 0);
  const soloAdmin = u.comando === 'setup' || u.comando === 'server';
  if (!u.admin && (soloAdmin || !conRuolo)) return json({content: '⛔ ' + testi().noPermesso});
  if (u.comando === 'setup') {
    // Il primo server che esegue /setup resta collegato.
    if (m.getProperty('gilda') && m.getProperty('gilda') !== u.guild) return json({content: '⛔'});
    m.setProperty('gilda', u.guild);
    m.setProperty('canaleBot', u.canale);
    m.setProperty('modo', 'bot');
    m.deleteProperty('pannelloId');
    aggiornaRuoli();
    if ((m.getProperty('canale') || 'telegram') === 'telegram') m.setProperty('canale', 'both');
    return json({content: '✅ ' + testi().discordOk.replace('✅ ', '')});
  }
  if (!m.getProperty('gilda')) return json({content: 'Use /setup first.'});
  if (m.getProperty('gilda') !== u.guild) return json({content: '⛔'});

  cattura = [];   // le risposte del bot Telegram vengono raccolte per Discord
  const o = u.opzioni || {};
  if (u.bottone) premuto(u.bottone.split('|')[0]);
  else if (u.comando === 'dnd' && o.off) comandoDnd(['off']);
  else if (u.comando === 'dnd' && (o.from || o.to)) comandoDnd([String(o.from), String(o.to)]);
  else if (u.comando === 'server') {
    cambiaServer(o.address);
    invia(pagina('ip'));
  } else invia(pagina(u.comando));
  const p = cattura[cattura.length - 1];
  cattura = null;
  return json(perDiscord(p || pagina('help')));
}

// Trasforma un messaggio di Telegram in uno di Discord.
function perDiscord(p) {
  const testo = p.testo.replace(/<\/?b>/g, '**').replace(/<\/?code>/g, '`').replace(/<[^>]+>/g, '')
    .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&')
    .replace(/`https:\/\/script\.google\.com[^`]*`/g, '(/afk → Telegram)');
  let righe = (p.tasti || []).map(r => r.filter(b => b.callback_data)).filter(r => r.length);
  if (righe.length > 5) {
    const tutti = [].concat.apply([], righe);
    righe = [];
    while (tutti.length) righe.push(tutti.splice(0, 5));
  }
  let n = 0;
  return {embeds: [{description: testo.slice(0, 4000), color: 0x5865f2}],
    components: righe.slice(0, 5).map(r => ({type: 1, components: r.slice(0, 5).map(b =>
      ({type: 2, style: 2, label: b.text.slice(0, 80), custom_id: b.callback_data + '|' + n++}))}))};
}

function chiamaDiscord(metodo, url, dati) {
  let codice = 0, corpo = {};
  try {
    if (url.indexOf('bot:') === 0) {
      const canale = url.slice(4).split(/[/?]/)[0];
      const id = (url.match(/\/messages\/(\d+)/) || [])[1];
      const messaggioBot = Object.assign({}, dati);
      delete messaggioBot.username;
      const r = chiamaPonte({op: id ? 'modifica' : 'invia', canale: canale, id: id, messaggio: messaggioBot});
      codice = r.codice;
      corpo = r.corpo || {};
    } else {
      const r = UrlFetchApp.fetch(url, {method: metodo, contentType: 'application/json',
        payload: JSON.stringify(dati), muteHttpExceptions: true});
      codice = r.getResponseCode();
      corpo = JSON.parse(r.getContentText() || '{}');
    }
  } catch (errore) { console.error(errore); }
  const m = memoria();
  if (codice >= 200 && codice < 300) m.deleteProperty('discordErrore');
  else m.setProperty('discordErrore', String(codice));
  // Discord chiede di aspettare: rispetto la pausa.
  if (codice === 429) m.setProperty('discordPausa', String(Date.now() + Math.ceil(Number(corpo.retry_after || 60)) * 1000));
  return {codice: codice, corpo: corpo};
}

function inPausa() { return Date.now() < Number(memoria().getProperty('discordPausa') || 0); }

function embed(testo, campi) {
  const pulito = testo.replace(/<[^>]+>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
  const righe = pulito.split('\n');
  const colore = /^🟢|^✅/.test(pulito) ? 0x2fd67f : /^🔴/.test(pulito) ? 0xff5c6c : 0x5865f2;
  return {title: righe[0].slice(0, 250), description: righe.slice(1).join('\n').trim().slice(0, 2000),
    color: colore, fields: campi || [], footer: {text: 'Minecraft Monitors • ' + indirizzoServer()},
    timestamp: new Date().toISOString()};
}

function campiServer(info) {
  const t = testi();
  const campi = [{name: t.stato, value: icona(info.stato) + ' ' + t[info.stato.toLowerCase()], inline: true}];
  if (info.stato === 'ONLINE') {
    campi.push({name: t.giocatori, value: info.presenti + '/' + info.massimo, inline: true});
    if (info.versione) campi.push({name: t.versione, value: info.versione.slice(0, 100), inline: true});
    if (info.nomi.length) campi.push({name: '👥', value: info.nomi.join(', ').slice(0, 1000)});
  }
  return campi;
}

function messaggio(e, menziona) {
  const m = memoria();
  const chi = menziona ? m.getProperty('menzione') : '';
  const dati = {username: m.getProperty('nomeDiscord') || 'Minecraft Monitors', embeds: [e],
    allowed_mentions: {parse: chi ? ['everyone'] : []}};
  const ruoli = menziona ? leggiLista('ruoliPing') : [];
  if (ruoli.length) dati.allowed_mentions.roles = ruoli;
  const ping = (chi ? ['@' + chi] : []).concat(ruoli.map(r => '<@&' + r + '>'));
  if (ping.length) dati.content = ping.join(' ');
  if (silenzioso()) dati.flags = 4096;   // messaggio senza suono
  return dati;
}

// Se Discord non risponde, il messaggio resta in coda e viene ritentato.
function spedisciDiscord(dati) {
  const url = destinazione();
  if (!inPausa()) {
    const r = chiamaDiscord('post', url, dati);
    if (r.codice >= 200 && r.codice < 300) return true;
    if (r.codice >= 400 && r.codice < 500 && r.codice !== 429) return false;
  }
  const coda = leggiCoda();
  coda.push(dati);
  salvaCoda(coda);
  return false;
}

function leggiCoda() { return JSON.parse(memoria().getProperty('discordCoda') || '[]'); }
function salvaCoda(coda) {
  // Le proprietà dello script hanno spazio limitato: tengo solo gli ultimi.
  while (coda.length && JSON.stringify(coda).length > 8000) coda.shift();
  memoria().setProperty('discordCoda', JSON.stringify(coda.slice(-5)));
}

function svuotaCoda() {
  const url = destinazione();
  const coda = leggiCoda();
  if (!url || !coda.length || inPausa()) return;
  const r = chiamaDiscord('post', url, coda[0]);
  if (r.codice === 429 || r.codice === 0 || r.codice >= 500) return;
  coda.shift();
  salvaCoda(coda);
}

// Un solo messaggio su Discord, sempre aggiornato con lo stato del server.
function aggiornaPannello(info) {
  const m = memoria();
  const url = destinazione();
  if (!url || m.getProperty('pannello') !== 'si' || inPausa()) return;
  const firma = [info.stato, info.presenti, info.massimo, info.nomi.join(), indirizzoServer(),
    Math.floor(Date.now() / 600000)].join('|');
  if (firma === m.getProperty('pannelloFirma')) return;
  const dati = messaggio(embed(icona(info.stato) + ' Server ' + testi()[info.stato.toLowerCase()], campiServer(info)));
  delete dati.flags;
  const id = m.getProperty('pannelloId');
  let r = id ? chiamaDiscord('patch', url + '/messages/' + id, {embeds: dati.embeds}) : null;
  if (!r || r.codice === 404) {   // non esiste ancora (o è stato cancellato)
    r = chiamaDiscord('post', url + '?wait=true', dati);
    if (r.corpo.id) m.setProperty('pannelloId', r.corpo.id);
  }
  if (r.codice >= 200 && r.codice < 300) m.setProperty('pannelloFirma', firma);
}

function provaDiscord() {
  if (!destinazione()) return false;
  const r = chiamaDiscord('post', destinazione(), messaggio(embed('🧪 ' + testi().provaTesto), true));
  return r.codice >= 200 && r.codice < 300;
}

function statoDiscord() {
  const m = memoria();
  return {errore: m.getProperty('discordErrore') || '', coda: leggiCoda().length};
}

// Le notifiche vanno su Telegram, su Discord o su entrambi.
function avvisa(p, campi, menziona) {
  const canale = memoria().getProperty('canale') || 'telegram';
  let arrivato = false;
  if (destinazione() && canale !== 'telegram') {
    arrivato = spedisciDiscord(messaggio(embed(p.testo, campi), menziona));
  }
  // Se Discord non riceve, l'avviso arriva comunque su Telegram.
  if (canale !== 'discord' || !arrivato) invia(p);
}

// ===== NON DISTURBARE =====
function orarioValido(v) { return /^([01]?\d|2[0-3]):[0-5]\d$/.test(String(v)); }
function completa(v) { return ('0' + v).slice(-5); }
function minuti(v) { const p = v.split(':'); return p[0] * 60 + Number(p[1]); }

function sposta(v, delta) {
  const m = (minuti(v) + delta + 1440) % 1440;
  return completa(Math.floor(m / 60) + ':' + ('0' + m % 60).slice(-2));
}

function silenzioso() {
  const i = impostazioni();
  if (!i.notte) return false;
  const ora = minuti(Utilities.formatDate(new Date(), FUSO, 'HH:mm'));
  const da = minuti(i.da), a = minuti(i.a);
  return da <= a ? ora >= da && ora < a : ora >= da || ora < a;   // anche a cavallo di mezzanotte
}

function comandoDnd(valori) {
  if (valori[0].toLowerCase() === 'off') imposta('notte', false);
  else if (valori.length === 2 && valori.every(orarioValido)) {
    imposta('da', valori[0]);
    imposta('a', valori[1]);
    imposta('notte', true);
  } else return invia({testo: testi().dndErrore});
  invia(pagina('dnd'));
}

// I pulsanti aggiornano il messaggio invece di mandarne uno nuovo.
function premuto(dato, idMessaggio) {
  const [azione, valore] = dato.split(':');
  if (azione === 'prova') {
    const ok = provaDiscord();
    return invia({testo: ok ? testi().inviato : testi().discordNonRiuscito + ' ' + statoDiscord().errore});
  }
  if ((azione === 'da' || azione === 'a') && valore) imposta(azione, sposta(impostazioni()[azione], Number(valore)));
  else if (valore) imposta(azione, valore);
  if (azione === 'lang' && valore) return invia(menu('✅ ' + testi().lingua), idMessaggio);
  const nome = ['stato', 'player', 'report', 'aggiornamenti'].includes(azione) ? 'notifications' :
    ['notte', 'da', 'a'].includes(azione) ? 'dnd' :
    ['canale', 'pannello', 'menzione', 'modo'].includes(azione) ? 'channels' : azione;
  invia(pagina(nome), idMessaggio);
}

function pagina(nome) {
  const t = testi();
  const indietro = tasto(t.indietro, 'help');
  const aggiorna = n => [[tasto(t.aggiorna, n), indietro]];

  if (nome === 'status') {
    const i = leggiServer();
    if (!i) return {testo: t.errore, tasti: aggiorna('status')};
    let testo = '📡 <b>' + t.stato + '</b>\n\n' + icona(i.stato) + ' <b>' + t[i.stato.toLowerCase()] + '</b>';
    const da = Number(memoria().getProperty('da') || 0);
    if (da && memoria().getProperty('stato') === i.stato) testo += '\n⏱ ' + t.da + ': ' + durata(Date.now() - da);
    if (i.stato === 'ONLINE') {
      testo += '\n👥 ' + t.giocatori + ': ' + i.presenti + '/' + i.massimo +
        '\n🧩 ' + t.versione + ': ' + pulisci(i.versione);
    }
    return {testo: testo, tasti: aggiorna('status')};
  }

  if (nome === 'github') {
    const v = memoria().getProperty('releaseNome');
    return {testo: '💻 <b>Minecraft Monitors</b>\n\n' + t.codice + '\n' + REPO +
      (v ? '\n\n🏷 ' + t.ultimaVersione + ': ' + v : ''),
      tasti: [[{text: t.apriRepo, url: REPO}], [indietro]]};
  }

  if (nome === 'players') {
    const i = leggiServer();
    let testo = t.errore;
    if (i && i.stato !== 'ONLINE') testo = '🔴 ' + t.spento;
    else if (i && !i.presenti) testo = '😴 ' + t.nessuno;
    else if (i) testo = '👥 <b>' + t.giocatori + ': ' + i.presenti + '/' + i.massimo + '</b>' +
      (i.nomi.length ? elenco(i.nomi) : '\n' + t.nomiNascosti);
    return {testo: testo, tasti: aggiorna('players')};
  }

  if (nome === 'notifications') {
    const imp = impostazioni();
    const voci = [['stato', t.avvisoStato], ['player', t.avvisoGiocatori], ['report', t.report], ['aggiornamenti', t.avvisoAggiornamenti]];
    return {
      testo: '🔔 <b>' + t.notifiche + '</b>\n\n' + voci.map(v =>
        v[1] + ': <b>' + (imp[v[0]] ? t.attive : t.spente) + '</b>').join('\n') + '\n\n' + t.domanda,
      tasti: voci.map(v => [tasto((imp[v[0]] ? '🔕 ' + t.disattiva : '🔔 ' + t.attiva) + ': ' + v[1],
        v[0] + (imp[v[0]] ? ':off' : ':on'))]).concat([[tasto('🌙 ' + t.notte, 'dnd')], [indietro]])
    };
  }

  if (nome === 'channels' || nome === 'discord') {
    const i = impostazioni();
    const scelta = (valore, etichetta) => tasto((i.canale === valore ? '✅ ' : '') + etichetta, 'canale:' + valore);
    const tasti = i.discord ? [[scelta('telegram', 'Telegram'), scelta('discord', 'Discord'), scelta('both', t.entrambi)],
      [tasto((i.pannello ? '✅ ' : '❌ ') + t.pannello, 'pannello:' + (i.pannello ? 'off' : 'on'))],
      [tasto(t.menzione + ': ' + (i.menzione ? '@' + i.menzione : '—'),
        'menzione:' + ({'': 'here', here: 'everyone', everyone: 'no'})[i.menzione])],
      [tasto(t.prova, 'prova')]] : [];
    const d = statoDiscord();
    const problema = d.errore ? '\n⚠️ ' + t.discordNonRiuscito + ' ' + d.errore + (d.coda ? ' (⏳ ' + d.coda + ')' : '') : '';
    return {testo: '📣 <b>' + t.canali + '</b>\n\n' + (i.discord ? t.discordOk : t.discordNo) + problema +
      '\n\n' + (i.modo === 'bot' ? t.botAiuto : t.discordAiuto),
      tasti: [[tasto((i.modo === 'webhook' ? '✅ ' : '') + 'Webhook', 'modo:webhook'),
        tasto((i.modo === 'bot' ? '✅ ' : '') + 'Bot', 'modo:bot')]].concat(tasti, [[indietro]])};
  }

  if (nome === 'afk') {
    const m = memoria();
    if (!m.getProperty('chiaveAfk')) m.setProperty('chiaveAfk', Utilities.getUuid());
    const on = m.getProperty('afk') === 'si';
    const visto = Number(m.getProperty('afkVisto') || 0);
    return {
      testo: '🤖 <b>' + t.afk + '</b>: <b>' + (on ? t.afkAcceso : t.afkSpento) + '</b>\n' +
        (visto ? t.afkVisto + ': ' + orario(new Date(visto)) : t.afkMai) + '\n\n' + t.afkAiuto +
        '\n<code>' + URL_APP + '?afk=' + m.getProperty('chiaveAfk') + '</code>',
      tasti: [[tasto(on ? '⏹ ' + t.disattiva : '▶️ ' + t.attiva, 'afk:' + (on ? 'off' : 'on'))],
        [tasto(t.aggiorna, 'afk'), indietro]]
    };
  }

  if (nome === 'dnd') {
    const i = impostazioni();
    const riga = (chiave, etichetta) => [tasto('➖ 30m', chiave + ':-30'),
      tasto(etichetta + ' ' + i[chiave], 'dnd'), tasto('➕ 30m', chiave + ':30')];
    return {
      testo: '🌙 <b>' + t.notte + '</b>: <b>' + (i.notte ? t.attive : t.spente) + '</b>\n🕒 ' +
        i.da + ' → ' + i.a + '\n\n' + t.dndAiuto,
      tasti: [riga('da', t.inizio), riga('a', t.fine),
        [tasto(i.notte ? '🔔 ' + t.disattiva : '🌙 ' + t.attiva, 'notte:' + (i.notte ? 'off' : 'on'))], [indietro]]
    };
  }

  if (nome === 'stats') {
    const righe = leggiLog();
    const blocco = (titolo, ore) => {
      const s = calcola(righe, Date.now() - ore * 3600000, Date.now());
      return '<b>' + titolo + '</b>\n⏱ ' + durata(s.totale) + '\n🔁 ' + t.sessioni + ': ' + s.sessioni;
    };
    return {testo: '📊 <b>' + t.statistiche + '</b>\n\n' + blocco(t.oggi, 24) + '\n\n' + blocco(t.settimana, 168),
      tasti: aggiorna('stats')};
  }

  if (nome === 'log') {
    const righe = leggiLog().slice(-10).reverse();
    return {testo: righe.length ? '📜 <b>' + t.ultimi + '</b>\n\n' + righe.map(r =>
      icona(r.stato) + ' ' + orario(r.quando)).join('\n') : t.vuoto, tasti: aggiorna('log')};
  }

  if (nome === 'ip') {
    return {testo: '🌐 ' + t.indirizzo + '\n\n<code>' + indirizzoServer() + '</code>', tasti: [[indietro]]};
  }

  if (nome === 'language') {
    return {testo: '🗣 ' + t.scegli, tasti: [[tasto('🇬🇧 English', 'lang:en'), tasto('🇮🇹 Italiano', 'lang:it')], [indietro]]};
  }

  return menu(t.menu);
}

function menu(titolo) {
  const c = testi().comandi;
  const b = i => tasto(c[i][1], ['status', 'players', 'notifications', 'stats', 'log', 'ip', 'language', 'help', 'dnd', 'channels', 'discord', 'afk', 'github'][i]);
  return {testo: '⛏ <b>Minecraft Monitors</b>\n\n' + titolo, tasti: [[{text: testi().apri, web_app: {url: URL_MINIAPP}}], [b(0), b(1)], [b(2)], [b(3), b(4)], [b(5), b(6)], [b(8), b(9)], [b(11), b(12)]]};
}

// ===== FUNZIONI DI SERVIZIO =====
function leggiLog() {
  return SpreadsheetApp.openById(FOGLIO_ID).getSheets()[0].getDataRange().getValues().slice(1)
    .map(r => ({quando: data(r[0]), stato: r[1]}))
    .filter(r => r.quando);
}

function data(v) {
  if (v instanceof Date) return v;
  const p = String(v).match(/(\d+)\/(\d+)\/(\d+) (\d+):(\d+):(\d+)/);   // righe vecchie
  return p ? new Date(p[3], p[2] - 1, p[1], p[4], p[5], p[6]) : null;
}

// Somma il tempo online tra due istanti.
function calcola(righe, inizio, fine) {
  let totale = 0, sessioni = 0, acceso = null;
  righe.concat([{quando: new Date(fine), stato: 'OFFLINE'}]).forEach(r => {
    const ora = r.quando.getTime();
    if (r.stato === 'ONLINE') { if (acceso === null) acceso = ora; }
    else if (acceso !== null) {
      const tempo = Math.min(ora, fine) - Math.max(acceso, inizio);
      if (tempo > 0) { totale += tempo; sessioni++; }
      acceso = null;
    }
  });
  return {totale: totale, sessioni: sessioni};
}

function durata(ms) {
  const min = Math.floor(ms / 60000);
  const g = Math.floor(min / 1440), h = Math.floor(min / 60) % 24;
  return (g ? g + 'd ' : '') + (g || h ? h + 'h ' : '') + (min % 60) + 'm';
}

function orario(d) { return Utilities.formatDate(d, FUSO, 'dd/MM HH:mm'); }
function icona(stato) { return stato === 'ONLINE' ? '🟢' : '🔴'; }
function tasto(testo, dato) { return {text: testo, callback_data: dato}; }
function pulisci(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
function elenco(nomi) { return nomi.map(n => '\n• ' + pulisci(n)).join(''); }

// Manda un messaggio, oppure modifica quello indicato.
let cattura = null;
function invia(p, idMessaggio) {
  if (cattura) return cattura.push(p);
  const dati = {chat_id: memoria().getProperty('chat'), text: p.testo, parse_mode: 'HTML'};
  if (silenzioso()) dati.disable_notification = 'true';
  if (p.tasti) dati.reply_markup = JSON.stringify({inline_keyboard: p.tasti});
  if (idMessaggio) dati.message_id = String(idMessaggio);
  api(idMessaggio ? 'editMessageText' : 'sendMessage', dati);
}

function api(metodo, dati) {
  const r = UrlFetchApp.fetch('https://api.telegram.org/bot' + TOKEN + '/' + metodo,
    {method: 'post', payload: dati || {}, muteHttpExceptions: true});
  return JSON.parse(r.getContentText());
}

// Eseguila se il bot non risponde, poi leggi il "Log di esecuzione".
function diagnosi() {
  if (!TOKEN) return Logger.log('MANCA la proprietà TOKEN');
  if (!api('getMe').ok) return Logger.log('TOKEN non valido');
  const info = api('getWebhookInfo').result;
  Logger.log('Indirizzo nel codice: ' + (/\/exec$/.test(URL_APP) ? 'ok' : 'MANCA /exec'));
  Logger.log('Webhook collegato: ' + (info.url ? (info.url === indirizzoWebhook() ? 'ok' : 'DIVERSO dal codice') : 'NO, esegui avvia'));
  Logger.log('Messaggi in attesa: ' + info.pending_update_count);
  Logger.log('Ultimo errore: ' + (info.last_error_message || 'nessuno'));
  Logger.log('Chat salvata: ' + (memoria().getProperty('chat') ? 'sì' : 'NO'));
  Logger.log('Controllo automatico attivo: ' + (ScriptApp.getProjectTriggers().length ? 'sì' : 'NO, esegui avvia'));
  const foglio = SpreadsheetApp.openById(FOGLIO_ID).getSheets()[0];
  Logger.log('Foglio: ' + foglio.getName() + ', righe di log: ' + (foglio.getLastRow() - 1));
}
