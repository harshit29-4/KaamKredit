import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useUser } from '../context/UserContext';
import { useT } from '../i18n/useT';
import { RAJU, MEENA, VIKRAM } from '../data/mockUsers';
import { computeIncomeScore } from '../engine/scorer';
import { generateCreditOffer } from '../engine/credit';
import { fireToast } from './Toast';

const PERSONAS = [
  { data: RAJU, label: 'Raju' },
  { data: MEENA, label: 'Meena' },
  { data: VIKRAM, label: 'Vikram' },
];
const VISIBLE_PATHS = ['/score', '/offer', '/dashboard'];

export default function DemoSwitcher() {
  const location = useLocation();
  const navigate = useNavigate();
  const { activePersona, setActivePersona, setTransactions, setIncomeScore, setCreditOffer } = useUser();
  const t = useT();

  if (!VISIBLE_PATHS.includes(location.pathname)) return null;

  const handleSwitch = (persona) => {
    const score = computeIncomeScore(persona.data.transactions);
    const offer = generateCreditOffer(score);
    setActivePersona(persona.data);
    setTransactions(persona.data.transactions);
    setIncomeScore(score);
    setCreditOffer(offer);
    navigate('/dashboard');
    fireToast(t('switchedTo', { name: persona.data.name }));
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-[#0F1419]/95 backdrop-blur-md border-t border-[#2A3544] max-w-[390px] mx-auto px-4 py-3 flex items-center justify-between">
      <span className="text-xs text-gray-600">Demo:</span>
      <div className="flex gap-2">
        {PERSONAS.map((p) => {
          const isActive = activePersona?.id === p.data.id;
          return (
            <button key={p.data.id} onClick={() => handleSwitch(p)}
              className={`text-xs px-3 py-1.5 rounded-lg transition-all duration-200 cursor-pointer min-h-[44px] flex items-center ${
                isActive ? 'bg-[#1D9E75] text-white shadow-lg shadow-[#1D9E75]/20' : 'bg-[#1C2636] text-gray-400 hover:bg-[#243040] border border-[#2A3544]'
              }`}
            >{p.label}</button>
          );
        })}
      </div>
    </div>
  );
}
