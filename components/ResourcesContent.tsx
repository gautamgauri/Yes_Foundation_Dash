import React from 'react';
import { Language } from '../types';
import { translationData } from '../translations';

interface ResourcesContentProps {
  language: Language;
}

const ResourcesContent: React.FC<ResourcesContentProps> = ({ language }) => {
  const t = translationData[language].ResourcesContent;

  return (
    <div className="container mx-auto p-4 sm:p-6 lg:p-8">
      <div className="bg-white shadow-lg rounded-lg p-6 mb-8 border border-gray-200">
        <h2 className="text-3xl font-bold text-blue-700 mb-6 border-b-2 border-blue-200 pb-3">{t.title}</h2>
        <p className="text-gray-700 mb-6 leading-relaxed">
          {t.description}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-5 hover:shadow-md transition-shadow duration-200">
            <h3 className="text-xl font-semibold text-blue-800 mb-3">{t.preambleTitle}</h3>
            <p className="text-gray-600 mb-4">
              {t.preambleDescription}
            </p>
            <a
              href="https://www.google.com/url?sa=t&rct=j&q=&esrc=s&source=web&cd=&cad=rja&uact=8&ved=2ahUKEwj4n9X-76SGAxUnfmoFHTy8D5sQFnoECA8QAQ&url=https%3A%2F%2Flegislative.gov.in%2Fsites%2Fdefault%2Ffiles%2FA5_Preamble.pdf&usg=AOvVaw2vQhPq7eP0_J6-sJ4T-eG4&opi=89978757"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors"
              aria-label={t.preambleButton}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5l2 2h2a2 2 0 012 2v8a2 2 0 01-2 2z" />
              </svg>
              {t.preambleButton}
            </a>
          </div>

          <div className="bg-green-50 border border-green-200 rounded-lg p-5 hover:shadow-md transition-shadow duration-200">
            <h3 className="text-xl font-semibold text-green-800 mb-3">{t.pahalTitle}</h3>
            <p className="text-gray-600 mb-4">
              {t.pahalDescription}
            </p>
            <a
              href="https://www.afaqs.com/news/industry/yes-foundation-launches-youth-for-change-campaign-in-partnership-with-twitter"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-4 py-2 bg-green-600 text-white text-sm font-medium rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 transition-colors"
              aria-label={t.pahalButton}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5l2 2h2a2 2 0 012 2v8a2 2 0 01-2 2z" />
              </svg>
              {t.pahalButton}
            </a>
          </div>

          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-5 hover:shadow-md transition-shadow duration-200">
            <h3 className="text-xl font-semibold text-yellow-800 mb-3">{t.rightsTitle}</h3>
            <p className="text-gray-600 mb-4">
              {t.rightsDescription}
            </p>
            <a
              href="https://www.un.org/ruleoflaw/files/FactSheet15eng.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-4 py-2 bg-yellow-600 text-white text-sm font-medium rounded-md hover:bg-yellow-700 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:ring-offset-2 transition-colors"
              aria-label={t.rightsButton}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5l2 2h2a2 2 0 012 2v8a2 2 0 01-2 2z" />
              </svg>
              {t.rightsButton}
            </a>
          </div>

          <div className="bg-purple-50 border border-purple-200 rounded-lg p-5 hover:shadow-md transition-shadow duration-200">
            <h3 className="text-xl font-semibold text-purple-800 mb-3">{t.glossaryTitle}</h3>
            <p className="text-gray-600 mb-4">
              {t.glossaryDescription}
            </p>
            <a
              href="https://www.law.cornell.edu/wex/glossary"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-4 py-2 bg-purple-600 text-white text-sm font-medium rounded-md hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 transition-colors"
              aria-label={t.glossaryButton}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5l2 2h2a2 2 0 012 2v8a2 2 0 01-2 2z" />
              </svg>
              {t.glossaryButton}
            </a>
          </div>
        </div>

        <p className="text-gray-500 text-sm mt-8">
          {t.note}
        </p>
      </div>
    </div>
  );
};

export default ResourcesContent;