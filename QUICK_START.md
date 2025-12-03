# Quick Start Guide - Complete the Setup

## ✅ What's Already Done

- ✅ Build system fixed and working
- ✅ Server code compiled successfully  
- ✅ Environment variables configured
- ✅ Google Sheets headers set up
- ✅ Test case submission file created
- ✅ Documentation created (TESTING_REPORT.md, REPORTING_SYSTEM_GUIDE.md)

## 🚀 Complete These Steps

### Step 1: Authenticate with Google Cloud

```bash
gcloud auth application-default login
```

This will open a browser window. Complete the authentication flow.

### Step 2: Build and Start the Server

```bash
npm run build
npm start
```

The server should start on port 8080. You should see:
```
Fullstack app listening on port 8080
Google Sheets ID set: true
Case emails enabled: true
Weekly reports enabled: true
```

### Step 3: Test the Health Endpoint

In a new terminal:
```bash
curl http://localhost:8080/health
```

Expected response:
```json
{
  "status": "ok",
  "sheetConfigured": true,
  "emailEnabled": true,
  "weeklyReportsEnabled": true
}
```

### Step 4: Submit a Test Case

```bash
curl -X POST http://localhost:8080/api/case-records \
  -H "Content-Type: application/json" \
  -d @test-case-submission.json
```

Expected response: `{"success":true}`

### Step 5: Verify in Google Sheets

1. Open: https://docs.google.com/spreadsheets/d/1kRpgMMNsdIK_WSLwkxknsTTAnFSWSRX0kbivEZ0Y16Y/edit
2. Check that a new row was added with the test data
3. Verify all columns are populated correctly

### Step 6: Test Weekly Report

```bash
# If ADMIN_REPORT_TOKEN is set:
curl "http://localhost:8080/api/admin/weekly-report/send?token=YOUR_TOKEN"

# If no token is set:
curl http://localhost:8080/api/admin/weekly-report/send
```

Expected: JSON response with summary metrics

## 📧 Optional: Configure Email Notifications

### Generate Gmail Refresh Token

```bash
npx tsx scripts/get-gmail-token.ts
```

1. Follow the browser authorization URL
2. Copy the authorization code
3. Paste it when prompted
4. Copy the generated `GMAIL_REFRESH_TOKEN` to your `.env` file

### Update .env

Add the refresh token:
```bash
GMAIL_REFRESH_TOKEN=your_generated_token_here
```

Restart the server for changes to take effect.

## 🤖 Optional: Enable AI Commentary

Add to `.env`:
```bash
DEEPSEEK_API_KEY=your_deepseek_api_key
```

Restart the server. AI commentary will now be included in emails.

## 🎯 Production Deployment

See `REPORTING_SYSTEM_GUIDE.md` for:
- Cloud Run deployment steps
- Cloud Scheduler automation setup
- Production environment variables
- Monitoring and troubleshooting

## 📚 Documentation

- **TESTING_REPORT.md** - Complete testing results and status
- **REPORTING_SYSTEM_GUIDE.md** - Full system documentation
- **SETUP.md** - Detailed setup instructions
- **README.md** - Project overview

## 🆘 Troubleshooting

### Server won't start
- Check that `npm run build` completed successfully
- Verify `server/dist/index.js` exists
- Check for TypeScript compilation errors

### Google Sheets access denied
- Run `gcloud auth application-default login`
- Verify the service account has editor access to the sheet
- Check that `SHEET_ID` in `.env` is correct

### Emails not sending
- Verify Gmail OAuth credentials in `.env`
- Check server logs for email errors
- Regenerate refresh token if expired

### Weekly report returns no data
- Submit test cases first
- Verify date range (default: last 7 days)
- Check that sheet has data in the expected format

