import { google } from 'googleapis';
import { config } from '../config.js';

const SHEET_NAME = 'Leads';
const HEADERS = [
  'placeId', 'name', 'address', 'city', 'phone', 'category',
  'mapsUrl', 'status', 'emailSent', 'emailSentAt', 'paid',
  'paidAt', 'stripeSessionId', 'siteGenerated', 'siteUrl',
  'scrapedAt', 'notes',
];

function getAuth() {
  return new google.auth.JWT(
    config.googleSheets.clientEmail,
    null,
    config.googleSheets.privateKey,
    ['https://www.googleapis.com/auth/spreadsheets'],
  );
}

function getSheets() {
  return google.sheets({ version: 'v4', auth: getAuth() });
}

export async function ensureHeaders() {
  const sheets = getSheets();
  const res = await sheets.spreadsheets.values.get({
    spreadsheetId: config.googleSheets.spreadsheetId,
    range: `${SHEET_NAME}!A1:Q1`,
  });
  if (!res.data.values || res.data.values[0]?.join(',') !== HEADERS.join(',')) {
    await sheets.spreadsheets.values.update({
      spreadsheetId: config.googleSheets.spreadsheetId,
      range: `${SHEET_NAME}!A1`,
      valueInputOption: 'RAW',
      requestBody: { values: [HEADERS] },
    });
  }
}

export async function appendLeads(leads) {
  const sheets = getSheets();
  const rows = leads.map((l) => HEADERS.map((h) => l[h] ?? ''));
  await sheets.spreadsheets.values.append({
    spreadsheetId: config.googleSheets.spreadsheetId,
    range: `${SHEET_NAME}!A1`,
    valueInputOption: 'RAW',
    requestBody: { values: rows },
  });
}

export async function getAllLeads() {
  const sheets = getSheets();
  const res = await sheets.spreadsheets.values.get({
    spreadsheetId: config.googleSheets.spreadsheetId,
    range: `${SHEET_NAME}!A2:Q`,
  });
  const rows = res.data.values || [];
  return rows.map((row) => {
    const lead = {};
    HEADERS.forEach((h, i) => { lead[h] = row[i] || ''; });
    return lead;
  });
}

export async function updateLeadByPlaceId(placeId, updates) {
  const sheets = getSheets();
  const res = await sheets.spreadsheets.values.get({
    spreadsheetId: config.googleSheets.spreadsheetId,
    range: `${SHEET_NAME}!A:A`,
  });
  const rows = res.data.values || [];
  const rowIndex = rows.findIndex((r) => r[0] === placeId);
  if (rowIndex === -1) return;

  // rowIndex 0 = header, data starts at index 1 → sheet row = rowIndex + 1
  const sheetRow = rowIndex + 1;
  for (const [key, value] of Object.entries(updates)) {
    const colIndex = HEADERS.indexOf(key);
    if (colIndex === -1) continue;
    const col = String.fromCharCode(65 + colIndex);
    await sheets.spreadsheets.values.update({
      spreadsheetId: config.googleSheets.spreadsheetId,
      range: `${SHEET_NAME}!${col}${sheetRow}`,
      valueInputOption: 'RAW',
      requestBody: { values: [[String(value)]] },
    });
  }
}

export async function findLeadByStripeSession(sessionId) {
  const leads = await getAllLeads();
  return leads.find((l) => l.stripeSessionId === sessionId) || null;
}
