import React from 'react';
import { Page, Language } from '../types';
import { translationData } from '../translations';

interface NavbarProps {
  currentPage: Page;
  onPageChange: (page: Page) => void;
  language: Language;
  onLanguageChange: (lang: Language) => void;
}

const Navbar: React.FC<NavbarProps> = ({ currentPage, onPageChange, language, onLanguageChange }) => {
  const commonClasses = "px-4 py-2 text-sm font-medium transition-colors duration-200 ease-in-out cursor-pointer";
  const activeClasses = "text-white bg-blue-600 rounded-md";
  const inactiveClasses = "text-gray-700 hover:bg-blue-100 hover:text-blue-700";

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center">
            <span className="text-xl font-bold text-blue-800">{translationData[language].Navbar.yesFoundation}</span>
          </div>
          <div className="flex space-x-2">
            <button
              onClick={() => onPageChange(Page.HOME)}
              className={`${commonClasses} ${currentPage === Page.HOME ? activeClasses : inactiveClasses}`}
            >
              {translationData[language].Navbar.dashboard}
            </button>
            <button
              onClick={() => onPageChange(Page.RESOURCES)}
              className={`${commonClasses} ${currentPage === Page.RESOURCES ? activeClasses : inactiveClasses}`}
            >
              {translationData[language].Navbar.resources}
            </button>
            <button
              onClick={() => onLanguageChange(Language.ENGLISH)}
              className={`${commonClasses} ${language === Language.ENGLISH ? activeClasses : inactiveClasses}`}
            >
              {translationData[language].Navbar.english}
            </button>
            <button
              onClick={() => onLanguageChange(Language.HINDI)}
              className={`${commonClasses} ${language === Language.HINDI ? activeClasses : inactiveClasses}`}
            >
              {translationData[language].Navbar.hindi}
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;