import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Check } from 'lucide-react';
import { useT } from '../i18n/useT';

export default function ValueProp() {
  const navigate = useNavigate();
  const t = useT();

  const CHECKS = [t('noCibil'), t('fourMinPayout'), t('autoRepay')];

  return (
    <div className="max-w-[390px] mx-auto bg-[#0A0E13] min-h-screen relative">
      {/* Green hero header */}
      <div className="bg-gradient-to-b from-[#1D9E75] to-[#167A5B] px-4 pt-10 pb-10 rounded-b-[2rem]">
        <p className="text-white/70 text-sm font-medium mb-4">KaamKredit</p>
        <p className="text-white text-6xl font-bold">₹3,000</p>
        <p className="text-white/70 text-sm mt-1">{t('emergencyAmount')}</p>
      </div>

      {/* Dark card overlapping header */}
      <div className="mx-4 -mt-6 bg-[#141B27] rounded-2xl shadow-lg border border-[#2A3544] p-4 mb-3">
        <p className="text-white text-base font-semibold mb-4">
          {t('emergencyTagline')}
        </p>

        {CHECKS.map((text, i) => (
          <div key={i} className="flex items-start gap-3 mb-3 last:mb-0">
            <Check className="w-5 h-5 text-[#1D9E75] mt-0.5 flex-shrink-0" />
            <span className="text-sm text-gray-400">{text}</span>
          </div>
        ))}
      </div>

      {/* CTA */}
      <div className="px-4">
        <button
          onClick={() => navigate('/upi')}
          className="w-full py-3 px-4 rounded-xl bg-[#1D9E75] text-white text-sm font-medium active:scale-[0.98] transition-transform duration-100 cursor-pointer shadow-lg shadow-[#1D9E75]/20"
        >
          {t('letsStart')}
        </button>
      </div>

      {/* Footer */}
      <p className="text-xs text-gray-600 text-center mt-4 pb-8">
        {t('rbiNote')}
      </p>
    </div>
  );
}
