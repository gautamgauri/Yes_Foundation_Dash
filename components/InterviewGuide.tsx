import React from 'react';
import { Language } from '../types';
import { translationData } from '../translations';

interface InterviewGuideProps {
  language: Language;
}

const InterviewGuide: React.FC<InterviewGuideProps> = ({ language }) => {
  const t = translationData[language].InterviewGuide;

  return (
    <div className="bg-white shadow-lg rounded-lg p-6 mb-8 border border-gray-200">
      <h2 className="text-2xl font-bold text-blue-700 mb-4 border-b-2 border-blue-200 pb-2">{t.title}</h2>
      <p className="text-gray-700 mb-4">
        {t.description}
      </p>

      <div className="space-y-4">
        <div className="bg-blue-50 border-l-4 border-blue-400 p-4 rounded-md">
          <h3 className="font-semibold text-blue-800 text-lg mb-1">{t.tip1Title}</h3>
          <p className="text-blue-700">
            {t.tip1Content}
          </p>
        </div>

        <div className="bg-green-50 border-l-4 border-green-400 p-4 rounded-md">
          <h3 className="font-semibold text-green-800 text-lg mb-1">{t.tip2Title}</h3>
          <p className="text-green-700">
            {t.tip2Content}
            <ul className="list-disc list-inside mt-1 ml-4">
              <li><strong>RTI:</strong> {t.tip2Bullet1}</li>
              <li><strong>Police Interactions:</strong> {t.tip2Bullet2}</li>
              <li><strong>Gender Discussions:</strong> {t.tip2Bullet3}</li>
              <li><strong>Helping Others:</strong> {t.tip2Bullet4}</li>
            </ul>
          </p>
        </div>

        <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded-md">
          <h3 className="font-semibold text-yellow-800 text-lg mb-1">{t.tip3Title}</h3>
          <p className="text-yellow-700">
            {t.tip3Content}
          </p>
        </div>

        <div className="bg-purple-50 border-l-4 border-purple-400 p-4 rounded-md">
          <h3 className="font-semibold text-purple-800 text-lg mb-1">{t.tip4Title}</h3>
          <p className="text-purple-700">
            {t.tip4Content}
          </p>
        </div>
      </div>
    </div>
  );
};

export default InterviewGuide;