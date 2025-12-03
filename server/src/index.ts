import 'dotenv/config';
import express, { Request, Response } from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { google } from 'googleapis';
import { sendMail } from './email/gmailClient.js';
import {
  renderCaseStudyEmail,
  renderWeeklySummaryEmail,
} from './email/templates.js';
import { getWeeklySummary } from './reporting/weeklySummary.js';
import { generateProjectManagerCommentary } from './ai/deepseekClient.js';
import { getCaseStudyPrompt, getWeeklySummaryPrompt } from './ai/prompts.js';
import type { CaseRecordFormDataWithBase64Image } from './typesProxy.js';

const app = express();

// Parse JSON bodies (including Base64 image)
app.use(express.json({ limit: '10mb' }));

// Environment configuration
const SHEET_ID = process.env.SHEET_ID;
const SHEET_NAME = process.env.SHEET_NAME || 'FormResponses';
const ENABLE_CASE_EMAILS = process.env.ENABLE_CASE_EMAILS !== 'false';
const ENABLE_WEEKLY_REPORTS = process.env.ENABLE_WEEKLY_REPORTS !== 'false';
const ENABLE_AI_COMMENTARY =
  process.env.ENABLE_AI_COMMENTARY !== 'false' && !!process.env.DEEPSEEK_API_KEY;
const ADMIN_REPORT_TOKEN = process.env.ADMIN_REPORT_TOKEN;

if (!SHEET_ID) {
  // Log a warning at startup if SHEET_ID is missing – Cloud Run env var must be set.
  // We don't throw here to keep /health usable, but /api/case-records will fail clearly.
  console.warn('Warning: SHEET_ID environment variable is not set. Google Sheets writes will fail.');
}

async function getSheetsClient() {
  const auth = new google.auth.GoogleAuth({
    scopes: ['https://www.googleapis.com/auth/spreadsheets'],
  });
  const client = await auth.getClient();
  return google.sheets({ version: 'v4', auth: client as any });
}

// API endpoint used by the React app
app.post('/api/case-records', async (req: Request, res: Response) => {
  try {
    if (!SHEET_ID) {
      throw new Error('SHEET_ID environment variable is not set');
    }

    const body = req.body as CaseRecordFormDataWithBase64Image;

    const sheets = await getSheetsClient();

    const row = [
      new Date().toISOString(), // Timestamp
      body.facilitatorName,
      body.dateOfInterview,
      body.locationCenter,
      body.beneficiaryName,
      body.age,
      body.occupation,
      body.contactNumber ?? '',
      body.sochLowHighRelevance,
      body.sochQuote,
      (body.samajhSpecificRights || []).join(', '),
      body.samajhExplanation,
      body.samajhFacilitatorRating,
      (body.samvaadActions || []).join(', '),
      body.samvaadStory,
      body.facilitatorNote,
      body.confidenceLevel,
      body.photoEvidence ?? '',
    ];

    await sheets.spreadsheets.values.append({
      spreadsheetId: SHEET_ID,
      range: `${SHEET_NAME}!A:Z`,
      valueInputOption: 'RAW',
      requestBody: { values: [row] },
    });

    // Fire-and-forget email for the case study; don't block the response on email success.
    if (ENABLE_CASE_EMAILS) {
      const beneficiary = body.beneficiaryName || 'Unknown beneficiary';
      const location = body.locationCenter || 'Unknown location';
      const date = body.dateOfInterview || 'Date not recorded';

      (async () => {
        let aiCommentary = '';
        if (ENABLE_AI_COMMENTARY) {
          const prompt = getCaseStudyPrompt(body);
          aiCommentary = await generateProjectManagerCommentary(prompt);
        }

        await sendMail({
          to: 'rachita.yeheksoch@gmail.com',
          subject: `[YES Case] ${beneficiary} – ${location} (${date})`,
          html: renderCaseStudyEmail(body, aiCommentary),
        });
      })().catch((err) => {
        console.error('Error sending case study email:', err);
      });
    }

    res.json({ success: true });
  } catch (err: any) {
    console.error('Error submitting case record:', err);
    res.status(500).json({ error: err.message ?? 'Internal server error' });
  }
});

// Weekly report endpoint (secured via simple token)
app.get('/api/admin/weekly-report/send', async (req: Request, res: Response) => {
  try {
    if (!ENABLE_WEEKLY_REPORTS) {
      return res.status(403).json({ error: 'Weekly reports are disabled.' });
    }

    if (ADMIN_REPORT_TOKEN) {
      const token = (req.query.token as string) || req.header('x-admin-token');
      if (!token || token !== ADMIN_REPORT_TOKEN) {
        return res.status(401).json({ error: 'Unauthorized' });
      }
    }

    const summary = await getWeeklySummary(7);

    let aiCommentary = '';
    if (ENABLE_AI_COMMENTARY) {
      const prompt = getWeeklySummaryPrompt(summary);
      aiCommentary = await generateProjectManagerCommentary(prompt);
    }

    await sendMail({
      to: 'rachita.yeheksoch@gmail.com',
      subject: `YES Foundation – Weekly Field Report (${summary.startDate} to ${summary.endDate})`,
      html: renderWeeklySummaryEmail(summary, aiCommentary),
    });

    res.json({ success: true, summary });
  } catch (err: any) {
    console.error('Error sending weekly report:', err);
    res.status(500).json({ error: err.message ?? 'Internal server error' });
  }
});

// Simple health check
app.get('/health', (_req: Request, res: Response) => {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    sheetConfigured: Boolean(SHEET_ID),
    sheetName: SHEET_NAME,
    emailEnabled: ENABLE_CASE_EMAILS,
    weeklyReportsEnabled: ENABLE_WEEKLY_REPORTS,
    aiCommentaryEnabled: ENABLE_AI_COMMENTARY,
  });
});

// Serve the built Vite frontend from /dist
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const distPath = path.join(__dirname, '../../dist');

app.use(express.static(distPath));

// SPA fallback: any non-API route should serve index.html
app.get('*', (_req: Request, res: Response) => {
  res.sendFile(path.join(distPath, 'index.html'));
});

const port = process.env.PORT || 8080;
app.listen(port, () => {
  console.log(`Fullstack app listening on port ${port}`);
  console.log(`Serving frontend from: ${distPath}`);
  console.log(`Google Sheets ID set: ${Boolean(SHEET_ID)}`);
  console.log(`Google Sheets sheet name: ${SHEET_NAME}`);
  console.log(`Case emails enabled: ${ENABLE_CASE_EMAILS}`);
  console.log(`Weekly reports enabled: ${ENABLE_WEEKLY_REPORTS}`);
});

