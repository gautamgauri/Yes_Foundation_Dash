import type { CaseRecordFormDataWithBase64Image } from '../typesProxy.js';

export function renderCaseStudyEmail(
  data: CaseRecordFormDataWithBase64Image,
  aiCommentary?: string
): string {
  const {
    facilitatorName,
    dateOfInterview,
    locationCenter,
    beneficiaryName,
    age,
    occupation,
    contactNumber,
    sochLowHighRelevance,
    sochQuote,
    samajhSpecificRights,
    samajhExplanation,
    samajhFacilitatorRating,
    samvaadActions,
    samvaadStory,
    facilitatorNote,
    confidenceLevel,
  } = data;

  const rightsList = samajhSpecificRights?.length
    ? samajhSpecificRights.join(', ')
    : '—';
  const actionsList = samvaadActions?.length
    ? samvaadActions.join(', ')
    : '—';

  return `
  <html>
    <body style="font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; color: #111827; background-color: #f9fafb; padding: 16px;">
      <div style="max-width: 720px; margin: 0 auto; background-color: #ffffff; border-radius: 12px; padding: 24px; box-shadow: 0 10px 25px rgba(15, 23, 42, 0.08);">
        <h1 style="font-size: 20px; font-weight: 700; color: #1d4ed8; margin-bottom: 4px;">
          Yes Foundation – Field Case Study
        </h1>
        <p style="margin-top: 0; margin-bottom: 16px; color: #6b7280; font-size: 13px;">
          This email was generated automatically from the Field Reporting Dashboard.
        </p>

        <hr style="border: none; border-top: 1px solid #e5e7eb; margin: 16px 0;" />

        <h2 style="font-size: 16px; font-weight: 600; color: #111827; margin-bottom: 8px;">1. Facilitator & Context</h2>
        <table cellpadding="0" cellspacing="0" style="width: 100%; font-size: 13px; border-collapse: collapse;">
          <tr>
            <td style="padding: 4px 0; width: 35%; color: #6b7280;">Facilitator</td>
            <td style="padding: 4px 0; font-weight: 500;">${facilitatorName || '—'}</td>
          </tr>
          <tr>
            <td style="padding: 4px 0; color: #6b7280;">Date of Interview</td>
            <td style="padding: 4px 0; font-weight: 500;">${dateOfInterview || '—'}</td>
          </tr>
          <tr>
            <td style="padding: 4px 0; color: #6b7280;">Location / Center</td>
            <td style="padding: 4px 0; font-weight: 500;">${locationCenter || '—'}</td>
          </tr>
        </table>

        <h2 style="font-size: 16px; font-weight: 600; color: #111827; margin: 16px 0 8px;">2. Beneficiary Profile</h2>
        <table cellpadding="0" cellspacing="0" style="width: 100%; font-size: 13px; border-collapse: collapse;">
          <tr>
            <td style="padding: 4px 0; width: 35%; color: #6b7280;">Beneficiary Name</td>
            <td style="padding: 4px 0; font-weight: 500;">${beneficiaryName || '—'}</td>
          </tr>
          <tr>
            <td style="padding: 4px 0; color: #6b7280;">Age</td>
            <td style="padding: 4px 0; font-weight: 500;">${age ?? '—'}</td>
          </tr>
          <tr>
            <td style="padding: 4px 0; color: #6b7280;">Occupation</td>
            <td style="padding: 4px 0; font-weight: 500;">${occupation || '—'}</td>
          </tr>
          <tr>
            <td style="padding: 4px 0; color: #6b7280;">Contact</td>
            <td style="padding: 4px 0; font-weight: 500;">${contactNumber || '—'}</td>
          </tr>
        </table>

        <h2 style="font-size: 16px; font-weight: 600; color: #111827; margin: 16px 0 8px;">3. PAHAL – SOCH</h2>
        <p style="margin: 4px 0; font-size: 13px;">
          <span style="font-weight: 600; color: #374151;">Low/High Relevance:</span>
          <span>${sochLowHighRelevance ? 'High' : 'Low / Not marked'}</span>
        </p>
        <p style="margin: 4px 0; font-size: 13px;">
          <span style="font-weight: 600; color: #374151;">Quote:</span><br/>
          <span style="white-space: pre-line;">${sochQuote || '—'}</span>
        </p>

        <h2 style="font-size: 16px; font-weight: 600; color: #111827; margin: 16px 0 8px;">4. PAHAL – SAMAJH</h2>
        <p style="margin: 4px 0; font-size: 13px;">
          <span style="font-weight: 600; color: #374151;">Specific Rights Understood:</span><br/>
          <span>${rightsList}</span>
        </p>
        <p style="margin: 4px 0; font-size: 13px;">
          <span style="font-weight: 600; color: #374151;">Explanation (Test Question):</span><br/>
          <span style="white-space: pre-line;">${samajhExplanation || '—'}</span>
        </p>
        <p style="margin: 4px 0; font-size: 13px;">
          <span style="font-weight: 600; color: #374151;">Facilitator Rating:</span>
          <span>${samajhFacilitatorRating || '—'}</span>
        </p>

        <h2 style="font-size: 16px; font-weight: 600; color: #111827; margin: 16px 0 8px;">5. PAHAL – SAMVAAD & SAMAVESH</h2>
        <p style="margin: 4px 0; font-size: 13px;">
          <span style="font-weight: 600; color: #374151;">Actions / Follow-up:</span><br/>
          <span>${actionsList}</span>
        </p>
        <p style="margin: 4px 0; font-size: 13px;">
          <span style="font-weight: 600; color: #374151;">Story / Narrative:</span><br/>
          <span style="white-space: pre-line;">${samvaadStory || '—'}</span>
        </p>

        <h2 style="font-size: 16px; font-weight: 600; color: #111827; margin: 16px 0 8px;">6. Facilitator Observation & Confidence</h2>
        <p style="margin: 4px 0; font-size: 13px;">
          <span style="font-weight: 600; color: #374151;">Facilitator Note:</span><br/>
          <span style="white-space: pre-line;">${facilitatorNote || '—'}</span>
        </p>
        <p style="margin: 4px 0; font-size: 13px;">
          <span style="font-weight: 600; color: #374151;">Confidence Level:</span>
          <span>${confidenceLevel || '—'}</span>
        </p>

        ${
          aiCommentary
            ? `
        <h2 style="font-size: 16px; font-weight: 600; color: #111827; margin: 16px 0 8px;">7. Project Manager Commentary (AI-Assisted)</h2>
        <div style="margin: 4px 0; font-size: 13px; padding: 10px 12px; border-radius: 8px; background-color: #eff6ff; border: 1px solid #bfdbfe; color: #1f2937; white-space: pre-line;">
          ${aiCommentary}
        </div>
        <p style="margin-top: 6px; font-size: 11px; color: #9ca3af;">
          Note: This commentary is generated with AI assistance based on the facilitator's inputs.
        </p>
        `
            : ''
        }

        <p style="margin-top: 20px; font-size: 11px; color: #9ca3af;">
          Generated by: Yes Foundation Field Reporting Dashboard
        </p>
      </div>
    </body>
  </html>
  `;
}

export interface WeeklySummaryMetrics {
  startDate: string;
  endDate: string;
  totalCases: number;
  byFacilitator: Record<string, number>;
  byLocation: Record<string, number>;
  byConfidence: Record<string, number>;
}

export function renderWeeklySummaryEmail(
  summary: WeeklySummaryMetrics,
  aiCommentary?: string
): string {
  const {
    startDate,
    endDate,
    totalCases,
    byFacilitator,
    byLocation,
    byConfidence,
  } = summary;

  const renderTable = (title: string, data: Record<string, number>) => {
    const entries = Object.entries(data);
    if (!entries.length) {
      return `<p style="font-size: 13px; color: #6b7280;">No data for this section.</p>`;
    }

    return `
      <table cellpadding="0" cellspacing="0" style="width: 100%; font-size: 13px; border-collapse: collapse; margin-top: 4px;">
        <thead>
          <tr>
            <th align="left" style="padding: 6px 4px; border-bottom: 1px solid #e5e7eb; color: #6b7280; font-weight: 600;">${title}</th>
            <th align="right" style="padding: 6px 4px; border-bottom: 1px solid #e5e7eb; color: #6b7280; font-weight: 600;">Cases</th>
          </tr>
        </thead>
        <tbody>
          ${entries
            .map(
              ([key, value]) => `
            <tr>
              <td style="padding: 4px 4px; border-bottom: 1px solid #f3f4f6;">${key || '—'}</td>
              <td align="right" style="padding: 4px 4px; border-bottom: 1px solid #f3f4f6;">${value}</td>
            </tr>
          `
            )
            .join('')}
        </tbody>
      </table>
    `;
  };

  return `
  <html>
    <body style="font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; color: #111827; background-color: #f9fafb; padding: 16px;">
      <div style="max-width: 720px; margin: 0 auto; background-color: #ffffff; border-radius: 12px; padding: 24px; box-shadow: 0 10px 25px rgba(15, 23, 42, 0.08);">
        <h1 style="font-size: 20px; font-weight: 700; color: #1d4ed8; margin-bottom: 4px;">
          Yes Foundation – Weekly Field Report Summary
        </h1>
        <p style="margin-top: 0; margin-bottom: 12px; color: #6b7280; font-size: 13px;">
          Period: <span style="font-weight: 600; color: #374151;">${startDate}</span>
          to
          <span style="font-weight: 600; color: #374151;">${endDate}</span>
        </p>

        <div style="margin-bottom: 16px; padding: 10px 12px; background-color: #eff6ff; border-radius: 8px; border: 1px solid #bfdbfe;">
          <p style="margin: 0; font-size: 14px; color: #1d4ed8;">
            <strong style="font-size: 16px;">${totalCases}</strong> case${
              totalCases === 1 ? '' : 's'
            } recorded this week.
          </p>
        </div>

        <h2 style="font-size: 16px; font-weight: 600; color: #111827; margin: 12px 0 4px;">Cases by Facilitator</h2>
        ${renderTable('Facilitator', byFacilitator)}

        <h2 style="font-size: 16px; font-weight: 600; color: #111827; margin: 16px 0 4px;">Cases by Location / Center</h2>
        ${renderTable('Location Center', byLocation)}

        <h2 style="font-size: 16px; font-weight: 600; color: #111827; margin: 16px 0 4px;">Cases by Confidence Level</h2>
        ${renderTable('Confidence Level', byConfidence)}

        ${
          aiCommentary
            ? `
        <h2 style="font-size: 16px; font-weight: 600; color: #111827; margin: 16px 0 8px;">Project Manager Commentary (AI-Assisted)</h2>
        <div style="margin: 4px 0; font-size: 13px; padding: 10px 12px; border-radius: 8px; background-color: #eff6ff; border: 1px solid #bfdbfe; color: #1f2937; white-space: pre-line;">
          ${aiCommentary}
        </div>
        <p style="margin-top: 6px; font-size: 11px; color: #9ca3af;">
          Note: This commentary is generated with AI assistance based on the weekly metrics.
        </p>
        `
            : ''
        }

        <p style="margin-top: 20px; font-size: 11px; color: #9ca3af;">
          Generated by: Yes Foundation Field Reporting Dashboard
        </p>
      </div>
    </body>
  </html>
  `;
}


