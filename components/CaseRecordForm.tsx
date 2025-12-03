

import React, { useState } from 'react';
import {
  CaseRecordFormData,
  CaseRecordFormDataWithBase64Image,
  Language,
  Occupation,
  PahalMetricSamajh,
  FacilitatorRating,
  PahalMetricSamvaad,
  ConfidenceScale,
} from '../types';
import { translationData } from '../translations';
import { fileToBase64 } from '../utils/api'; // Import the utility function

interface CaseRecordFormProps {
  language: Language;
  onSubmit: (data: CaseRecordFormDataWithBase64Image) => Promise<void>;
}

const CaseRecordForm: React.FC<CaseRecordFormProps> = ({ language, onSubmit }) => {
  const t = translationData[language].CaseRecordForm;
  const commonInputClasses = "mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm";
  const errorInputClasses = "border-red-500 focus:ring-red-500 focus:border-red-500";
  const MAX_FILE_SIZE_MB = 5;
  const MAX_FILE_SIZE_BYTES = MAX_FILE_SIZE_MB * 1024 * 1024;

  const [formData, setFormData] = useState<CaseRecordFormData>({
    facilitatorName: '',
    dateOfInterview: '',
    locationCenter: '',
    beneficiaryName: '',
    age: '',
    occupation: '',
    contactNumber: '',
    sochLowHighRelevance: false,
    sochQuote: '',
    samajhSpecificRights: [],
    samajhExplanation: '',
    samajhFacilitatorRating: '',
    samvaadActions: [],
    samvaadStory: '',
    facilitatorNote: '',
    confidenceLevel: '',
    photoEvidence: null,
  });

  const [errors, setErrors] = useState<Partial<Record<keyof CaseRecordFormData, string>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionStatus, setSubmissionStatus] = useState<'success' | 'error' | null>(null);

  // Static list of facilitators for the dropdown
  const facilitatorNames = ['Amit Sharma', 'Priya Singh', 'Rahul Verma', 'Sneha Gupta', 'Vijay Kumar'];

  const validateField = (name: keyof CaseRecordFormData, value: any): string | undefined => {
    switch (name) {
      case 'facilitatorName':
      case 'dateOfInterview':
      case 'locationCenter':
      case 'beneficiaryName':
      case 'occupation':
      case 'sochQuote':
      case 'samajhExplanation':
      case 'samajhFacilitatorRating':
      case 'samvaadStory':
      case 'facilitatorNote':
      case 'confidenceLevel':
        if (!value || (Array.isArray(value) && value.length === 0)) return t.requiredField;
        break;
      case 'age':
        if (value === '' || isNaN(value) || value < 1 || value > 120) return t.invalidAge;
        break;
      case 'photoEvidence':
        if (!value) return t.requiredField;
        if (value && !['image/jpeg', 'image/png', 'image/gif'].includes(value.type)) {
          return t.fileTypeError;
        }
        if (value && value.size > MAX_FILE_SIZE_BYTES) {
            return t.photoEvidenceSizeLimit;
        }
        break;
      default:
        break;
    }
    return undefined;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type, checked } = e.target as HTMLInputElement;
    setFormData((prev) => {
      let newValue: any;
      if (type === 'checkbox') {
        newValue = checked;
      } else if (type === 'number') {
        newValue = value === '' ? '' : Number(value);
      } else {
        newValue = value;
      }
      return { ...prev, [name]: newValue };
    });
    setErrors((prev) => ({ ...prev, [name]: undefined })); // Clear error on change
  };

  const handleMultiCheckboxChange = (name: keyof CaseRecordFormData, value: string) => {
    setFormData((prev) => {
      const currentArray = (prev[name] as string[]) || [];
      const newArray = currentArray.includes(value)
        ? currentArray.filter((item) => item !== value)
        : [...currentArray, value];
      return { ...prev, [name]: newArray };
    });
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files ? e.target.files[0] : null;
    setFormData((prev) => ({ ...prev, photoEvidence: file }));
    setErrors((prev) => ({ ...prev, photoEvidence: undefined }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmissionStatus(null);
    const newErrors: Partial<Record<keyof CaseRecordFormData, string>> = {};
    let hasError = false;

    // Validate all fields
    // Skip 'contactNumber' as it's optional
    const fieldsToValidate: (keyof CaseRecordFormData)[] = Object.keys(formData).filter(key => key !== 'contactNumber') as (keyof CaseRecordFormData)[];

    for (const key of fieldsToValidate) {
      const error = validateField(key, formData[key]);
      if (error) {
        newErrors[key] = error;
        hasError = true;
      }
    }
    setErrors(newErrors);

    if (hasError) {
      console.error('Form has validation errors:', newErrors);
      return;
    }

    setIsSubmitting(true);
    let base64Photo: string | null = null;

    try {
      if (formData.photoEvidence) {
        base64Photo = await fileToBase64(formData.photoEvidence);
      }

      const dataToSubmit: CaseRecordFormDataWithBase64Image = {
        ...formData,
        age: Number(formData.age), // Ensure age is number type
        photoEvidence: base64Photo,
      };

      await onSubmit(dataToSubmit); // Call the onSubmit prop from App.tsx
      setSubmissionStatus('success');
      // Clear form after successful submission
      setFormData({
        facilitatorName: '',
        dateOfInterview: '',
        locationCenter: '',
        beneficiaryName: '',
        age: '',
        occupation: '',
        contactNumber: '',
        sochLowHighRelevance: false,
        sochQuote: '',
        samajhSpecificRights: [],
        samajhExplanation: '',
        samajhFacilitatorRating: '',
        samvaadActions: [],
        samvaadStory: '',
        facilitatorNote: '',
        confidenceLevel: '',
        photoEvidence: null,
      });
      // Clear file input visually
      const fileInput = document.getElementById('photoEvidence') as HTMLInputElement;
      if (fileInput) fileInput.value = '';

    } catch (err) {
      console.error('Submission error:', err);
      setSubmissionStatus('error');
    } finally {
      setIsSubmitting(false);
      // Optional: scroll to top or show a toast notification for status
      setTimeout(() => setSubmissionStatus(null), 5000); // Clear status message after 5 seconds
    }
  };

  return (
    <div className="bg-white shadow-lg rounded-lg p-4 sm:p-6 lg:p-8 mb-8 border border-gray-200 animate-fade-in">
      <h2 className="text-3xl font-bold text-blue-700 mb-6 text-center border-b-2 border-blue-200 pb-3">
        {t.formTitle}
      </h2>

      {submissionStatus === 'success' && (
        <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded relative mb-4" role="alert">
          <strong className="font-bold">{translationData[language].App.submissionSuccess}</strong>
        </div>
      )}
      {submissionStatus === 'error' && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative mb-4" role="alert">
          <strong className="font-bold">{translationData[language].App.submissionError}</strong>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Section 1: Facilitator & Location */}
        <fieldset className="border border-gray-300 p-4 rounded-md shadow-sm">
          <legend className="text-xl font-semibold text-gray-800 px-2 -ml-1">
            {t.section1Title}
          </legend>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
            <div>
              <label htmlFor="facilitatorName" className="block text-sm font-medium text-gray-700">
                {t.facilitatorNameLabel} <span className="text-red-500">*</span>
              </label>
              <select
                id="facilitatorName"
                name="facilitatorName"
                value={formData.facilitatorName}
                onChange={handleChange}
                className={`${commonInputClasses} ${errors.facilitatorName ? errorInputClasses : ''}`}
                aria-required="true"
              >
                <option value="" disabled>{t.facilitatorNamePlaceholder}</option>
                {facilitatorNames.map((name) => (
                  <option key={name} value={name}>{name}</option>
                ))}
              </select>
              {errors.facilitatorName && <p className="mt-1 text-sm text-red-500">{errors.facilitatorName}</p>}
            </div>
            <div>
              <label htmlFor="dateOfInterview" className="block text-sm font-medium text-gray-700">
                {t.dateOfInterviewLabel} <span className="text-red-500">*</span>
              </label>
              <input
                type="date"
                id="dateOfInterview"
                name="dateOfInterview"
                value={formData.dateOfInterview}
                onChange={handleChange}
                className={`${commonInputClasses} ${errors.dateOfInterview ? errorInputClasses : ''}`}
                aria-required="true"
              />
              {errors.dateOfInterview && <p className="mt-1 text-sm text-red-500">{errors.dateOfInterview}</p>}
            </div>
            <div className="md:col-span-2">
              <label htmlFor="locationCenter" className="block text-sm font-medium text-gray-700">
                {t.locationCenterLabel} <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                id="locationCenter"
                name="locationCenter"
                value={formData.locationCenter}
                onChange={handleChange}
                placeholder={t.locationCenterPlaceholder}
                className={`${commonInputClasses} ${errors.locationCenter ? errorInputClasses : ''}`}
                aria-required="true"
              />
              {errors.locationCenter && <p className="mt-1 text-sm text-red-500">{errors.locationCenter}</p>}
            </div>
          </div>
        </fieldset>

        {/* Section 2: Beneficiary Profile */}
        <fieldset className="border border-gray-300 p-4 rounded-md shadow-sm">
          <legend className="text-xl font-semibold text-gray-800 px-2 -ml-1">
            {t.section2Title}
          </legend>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
            <div>
              <label htmlFor="beneficiaryName" className="block text-sm font-medium text-gray-700">
                {t.beneficiaryNameLabel} <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                id="beneficiaryName"
                name="beneficiaryName"
                value={formData.beneficiaryName}
                onChange={handleChange}
                placeholder={t.beneficiaryNamePlaceholder}
                className={`${commonInputClasses} ${errors.beneficiaryName ? errorInputClasses : ''}`}
                aria-required="true"
              />
              {errors.beneficiaryName && <p className="mt-1 text-sm text-red-500">{errors.beneficiaryName}</p>}
            </div>
            <div>
              <label htmlFor="age" className="block text-sm font-medium text-gray-700">
                {t.ageLabel} <span className="text-red-500">*</span>
              </label>
              <input
                type="number"
                id="age"
                name="age"
                value={formData.age}
                onChange={handleChange}
                placeholder={t.agePlaceholder}
                min="1"
                max="120"
                className={`${commonInputClasses} ${errors.age ? errorInputClasses : ''}`}
                aria-required="true"
              />
              {errors.age && <p className="mt-1 text-sm text-red-500">{errors.age}</p>}
            </div>
            <div>
              <label htmlFor="occupation" className="block text-sm font-medium text-gray-700">
                {t.occupationLabel} <span className="text-red-500">*</span>
              </label>
              <select
                id="occupation"
                name="occupation"
                value={formData.occupation}
                onChange={handleChange}
                className={`${commonInputClasses} ${errors.occupation ? errorInputClasses : ''}`}
                aria-required="true"
              >
                <option value="" disabled>{t.occupationPlaceholder}</option>
                <option value={Occupation.STUDENT}>{t.occupationStudent}</option>
                <option value={Occupation.DAILY_WAGE}>{t.occupationDailyWage}</option>
                <option value={Occupation.HOMEMAKER}>{t.occupationHomemaker}</option>
                <option value={Occupation.OTHER}>{t.occupationOther}</option>
              </select>
              {errors.occupation && <p className="mt-1 text-sm text-red-500">{errors.occupation}</p>}
            </div>
            <div>
              <label htmlFor="contactNumber" className="block text-sm font-medium text-gray-700">
                {t.contactNumberLabel}
              </label>
              <input
                type="tel"
                id="contactNumber"
                name="contactNumber"
                value={formData.contactNumber}
                onChange={handleChange}
                placeholder={t.contactNumberPlaceholder}
                className={commonInputClasses}
              />
            </div>
          </div>
        </fieldset>

        {/* Section 3: The Interview (PAHAL Framework) */}
        <fieldset className="border border-gray-300 p-4 rounded-md shadow-sm">
          <legend className="text-xl font-semibold text-gray-800 px-2 -ml-1">
            {t.section3Title}
          </legend>
          <p className="text-sm italic text-gray-600 mb-4 bg-blue-50 p-3 rounded-md border-l-4 border-blue-400">
            {t.pahalInstruction}
          </p>

          {/* Metric: SOCH */}
          <div className="mb-6 pb-4 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-blue-700 mb-2">{t.sochMetricTitle}</h3>
            <p className="text-sm text-gray-600 mb-2 font-medium">{t.sochFacilitatorPrompt}</p>
            <div className="flex items-center mb-4">
              <input
                type="checkbox"
                id="sochLowHighRelevance"
                name="sochLowHighRelevance"
                checked={formData.sochLowHighRelevance}
                onChange={handleChange}
                className="h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                aria-checked={formData.sochLowHighRelevance}
              />
              <label htmlFor="sochLowHighRelevance" className="ml-2 block text-sm text-gray-900">
                {t.sochDataFieldLabel}
              </label>
            </div>
            <div>
              <label htmlFor="sochQuote" className="block text-sm font-medium text-gray-700">
                {t.sochQuoteFieldLabel} <span className="text-red-500">*</span>
              </label>
              <textarea
                id="sochQuote"
                name="sochQuote"
                rows={3}
                value={formData.sochQuote}
                onChange={handleChange}
                placeholder={t.sochQuotePlaceholder}
                className={`${commonInputClasses} ${errors.sochQuote ? errorInputClasses : ''}`}
                aria-required="true"
              ></textarea>
              {errors.sochQuote && <p className="mt-1 text-sm text-red-500">{errors.sochQuote}</p>}
            </div>
          </div>

          {/* Metric: SAMAJH */}
          <div className="mb-6 pb-4 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-blue-700 mb-2">{t.samajhMetricTitle}</h3>
            <p className="text-sm text-gray-600 mb-2 font-medium">{t.samajhFacilitatorPrompt}</p>
            <div role="group" aria-labelledby="samajh-rights-label">
              <p id="samajh-rights-label" className="block text-sm font-medium text-gray-700 mb-2">
                {t.samajhDataFieldLabel} <span className="text-red-500">*</span>
              </p>
              {Object.values(PahalMetricSamajh).map((right) => (
                <div key={right} className="flex items-center mb-1">
                  <input
                    type="checkbox"
                    id={`samajh-${right}`}
                    name="samajhSpecificRights"
                    value={right}
                    checked={formData.samajhSpecificRights.includes(right)}
                    onChange={() => handleMultiCheckboxChange('samajhSpecificRights', right)}
                    className="h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                    aria-checked={formData.samajhSpecificRights.includes(right)}
                  />
                  <label htmlFor={`samajh-${right}`} className="ml-2 block text-sm text-gray-900">
                    {translationData[language].CaseRecordForm[`samajh${right.replace(/[^a-zA-Z0-9]/g, '')}` as keyof typeof t] || right}
                  </label>
                </div>
              ))}
              {errors.samajhSpecificRights && <p className="mt-1 text-sm text-red-500">{errors.samajhSpecificRights}</p>}
            </div>
            <div className="mt-4">
              <label htmlFor="samajhExplanation" className="block text-sm font-medium text-gray-700">
                {t.samajhTestQuestionLabel} <span className="text-red-500">*</span>
              </label>
              <textarea
                id="samajhExplanation"
                name="samajhExplanation"
                rows={3}
                value={formData.samajhExplanation}
                onChange={handleChange}
                placeholder={t.samajhTestQuestionPlaceholder}
                className={`${commonInputClasses} ${errors.samajhExplanation ? errorInputClasses : ''}`}
                aria-required="true"
              ></textarea>
              {errors.samajhExplanation && <p className="mt-1 text-sm text-red-500">{errors.samajhExplanation}</p>}
            </div>
            <div className="mt-4" role="group" aria-labelledby="samajh-rating-label">
              <p id="samajh-rating-label" className="block text-sm font-medium text-gray-700">
                {t.samajhFacilitatorRatingLabel} <span className="text-red-500">*</span>
              </p>
              <div className="mt-2 flex flex-wrap gap-x-4 gap-y-2">
                {Object.values(FacilitatorRating).map((rating) => (
                  <div key={rating} className="flex items-center">
                    <input
                      type="radio"
                      id={`rating-${rating}`}
                      name="samajhFacilitatorRating"
                      value={rating}
                      checked={formData.samajhFacilitatorRating === rating}
                      onChange={handleChange}
                      className="h-4 w-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                      aria-checked={formData.samajhFacilitatorRating === rating}
                    />
                    <label htmlFor={`rating-${rating}`} className="ml-2 block text-sm text-gray-900">
                      {translationData[language].CaseRecordForm[`samajh${rating.replace(/[^a-zA-Z0-9]/g, '')}` as keyof typeof t] || rating}
                    </label>
                  </div>
                ))}
              </div>
              {errors.samajhFacilitatorRating && <p className="mt-1 text-sm text-red-500">{errors.samajhFacilitatorRating}</p>}
            </div>
          </div>

          {/* Metric: SAMVAAD & SAMAVESH */}
          <div className="pb-4">
            <h3 className="text-lg font-semibold text-blue-700 mb-2">{t.samvaadMetricTitle}</h3>
            <p className="text-sm text-gray-600 mb-2 font-medium">{t.samvaadFacilitatorPrompt}</p>
            <div role="group" aria-labelledby="samvaad-actions-label">
              <p id="samvaad-actions-label" className="block text-sm font-medium text-gray-700 mb-2">
                {t.samvaadSelectionLabel} <span className="text-red-500">*</span>
              </p>
              {Object.values(PahalMetricSamvaad).map((action) => (
                <div key={action} className="flex items-center mb-1">
                  <input
                    type="checkbox"
                    id={`action-${action}`}
                    name="samvaadActions"
                    value={action}
                    checked={formData.samvaadActions.includes(action)}
                    onChange={() => handleMultiCheckboxChange('samvaadActions', action)}
                    className="h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                    aria-checked={formData.samvaadActions.includes(action)}
                  />
                  <label htmlFor={`action-${action}`} className="ml-2 block text-sm text-gray-900">
                    {translationData[language].CaseRecordForm[`samvaad${action.replace(/[^a-zA-Z0-9]/g, '')}` as keyof typeof t] || action}
                  </label>
                </div>
              ))}
              {errors.samvaadActions && <p className="mt-1 text-sm text-red-500">{errors.samvaadActions}</p>}
            </div>
            <div className="mt-4">
              <label htmlFor="samvaadStory" className="block text-sm font-medium text-gray-700">
                {t.samvaadStoryLabel} <span className="text-red-500">*</span>
              </label>
              <textarea
                id="samvaadStory"
                name="samvaadStory"
                rows={5}
                value={formData.samvaadStory}
                onChange={handleChange}
                placeholder={t.samvaadStoryPlaceholder}
                className={`${commonInputClasses} ${errors.samvaadStory ? errorInputClasses : ''}`}
                aria-required="true"
              ></textarea>
              {errors.samvaadStory && <p className="mt-1 text-sm text-red-500">{errors.samvaadStory}</p>}
            </div>
          </div>
        </fieldset>

        {/* Section 4: Evidence & Facilitator Observation */}
        <fieldset className="border border-gray-300 p-4 rounded-md shadow-sm">
          <legend className="text-xl font-semibold text-gray-800 px-2 -ml-1">
            {t.section4Title}
          </legend>
          <div className="mt-4">
            <label htmlFor="facilitatorNote" className="block text-sm font-medium text-gray-700">
              {t.facilitatorNoteLabel} <span className="text-red-500">*</span>
            </label>
            <textarea
              id="facilitatorNote"
              name="facilitatorNote"
              rows={4}
              value={formData.facilitatorNote}
              onChange={handleChange}
              placeholder={t.facilitatorNotePlaceholder}
              className={`${commonInputClasses} ${errors.facilitatorNote ? errorInputClasses : ''}`}
              aria-required="true"
            ></textarea>
            {errors.facilitatorNote && <p className="mt-1 text-sm text-red-500">{errors.facilitatorNote}</p>}
          </div>
          <div className="mt-4" role="group" aria-labelledby="confidence-level-label">
            <p id="confidence-level-label" className="block text-sm font-medium text-gray-700">
              {t.confidenceLevelLabel} <span className="text-red-500">*</span>
            </p>
            <div className="mt-2 flex flex-wrap gap-x-4 gap-y-2">
              {Object.values(ConfidenceScale).map((level) => (
                <div key={level} className="flex items-center">
                  <input
                    type="radio"
                    id={`confidence-${level}`}
                    name="confidenceLevel"
                    value={level}
                    checked={formData.confidenceLevel === level}
                    onChange={handleChange}
                    className="h-4 w-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                    aria-checked={formData.confidenceLevel === level}
                  />
                  <label htmlFor={`confidence-${level}`} className="ml-2 block text-sm text-gray-900">
                    {translationData[language].CaseRecordForm[`confidenceLevel${level}` as keyof typeof t] || level}
                  </label>
                </div>
              ))}
            </div>
            {errors.confidenceLevel && <p className="mt-1 text-sm text-red-500">{errors.confidenceLevel}</p>}
          </div>
          <div className="mt-4">
            <label htmlFor="photoEvidence" className="block text-sm font-medium text-gray-700">
              {t.photoEvidenceLabel} <span className="text-red-500">*</span>
            </label>
            <input
              type="file"
              id="photoEvidence"
              name="photoEvidence"
              accept="image/jpeg, image/png, image/gif"
              onChange={handleFileChange}
              className={`${commonInputClasses.replace('px-3 py-2', 'p-2')} ${errors.photoEvidence ? errorInputClasses : ''}`}
              aria-required="true"
            />
            <p className="mt-1 text-xs text-gray-500">{t.photoEvidenceInstruction}</p>
            {errors.photoEvidence && <p className="mt-1 text-sm text-red-500">{errors.photoEvidence}</p>}
          </div>
        </fieldset>

        <div className="text-center mt-8">
          <button
            type="submit"
            className="inline-flex items-center px-8 py-4 bg-blue-600 text-white text-xl font-bold rounded-full shadow-lg hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-300 transition-all duration-300 ease-in-out transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <>
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                {t.submitting}
              </>
            ) : (
              t.submitButton
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default CaseRecordForm;