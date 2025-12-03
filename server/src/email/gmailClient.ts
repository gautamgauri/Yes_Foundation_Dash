import { google } from 'googleapis';

export interface SendMailOptions {
  to: string;
  subject: string;
  html: string;
}

const {
  GMAIL_CLIENT_ID,
  GMAIL_CLIENT_SECRET,
  GMAIL_REFRESH_TOKEN,
  GMAIL_SENDER,
} = process.env;

function getOAuth2Client() {
  if (!GMAIL_CLIENT_ID || !GMAIL_CLIENT_SECRET || !GMAIL_REFRESH_TOKEN) {
    throw new Error(
      'Gmail OAuth2 environment variables are not fully set. Please configure GMAIL_CLIENT_ID, GMAIL_CLIENT_SECRET, and GMAIL_REFRESH_TOKEN.'
    );
  }

  const oAuth2Client = new google.auth.OAuth2(
    GMAIL_CLIENT_ID,
    GMAIL_CLIENT_SECRET
  );

  oAuth2Client.setCredentials({
    refresh_token: GMAIL_REFRESH_TOKEN,
  });

  return oAuth2Client;
}

function buildRawMessage({ to, subject, html }: SendMailOptions): string {
  const from = GMAIL_SENDER || 'no-reply@example.com';

  const message = [
    `From: ${from}`,
    `To: ${to}`,
    `Subject: ${subject}`,
    'MIME-Version: 1.0',
    'Content-Type: text/html; charset="UTF-8"',
    '',
    html,
  ].join('\r\n');

  // Base64-url encode
  return Buffer.from(message)
    .toString('base64')
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/, '');
}

export async function sendMail(options: SendMailOptions): Promise<void> {
  const oAuth2Client = getOAuth2Client();

  const gmail = google.gmail({
    version: 'v1',
    auth: oAuth2Client,
  });

  const raw = buildRawMessage(options);

  await gmail.users.messages.send({
    userId: 'me',
    requestBody: {
      raw,
    },
  });
}



