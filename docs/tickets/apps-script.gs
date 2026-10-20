/**
 * Receptor de tickets del Centro de ayuda de Zensya (gratis, sin servidor propio).
 *
 * Qué hace cuando alguien envía un ticket desde zensya.cl/ayuda:
 *   1. Lo guarda como una fila en la hoja "Tickets" de esta planilla.
 *   2. Guarda el adjunto (si hay) en una carpeta de Google Drive.
 *   3. Avisa por WhatsApp al equipo (CallMeBot) con un resumen corto.
 *   4. Avisa por correo al equipo y, si quieres, confirma la recepción a quien lo envió.
 *
 * Instalación paso a paso: docs/tickets/LEEME.md
 */

const CONFIG = {
  HOJA: 'Tickets',
  CARPETA_ADJUNTOS: 'Zensya · adjuntos de tickets',
  // Quiénes reciben el aviso por WhatsApp. Cada número necesita su propia clave de CallMeBot (ver LEEME.md).
  WHATSAPP: [
    // { telefono: '56912345678', apikey: '123456' },
  ],
  EMAIL_EQUIPO: '', // ej: 'soporte@zensya.cl'. Vacío = no envía correo al equipo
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

function avisarWhatsApp_(d) {
  // Solo un resumen: la descripción completa queda en la planilla (no pasa por servicios externos)
  const texto = [
    '🎫 Nuevo ticket ' + d.numero,
    'Prioridad: ' + d.prioridad + ' · ' + d.categoria,
    'Clínica: ' + d.clinica,
    'Asunto: ' + d.asunto,
    'Ver: ' + SpreadsheetApp.getActive().getUrl(),
  ].join('\n');
  CONFIG.WHATSAPP.forEach((w) => {
    const url = 'https://api.callmebot.com/whatsapp.php?phone=' + encodeURIComponent(w.telefono) + '&text=' + encodeURIComponent(texto) + '&apikey=' + encodeURIComponent(w.apikey);
    try { UrlFetchApp.fetch(url, { muteHttpExceptions: true }); } catch (err) { console.warn('WhatsApp no enviado', err); }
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
