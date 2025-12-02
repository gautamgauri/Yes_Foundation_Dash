

export enum Page {
  HOME = 'home',
  RESOURCES = 'resources',
}

export enum Language {
  ENGLISH = 'en',
  HINDI = 'hi',
}

export enum Occupation {
  STUDENT = 'Student',
  DAILY_WAGE = 'Daily Wage',
  HOMEMAKER = 'Homemaker',
  OTHER = 'Other',
}

export enum PahalMetricSamajh {
  ARTICLE_15 = 'Article 15 (Discrimination)',
  ARTICLE_19 = 'Article 19 (Speech)',
  RTI = 'RTI',
  FIR_PROCESS = 'FIR Process',
  FUNDAMENTAL_DUTIES = 'Fundamental Duties',
}

export enum FacilitatorRating {
  FULLY_UNDERSTOOD = 'Fully Understood',
  PARTIALLY_UNDERSTOOD = 'Partially Understood',
  CONFUSED = 'Confused',
}

export enum PahalMetricSamvaad {
  DISCUSSED_FAMILY = 'Discussed with family',
  HELPED_FRIEND = 'Helped a friend',
  CONFRONTED_AUTHORITY = 'Confronted an authority',
  NO_ACTION = 'No action yet',
}

export enum ConfidenceScale {
  ONE = 1,
  TWO = 2,
  THREE = 3,
  FOUR = 4,
  FIVE = 5,
}

export interface CaseRecordFormData {
  // Section 1: Facilitator & Location
  facilitatorName: string;
  dateOfInterview: string; // YYYY-MM-DD format
  locationCenter: string;

  // Section 2: Beneficiary Profile
  beneficiaryName: string;
  age: number | '';
  occupation: Occupation | '';
  contactNumber: string; // Optional

  // Section 3: The Interview (PAHAL Framework)
  sochLowHighRelevance: boolean;
  sochQuote: string;

  samajhSpecificRights: PahalMetricSamajh[];
  samajhExplanation: string;
  samajhFacilitatorRating: FacilitatorRating | '';

  samvaadActions: PahalMetricSamvaad[];
  samvaadStory: string;

  // Section 4: Evidence & Facilitator Observation
  facilitatorNote: string;
  confidenceLevel: ConfidenceScale | '';
  photoEvidence: File | null; // File object for upload
}

export interface CaseRecordFormDataWithBase64Image extends Omit<CaseRecordFormData, 'photoEvidence'> {
  photoEvidence: string | null; // Base64 encoded string for API submission
}