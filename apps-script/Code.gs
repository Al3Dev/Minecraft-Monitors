// ===== IMPOSTAZIONI =====
const SERVER = 'your-server.aternos.me:12345';   // se Aternos cambia porta, aggiornala qui
const FOGLIO_ID = 'YOUR_SPREADSHEET_ID';
// Il token NON va nel codice: Impostazioni progetto → Proprietà dello script → TOKEN
const TOKEN = PropertiesService.getScriptProperties().getProperty('TOKEN');
const URL_APP = 'YOUR_APPS_SCRIPT_EXEC_URL';
const URL_MINIAPP = 'YOUR_MINIAPP_URL';   // il sito Netlify
const CONFERME = 3;   // controlli uguali di fila prima di segnare un cambio
const FUSO = 'Europe/Rome';

// Da spento, Aternos può rispondere comunque al ping con una di queste scritte.
const NON_ONLINE = /offline|starting|preparing|loading|stopping|saving|queue|sleeping/i;

// ===== TESTI (inglese di base) =====
const TESTI = {
  en: {
    comandi: [['status', '📡 Server status'], ['players', '👥 Who is playing'],
      ['notifications', '🔔 Turn alerts on or off'], ['stats', '📊 Online time'],
      ['log', '📜 Latest changes'], ['ip', '🌐 Server address'],
      ['language', '🗣 Change language'], ['help', '❓ Main menu'], ['dnd', '🌙 Do not disturb']],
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
    aggiorna: '🔄 Refresh', apri: '📱 Open app', notte: 'Do not disturb', inizio: 'From', fine: 'To', dndAiuto: 'Messages still arrive, but without sound.\nFor an exact time type: <code>/dnd 22:30 07:15</code>', dndErrore: '⚠️ Use: <code>/dnd 22:30 07:15</code> or <code>/dnd off</code>', report: 'Daily report (21:00)', riepilogo: 'Today on your server', indietro: '⬅️ Menu', scegli: 'Choose your language:',
    lingua: 'Language set to English.'
  },
  it: {
    comandi: [['stato', '📡 Stato del server'], ['giocatori', '👥 Chi sta giocando'],
      ['notifiche', '🔔 Attiva o disattiva avvisi'], ['statistiche', '📊 Tempo online'],
      ['log', '📜 Ultimi cambi'], ['ip', '🌐 Indirizzo del server'],
      ['lingua', '🗣 Cambia lingua'], ['aiuto', '❓ Menu principale'], ['nondisturbare', '🌙 Non disturbare']],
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
    aggiorna: '🔄 Aggiorna', apri: '📱 Apri app', notte: 'Non disturbare', inizio: 'Dalle', fine: 'Alle', dndAiuto: 'I messaggi arrivano comunque, ma senza suono.\nPer un orario preciso scrivi: <code>/nondisturbare 22:30 07:15</code>', dndErrore: '⚠️ Scrivi: <code>/nondisturbare 22:30 07:15</code> oppure <code>/nondisturbare off</code>', report: 'Report giornaliero (21:00)', riepilogo: 'Oggi sul tuo server', indietro: '⬅️ Menu', scegli: 'Scegli la lingua:',
    lingua: 'Lingua impostata: italiano.'
  }
};

const ALIAS = {
  stato: 'status', giocatori: 'players', notifiche: 'notifications',
  statistiche: 'stats', lingua: 'language', aiuto: 'help', start: 'help', nondisturbare: 'dnd'
};

// ===== AVVIO E CONTROLLO =====
function memoria() { return PropertiesService.getScriptProperties(); }
function testi() { return TESTI[memoria().getProperty('lingua') || 'en']; }

// Esegui questa dopo aver pubblicato l'app web.
function avvia() {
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
  const info = leggiServer();
  if (info) {
    registra(info);
    avvisaGiocatori(info);
  }
  reportGiornaliero();
}

function reportGiornaliero() {
  const m = memoria();
  const oggi = Utilities.formatDate(new Date(), FUSO, 'yyyy-MM-dd');
  if (m.getProperty('report') !== 'si' || m.getProperty('ultimoReport') === oggi ||
      Number(Utilities.formatDate(new Date(), FUSO, 'H')) !== 21) return;
  m.setProperty('ultimoReport', oggi);
  const t = testi();
  const s = calcola(leggiLog(), mezzanotte(), Date.now());
  invia({testo: '🗓 <b>' + t.riepilogo + '</b>\n\n⏱ ' + durata(s.totale) + '\n🔁 ' + t.sessioni + ': ' + s.sessioni});
}

function mezzanotte() {
  const p = Utilities.formatDate(new Date(), FUSO, 'H:m:s').split(':').map(Number);
  return Date.now() - ((p[0] * 60 + p[1]) * 60 + p[2]) * 1000;
}

function leggiServer() {
  const r = UrlFetchApp.fetch(
    'https://api.mcstatus.io/v2/status/java/' + SERVER, {muteHttpExceptions: true});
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
    if (n < CONFERME) return;
  }
  const adesso = new Date();
  scriviRiga(foglio, adesso, info.stato);
  m.setProperty('conteggio', '0');
  m.setProperty('stato', info.stato);
  m.setProperty('da', String(adesso.getTime()));
  if (m.getProperty('muto') !== 'si') {
    const t = testi();
    invia({testo: icona(info.stato) + ' <b>Server ' + t[info.stato.toLowerCase()] + '</b>\n🕒 ' + orario(adesso),
      tasti: [[tasto(t.comandi[0][1], 'status')]]});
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
    invia({testo: '🎮 <b>' + t.entrato + '</b>\n👥 ' + info.presenti + '/' + info.massimo + elenco(info.nomi)});
  }
}

// ===== MESSAGGI DEL BOT E RICHIESTE DELLA MINI APP =====
// Apri l'indirizzo /exec nel browser per vedere quale versione è pubblicata.
function doGet() {
  return ContentService.createTextOutput('Minecraft Monitor versione 6 - token ' + (TOKEN ? 'presente' : 'MANCANTE'));
}

function doPost(e) {
  const u = JSON.parse(e.postData.contents);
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
    ok: true, server: SERVER, info: info,
    da: info && m.getProperty('stato') === info.stato ? Number(m.getProperty('da') || 0) : 0,
    giorni: giorni,
    oggi: calcola(righe, adesso - 86400000, adesso),
    settimana: calcola(righe, adesso - 7 * 86400000, adesso),
    log: righe.slice(-10).reverse().map(r => ({stato: r.stato, quando: orario(r.quando)})),
    impostazioni: impostazioni()
  };
}

// ===== IMPOSTAZIONI (usate dal bot e dalla Mini App) =====
function impostazioni() {
  const m = memoria();
  return {
    stato: m.getProperty('muto') !== 'si',
    da: m.getProperty('dndDa') || '23:00',
    a: m.getProperty('dndA') || '08:00',
    player: m.getProperty('avvisiGiocatori') === 'si',
    notte: m.getProperty('notte') === 'si',
    report: m.getProperty('report') === 'si',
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
  if (chiave === 'report') m.setProperty('report', si ? 'si' : 'no');
  if (chiave === 'lang' && TESTI[valore]) {
    m.setProperty('lingua', valore);
    aggiornaMenu();
  }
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
  if ((azione === 'da' || azione === 'a') && valore) imposta(azione, sposta(impostazioni()[azione], Number(valore)));
  else if (valore) imposta(azione, valore);
  if (azione === 'lang' && valore) return invia(menu('✅ ' + testi().lingua), idMessaggio);
  const nome = ['stato', 'player', 'report'].includes(azione) ? 'notifications' :
    ['notte', 'da', 'a'].includes(azione) ? 'dnd' : azione;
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
    const voci = [['stato', t.avvisoStato], ['player', t.avvisoGiocatori], ['report', t.report]];
    return {
      testo: '🔔 <b>' + t.notifiche + '</b>\n\n' + voci.map(v =>
        v[1] + ': <b>' + (imp[v[0]] ? t.attive : t.spente) + '</b>').join('\n') + '\n\n' + t.domanda,
      tasti: voci.map(v => [tasto((imp[v[0]] ? '🔕 ' + t.disattiva : '🔔 ' + t.attiva) + ': ' + v[1],
        v[0] + (imp[v[0]] ? ':off' : ':on'))]).concat([[tasto('🌙 ' + t.notte, 'dnd')], [indietro]])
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
    return {testo: '🌐 ' + t.indirizzo + '\n\n<code>' + SERVER + '</code>', tasti: [[indietro]]};
  }

  if (nome === 'language') {
    return {testo: '🗣 ' + t.scegli, tasti: [[tasto('🇬🇧 English', 'lang:en'), tasto('🇮🇹 Italiano', 'lang:it')], [indietro]]};
  }

  return menu(t.menu);
}

function menu(titolo) {
  const c = testi().comandi;
  const b = i => tasto(c[i][1], ['status', 'players', 'notifications', 'stats', 'log', 'ip', 'language', 'help', 'dnd'][i]);
  return {testo: '⛏ <b>Minecraft Monitors</b>\n\n' + titolo, tasti: [[{text: testi().apri, web_app: {url: URL_MINIAPP}}], [b(0), b(1)], [b(2)], [b(3), b(4)], [b(5), b(6)], [b(8)]]};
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
function invia(p, idMessaggio) {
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
