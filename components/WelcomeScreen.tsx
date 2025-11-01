
import React, { useState } from 'react';
import { LanguageCode } from '../types';
import { LANGUAGES } from '../constants';

interface WelcomeScreenProps {
  onStart: (language: LanguageCode) => void;
}

const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onStart }) => {
  const [selectedLang, setSelectedLang] = useState<LanguageCode>('en');

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center p-4 bg-gradient-to-br from-amber-100 via-stone-200 to-gray-300 text-center">
      <div className="bg-white/50 backdrop-blur-md rounded-2xl shadow-xl p-8 max-w-2xl w-full">
        <h1 className="text-5xl md:text-6xl font-serif font-bold text-stone-800">
          Namma Hoysala Bot
        </h1>
        <p className="text-2xl font-serif text-stone-600 mt-2">
          ನಮ್ಮ ಹೋಯ್ಸಳ ಬಾಟ್‌ಗೆ ಸುಸ್ವಾಗತ!
        </p>
        <p className="text-stone-700 mt-6 max-w-lg mx-auto">
          I’m your friendly guide to the Hoysala temples of Karnataka. Let’s explore their art, architecture, and heritage together.
        </p>

        <div className="mt-10">
          <h2 className="text-2xl font-serif font-semibold text-stone-800">
            Select Your Language
          </h2>
          <p className="text-stone-600 mt-1">
            Choose your preferred language to explore Hoysala Architecture.
          </p>
          <div className="flex flex-wrap justify-center gap-3 mt-4">
            {LANGUAGES.map((lang) => (
              <button
                key={lang.code}
                onClick={() => setSelectedLang(lang.code)}
                className={`px-4 py-2 rounded-lg border-2 transition-all duration-300 ${
                  selectedLang === lang.code
                    ? 'bg-red-700 text-white border-red-700 shadow-md'
                    : 'bg-white/70 text-stone-700 border-stone-300 hover:bg-white hover:border-red-600'
                }`}
              >
                {lang.nativeName}
              </button>
            ))}
          </div>
        </div>

        <button
          onClick={() => onStart(selectedLang)}
          className="mt-12 bg-red-700 text-white font-bold py-3 px-10 rounded-full text-lg shadow-lg hover:bg-red-800 transform hover:scale-105 transition-all duration-300"
        >
          Start Exploring
        </button>
      </div>
    </div>
  );
};

export default WelcomeScreen;
