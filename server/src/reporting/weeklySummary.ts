import { google } from 'googleapis';

const SHEET_ID = process.env.SHEET_ID;
const SHEET_NAME = process.env.SHEET_NAME || 'FormResponses';

export interface WeeklySummaryMetrics {
  startDate: string;
  endDate: string;
  totalCases: number;
  byFacilitator: Record<string, number>;
  byLocation: Record<string, number>;
  byConfidence: Record<string, number>;
}

async function getSheetsClient() {
  const auth = new google.auth.GoogleAuth({
    scopes: ['https://www.googleapis.com/auth/spreadsheets.readonly'],
  });
  const client = await auth.getClient();
  return google.sheets({ version: 'v4', auth: client as any });
}

export async function getWeeklySummary(
  daysBack: number = 7
): Promise<WeeklySummaryMetrics> {
  if (!SHEET_ID) {
    throw new Error('SHEET_ID environment variable is not set');
  }

  const sheets = await getSheetsClient();

  const res = await sheets.spreadsheets.values.get({
    spreadsheetId: SHEET_ID,
    range: `${SHEET_NAME}!A2:R`, // after header, up to photo column (R)
  });

  const rows = (res.data.values || []) as string[][];
  const now = new Date();
  const msBack = daysBack * 24 * 60 * 60 * 1000;

  const byFacilitator: Record<string, number> = {};
  const byLocation: Record<string, number> = {};
  const byConfidence: Record<string, number> = {};

  let totalCases = 0;
  let minDate: Date | null = null;
  let maxDate: Date | null = null;

  for (const row of rows) {
    // Expecting: [0] Timestamp (ISO), [1] Facilitator, [3] Location, [16] Confidence Level
    const timestampStr = row[0];
    if (!timestampStr) continue;

    const timestamp = new Date(timestampStr);
    if (Number.isNaN(timestamp.getTime())) continue;

    const ageMs = now.getTime() - timestamp.getTime();
    if (ageMs > msBack) continue;

    totalCases += 1;

    if (!minDate || timestamp < minDate) minDate = timestamp;
    if (!maxDate || timestamp > maxDate) maxDate = timestamp;

    const facilitator = row[1] || 'Unknown';
    const location = row[3] || 'Unknown';
    const confidence = row[16] || 'Unspecified';

    byFacilitator[facilitator] = (byFacilitator[facilitator] || 0) + 1;
    byLocation[location] = (byLocation[location] || 0) + 1;
    byConfidence[confidence] = (byConfidence[confidence] || 0) + 1;
  }

  const startDate =
    minDate?.toISOString().split('T')[0] ||
    new Date(now.getTime() - msBack).toISOString().split('T')[0];
  const endDate =
    maxDate?.toISOString().split('T')[0] || now.toISOString().split('T')[0];

  return {
    startDate,
    endDate,
    totalCases,
    byFacilitator,
    byLocation,
    byConfidence,
  };
}



