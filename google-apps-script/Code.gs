/**
 * CRAZY customer price research endpoint.
 * Deploy this project as a Google Apps Script Web App:
 * Execute as: Me | Who has access: Anyone
 * The first successful submission creates a spreadsheet in your Drive.
 */
function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);
    var data = JSON.parse((e && e.postData && e.postData.contents) || "{}");
    var required = ["singleServing", "tenServings", "tooExpensive", "format"];
    required.forEach(function (key) {
      if (!data[key] || String(data[key]).length > 80) {
        throw new Error("Missing or invalid answer: " + key);
      }
    });

    var allowed = {
      singleServing: ["Below ₹10", "₹10–₹15", "₹16–₹20", "₹21–₹25", "Above ₹25"],
      tenServings: ["Below ₹100", "₹101–₹150", "₹151–₹200", "₹201–₹250", "Above ₹250"],
      tooExpensive: ["₹15+", "₹20+", "₹25+", "₹30+", "₹40+"],
      format: ["Individual sachets", "Reusable tub", "Both", "No preference"]
    };
    required.forEach(function (key) {
      if (allowed[key].indexOf(String(data[key])) === -1) {
        throw new Error("Invalid answer: " + key);
      }
    });

    var email = String(data.email || "").trim().slice(0, 254);
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      throw new Error("Invalid email address");
    }

    var props = PropertiesService.getScriptProperties();
    var spreadsheetId = props.getProperty("CRAZY_SURVEY_SPREADSHEET_ID");
    var spreadsheet;
    if (spreadsheetId) {
      spreadsheet = SpreadsheetApp.openById(spreadsheetId);
    } else {
      spreadsheet = SpreadsheetApp.create("CRAZY — Customer Price Research");
      props.setProperty("CRAZY_SURVEY_SPREADSHEET_ID", spreadsheet.getId());
      var firstSheet = spreadsheet.getSheets()[0];
      firstSheet.setName("Survey responses");
      firstSheet.appendRow(["Submitted at", "Willing to pay / serving", "Willing to pay / 10 servings", "Too expensive / serving", "Preferred format", "Email (optional)"]);
      firstSheet.setFrozenRows(1);
    }

    var sheet = spreadsheet.getSheetByName("Survey responses") || spreadsheet.getSheets()[0];
    sheet.appendRow([
      new Date(),
      safeCell_(data.singleServing),
      safeCell_(data.tenServings),
      safeCell_(data.tooExpensive),
      safeCell_(data.format),
      safeCell_(email)
    ]);
    return ContentService.createTextOutput(JSON.stringify({ ok: true }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ ok: false, error: String(err.message || err) }))
      .setMimeType(ContentService.MimeType.JSON);
  } finally {
    try { lock.releaseLock(); } catch (ignored) {}
  }
}

function safeCell_(value) {
  var text = String(value || "").slice(0, 254);
  return /^[=+@-]/.test(text) ? "'" + text : text;
}
