

import React, { useState, useRef, useEffect } from 'react';
import Navbar from './components/Navbar';
import InterviewGuide from './components/InterviewGuide';
import ResourcesContent from './components/ResourcesContent';
import CaseRecordForm from './components/CaseRecordForm';
import { Page, Language, CaseRecordFormDataWithBase64Image } from './types';
import { translationData } from './translations';
import { submitCaseRecord } from './utils/api'; // Import the conceptual API function

function App() {
  const [currentPage, setCurrentPage] = useState<Page>(Page.HOME);
  const [showForm, setShowForm] = useState<boolean>(false);
  const [language, setLanguage] = useState<Language>(Language.ENGLISH); // Default language
  const formRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Update document title and html lang attribute based on language
    document.title = translationData[language].App.title;
    document.documentElement.lang = language;
  }, [language]);

  const handlePageChange = (page: Page) => {
    setCurrentPage(page);
    // Reset form visibility when changing pages
    setShowForm(false);
  };

  const handleLanguageChange = (lang: Language) => {
    setLanguage(lang);
  };

  const handleAddNewCaseStudy = () => {
    setShowForm(true);
    // Scroll to the form after it becomes visible
    setTimeout(() => {
      formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100); // Small delay to ensure form is rendered before scrolling
  };

  const handleCaseRecordSubmit = async (data: CaseRecordFormDataWithBase64Image) => {
    try {
      await submitCaseRecord(data); // Call the conceptual API function
      // The form itself will handle clearing and showing success status
    } catch (error) {
      console.error("Error submitting case record from App:", error);
      // The form itself will handle showing error status
      throw error; // Re-throw to allow CaseRecordForm to catch and display its own error
    }
  };

  const t = translationData[language].App;

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navbar
        currentPage={currentPage}
        onPageChange={handlePageChange}
        language={language}
        onLanguageChange={handleLanguageChange}
      />

      <main className="flex-grow">
        {currentPage === Page.HOME && (
          <div className="container mx-auto p-4 sm:p-6 lg:p-8">
            <h1 className="text-4xl font-extrabold text-blue-800 text-center mt-8 mb-10">
              {t.title}
            </h1>

            <div className="text-center mb-12">
              <p className="text-lg text-gray-700 max-w-2xl mx-auto mb-6">
                {t.welcomeMessage}
              </p>
              <button
                onClick={handleAddNewCaseStudy}
                className="inline-flex items-center px-8 py-4 bg-blue-600 text-white text-xl font-bold rounded-full shadow-lg hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-300 transition-all duration-300 ease-in-out transform hover:scale-105"
                aria-label={t.addCaseStudyButton}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                {t.addCaseStudyButton}
              </button>
            </div>

            {showForm && (
              <div ref={formRef} className="animate-fade-in">
                <p className="text-lg text-gray-700 max-w-2xl mx-auto mb-6 text-center">
                  {t.formInstruction}
                </p>
                <CaseRecordForm language={language} onSubmit={handleCaseRecordSubmit} />
              </div>
            )}

            <InterviewGuide language={language} />
          </div>
        )}

        {currentPage === Page.RESOURCES && <ResourcesContent language={language} />}
      </main>

      <footer className="bg-gray-800 text-white text-center p-4 mt-8">
        <p className="text-sm">{t.footerText.replace('{year}', new Date().getFullYear().toString())}</p>
      </footer>
    </div>
  );
}

export default App;