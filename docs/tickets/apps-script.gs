/**
 * Receptor de tickets del Centro de ayuda de Zensya (gratis, sin servidor propio).
 *
 * Qué hace cuando alguien envía un ticket desde zensya.cl/ayuda:
 *   1. Lo guarda como una fila en la hoja "Tickets" de esta planilla.
 *   2. Guarda el adjunto (si hay) en una carpeta de Google Drive.
 *   3. Avisa al equipo con un resumen corto: por Telegram (gratis) y/o por WhatsApp (API oficial de Meta).
 *   4. Avisa por correo al equipo y, si quieres, confirma la recepción a quien lo envió.
 *
 * Instalación paso a paso: docs/tickets/LEEME.md
 */

const CONFIG = {
  HOJA: 'Tickets',
  CARPETA_ADJUNTOS: 'Zensya · adjuntos de tickets',
  // Aviso por Telegram (gratis, recomendado). Ver LEEME.md, opción B.
  TELEGRAM: {
    TOKEN: '',   // el que entrega @BotFather, ej: '7123456789:AAH...'
    CHATS: [],   // ids de quienes reciben el aviso, ej: ['123456789']
  },
  // Aviso por WhatsApp con la API oficial de Meta (WhatsApp Cloud API). Ver LEEME.md, opción C.
  WHATSAPP_CLOUD: {
    TOKEN: '',            // token de acceso permanente (usuario del sistema)
    PHONE_NUMBER_ID: '',  // id del número que envía
    PLANTILLA: 'nuevo_ticket', // plantilla aprobada con 1 variable de texto en el cuerpo
    IDIOMA: 'es',
    DESTINOS: [],         // números del equipo, ej: ['56912345678']
  },
  EMAIL_EQUIPO: '', // ej: 'contacto@zensya.cl'. Vacío = no envía correo al equipo
  CONFIRMAR_AL_CLIENTE: true, // envía un correo con el número de ticket a quien lo creó
  ADJUNTO_MAX_MB: 5,
};

const COLUMNAS = ['Fecha', 'Ticket', 'Prioridad', 'Categoría', 'Asunto', 'Nombre', 'Email', 'Clínica', 'Descripción', 'Adjunto', 'Página', 'Estado'];

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(20000);
    const d = JSON.parse(e.postData.contents);
    if (d.sitio_web) return json({ ok: true, numero: d.numero }); // campo trampa: lo llenan solo los bots
    ['numero', 'nombre', 'email', 'clinica', 'asunto', 'descripcion'].forEach((k) => {
      if (!d[k] || !String(d[k]).trim()) throw new Error('Falta el campo ' + k);
    });
    if (!/^ZS-\d{6}-[A-Z0-9]{4}$/.test(d.numero)) throw new Error('Número de ticket inválido');

    let urlAdjunto = '';
    if (d.adjunto && d.adjunto.base64) {
      const bytes = Utilities.base64Decode(d.adjunto.base64);
      if (bytes.length > CONFIG.ADJUNTO_MAX_MB * 1024 * 1024) throw new Error('El adjunto supera ' + CONFIG.ADJUNTO_MAX_MB + ' MB');
      const blob = Utilities.newBlob(bytes, d.adjunto.tipo || 'application/octet-stream', d.numero + ' - ' + d.adjunto.nombre);
      urlAdjunto = carpeta_().createFile(blob).getUrl();
    }

    hoja_().appendRow([new Date(), d.numero, d.prioridad, d.categoria, d.asunto, d.nombre, d.email, d.clinica, d.descripcion, urlAdjunto, d.pagina, 'Nuevo'].map(seguro_));

    avisarTelegram_(d);
    avisarWhatsApp_(d);
    avisarCorreo_(d, urlAdjunto);
    return json({ ok: true, numero: d.numero });
  } catch (err) {
    return json({ ok: false, error: String((err && err.message) || err) });
  } finally {
    lock.releaseLock();
  }
}

// Para probar que el script está publicado: abre la URL en el navegador
function doGet() {
  return json({ ok: true, servicio: 'tickets zensya' });
}

// Solo un resumen: la descripción completa queda en la planilla (no pasa por servicios externos)
function resumen_(d) {
  return '🎫 Nuevo ticket ' + d.numero + ' · ' + d.prioridad + ' · ' + d.categoria + ' · Clínica: ' + d.clinica + ' · Asunto: ' + d.asunto;
}

function avisarTelegram_(d) {
  const t = CONFIG.TELEGRAM;
  if (!t.TOKEN) return;
  const texto = resumen_(d) + '\nVer: ' + SpreadsheetApp.getActive().getUrl();
  t.CHATS.forEach((chat) => {
    try {
      UrlFetchApp.fetch('https://api.telegram.org/bot' + t.TOKEN + '/sendMessage', {
        method: 'post', contentType: 'application/json', muteHttpExceptions: true,
        payload: JSON.stringify({ chat_id: chat, text: texto }),
      });
    } catch (err) { console.warn('Telegram no enviado', err); }
  });
}

function avisarWhatsApp_(d) {
  const w = CONFIG.WHATSAPP_CLOUD;
  if (!w.TOKEN || !w.PHONE_NUMBER_ID) return;
  w.DESTINOS.forEach((to) => {
    try {
      UrlFetchApp.fetch('https://graph.facebook.com/v21.0/' + w.PHONE_NUMBER_ID + '/messages', {
        method: 'post', contentType: 'application/json', muteHttpExceptions: true,
        headers: { Authorization: 'Bearer ' + w.TOKEN },
        payload: JSON.stringify({
          messaging_product: 'whatsapp', to: to, type: 'template',
          template: { name: w.PLANTILLA, language: { code: w.IDIOMA }, components: [{ type: 'body', parameters: [{ type: 'text', text: resumen_(d).slice(0, 900) }] }] },
        }),
      });
    } catch (err) { console.warn('WhatsApp no enviado', err); }
  });
}

function avisarCorreo_(d, urlAdjunto) {
  if (CONFIG.EMAIL_EQUIPO) {
    MailApp.sendEmail({
      to: CONFIG.EMAIL_EQUIPO,
      replyTo: d.email,
      subject: '[' + d.prioridad + '] Ticket ' + d.numero + ' · ' + d.asunto,
      body: ['Clínica: ' + d.clinica, 'Nombre: ' + d.nombre, 'Email: ' + d.email, 'Categoría: ' + d.categoria, '', d.descripcion, '', urlAdjunto ? 'Adjunto: ' + urlAdjunto : ''].join('\n'),
    });
  }
  if (CONFIG.CONFIRMAR_AL_CLIENTE) {
    MailApp.sendEmail({
      to: d.email,
      replyTo: CONFIG.EMAIL_EQUIPO || undefined,
      subject: 'Recibimos tu ticket ' + d.numero,
      body: 'Hola ' + d.nombre + ',\n\nRecibimos tu ticket ' + d.numero + ' («' + d.asunto + '»). Te responderemos en horario hábil, de lunes a viernes de 8:00 a 20:00 h.\n\nEquipo Zensya',
    });
  }
}

function hoja_() {
  const libro = SpreadsheetApp.getActive();
  let h = libro.getSheetByName(CONFIG.HOJA);
  if (!h) { h = libro.insertSheet(CONFIG.HOJA); h.appendRow(COLUMNAS); h.setFrozenRows(1); h.getRange(1, 1, 1, COLUMNAS.length).setFontWeight('bold'); }
  return h;
}

function carpeta_() {
  const it = DriveApp.getFoldersByName(CONFIG.CARPETA_ADJUNTOS);
  return it.hasNext() ? it.next() : DriveApp.createFolder(CONFIG.CARPETA_ADJUNTOS);
}

// Evita que un texto que empieza con =, +, - o @ se interprete como fórmula en la planilla
function seguro_(v) {
  if (v instanceof Date) return v;
  const s = String(v == null ? '' : v).slice(0, 5000);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}

function json(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
