import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Check, X } from 'lucide-react';
import { useT } from '../i18n/useT';

export default function ConsentScreen() {
  const [showExplainer, setShowExplainer] = useState(false);
  const navigate = useNavigate();
  const t = useT();

  const SHARED = [t('monthlyPattern'), t('upiDuration')];
  const NEVER = [t('neverBank'), t('neverOtp'), t('neverDocs')];

  return (
    <div className="max-w-[390px] mx-auto bg-[#0A0E13] min-h-screen relative px-4 pt-10">
      {/* Progress */}
      <p className="text-xs text-gray-500 mb-1">{t('stepOf', { n: 2, total: 2 })}</p>
      <div className="h-1.5 bg-[#1C2636] rounded-full overflow-hidden">
        <div className="w-full h-full bg-[#1D9E75] rounded-full transition-all duration-500" />
      </div>

      {/* Heading */}
      <h1 className="mt-6 text-lg font-semibold text-white">{t('whatYouShare')}</h1>
      <p className="text-sm text-gray-500 mb-5">{t('fullySafe')}</p>

      {/* Green card */}
      <div className="bg-[#1D9E75]/10 border border-[#1D9E75]/20 rounded-2xl p-4 mb-3">
        <p className="text-xs font-semibold text-[#1D9E75] mb-3">{t('onlyShared')}</p>
        {SHARED.map((text, i) => (
          <div key={i} className="flex items-start gap-2 mb-2 last:mb-0">
            <Check className="w-4 h-4 text-[#1D9E75] mt-0.5 flex-shrink-0" />
            <span className="text-sm text-gray-300">{text}</span>
          </div>
        ))}
      </div>

      {/* Red card */}
      <div className="bg-red-500/10 border border-red-500/20 rounded-2xl p-4 mb-5">
        <p className="text-xs font-semibold text-red-400 mb-3">{t('neverAsk')}</p>
        {NEVER.map((text, i) => (
          <div key={i} className="flex items-start gap-2 mb-2 last:mb-0">
            <X className="w-4 h-4 text-red-400 mt-0.5 flex-shrink-0" />
            <span className="text-sm text-gray-300">{text}</span>
          </div>
        ))}
      </div>

      {/* Trust note */}
      <p className="text-xs text-gray-600 text-center leading-relaxed mb-6">
        {t('trustLine1')}<br />{t('trustLine2')}
      </p>

      {/* CTA */}
      <button
        onClick={() => navigate('/scanning')}
        className="w-full py-3 px-4 rounded-xl bg-[#1D9E75] text-white text-sm font-medium active:scale-[0.98] transition-transform duration-100 cursor-pointer shadow-lg shadow-[#1D9E75]/20"
      >
        {t('yesShare')}
      </button>

      {/* Explainer */}
      <p
        onClick={() => setShowExplainer((v) => !v)}
        className="text-xs text-gray-500 text-center mt-3 cursor-pointer underline min-h-[44px] flex items-center justify-center"
      >
        {t('moreInfo')}
      </p>

      {showExplainer && (
        <p className="text-xs text-gray-400 text-center px-2 leading-relaxed bg-[#141B27] rounded-2xl p-4 border border-[#2A3544] mb-4">
          {t('aaExplainer')}
        </p>
      )}
    </div>
  );
}
