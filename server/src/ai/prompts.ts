import type { CaseRecordFormDataWithBase64Image } from '../typesProxy.js';
import type { WeeklySummaryMetrics } from '../email/templates.js';

export function getCaseStudyPrompt(
  data: CaseRecordFormDataWithBase64Image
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

  return `
You are a Project Manager for the Pehal Project of the Yeh Ek Soch Foundation, Uttar Pradesh.
Use the following case data to brief senior management.

Facilitator: ${facilitatorName || '—'}
Date of interview: ${dateOfInterview || '—'}
Location / center: ${locationCenter || '—'}

Beneficiary:
- Name: ${beneficiaryName || '—'}
- Age: ${age ?? '—'}
- Occupation: ${occupation || '—'}
- Contact: ${contactNumber || '—'}

PAHAL – SOCH:
- High relevance flagged: ${sochLowHighRelevance ? 'Yes' : 'No / Not marked'}
- Quote: ${sochQuote || '—'}

PAHAL – SAMAJH:
- Specific rights understood: ${(samajhSpecificRights || []).join(', ') || '—'}
- Explanation: ${samajhExplanation || '—'}
- Facilitator rating: ${samajhFacilitatorRating || '—'}

PAHAL – SAMVAAD & SAMAVESH:
- Actions / follow-up: ${(samvaadActions || []).join(', ') || '—'}
- Story: ${samvaadStory || '—'}

Facilitator observation:
- Note: ${facilitatorNote || '—'}
- Confidence level: ${confidenceLevel || '—'}

TASK:
Write a concise, formal summary (around 150–200 words) for senior management that:
1) Explains the key situation and context of this beneficiary,
2) Highlights the most important changes, risks, or opportunities,
3) Recommends 2–3 specific, practical follow-up actions for the programme team.
Avoid repeating every field; synthesise the information into insights.
Use clear paragraphs and professional tone.
`.trim();
}

export function getWeeklySummaryPrompt(summary: WeeklySummaryMetrics): string {
  const { startDate, endDate, totalCases, byFacilitator, byLocation, byConfidence } =
    summary;

  const formatMap = (title: string, data: Record<string, number>): string => {
    const entries = Object.entries(data);
    if (!entries.length) return `${title}: none reported.`;
    return `${title}:\n${entries
      .map(([k, v]) => `- ${k || 'Unknown'}: ${v}`)
      .join('\n')}`;
  };

  return `
You are a Project Manager for the Pehal Project of the Yeh Ek Soch Foundation, Uttar Pradesh.
Use the following weekly metrics to brief senior management.

Reporting period: ${startDate} to ${endDate}
Total cases recorded: ${totalCases}

${formatMap('Cases by facilitator', byFacilitator)}

${formatMap('Cases by location / center', byLocation)}

${formatMap('Cases by confidence level', byConfidence)}

TASK:
Write a concise, formal executive summary (around 150–250 words) for senior management that:
1) Highlights key trends and patterns from the week,
2) Points out any risks, gaps, or emerging themes,
3) Recommends 3–5 specific, actionable next steps for the programme team (e.g. follow-up visits, training focus, escalation).
Focus on insights, not raw numbers.
Use clear paragraphs, bullet points only where helpful, and a professional tone.
`.trim();
}



