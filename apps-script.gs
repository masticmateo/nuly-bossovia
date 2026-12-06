/**
 * Zapisuje registrácie zo stránky "Boss alebo mrdka" do Google tabuľky.
 * Nasadiť ako webovú aplikáciu: Deploy -> New deployment -> Web app
 *   Execute as: Me        (spúšťať ako ja)
 *   Who has access: Anyone (prístup: ktokoľvek)
 * Vzniknutú adresu (.../exec) vlož v index.html do konštanty LOG_URL.
 */

const SHEET_ID = '1YbfIPurumLPRhNNDx8tBXeJoyzAz1fIYzng2UYpOMu0';
const POVOLENE = ['registered', 'boss', 'mrdka'];

function doPost(e) {
  try {
    const d = JSON.parse(e.postData.contents);
    const udalost = String(d.event || '');
    if (POVOLENE.indexOf(udalost) === -1) return ok();

    const ig = String(d.ig == null ? '' : d.ig).slice(0, 30);
    if (!/^[A-Za-z0-9._]*$/.test(ig)) return ok();

    SpreadsheetApp.openById(SHEET_ID).getSheets()[0].appendRow([
      new Date(),
      udalost,
      bezpecne(d.name, 80),
      bezpecne(ig, 30)
    ]);
  } catch (err) {
    // chybu nehlásime ďalej, stránka sa tým nesmie zaseknúť
  }
  return ok();
}

/** Orezanie dĺžky a znefunkčnenie vzorcov (=, +, -, @ na začiatku bunky). */
function bezpecne(hodnota, max) {
  const s = String(hodnota == null ? '' : hodnota).slice(0, max);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}

function ok() {
  return ContentService.createTextOutput('ok')
    .setMimeType(ContentService.MimeType.TEXT);
}
