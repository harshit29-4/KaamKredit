import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUser } from '../context/UserContext';

const LANGUAGES = [
  { key: 'hindi', label: 'हिंदी', enabled: true },
  { key: 'english', label: 'English', enabled: true },
  { key: 'tamil', label: 'தமிழ்', enabled: false },
  { key: 'telugu', label: 'తెలుగు', enabled: false },
  { key: 'kannada', label: 'ಕನ್ನಡ', enabled: false },
  { key: 'marathi', label: 'मराठी', enabled: false },
];

export default function LanguageSelector() {
  const [selected, setSelected] = useState('hindi');
  const { setLanguage } = useUser();
  const navigate = useNavigate();

  const isHindi = selected === 'hindi';

  const handleContinue = () => {
    setLanguage(selected);
    navigate('/value');
  };

  return (
    <div className="max-w-[390px] mx-auto bg-[#0A0E13] min-h-screen relative flex flex-col justify-center items-center px-4 py-12">

      {/* Single dynamic heading */}
      <p className="text-sm font-medium tracking-wide text-gray-400 mb-8 text-center transition-all duration-300">
        {isHindi ? 'अपनी भाषा चुनें' : 'Choose your language'}
      </p>

      <div className="grid grid-cols-2 gap-3 w-full">
        {LANGUAGES.map((lang) => {
          const isActive = selected === lang.key;
          const isDisabled = !lang.enabled;

          return (
            <button
              key={lang.key}
              onClick={() => { if (lang.enabled) setSelected(lang.key); }}
              disabled={isDisabled}
              className={`
                relative py-3 rounded-2xl border font-medium text-sm w-full
                transition-all duration-200 min-h-[44px] overflow-hidden
                ${isActive
                  ? 'bg-[#1D9E75] border-[#1D9E75] text-white shadow-lg shadow-[#1D9E75]/25 scale-[1.02]'
                  : isDisabled
                    ? 'bg-[#0F1419] border-[#1C2636] text-gray-600 cursor-not-allowed opacity-50'
                    : 'bg-[#141B27] border-[#2A3544] text-gray-300 cursor-pointer hover:border-[#1D9E75]/40 hover:shadow-lg hover:shadow-[#1D9E75]/10 hover:scale-[1.02] hover:bg-gradient-to-br hover:from-[#141B27] hover:to-[#1D9E75]/10 active:scale-[0.98]'
                }
              `}
            >
              {/* Gradient shimmer on hover for enabled buttons */}
              {!isDisabled && !isActive && (
                <span className="absolute inset-0 opacity-0 hover:opacity-100 transition-opacity duration-300 bg-gradient-to-r from-transparent via-[#1D9E75]/5 to-transparent pointer-events-none" />
              )}
              {/* Lock icon for disabled */}
              {isDisabled && (
                <span className="absolute top-1.5 right-2 text-[9px] text-gray-700">🔒</span>
              )}
              <span className="relative z-10">{lang.label}</span>
            </button>
          );
        })}
      </div>

      {/* Dynamic "coming soon" text */}
      <p className="text-xs text-gray-600 text-center mt-3 transition-all duration-300">
        {isHindi ? '6 और भाषाएँ जल्द आ रही हैं' : 'More languages coming soon'}
      </p>

      <button
        onClick={handleContinue}
        className="mt-8 w-full py-3 px-4 rounded-xl bg-[#1D9E75] text-white text-sm font-medium active:scale-[0.98] transition-transform duration-100 cursor-pointer shadow-lg shadow-[#1D9E75]/20"
      >
        {isHindi ? 'आगे बढ़ें →' : 'Continue →'}
      </button>
    </div>
  );
}
