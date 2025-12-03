# Deployment Verification Guide

## ✅ What Was Deployed

### Code Changes Pushed:
1. **Fix: DeepSeek API TypeScript compilation** (`server/src/ai/deepseekClient.ts`)
   - Simplified content handling for proper TypeScript type checking
   - Ensures successful build in CI/CD pipeline

2. **Update: GitHub Actions Workflow** (`.github/workflows/deploy-frontend.yml`)
   - Now triggers on pushes to `mail-merge-app` branch
   - Deploys to Cloud Run automatically

### GitHub Repository:
- **Repository**: `gautamgauri/Mail-merg2`
- **Branch**: `mail-merge-app`
- **Latest Commit**: "chore: Update GitHub Actions to deploy from mail-merge-app branch"

---

## 📋 Verification Steps

### 1. Check GitHub Actions Status

Visit: https://github.com/gautamgauri/Mail-merg2/actions

**Expected:**
- A new workflow run should appear for the latest push
- Status should show: 🟡 In Progress → 🟢 Success (or 🔴 Failed if there's an issue)

**If Deployment Fails:**
- Click on the failed workflow run
- Check the logs for error messages
- Common issues:
  - Missing `GCP_SA_KEY` secret
  - Missing `SHEET_ID` or `SHEET_NAME` secrets
  - Build errors (should not occur after our fixes)

### 2. Verify Cloud Run Deployment

```bash
gcloud run services describe yes-foundation-field-reporting-dashboard \
  --region us-west1 \
  --project gen-lang-client-0202543132
```

**Check:**
- Latest revision timestamp
- Status: READY
- URL: Should be displayed

Or visit Cloud Console:
https://console.cloud.google.com/run/detail/us-west1/yes-foundation-field-reporting-dashboard/metrics?project=gen-lang-client-0202543132

### 3. Test the Deployed Application

#### Health Check

```bash
curl https://yes-foundation-field-reporting-dashboard-514521785197.us-west1.run.app/health
```

**Expected Response:**
```json
{
  "status": "ok",
  "timestamp": "2025-12-03T...",
  "sheetConfigured": true,
  "sheetName": "FormResponses",
  "emailEnabled": true,
  "weeklyReportsEnabled": true,
  "aiCommentaryEnabled": false
}
```

#### Frontend Access

Visit in browser:
```
https://yes-foundation-field-reporting-dashboard-514521785197.us-west1.run.app/
```

**Expected:**
- Page loads successfully
- Shows "YES Foundation Field Reporting Dashboard" title
- Can click "Add New Case Study" button
- Form appears when clicked

#### Submit Test Case

Use the test data file we created:

```bash
curl -X POST https://yes-foundation-field-reporting-dashboard-514521785197.us-west1.run.app/api/case-records \
  -H "Content-Type: application/json" \
  -d @test-case-submission.json
```

**Expected Response:**
```json
{"success": true}
```

#### Verify in Google Sheets

1. Open the Google Sheet:
   ```
   https://docs.google.com/spreadsheets/d/1kRpgMMNsdIK_WSLwkxknsTTAnFSWSRX0kbivEZ0Y16Y/edit
   ```

2. Check the "FormResponses" tab

3. Verify the test case appears with:
   - Timestamp
   - Facilitator name: "Test Facilitator - Priya Sharma"
   - Beneficiary name: "Rajesh Kumar"
   - All other fields populated correctly

### 4. Test Weekly Report Endpoint

```bash
curl https://yes-foundation-field-reporting-dashboard-514521785197.us-west1.run.app/api/admin/weekly-report/send
```

**Expected Response:**
```json
{
  "success": true,
  "summary": {
    "startDate": "YYYY-MM-DD",
    "endDate": "YYYY-MM-DD",
    "totalCases": <number>,
    "byFacilitator": {...},
    "byLocation": {...},
    "byConfidence": {...}
  }
}
```

---

## 🔍 Troubleshooting

### Issue: Deployment Fails in GitHub Actions

**Check:**
1. GitHub repository secrets are configured:
   - `GCP_SA_KEY` - Google Cloud service account JSON
   - `SHEET_ID` - Google Sheets ID
   - `SHEET_NAME` - Sheet tab name (optional)

**To Add Secrets:**
1. Go to: https://github.com/gautamgauri/Mail-merg2/settings/secrets/actions
2. Click "New repository secret"
3. Add each required secret

### Issue: Cloud Run Service Not Found

**Solution:**
The service may not exist yet. Create it manually first:

```bash
gcloud run deploy yes-foundation-field-reporting-dashboard \
  --source . \
  --region us-west1 \
  --project gen-lang-client-0202543132 \
  --allow-unauthenticated
```

### Issue: "SHEET_ID not set" in Health Check

**Solution:**
Set environment variables in Cloud Run:

```bash
gcloud run services update yes-foundation-field-reporting-dashboard \
  --region us-west1 \
  --update-env-vars SHEET_ID=1kRpgMMNsdIK_WSLwkxknsTTAnFSWSRX0kbivEZ0Y16Y,SHEET_NAME=FormResponses \
  --project gen-lang-client-0202543132
```

### Issue: Case Submission Returns Permission Denied

**Possible Causes:**
1. Google Sheets not shared with service account
2. Service account doesn't have edit permissions

**Solution:**
1. Get service account email:
   ```bash
   gcloud iam service-accounts list \
     --filter="email:*compute@developer.gserviceaccount.com" \
     --format="value(email)" \
     --project gen-lang-client-0202543132
   ```

2. Share the Google Sheet with that email address (Editor access)

### Issue: Emails Not Sending

This is expected if Gmail OAuth is not configured. The app will function without emails.

**To Enable Emails:**
Set these environment variables in Cloud Run:
- `GMAIL_CLIENT_ID`
- `GMAIL_CLIENT_SECRET`
- `GMAIL_REFRESH_TOKEN`
- `GMAIL_SENDER`

---

## 📊 Monitoring

### View Logs

```bash
gcloud run services logs read yes-foundation-field-reporting-dashboard \
  --region us-west1 \
  --limit 50 \
  --project gen-lang-client-0202543132
```

### Monitor Traffic

Visit Cloud Console Metrics:
```
https://console.cloud.google.com/run/detail/us-west1/yes-foundation-field-reporting-dashboard/metrics?project=gen-lang-client-0202543132
```

**Monitor:**
- Request count
- Request latency
- Error rate
- Container CPU utilization
- Container memory utilization

---

## 🎯 Post-Deployment Checklist

- [ ] GitHub Actions workflow completed successfully
- [ ] Cloud Run service is in READY state
- [ ] Health endpoint returns successful response
- [ ] Frontend loads in browser
- [ ] Can submit a test case record via UI
- [ ] Can submit a test case via API
- [ ] Data appears in Google Sheets
- [ ] Weekly report endpoint returns data
- [ ] Service account has access to Google Sheets
- [ ] Environment variables are configured
- [ ] Logs show no errors

---

## 🚀 Next Steps

### Optional Enhancements:

1. **Enable Email Notifications**
   - Configure Gmail OAuth credentials
   - Set environment variables in Cloud Run

2. **Enable AI Commentary**
   - Get DeepSeek API key
   - Set `DEEPSEEK_API_KEY` environment variable

3. **Schedule Weekly Reports**
   - Create Cloud Scheduler job
   - Set `ADMIN_REPORT_TOKEN` for security

4. **Custom Domain**
   - Map a custom domain to the Cloud Run service
   - Update CORS settings if needed

5. **Monitoring & Alerts**
   - Set up Cloud Monitoring alerts
   - Configure error reporting
   - Set up uptime checks

---

## 📞 Support

If you encounter issues:

1. **Check logs first**: `gcloud run services logs read ...`
2. **Verify secrets**: GitHub Actions secrets and Cloud Run env vars
3. **Test locally**: `npm run build && npm start`
4. **Check Google Sheets**: Service account permissions

**Resources:**
- GitHub Actions: https://github.com/gautamgauri/Mail-merg2/actions
- Cloud Run Console: https://console.cloud.google.com/run
- Google Sheets: https://docs.google.com/spreadsheets/d/1kRpgMMNsdIK_WSLwkxknsTTAnFSWSRX0kbivEZ0Y16Y/edit
