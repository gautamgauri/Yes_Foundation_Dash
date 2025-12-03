// Lightweight proxy types for server-side email templates.
// We duplicate just what we need from the frontend CaseRecordFormDataWithBase64Image
// to avoid importing from the React side.

export type CaseRecordFormDataWithBase64Image = {
  facilitatorName: string;
  dateOfInterview: string;
  locationCenter: string;
  beneficiaryName: string;
  age: number;
  occupation: string;
  contactNumber?: string;
  sochLowHighRelevance: boolean;
  sochQuote: string;
  samajhSpecificRights: string[];
  samajhExplanation: string;
  samajhFacilitatorRating: string;
  samvaadActions: string[];
  samvaadStory: string;
  facilitatorNote: string;
  confidenceLevel: string;
  photoEvidence: string | null;
};



