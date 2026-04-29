import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUser } from '../context/UserContext';
import { useT } from '../i18n/useT';
import { computeIncomeScore } from '../engine/scorer';
import { generateCreditOffer } from '../engine/credit';

export default function ScanningScreen() {
  const [activeStep, setActiveStep] = useState(0);
  const { transactions, setIncomeScore, setCreditOffer } = useUser();
  const navigate = useNavigate();
  const timersRef = useRef([]);
  const t = useT();

  const STEPS = [t('scanStep1'), t('scanStep2'), t('scanStep3'), t('scanStep4')];

  useEffect(() => {
    const t1 = setTimeout(() => setActiveStep(1), 800);
    const t2 = setTimeout(() => setActiveStep(2), 1600);
    const t3 = setTimeout(() => setActiveStep(3), 2400);
    const t4 = setTimeout(() => setActiveStep(4), 3200);
    const t5 = setTimeout(() => {
      try {
        const score = computeIncomeScore(transactions);
        const offer = generateCreditOffer(score);
        setIncomeScore(score);
        setCreditOffer(offer);
        navigate('/score');
      } catch (e) {
        console.error('Scoring error:', e);
        window.dispatchEvent(new CustomEvent('kk-toast', {
          detail: { message: t('scanError'), type: 'error' },
        }));
        setTimeout(() => navigate('/upi'), 1000);
      }
    }, 4000);

    timersRef.current = [t1, t2, t3, t4, t5];
    return () => timersRef.current.forEach(clearTimeout);
  }, []);

  const getState = (index) => {
    if (index < activeStep) return 'done';
    if (index === activeStep) return 'active';
    return 'pending';
  };

  return (
    <div className="max-w-[390px] mx-auto bg-[#0A0E13] min-h-screen relative flex flex-col items-center justify-center px-4">
      <div className="w-16 h-16 rounded-full border-4 border-[#1C2636] border-t-[#1D9E75] animate-spin mb-8" />

      <p className="text-base font-medium text-white text-center mb-1">{t('scanTitle')}</p>
      <p className="text-sm text-gray-500 text-center mb-8">{t('scanSub')}</p>

      <div className="w-full max-w-[280px]">
        {STEPS.map((text, i) => {
          const state = getState(i);
          return (
            <div key={i} className="flex items-center gap-3 mb-4">
              <div className={`w-2.5 h-2.5 rounded-full flex-shrink-0 transition-colors duration-300 ${
                state === 'done' ? 'bg-[#1D9E75]'
                  : state === 'active' ? 'bg-[#1D9E75] animate-pulse shadow-lg shadow-[#1D9E75]/40'
                  : 'bg-[#2A3544]'
              }`} />
              <span className={`text-sm transition-colors duration-300 ${
                state === 'done' ? 'text-[#1D9E75]'
                  : state === 'active' ? 'text-white font-medium'
                  : 'text-gray-600'
              }`}>{text}</span>
            </div>
          );
        })}
      </div>

      <p className="text-xs text-gray-600 text-center mt-8">{t('dataSecure')}</p>
    </div>
  );
}
