import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUser } from '../context/UserContext';
import { useT, useLang } from '../i18n/useT';

export default function ScoreReveal() {
  const { incomeScore } = useUser();
  const navigate = useNavigate();
  const t = useT();
  const { pickText } = useLang();
  const [displayScore, setDisplayScore] = useState(0);
  const [barReady, setBarReady] = useState(false);

  if (!incomeScore) { navigate('/'); return null; }

  const targetScore = incomeScore.score;

  useEffect(() => {
    if (targetScore <= 0) return;
    const step = Math.ceil(targetScore / 50);
    const interval = setInterval(() => {
      setDisplayScore((prev) => {
        const next = prev + step;
        if (next >= targetScore) { clearInterval(interval); return targetScore; }
        return next;
      });
    }, 30);
    return () => clearInterval(interval);
  }, [targetScore]);

  useEffect(() => {
    if (displayScore >= targetScore && targetScore > 0) {
      const timer = setTimeout(() => setBarReady(true), 100);
      return () => clearTimeout(timer);
    }
  }, [displayScore, targetScore]);

  const scoreColor = targetScore >= 75 ? 'text-[#1D9E75]' : targetScore >= 50 ? 'text-amber-400' : 'text-red-400';
  const barColor = targetScore >= 75 ? 'bg-[#1D9E75]' : targetScore >= 50 ? 'bg-amber-400' : 'bg-red-400';

  const badge = targetScore >= 75
    ? { text: t('scoreBadgeGood'), bg: 'bg-[#1D9E75]/15', color: 'text-[#1D9E75]' }
    : targetScore >= 50
    ? { text: t('scoreBadgeOk'), bg: 'bg-amber-400/15', color: 'text-amber-400' }
    : { text: t('scoreBadgeLow'), bg: 'bg-red-400/15', color: 'text-red-400' };

  return (
    <div className="max-w-[390px] mx-auto bg-[#0A0E13] min-h-screen relative px-4 pt-10">
      <p className="text-xs font-medium uppercase tracking-widest text-gray-500 mb-3 text-center">
        {t('yourScore')}
      </p>

      <p className={`text-8xl font-bold text-center transition-colors ${scoreColor}`}>{displayScore}</p>
      <p className="text-2xl text-gray-600 text-center mt-1 mb-3">/100</p>

      <div className="h-1.5 bg-[#1C2636] rounded-full overflow-hidden w-full mb-2">
        <div className={`h-full rounded-full transition-all duration-700 ${barColor}`} style={{ width: barReady ? `${targetScore}%` : '0%' }} />
      </div>

      <div className="text-center mb-8">
        <span className={`inline-block px-4 py-1 rounded-full text-xs font-medium ${badge.bg} ${badge.color}`}>{badge.text}</span>
      </div>

      <div className="grid grid-cols-2 gap-3 mb-3">
        <div className="bg-[#141B27] rounded-2xl p-4 border border-[#2A3544] text-center">
          <p className="text-xl font-semibold text-white">₹{(incomeScore.monthlyAvg / 1000).toFixed(1)}K</p>
          <p className="text-xs text-gray-500 mt-1">{t('avgMonthly')}</p>
        </div>
        <div className="bg-[#141B27] rounded-2xl p-4 border border-[#2A3544] text-center">
          <p className="text-xl font-semibold text-white">{incomeScore.consistency}%</p>
          <p className="text-xs text-gray-500 mt-1">{t('consistency')}</p>
        </div>
        <div className="bg-[#141B27] rounded-2xl p-4 border border-[#2A3544] text-center">
          <p className="text-xl font-semibold text-white">{incomeScore.months} {t('history')}</p>
          <p className="text-xs text-gray-500 mt-1">{t('history')}</p>
        </div>
        <div className="bg-[#141B27] rounded-2xl p-4 border border-[#2A3544] text-center">
          <p className="text-xl font-semibold text-white">{Math.round(incomeScore.breakdown?.payoutScore ?? 0)}%</p>
          <p className="text-xs text-gray-500 mt-1">{t('gigPayouts')}</p>
        </div>
      </div>

      {incomeScore.insights?.length > 0 && (
        <div className="bg-[#141B27] rounded-2xl p-4 border border-[#2A3544] mb-3">
          <p className="text-sm text-gray-400 leading-relaxed">
            {pickText(incomeScore.insights[0])}
          </p>
        </div>
      )}

      <button onClick={() => navigate('/offer')}
        className="w-full py-3 px-4 rounded-xl bg-[#1D9E75] text-white text-sm font-medium active:scale-[0.98] transition-transform duration-100 cursor-pointer mb-6 shadow-lg shadow-[#1D9E75]/20"
      >{t('seeOffer')}</button>
    </div>
  );
}
