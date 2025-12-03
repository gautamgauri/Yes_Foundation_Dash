# Google Sheet Setup Guide

Follow these steps to create and configure your Google Sheet for the Yes Foundation dashboard.

## Step 1: Create the Google Sheet

1. Go to [Google Sheets](https://sheets.google.com)
2. Click **Blank** to create a new spreadsheet
3. Name it something like **"Yes Foundation Case Reports"**
4. **Get the Sheet ID from the URL:**
   - The URL will look like: `https://docs.google.com/spreadsheets/d/SHEET_ID_HERE/edit`
   - Copy the `SHEET_ID_HERE` part (the long string between `/d/` and `/edit`)

## Step 2: Get Your Cloud Run Service Account Email

Run this command to get the service account email that Cloud Run will use:

```bash
gcloud iam service-accounts list --filter="email:*compute@developer.gserviceaccount.com" --format="value(email)" --project gen-lang-client-0202543132
```

Or find it in the Cloud Console:
- Go to **IAM & Admin → Service Accounts**
- Look for: `PROJECT_NUMBER-compute@developer.gserviceaccount.com`
- Copy the full email address

## Step 3: Share the Sheet with the Service Account

1. In your Google Sheet, click the **Share** button (top right)
2. Paste the service account email from Step 2
3. Set permission to **Editor**
4. **Uncheck** "Notify people" (service accounts don't need emails)
5. Click **Share**

## Step 4: Set Up Headers Automatically

Run the setup script to create headers and format the sheet:

```bash
# Install dependencies first (if not already done)
npm install

# Set your Sheet ID and run the setup script
SHEET_ID=your_sheet_id_here SHEET_NAME=FormResponses npx tsx scripts/setup-sheet-headers.ts
```

This will:
- Create a sheet tab named "FormResponses" (if it doesn't exist)
- Add all column headers
- Format the header row (bold, colored, frozen)

## Step 5: Configure Cloud Run Environment Variables

Set the environment variables in your Cloud Run service:

```bash
gcloud run services update yes-foundation-field-reporting-dashboard \
  --region us-west1 \
  --update-env-vars SHEET_ID=your_sheet_id_here,SHEET_NAME=FormResponses \
  --project gen-lang-client-0202543132
```

Or set them in the Cloud Console:
1. Go to **Cloud Run → yes-foundation-field-reporting-dashboard**
2. Click **Edit & Deploy New Revision**
3. Go to **Variables & Secrets** tab
4. Add:
   - `SHEET_ID` = your sheet ID
   - `SHEET_NAME` = `FormResponses` (optional, this is the default)

## Step 6: Test

1. Visit your dashboard: `https://yes-foundation-field-reporting-dashboard-514521785197.us-west1.run.app/`
2. Fill out and submit a test case record
3. Check your Google Sheet - a new row should appear!

## Troubleshooting

**"PERMISSION_DENIED" error:**
- Make sure you shared the sheet with the service account email (Step 3)
- Verify the service account email is correct

**"SHEET_ID environment variable is not set":**
- Make sure you set the environment variables in Cloud Run (Step 5)
- Redeploy the service after setting env vars

**Headers not showing:**
- Run the setup script again: `npx tsx scripts/setup-sheet-headers.ts`
- Make sure the sheet name matches (default is "FormResponses")


