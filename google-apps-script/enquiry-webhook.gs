/**
 * Google Apps Script for PathVision Innovations Project Enquiry Form
 *
 * Setup steps:
 * 1. Open your Google Sheet -> Extensions -> Apps Script.
 * 2. Paste this entire script and save.
 * 3. Select "setupHeaders" in the toolbar and click Run once to create & style the header row.
 * 4. Click Deploy -> Manage deployments -> Edit -> New version -> Deploy (Web app, Who has access: Anyone).
 * 5. Copy the Web App URL into .env.local as GOOGLE_SHEETS_WEBHOOK_URL=...
 */

var HEADERS = [
  "Timestamp",
  "Full Name",
  "Email",
  "Phone / WhatsApp",
  "Company / Organization",
  "People in Company",
  "Project Name",
  "Services Selected",
  "Specific Needs",
  "Project Description",
];

var COLUMN_WIDTHS = [175, 170, 220, 150, 190, 140, 190, 240, 280, 380];

function styleHeaderRow(sheet) {
  var headerRange = sheet.getRange(1, 1, 1, HEADERS.length);
  headerRange
    .setBackground("#1C1410")
    .setFontColor("#F5EFE6")
    .setFontWeight("bold")
    .setFontSize(10)
    .setFontFamily("Arial")
    .setVerticalAlignment("middle")
    .setHorizontalAlignment("left")
    .setWrap(true)
    .setBorder(
      true,
      true,
      true,
      true,
      true,
      true,
      "#47362D",
      SpreadsheetApp.BorderStyle.SOLID
    );

  sheet.setRowHeight(1, 38);
  sheet.setFrozenRows(1);

  for (var i = 0; i < COLUMN_WIDTHS.length; i++) {
    sheet.setColumnWidth(i + 1, COLUMN_WIDTHS[i]);
  }
}

function styleDataRow(sheet, rowIndex) {
  var rowRange = sheet.getRange(rowIndex, 1, 1, HEADERS.length);
  var bgColor = rowIndex % 2 === 0 ? "#FAF6F0" : "#FFFFFF";

  rowRange
    .setBackground(bgColor)
    .setFontColor("#1C1410")
    .setFontWeight("normal")
    .setFontSize(10)
    .setFontFamily("Arial")
    .setVerticalAlignment("top")
    .setHorizontalAlignment("left")
    .setWrap(true)
    .setBorder(
      true,
      true,
      true,
      true,
      true,
      true,
      "#D6C7B4",
      SpreadsheetApp.BorderStyle.SOLID
    );

  sheet.getRange(rowIndex, 2).setFontWeight("bold");
  sheet.setRowHeight(rowIndex, 48);
}

function setupHeaders() {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
  } else {
    sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]);
  }

  styleHeaderRow(sheet);

  var lastRow = sheet.getLastRow();
  for (var r = 2; r <= lastRow; r++) {
    styleDataRow(sheet, r);
  }
}

function formatTimestamp(isoString) {
  try {
    var date = isoString ? new Date(isoString) : new Date();
    return Utilities.formatDate(date, "Asia/Kolkata", "dd MMM yyyy, hh:mm a");
  } catch (err) {
    return isoString || new Date().toISOString();
  }
}

function doPost(e) {
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    var data = JSON.parse(e.postData.contents);

    if (sheet.getLastRow() === 0) {
      sheet.appendRow(HEADERS);
      styleHeaderRow(sheet);
    }

    sheet.appendRow([
      formatTimestamp(data.timestamp),
      data.fullName || "",
      data.email || "",
      data.phone || "",
      data.organization || "",
      data.companySize || "",
      data.projectName || "",
      data.services || "",
      data.subServices || "",
      data.message || "",
    ]);

    styleDataRow(sheet, sheet.getLastRow());

    return ContentService.createTextOutput(
      JSON.stringify({ ok: true })
    ).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(
      JSON.stringify({ ok: false, error: String(err) })
    ).setMimeType(ContentService.MimeType.JSON);
  }
}
