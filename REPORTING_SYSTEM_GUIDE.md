# YES Foundation Reporting System Guide

## Overview

The YES Foundation Field Reporting Dashboard includes a comprehensive reporting system that automatically collects field data, generates insights, and sends email notifications.

---

## 🏗️ System Architecture

### Components

1. **Data Collection Layer**
   - React frontend form (Case Record Form)
   - Express backend API endpoint: POST `/api/case-records`
   - Google Sheets storage

2. **Reporting Layer**
   - Weekly summary metrics aggregation
   - API endpoint: GET `/api/admin/weekly-report/send`
   - Data analysis by facilitator, location, and confidence level

3. **Notification Layer**
   - Gmail OAuth2 integration
   - HTML email templates
   - AI-enhanced commentary (optional)

---

## 📊 Features

### 1. Automatic Case Study Emails

**When**: Triggered automatically after each case record submission

**Recipients**: Configured in code (currently `rachita.yeheksoch@gmail.com`)

**Content**:
- Facilitator & context information
- Beneficiary profile
- PAHAL framework data (Soch, Samajh, Samvaad)
- Facilitator observations
- Optional AI-generated project manager commentary

**Template**: `server/src/email/templates.ts:renderCaseStudyEmail()`

### 2. Weekly Summary Reports

**Endpoint**: `GET /api/admin/weekly-report/send`

**Metrics Included**:
- Total cases recorded in the period
- Breakdown by facilitator
- Breakdown by location/center
- Breakdown by confidence level
- Date range covered

**Security**: Token-based authentication (set `ADMIN_REPORT_TOKEN` env var)

**Template**: `server/src/email/templates.ts:renderWeeklySummaryEmail()`

### 3. AI-Enhanced Commentary

**Provider**: DeepSeek API (OpenAI-compatible)

**Purpose**: Generates project manager insights for:
- Individual case studies
- Weekly summary reports

**Prompts**:
- Case study: `server/src/ai/prompts.ts:getCaseStudyPrompt()`
- Weekly summary: `server/src/ai/prompts.ts:getWeeklySummaryPrompt()`

**Configuration**:
```bash
DEEPSEEK_API_KEY=your_api_key
DEEPSEEK_BASE_URL=https://api.deepseek.com/v1  # optional
DEEPSEEK_MODEL=deepseek-chat  # optional
```

---

## 🔧 Configuration

### Environment Variables

```bash
# Google Sheets (Required)
SHEET_ID=your_sheet_id
SHEET_NAME=FormResponses  # optional, defaults to FormResponses

# Email Notifications (Optional - disables emails if not set)
GMAIL_CLIENT_ID=your_client_id
GMAIL_CLIENT_SECRET=your_client_secret
GMAIL_REFRESH_TOKEN=your_refresh_token
GMAIL_SENDER=your-email@gmail.com

# AI Commentary (Optional)
DEEPSEEK_API_KEY=your_deepseek_api_key
DEEPSEEK_BASE_URL=https://api.deepseek.com/v1
DEEPSEEK_MODEL=deepseek-chat

# Feature Toggles (Optional)
ENABLE_CASE_EMAILS=true  # default: true
ENABLE_WEEKLY_REPORTS=true  # default: true
ENABLE_AI_COMMENTARY=true  # default: true if DEEPSEEK_API_KEY is set

# Weekly Report Security (Optional)
ADMIN_REPORT_TOKEN=your_secret_token
```

### Gmail OAuth Setup

To enable email notifications, you need to set up Gmail OAuth:

1. **Create OAuth Credentials**:
   - Go to [Google Cloud Console](https://console.cloud.google.com/)
   - Enable Gmail API
   - Create OAuth 2.0 credentials
   - Add `http://localhost:3000` to redirect URIs for testing

2. **Get Refresh Token**:
   ```bash
   # Use OAuth Playground or a helper script
   # Store the refresh token securely
   ```

3. **Set Environment Variables**:
   ```bash
   GMAIL_CLIENT_ID=your_client_id
   GMAIL_CLIENT_SECRET=your_client_secret
   GMAIL_REFRESH_TOKEN=your_refresh_token
   GMAIL_SENDER=your-email@gmail.com
   ```

---

## 📧 Email Recipients Configuration

Currently, email recipients are hardcoded in `server/src/index.ts`:

**Case Study Emails**: Line 96
```typescript
to: 'rachita.yeheksoch@gmail.com',
```

**Weekly Reports**: Line 135
```typescript
to: 'rachita.yeheksoch@gmail.com',
```

### To Customize Recipients:

**Option 1: Environment Variables** (Recommended)
```typescript
// In server/src/index.ts
const CASE_EMAIL_RECIPIENT = process.env.CASE_EMAIL_RECIPIENT || 'rachita.yeheksoch@gmail.com';
const WEEKLY_REPORT_RECIPIENT = process.env.WEEKLY_REPORT_RECIPIENT || 'rachita.yeheksoch@gmail.com';
```

**Option 2: Multiple Recipients**
```typescript
to: 'person1@example.com,person2@example.com',
```

---

## 🤖 Weekly Report Automation

### Manual Trigger

```bash
curl "http://localhost:8080/api/admin/weekly-report/send?token=YOUR_TOKEN"
```

### Automated Scheduling (Cloud Scheduler)

Create a Cloud Scheduler job to trigger weekly reports:

```bash
gcloud scheduler jobs create http weekly-field-report \
  --location=us-west1 \
  --schedule="0 9 * * MON" \
  --uri="https://your-app.run.app/api/admin/weekly-report/send?token=YOUR_TOKEN" \
  --http-method=GET \
  --project=gen-lang-client-0202543132
```

**Schedule Examples**:
- `0 9 * * MON` - Every Monday at 9 AM
- `0 17 * * FRI` - Every Friday at 5 PM
- `0 9 1 * *` - First day of every month at 9 AM

---

## 📈 Metrics & Analytics

### Data Collected Per Case

- Timestamp
- Facilitator name
- Date of interview
- Location/center
- Beneficiary profile (name, age, occupation, contact)
- PAHAL - Soch (relevance, quote)
- PAHAL - Samajh (rights understood, explanation, rating)
- PAHAL - Samvaad (actions, story)
- Facilitator notes
- Confidence level (1-5)
- Photo evidence (Base64)

### Weekly Aggregations

- **Total Cases**: Count of records in time period
- **By Facilitator**: Number of cases per facilitator
- **By Location**: Number of cases per center
- **By Confidence**: Distribution of confidence levels

### Extending Metrics

To add new metrics, modify `server/src/reporting/weeklySummary.ts`:

```typescript
export interface WeeklySummaryMetrics {
  // ... existing fields
  byOccupation?: Record<string, number>;  // New metric
  averageConfidence?: number;  // New metric
}
```

---

## 🧪 Testing

### Test Case Submission

```bash
# Start server
npm start

# Submit test data
curl -X POST http://localhost:8080/api/case-records \
  -H "Content-Type: application/json" \
  -d @test-case-submission.json
```

### Test Weekly Report

```bash
curl http://localhost:8080/api/admin/weekly-report/send
```

### Check Server Logs

```bash
# View application logs in Cloud Run
gcloud run services logs read yes-foundation-field-reporting-dashboard \
  --region=us-west1 \
  --limit=50 \
  --project=gen-lang-client-0202543132
```

---

## 🚨 Troubleshooting

### Issue: Emails Not Sending

**Symptoms**: Cases submit successfully but no emails received

**Possible Causes**:
1. Gmail OAuth not configured
2. Refresh token expired
3. Gmail API not enabled

**Solutions**:
1. Check environment variables are set
2. Regenerate refresh token
3. Enable Gmail API in Google Cloud Console

### Issue: Weekly Report Returns No Data

**Possible Causes**:
1. No cases in the specified time period
2. Sheet data format mismatch
3. Incorrect date parsing

**Solutions**:
1. Submit test cases first
2. Verify sheet column order matches code expectations
3. Check server logs for errors

### Issue: AI Commentary Not Generated

**Possible Causes**:
1. `DEEPSEEK_API_KEY` not set
2. API quota exceeded
3. Network connectivity issues

**Solutions**:
1. Set the API key in environment variables
2. Check DeepSeek account quota
3. Verify API endpoint is accessible

---

## 📚 API Reference

### POST /api/case-records

Submit a new case record.

**Request Body**:
```json
{
  "facilitatorName": "string",
  "dateOfInterview": "YYYY-MM-DD",
  "locationCenter": "string",
  "beneficiaryName": "string",
  "age": number,
  "occupation": "Student" | "Daily Wage" | "Homemaker" | "Other",
  "contactNumber": "string",
  "sochLowHighRelevance": boolean,
  "sochQuote": "string",
  "samajhSpecificRights": ["string"],
  "samajhExplanation": "string",
  "samajhFacilitatorRating": "Fully Understood" | "Partially Understood" | "Confused",
  "samvaadActions": ["string"],
  "samvaadStory": "string",
  "facilitatorNote": "string",
  "confidenceLevel": 1-5,
  "photoEvidence": "base64string" | null
}
```

**Response**:
```json
{"success": true}
```

### GET /api/admin/weekly-report/send

Generate and send weekly report email.

**Query Parameters**:
- `token` (optional if `ADMIN_REPORT_TOKEN` not set): Authentication token

**Response**:
```json
{
  "success": true,
  "summary": {
    "startDate": "2025-11-26",
    "endDate": "2025-12-03",
    "totalCases": 15,
    "byFacilitator": { "Priya Sharma": 8, "Amit Singh": 7 },
    "byLocation": { "Lucknow": 10, "Kanpur": 5 },
    "byConfidence": { "5": 8, "4": 5, "3": 2 }
  }
}
```

### GET /health

Health check endpoint.

**Response**:
```json
{
  "status": "ok",
  "timestamp": "ISO8601",
  "sheetConfigured": boolean,
  "sheetName": "string",
  "emailEnabled": boolean,
  "weeklyReportsEnabled": boolean,
  "aiCommentaryEnabled": boolean
}
```

---

## 🎯 Best Practices

1. **Regular Backups**: Export Google Sheets data regularly
2. **Token Security**: Keep `ADMIN_REPORT_TOKEN` secure, rotate periodically
3. **Email Testing**: Test email templates in staging before production
4. **Monitoring**: Set up Cloud Monitoring alerts for API failures
5. **Data Validation**: Frontend validates data before submission
6. **Error Handling**: Emails fail gracefully without blocking submissions
7. **Privacy**: Ensure beneficiary data is handled per privacy policies

---

## 📞 Support

For issues or questions:
- Check server logs: `server/dist/index.js` console output
- Review error messages in email delivery
- Test endpoints individually
- Verify Google Sheets permissions
- Confirm environment variables are set correctly

---

## 🔮 Future Enhancements

Potential improvements:
- [ ] Dashboard page to view reports in the frontend
- [ ] Export reports as PDF/CSV
- [ ] Custom date range selection for reports
- [ ] Multi-language email templates
- [ ] SMS notifications via Twilio
- [ ] Advanced analytics (trends, predictions)
- [ ] Custom metric definitions via config
- [ ] Recipient management UI
- [ ] Report scheduling UI
