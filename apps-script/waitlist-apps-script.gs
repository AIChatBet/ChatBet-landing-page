/**
 * ChatBet – Believers waitlist
 * Script LIGADO a la hoja "ChatBet – Believers waitlist" (Extensiones → Apps Script).
 * Recibe el formulario de la web, guarda una fila y avisa por correo.
 */
var NOTIFY_TO = 'wify@chatbet.gg';
var SHEET_NAME = 'Waitlist';
var TZ = 'America/Bogota';

function doPost(e) {
  try {
    var p = (e && e.parameter) || {};
    var email = String(p.email || '').trim().toLowerCase();
    var honeypot = String(p.website || '').trim();
    var page = String(p.page || '').trim().slice(0, 300);

    // Ignorar envíos vacíos, de robots (campo trampa) o con email inválido
    var valid = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) && email.length <= 254;
    if (!email || honeypot || !valid) return json_({ ok: false });

    var now = new Date();
    var fecha = Utilities.formatDate(now, TZ, 'yyyy-MM-dd');
    var hora = Utilities.formatDate(now, TZ, 'HH:mm:ss');

    var lock = LockService.getScriptLock();
    lock.waitLock(10000);
    try {
      var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_NAME) ||
                  SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
      sheet.appendRow([email, fecha, hora, page]);
    } finally {
      lock.releaseLock();
    }

    MailApp.sendEmail(
      NOTIFY_TO,
      'Nuevo inscrito en Believers waitlist – ' + email,
      'Nuevo inscrito en la waitlist de Believers\n\n' +
      'Email: ' + email + '\n' +
      'Fecha: ' + fecha + '\n' +
      'Hora (Bogotá): ' + hora + '\n' +
      'Página: ' + page + '\n'
    );
    return json_({ ok: true });
  } catch (err) {
    return json_({ ok: false });
  }
}

// Solo para comprobar en el navegador que el despliegue responde
function doGet() {
  return json_({ ok: true, service: 'believers-waitlist' });
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
