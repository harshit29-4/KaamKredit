import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldCheck } from 'lucide-react';
import { useUser } from '../context/UserContext';
import { useT } from '../i18n/useT';
import { RAJU, MEENA, VIKRAM } from '../data/mockUsers';

const SUFFIXES = ['@ybl', '@paytm', '@oksbi'];
const PERSONAS = [RAJU, MEENA, VIKRAM];

export default function UpiEntry() {
  const [upiId, setUpiId] = useState('');
  const [error, setError] = useState(false);
  const { setActivePersona, setTransactions } = useUser();
  const navigate = useNavigate();
  const t = useT();

  const handleSuffix = (suffix) => {
    setUpiId((prev) => prev.split('@')[0] + suffix);
    setError(false);
  };

  const handleSubmit = () => {
    const trimmed = upiId.trim().toLowerCase();
    const match = PERSONAS.find((p) => p.upiId.toLowerCase() === trimmed);
    if (match) {
      setActivePersona(match);
      setTransactions(match.transactions);
      navigate('/consent');
    } else {
      setError(true);
    }
  };

  return (
    <div className="max-w-[390px] mx-auto bg-[#0A0E13] min-h-screen relative px-4 pt-10">
      {/* Progress */}
      <p className="text-xs text-gray-500 mb-1">{t('stepOf', { n: 1, total: 2 })}</p>
      <div className="h-1.5 bg-[#1C2636] rounded-full overflow-hidden">
        <div className="w-1/2 h-full bg-[#1D9E75] rounded-full transition-all duration-500" />
      </div>

      {/* Heading */}
      <h1 className="mt-8 text-lg font-semibold text-white">{t('enterUpi')}</h1>
      <p className="text-sm text-gray-500 mb-6">{t('onlyIncome')}</p>

      {/* Input */}
      <input
        type="text"
        value={upiId}
        onChange={(e) => { setUpiId(e.target.value); setError(false); }}
        placeholder="raju@ybl"
        className="w-full px-4 py-3 rounded-xl border border-[#2A3544] bg-[#141B27] text-white text-sm placeholder-gray-600 focus:border-[#1D9E75] focus:ring-1 focus:ring-[#1D9E75] outline-none transition-colors min-h-[44px]"
      />

      {/* Format pills */}
      <div className="flex gap-2 mt-2">
        {SUFFIXES.map((suffix) => (
          <button key={suffix} onClick={() => handleSuffix(suffix)}
            className="text-xs bg-[#1C2636] text-gray-400 px-3 py-1.5 rounded-lg cursor-pointer hover:bg-[#243040] transition-colors min-h-[32px] border border-[#2A3544]"
          >{suffix}</button>
        ))}
      </div>

      <p className="text-xs text-gray-600 mt-2">{t('upiHelper')}</p>

      {error && <p className="text-xs text-red-400 mt-2">{t('upiNotFound')}</p>}

      {/* Reassurance */}
      <div className="mt-6 space-y-3">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-[#1D9E75] flex-shrink-0" />
          <span className="text-xs text-gray-500">{t('noPassword')}</span>
        </div>
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-[#1D9E75] flex-shrink-0" />
          <span className="text-xs text-gray-500">{t('onlyIncomeTx')}</span>
        </div>
      </div>

      {/* CTA */}
      <button
        onClick={handleSubmit}
        disabled={upiId.trim() === ''}
        className={`mt-8 w-full py-3 px-4 rounded-xl text-sm font-medium transition-transform duration-100 cursor-pointer ${
          upiId.trim() === ''
            ? 'bg-[#1D9E75] text-white opacity-30 cursor-not-allowed'
            : 'bg-[#1D9E75] text-white active:scale-[0.98] shadow-lg shadow-[#1D9E75]/20'
        }`}
      >
        {t('proceed')}
      </button>
    </div>
  );
}
