/**
 * Simple Google Sheets Backend for nawr's Multi-Event Secret Gift Portal
 *
 * Automatically creates 2 tabs in your Google Sheet:
 * 1. "GameData"     -> Tracks money, unlocked presents & Duit Raya RM note per user + event
 * 2. "DailyChatLog" -> Logs every 24h Daily Chat check-in with exact date, timestamp & quote!
 */

function getOrCreateSheet(name, headers) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(name);
  if (!sheet) {
    sheet = ss.insertSheet(name);
    sheet.appendRow(headers);
  }
  return sheet;
}

function doGet(e) {
  const username = (e.parameter.username || "").trim().toLowerCase();
  const occasionId = (e.parameter.occasionId || "").trim().toLowerCase();
  const sheet = getOrCreateSheet("GameData", [
    "username",
    "occasionId",
    "role",
    "money",
    "unlocked",
    "extra",
    "updatedAt",
  ]);
  const rows = sheet.getDataRange().getValues();

  for (let i = 1; i < rows.length; i++) {
    if (
      String(rows[i][0]).trim().toLowerCase() === username &&
      (!occasionId || String(rows[i][1]).trim().toLowerCase() === occasionId)
    ) {
      let unlocked = [];
      try {
        unlocked = JSON.parse(rows[i][4] || "[]");
      } catch (_) {}
      return ContentService.createTextOutput(
        JSON.stringify({
          found: true,
          username: rows[i][0],
          occasionId: rows[i][1],
          role: rows[i][2],
          money: Number(rows[i][3]) || 0,
          unlocked: unlocked,
          extra: rows[i][5] || "",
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
  const now = new Date().toISOString();

  // Log Daily Chat 24h check-in with date & timestamp
  if (data.type === "daily_chat" && data.dailyRecord) {
    const dailySheet = getOrCreateSheet("DailyChatLog", [
      "username",
      "displayName",
      "role",
      "date",
      "time",
      "isoTimestamp",
      "quote",
    ]);
    dailySheet.appendRow([
      data.username || "",
      data.displayName || "",
      data.role || "",
      data.dailyRecord.date || "",
      data.dailyRecord.time || "",
      data.dailyRecord.iso || now,
      data.dailyRecord.quote || "",
    ]);
    return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(
      ContentService.MimeType.JSON
    );
  }

  // Upsert GameData row
  const sheet = getOrCreateSheet("GameData", [
    "username",
    "occasionId",
    "role",
    "money",
    "unlocked",
    "extra",
    "updatedAt",
  ]);
  const username = String(data.username || "").trim().toLowerCase();
  const occasionId = String(data.occasionId || "").trim().toLowerCase();
  const role = String(data.role || "");
  const money = Number(data.money) || 0;
  const unlockedJson = JSON.stringify(Array.isArray(data.unlocked) ? data.unlocked : []);
  const extra = String(data.extra || "");

  const rows = sheet.getDataRange().getValues();
  for (let i = 1; i < rows.length; i++) {
    if (
      String(rows[i][0]).trim().toLowerCase() === username &&
      String(rows[i][1]).trim().toLowerCase() === occasionId
    ) {
      sheet.getRange(i + 1, 3, 1, 5).setValues([[role, money, unlockedJson, extra, now]]);
      return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(
        ContentService.MimeType.JSON
      );
    }
  }

  sheet.appendRow([username, occasionId, role, money, unlockedJson, extra, now]);
  return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(
    ContentService.MimeType.JSON
  );
}
