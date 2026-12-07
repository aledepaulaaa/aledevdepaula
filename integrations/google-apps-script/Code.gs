/**
 * Recebe os pedidos de auditoria do site aledepauladev.com,
 * grava cada um na aba "Leads" desta planilha e envia um e-mail de aviso.
 *
 * Instalação: veja README.md nesta mesma pasta.
 */

const RECIPIENT = 'contatoaledev@gmail.com';
const SHEET_NAME = 'Leads';

/** Limite global de envios por hora, para proteger a cota diária de e-mails do Gmail. */
const MAX_LEADS_PER_HOUR = 30;

const FIELD_LIMITS = {
  name: 120,
  company: 120,
  niche: 20,
  city: 80,
  website: 200,
  contact: 120,
  message: 2000,
};

const REQUIRED_FIELDS = ['name', 'company', 'niche', 'city', 'contact'];

const NICHE_LABELS = {
  hotel: 'Hotel / pousada',
  restaurant: 'Restaurante',
  other: 'Outro',
};

const HEADERS = ['Data', 'Nome', 'Empresa', 'Nicho', 'Cidade', 'Site', 'Contato', 'Mensagem', 'Idioma'];

function doPost(e) {
  try {
    const data = JSON.parse((e && e.postData && e.postData.contents) || '{}');

    // Campo "armadilha": só robôs preenchem. Responde ok sem gravar nada.
    if (data.hp) return jsonResponse({ ok: true });

    const lead = sanitize(data);
    const missing = REQUIRED_FIELDS.filter((field) => !lead[field]);
    if (missing.length) return jsonResponse({ ok: false, error: 'missing_fields', fields: missing });
    if (!NICHE_LABELS[lead.niche]) return jsonResponse({ ok: false, error: 'invalid_niche' });

    if (!withinRateLimit()) return jsonResponse({ ok: false, error: 'rate_limited' });

    saveLead(lead);
    sendNotification(lead);

    return jsonResponse({ ok: true });
  } catch (err) {
    console.error(err);
    return jsonResponse({ ok: false, error: 'server_error' });
  }
}

/** Permite testar o link no navegador: deve mostrar {"ok":true,"service":"leads"}. */
function doGet() {
  return jsonResponse({ ok: true, service: 'leads' });
}

function sanitize(data) {
  const lead = {};
  Object.keys(FIELD_LIMITS).forEach((field) => {
    const value = typeof data[field] === 'string' ? data[field] : '';
    lead[field] = value.trim().slice(0, FIELD_LIMITS[field]);
  });
  lead.locale = typeof data.locale === 'string' ? data.locale.slice(0, 5) : '';
  return lead;
}

/** Evita que um texto começando com = + - @ vire fórmula na planilha. */
function safeCell(value) {
  return /^[=+\-@]/.test(value) ? "'" + value : value;
}

function withinRateLimit() {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const cache = CacheService.getScriptCache();
    const key = 'leads_' + Utilities.formatDate(new Date(), 'GMT', 'yyyyMMddHH');
    const count = Number(cache.get(key) || 0);
    if (count >= MAX_LEADS_PER_HOUR) return false;
    cache.put(key, String(count + 1), 3600);
    return true;
  } finally {
    lock.releaseLock();
  }
}

function getSheet() {
  const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = spreadsheet.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = spreadsheet.insertSheet(SHEET_NAME);
    sheet.appendRow(HEADERS);
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function saveLead(lead) {
  getSheet().appendRow([
    new Date(),
    safeCell(lead.name),
    safeCell(lead.company),
    NICHE_LABELS[lead.niche],
    safeCell(lead.city),
    safeCell(lead.website),
    safeCell(lead.contact),
    safeCell(lead.message),
    lead.locale,
  ]);
}

function sendNotification(lead) {
  const body = [
    'Novo pedido de auditoria de visibilidade para IA pelo site.',
    '',
    'Nome: ' + lead.name,
    'Empresa: ' + lead.company,
    'Nicho: ' + NICHE_LABELS[lead.niche],
    'Cidade: ' + lead.city,
    'Site atual: ' + (lead.website || '-'),
    'Contato: ' + lead.contact,
    '',
    'O que quer que a IA responda certo:',
    lead.message || '-',
    '',
    'Planilha com todos os pedidos: ' + SpreadsheetApp.getActiveSpreadsheet().getUrl(),
  ].join('\n');

  const options = { name: 'Site aledepauladev.com' };
  if (isEmail(lead.contact)) options.replyTo = lead.contact;

  MailApp.sendEmail(RECIPIENT, 'Novo pedido de auditoria: ' + lead.company, body, options);
}

function isEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function jsonResponse(payload) {
  return ContentService.createTextOutput(JSON.stringify(payload)).setMimeType(ContentService.MimeType.JSON);
}

/** Rode esta função uma vez pelo editor para autorizar o script e testar o envio. */
function testarEnvio() {
  const fake = {
    postData: {
      contents: JSON.stringify({
        name: 'Teste',
        company: 'Empresa Teste',
        niche: 'hotel',
        city: 'Belo Horizonte',
        website: '',
        contact: 'teste@example.com',
        message: 'Mensagem de teste do script.',
        locale: 'pt',
      }),
    },
  };
  console.log(doPost(fake).getContent());
}
