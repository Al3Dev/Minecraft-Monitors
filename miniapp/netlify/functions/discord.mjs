// Ponte tra Discord e Google Apps Script.
// Variabili d'ambiente: SCRIPT_URL e BRIDGE_SECRET. Il token del bot arriva dallo script.
import { createPublicKey, verify, timingSafeEqual, createHmac } from 'node:crypto';

const API = 'https://discord.com/api/v10';
const env = (nome) => process.env[nome] || '';
const json = (dati, status = 200) => Response.json(dati, { status });

// setup e server restano solo per gli amministratori; per gli altri comandi
// decide lo script Google in base ai ruoli scelti nella dashboard.
const comando = (name, description, it, options) => ({
  name, description, description_localizations: { it }, options,
  default_member_permissions: ['setup', 'server'].includes(name) ? '8' : null,
  contexts: [0],                     // solo nei server, non nei messaggi privati
});
const testo = (name, description) => ({ type: 3, name, description });
const COMANDI = [
  comando('setup', 'Use this channel for alerts', 'Usa questo canale per gli avvisi'),
  comando('status', 'Server status', 'Stato del server'),
  comando('players', 'Who is playing', 'Chi sta giocando'),
  comando('notifications', 'Turn alerts on or off', 'Attiva o disattiva avvisi'),
  comando('stats', 'Online time', 'Tempo online'),
  comando('log', 'Latest changes', 'Ultimi cambi'),
  comando('ip', 'Server address', 'Indirizzo del server'),
  comando('language', 'Change language', 'Cambia lingua'),
  comando('dnd', 'Do not disturb', 'Non disturbare',
    [testo('from', 'HH:MM'), testo('to', 'HH:MM'), { type: 5, name: 'off', description: 'Turn off' }]),
  comando('channels', 'Where to send alerts', 'Dove mandare gli avvisi'),
  comando('server', 'Change the monitored server', 'Cambia il server controllato',
    [{ ...testo('address', 'host:port'), required: true }]),
  comando('afk', 'AFK bot', 'Bot AFK'),
  comando('github', 'GitHub project', 'Progetto GitHub'),
  comando('help', 'Main menu', 'Menu principale'),
];

// La chiave pubblica viaggia nell'indirizzo, firmata con BRIDGE_SECRET.
const sigillo = (pk) => createHmac('sha256', env('BRIDGE_SECRET')).update(pk).digest('hex');

function firmaValida(req, corpo) {
  try {
    const q = new URL(req.url).searchParams;
    const pk = q.get('pk') || '';
    if (!env('BRIDGE_SECRET') || q.get('h') !== sigillo(pk)) return false;
    const chiave = createPublicKey({ format: 'der', type: 'spki',
      key: Buffer.from('302a300506032b6570032100' + pk, 'hex') });
    return verify(null, Buffer.from(req.headers.get('x-signature-timestamp') + corpo), chiave,
      Buffer.from(req.headers.get('x-signature-ed25519'), 'hex'));
  } catch { return false; }
}

function segretoValido(s) {
  const a = Buffer.from(String(s)), b = Buffer.from(env('BRIDGE_SECRET'));
  return b.length > 0 && a.length === b.length && timingSafeEqual(a, b);
}

async function discord(token, metodo, percorso, dati) {
  const r = await fetch(API + percorso, { method: metodo,
    headers: { Authorization: 'Bot ' + token, 'Content-Type': 'application/json',
      'User-Agent': 'DiscordBot (https://netlify.app, 1.0)' },
    body: dati && JSON.stringify(dati) });
  return { codice: r.status, corpo: await r.json().catch(() => ({})) };
}

// Trova l'applicazione dal token, registra i comandi e collega l'indirizzo.
async function registra(token, origine) {
  const app = await discord(token, 'GET', '/applications/@me');
  if (app.codice !== 200) return { codice: app.codice, corpo: {} };
  const { id, verify_key: pk } = app.corpo;
  const invito = `https://discord.com/oauth2/authorize?client_id=${id}&scope=bot+applications.commands&permissions=8`;
  const comandi = await discord(token, 'PUT', `/applications/${id}/commands`, COMANDI);
  if (comandi.codice >= 300) return { codice: comandi.codice, corpo: { invito } };
  const indirizzo = await discord(token, 'PATCH', '/applications/@me',
    { interactions_endpoint_url: `${origine}/api/discord?pk=${pk}&h=${sigillo(pk)}` });
  return { codice: indirizzo.codice, corpo: { invito } };
}

// Richieste dallo script Google: configurazione, invio e modifica.
async function daScript(d, origine) {
  if (!segretoValido(d.secret)) return json({ errore: 'no' }, 401);
  const id = (v) => /^\d{5,25}$/.test(v || '');
  if (d.op === 'registra') return json(await registra(d.token, origine));
  if (d.op === 'ruoli' && id(d.gilda)) {
    const r = await discord(d.token, 'GET', `/guilds/${d.gilda}/roles`);
    if (r.codice !== 200) return json({ codice: r.codice, corpo: [] });
    // Niente @everyone né i ruoli gestiti da altri bot.
    return json({ codice: 200, corpo: r.corpo
      .filter((x) => x.id !== d.gilda && !x.managed)
      .sort((a, b) => b.position - a.position).slice(0, 50)
      .map((x) => ({ id: x.id, nome: x.name.slice(0, 40), colore: x.color })) });
  }
  if (d.op === 'invia' && id(d.canale))
    return json(await discord(d.token, 'POST', `/channels/${d.canale}/messages`, d.messaggio));
  if (d.op === 'modifica' && id(d.canale) && id(d.id))
    return json(await discord(d.token, 'PATCH', `/channels/${d.canale}/messages/${d.id}`, d.messaggio));
  return json({ errore: 'richiesta non valida' }, 400);
}

// Passa il comando allo script e poi completa la risposta su Discord.
async function rispondi(i) {
  let messaggio;
  try {
    const opzioni = Object.fromEntries((i.data.options || []).map((o) => [o.name, o.value]));
    const r = await fetch(env('SCRIPT_URL'), { method: 'POST', body: JSON.stringify({
      discord: true, secret: env('BRIDGE_SECRET'), guild: i.guild_id, canale: i.channel_id,
      comando: i.data.name, opzioni, bottone: i.data.custom_id,
      admin: (BigInt(i.member.permissions) & 8n) !== 0n, ruoli: i.member.roles || [] }) });
    messaggio = await r.json();
  } catch {
    messaggio = { content: '⚠️ The Google script did not answer.' };
  }
  await fetch(`${API}/webhooks/${i.application_id}/${i.token}/messages/@original`, {
    method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(messaggio) });
}

export default async (req, context) => {
  if (req.method !== 'POST') return new Response('Discord bridge', { status: 200 });
  const corpo = await req.text();
  if (!req.headers.get('x-signature-ed25519')) {
    let d;
    try { d = JSON.parse(corpo); } catch { return json({ errore: 'no' }, 400); }
    return daScript(d, new URL(req.url).origin);
  }
  if (!firmaValida(req, corpo)) return new Response('invalid request signature', { status: 401 });
  const i = JSON.parse(corpo);
  if (i.type === 1) return json({ type: 1 });
  if (!i.member) return json({ type: 4, data: { content: '⛔ Use me in a server.', flags: 64 } });
  context.waitUntil(rispondi(i));
  // Risposta immediata (Discord concede 3 secondi); il contenuto arriva dopo.
  return json(i.type === 3 ? { type: 6 } : { type: 5, data: { flags: 64 } });
};

export const config = { path: '/api/discord' };
