# Yes Foundation Field Reporting Dashboard

A full-stack application for field reporting with automated email notifications, weekly summaries, and AI-enhanced commentary.

## Features

1. **Weekly Summary Reports** - Automated weekly reports with metrics by facilitator, location, and confidence level
2. **Email System** - Gmail OAuth2 integration for sending case study and weekly summary emails
3. **AI-Enhanced Commentary** - DeepSeek AI integration for generating project manager insights
4. **Backend API** - RESTful API for submitting case records and generating reports

## Prerequisites

- Node.js 20+
- Google Cloud Project with:
  - Google Sheets API enabled
  - Gmail API enabled
  - Service account with Sheets access
- Gmail OAuth2 credentials
- DeepSeek API key (optional, for AI commentary)

## Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

Create a `.env` file in the root directory (copy from `env.template`):

```bash
# Google Sheets Configuration
SHEET_ID=your_google_sheet_id_here
SHEET_NAME=FormResponses

# Gmail OAuth2 Configuration
GMAIL_CLIENT_ID=your_gmail_client_id
GMAIL_CLIENT_SECRET=your_gmail_client_secret
GMAIL_REFRESH_TOKEN=your_gmail_refresh_token
GMAIL_SENDER=your_email@example.com

# DeepSeek AI Configuration (optional)
DEEPSEEK_API_KEY=your_deepseek_api_key

# Feature Flags
ENABLE_CASE_EMAILS=true
ENABLE_WEEKLY_REPORTS=true
ENABLE_AI_COMMENTARY=true

# Admin Weekly Report Token (optional)
ADMIN_REPORT_TOKEN=your_secure_token_here
```

### 3. Set Up Google Sheets

1. Create a Google Sheet and get its ID from the URL
2. Share the sheet with your service account email
3. Run the setup script to configure headers:

```bash
npm run setup-sheet
```

Or manually:
```bash
npx tsx scripts/setup-sheet-headers.ts
```

### 4. Set Up Gmail OAuth2

1. Get OAuth2 credentials from Google Cloud Console
2. Generate a refresh token:

```bash
npx tsx scripts/get-gmail-token.ts
```

3. Copy the generated credentials to your `.env` file

### 5. Run the Application

**Development mode:**
```bash
npm run dev
```

**Production build:**
```bash
npm run build
npm start
```

The server will start on `http://localhost:8080` (or the port specified in `PORT` env var).

## API Endpoints

- `POST /api/case-records` - Submit a case record (automatically sends email if enabled)
- `GET /api/admin/weekly-report/send?token=YOUR_TOKEN` - Generate and send weekly report
- `GET /health` - Health check endpoint

## Deployment

The application is containerized with Docker and can be deployed to Google Cloud Run.

See `Dockerfile` for container configuration.
