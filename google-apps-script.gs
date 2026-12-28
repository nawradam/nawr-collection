/**
 * Simple Google Sheets Backend for nawr's Multi-Event Secret Gift Portal
 *
 * Tracks each user's progress per event (username + occasionId), including
 * Christmas/Ramadan coins, unlocked presents, and which Duit Raya RM note they drew!
 *
 * Setup (~1 minute):
 * 1. Create a new blank Google Sheet.
 * 2. Click Extensions -> Apps Script.
 * 3. Paste this entire file and click Save.
 * 4. Click Deploy -> New deployment -> Web app:
 *    - Execute as: Me
 *    - Who has access: Anyone
 * 5. Copy the Web App URL and paste it into GOOGLE_SHEET_WEBAPP_URL in script.js!
 */

const SHEET_NAME = "GameData";

function getOrCreateSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
    sheet.appendRow(["username", "occasionId", "money", "unlocked", "extra", "updatedAt"]);
  }
  return sheet;
}

function doGet(e) {
  const username = (e.parameter.username || "").trim().toLowerCase();
  const occasionId = (e.parameter.occasionId || "").trim().toLowerCase();
  const sheet = getOrCreateSheet();
  const rows = sheet.getDataRange().getValues();

  for (let i = 1; i < rows.length; i++) {
    const rowUser = String(rows[i][0]).trim().toLowerCase();
    const rowEvent = String(rows[i][1]).trim().toLowerCase();
    if (rowUser === username && (!occasionId || rowEvent === occasionId)) {
      let unlocked = [];
      try {
        unlocked = JSON.parse(rows[i][3] || "[]");
      } catch (_) {}
      return ContentService.createTextOutput(
        JSON.stringify({
          found: true,
          username: rows[i][0],
          occasionId: rows[i][1],
          money: Number(rows[i][2]) || 0,
          unlocked: unlocked,
          extra: rows[i][4] || "",
        })
      ).setMimeType(ContentService.MimeType.JSON);
    }
  }

  return ContentService.createTextOutput(JSON.stringify({ found: false })).setMimeType(
    ContentService.MimeType.JSON
  );
}

function doPost(e) {
  const data = JSON.parse(e.postData.contents);
  const username = String(data.username || "").trim();
  const occasionId = String(data.occasionId || "").trim().toLowerCase();
  const money = Number(data.money) || 0;
  const unlockedJson = JSON.stringify(Array.isArray(data.unlocked) ? data.unlocked : []);
  const extra = String(data.extra || "");
  const now = new Date().toISOString();

  const sheet = getOrCreateSheet();
  const rows = sheet.getDataRange().getValues();

  for (let i = 1; i < rows.length; i++) {
    const rowUser = String(rows[i][0]).trim().toLowerCase();
    const rowEvent = String(rows[i][1]).trim().toLowerCase();
    if (rowUser === username.toLowerCase() && rowEvent === occasionId) {
      sheet.getRange(i + 1, 3, 1, 4).setValues([[money, unlockedJson, extra, now]]);
      return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(
        ContentService.MimeType.JSON
      );
    }
  }

  sheet.appendRow([username, occasionId, money, unlockedJson, extra, now]);
  return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(
    ContentService.MimeType.JSON
  );
}
