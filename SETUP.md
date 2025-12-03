# Setup Guide - Making Features Functional

This guide will help you configure all the features of the Yes Foundation Field Reporting Dashboard.

## Quick Start Checklist

- [ ] Install dependencies: `npm install`
- [ ] Create `.env` file from `env.template`
- [ ] Configure Google Sheets
- [ ] Set up Gmail OAuth2
- [ ] Configure DeepSeek API (optional)
- [ ] Test the application

## Step-by-Step Setup

### 1. Environment Variables

Copy `env.template` to `.env` and fill in all required values:

```bash
cp env.template .env
```

**Required Variables:**
- `SHEET_ID` - Your Google Sheet ID (from the URL)
- `GMAIL_CLIENT_ID` - From Google Cloud Console
- `GMAIL_CLIENT_SECRET` - From Google Cloud Console
- `GMAIL_REFRESH_TOKEN` - Generated using `scripts/get-gmail-token.ts`
- `GMAIL_SENDER` - Email address to send from

**Optional Variables:**
- `DEEPSEEK_API_KEY` - For AI commentary (set to enable AI features)
- `ADMIN_REPORT_TOKEN` - For securing weekly report endpoint
- `ENABLE_CASE_EMAILS` - Set to `false` to disable case emails
- `ENABLE_WEEKLY_REPORTS` - Set to `false` to disable weekly reports
- `ENABLE_AI_COMMENTARY` - Set to `false` to disable AI commentary

### 2. Google Sheets Setup

1. **Create a Google Sheet:**
   - Go to [Google Sheets](https://sheets.google.com)
   - Create a new spreadsheet
   - Copy the Sheet ID from the URL (the long string between `/d/` and `/edit`)

2. **Set up Service Account:**
   - Go to [Google Cloud Console](https://console.cloud.google.com)
   - Enable Google Sheets API
   - Create a service account or use existing one
   - Download the service account JSON key
   - Set the `GOOGLE_APPLICATION_CREDENTIALS` environment variable to the path of the JSON file, OR
   - Use Application Default Credentials (ADC) which works automatically on Cloud Run

3. **Share the Sheet:**
   - Share your Google Sheet with the service account email (found in the service account JSON)
   - Give it "Editor" permissions

4. **Set up Headers:**
   ```bash
   npm run setup-sheet
   ```
   This will create the header row in your sheet.

### 3. Gmail OAuth2 Setup

1. **Get OAuth2 Credentials:**
   - Go to [Google Cloud Console](https://console.cloud.google.com)
   - Navigate to APIs & Services > Credentials
   - Create OAuth 2.0 Client ID (if not exists)
   - Set Application type to "Desktop app"
   - Download or copy Client ID and Client Secret

2. **Generate Refresh Token:**
   ```bash
   npx tsx scripts/get-gmail-token.ts
   ```
   - Follow the prompts
   - Authorize the application in your browser
   - Copy the generated `GMAIL_REFRESH_TOKEN` to your `.env` file

3. **Enable Gmail API:**
   - In Google Cloud Console, enable the Gmail API
   - Make sure OAuth consent screen is configured

### 4. DeepSeek AI Setup (Optional)

1. **Get API Key:**
   - Sign up at [DeepSeek](https://www.deepseek.com)
   - Get your API key from the dashboard

2. **Configure:**
   - Add `DEEPSEEK_API_KEY` to your `.env` file
   - AI commentary will be automatically enabled if the key is present

### 5. Testing the Setup

1. **Build the application:**
   ```bash
   npm run build
   ```

2. **Start the server:**
   ```bash
   npm start
   ```

3. **Check health endpoint:**
   ```bash
   curl http://localhost:8080/health
   ```
   This should return a JSON response with configuration status.

4. **Test case record submission:**
   - Open the frontend at `http://localhost:8080`
   - Fill out a case record form
   - Submit and verify:
     - Data appears in Google Sheet
     - Email is sent (if enabled)

5. **Test weekly report:**
   ```bash
   curl "http://localhost:8080/api/admin/weekly-report/send?token=YOUR_TOKEN"
   ```
   Replace `YOUR_TOKEN` with your `ADMIN_REPORT_TOKEN` if set.

## Feature Status

After setup, check the `/health` endpoint to see which features are enabled:

```json
{
  "status": "ok",
  "sheetConfigured": true,
  "emailEnabled": true,
  "weeklyReportsEnabled": true,
  "aiCommentaryEnabled": true
}
```

## Troubleshooting

### Google Sheets Issues
- **Error: PERMISSION_DENIED**
  - Make sure the sheet is shared with the service account email
  - Verify the service account has "Editor" permissions

### Gmail Issues
- **Error: Invalid credentials**
  - Regenerate the refresh token using `scripts/get-gmail-token.ts`
  - Make sure Gmail API is enabled in Google Cloud Console

### AI Commentary Not Working
- Check that `DEEPSEEK_API_KEY` is set correctly
- Verify the API key is valid and has credits
- Check server logs for error messages

## Deployment to Cloud Run

When deploying to Google Cloud Run:

1. Set all environment variables in Cloud Run service configuration
2. Make sure the service account has necessary permissions
3. The application will automatically use Application Default Credentials (ADC)
4. No need to set `GOOGLE_APPLICATION_CREDENTIALS` on Cloud Run

## Next Steps

- Review the API endpoints in `server/src/index.ts`
- Customize email templates in `server/src/email/templates.ts`
- Adjust AI prompts in `server/src/ai/prompts.ts`

