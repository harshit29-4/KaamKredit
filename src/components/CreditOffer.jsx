import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useUser } from '../context/UserContext';
import { useT } from '../i18n/useT';
import { TrendingUp, AlertCircle, XCircle } from 'lucide-react';

export default function CreditOffer() {
  const { creditOffer, setCreditOffer } = useUser();
  const navigate = useNavigate();
  const t = useT();

  if (!creditOffer) { navigate('/'); return null; }

  const { decision } = creditOffer;

  // ── APPROVED ──
  if (decision === 'APPROVED') {
    const tierLabel = creditOffer?.tierLabel ?? '';
    const offerAmount = creditOffer?.offerAmount ?? 0;
    const interest = creditOffer?.interest ?? 0;
    const tenureDays = creditOffer?.tenureDays ?? 0;
    const annualRate = creditOffer?.annualRate ?? 0;
    const nextTierLimit = creditOffer?.nextTierLimit;

    const tierBadgeStyles = tierLabel === 'Gold' ? 'bg-yellow-500/20 text-yellow-400'
      : tierLabel === 'Silver' ? 'bg-gray-400/20 text-gray-300'
      : 'bg-orange-500/20 text-orange-400';

    return (
      <div className="max-w-[390px] mx-auto bg-[#0A0E13] min-h-screen relative">
        <div className="bg-gradient-to-b from-[#1D9E75] to-[#167A5B] px-4 pt-10 pb-10 rounded-b-[2rem]">
          <span className={`px-3 py-1 rounded-full text-xs font-semibold inline-block mb-3 ${tierBadgeStyles}`}>{tierLabel}</span>
          <p className="text-white/70 text-sm">{t('congrats')}</p>
          <p className="text-white text-base mt-1">{t('youAreEligible')}</p>
          <p className="text-white text-6xl font-bold mt-2">₹{offerAmount.toLocaleString('en-IN')}</p>
        </div>

        <div className="mx-4 -mt-5 bg-[#141B27] rounded-2xl border border-[#2A3544] p-4">
          <div className="grid grid-cols-2 gap-3 mb-4">
            <div className="text-center">
              <p className="text-lg font-semibold text-white">₹{interest}</p>
              <p className="text-xs text-gray-500">{t('totalInterest')}</p>
            </div>
            <div className="text-center">
              <p className="text-lg font-semibold text-white">{tenureDays} {t('days')}</p>
              <p className="text-xs text-gray-500">{t('repaymentWindow')}</p>
            </div>
            <div className="text-center">
              <p className="text-lg font-semibold text-white">{annualRate}%</p>
              <p className="text-xs text-gray-500">{t('annualRate')}</p>
            </div>
            <div className="text-center">
              <p className="text-lg font-semibold text-white">{t('fourMin')}</p>
              <p className="text-xs text-gray-500">{t('disbursalTime')}</p>
            </div>
          </div>

          <div className="border-t border-[#2A3544] my-4" />
          <p className="text-sm text-gray-400 leading-relaxed">{t('autoRepayNote')}</p>

          {nextTierLimit && (
            <div className="flex gap-2 items-start mt-3">
              <TrendingUp className="w-4 h-4 text-gray-500 mt-0.5 flex-shrink-0" />
              <p className="text-xs text-gray-500">
                {t('onTimeRepay', { limit: nextTierLimit?.limit?.toLocaleString('en-IN') })}
              </p>
            </div>
          )}
        </div>

        <div className="px-4 mt-4 pb-8 space-y-3">
          <button onClick={() => { setCreditOffer({ ...creditOffer, accepted: true }); navigate('/dashboard'); }}
            className="w-full py-3 px-4 rounded-xl bg-[#1D9E75] text-white text-sm font-medium active:scale-[0.98] transition-transform duration-100 cursor-pointer shadow-lg shadow-[#1D9E75]/20"
          >{t('takeLoan')}</button>
          <button onClick={() => navigate('/dashboard')}
            className="w-full py-3 px-4 rounded-xl border border-[#2A3544] text-gray-400 text-sm bg-transparent cursor-pointer hover:border-gray-500 transition-colors"
          >{t('later')}</button>
        </div>
      </div>
    );
  }

  // ── SOFT_DECLINE ──
  if (decision === 'SOFT_DECLINE') {
    const score = creditOffer?.score ?? 0;
    const gap = creditOffer?.gap ?? 0;
    const potentialOffer = creditOffer?.potentialOffer;
    const factors = creditOffer?.factorsHi || creditOffer?.factors || [];
    const recheckDays = creditOffer?.recheckDays ?? 15;
    const targetScore = 50;
    const fillPct = Math.round((score / targetScore) * 100);
    const tipEmojis = ['📅', '💪', '🔄'];

    return (
      <div className="max-w-[390px] mx-auto bg-[#0A0E13] min-h-screen relative">
        <div className="bg-amber-500/10 px-4 pt-10 pb-8 rounded-b-[2rem] border-b border-amber-500/20">
          <AlertCircle className="w-10 h-10 text-amber-400 mb-3" />
          <p className="text-white text-xl font-bold">{t('notNow')}</p>
          <p className="text-amber-400 text-sm mt-1">{t('pointsAway', { gap })}</p>
        </div>

        <div className="mx-4 mt-3 bg-[#141B27] rounded-2xl border border-[#2A3544] p-4">
          <p className="text-sm text-gray-300 font-medium mb-2">{t('yourScoreIs', { score, target: targetScore })}</p>
          <div className="h-1.5 bg-[#1C2636] rounded-full overflow-hidden mb-3">
            <div className="h-full bg-amber-400 rounded-full transition-all duration-500" style={{ width: `${Math.min(fillPct, 100)}%` }} />
          </div>
          <div className="bg-amber-400/10 text-amber-400 rounded-xl p-3 text-sm border border-amber-400/20">
            {t('couldHaveGot', { amount: potentialOffer?.amount?.toLocaleString('en-IN') ?? '—' })}
          </div>
        </div>

        <div className="px-4 mt-3 space-y-2">
          <p className="text-xs font-medium uppercase tracking-widest text-gray-500 mb-2">{t('improveTips')}</p>
          {factors.slice(0, 3).map((tip, i) => (
            <div key={i} className="bg-[#141B27] rounded-2xl p-4 border border-[#2A3544] flex gap-3 items-start">
              <span className="text-lg">{tipEmojis[i] || '💡'}</span>
              <p className="text-sm text-gray-400">{tip}</p>
            </div>
          ))}
        </div>

        <p className="text-xs text-gray-600 text-center mt-4">{t('recheckAuto', { days: recheckDays })}</p>

        <div className="px-4 mt-4 pb-8">
          <button onClick={() => navigate('/dashboard')}
            className="w-full py-3 px-4 rounded-xl bg-amber-500 text-white text-sm font-medium active:scale-[0.98] transition-transform duration-100 cursor-pointer shadow-lg shadow-amber-500/20"
          >{t('viewDashboard')}</button>
        </div>
      </div>
    );
  }

  // ── HARD_REJECT ──
  const reason = creditOffer?.reason ?? '';
  const recheckDays = creditOffer?.recheckDays ?? 30;

  const rejectMap = {
    insufficient_history: {
      text: t('rejectInsufficient'),
      tips: [
        { emoji: '📱', text: t('rejectTip1Insufficient') },
        { emoji: '📅', text: t('rejectTip2Insufficient') },
      ],
    },
    below_minimum_income: {
      text: t('rejectLowIncome'),
      tips: [
        { emoji: '💰', text: t('rejectTip1LowIncome') },
        { emoji: '📈', text: t('rejectTip2LowIncome') },
      ],
    },
    over_leveraged: {
      text: t('rejectOverLeveraged'),
      tips: [
        { emoji: '✅', text: t('rejectTip1Leveraged') },
        { emoji: '📉', text: t('rejectTip2Leveraged') },
      ],
    },
  };

  const detail = rejectMap[reason] || { text: t('defaultRejectReason'), tips: [] };

  return (
    <div className="max-w-[390px] mx-auto bg-[#0A0E13] min-h-screen relative">
      <div className="bg-[#141B27] px-4 pt-10 pb-8 rounded-b-[2rem] border-b border-[#2A3544]">
        <XCircle className="w-10 h-10 text-gray-500 mb-3" />
        <p className="text-white text-xl font-bold">{t('cantGetCredit')}</p>
        <p className="text-gray-400 text-sm mt-1">{detail.text}</p>
      </div>

      <div className="mx-4 mt-3 bg-[#141B27] rounded-2xl border border-[#2A3544] p-4">
        <p className="text-xs font-medium uppercase tracking-widest text-gray-500 mb-2">{t('whatToDo')}</p>
        {detail.tips.map((tip, i) => (
          <div key={i} className="flex gap-3 items-start mb-2 last:mb-0">
            <span className="text-lg">{tip.emoji}</span>
            <p className="text-sm text-gray-400">{tip.text}</p>
          </div>
        ))}
        <div className="bg-[#0A0E13] rounded-xl p-3 mt-3 border border-[#2A3544]">
          <p className="text-xs text-gray-500">{t('willRecheckIn', { days: recheckDays })}</p>
        </div>
      </div>

      <div className="px-4 mt-6 pb-8">
        <button onClick={() => navigate('/')}
          className="w-full py-3 px-4 rounded-xl bg-[#1C2636] text-gray-300 text-sm font-medium active:scale-[0.98] transition-transform duration-100 cursor-pointer border border-[#2A3544]"
        >{t('understood')}</button>
      </div>
    </div>
  );
}
