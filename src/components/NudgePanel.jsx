import React from 'react';
import { useUser } from '../context/UserContext';
import { useT, useLang } from '../i18n/useT';
import { fireToast } from './Toast';

const DAY_LABELS = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
const STREAK_PATTERNS = {
  'raju-001': [1, 1, 1, 0, 1, 1, 0],
  'meena-002': [1, 0, 1, 0, 1, 0, 0],
  'vikram-003': [1, 1, 1, 1, 1, 1, 1],
};
const BREAKDOWN_KEYS = [
  { key: 'varianceScore', labelKey: 'bdConsistency', weight: 0.35, maxWeight: 35 },
  { key: 'payoutScore', labelKey: 'bdGigPayouts', weight: 0.25, maxWeight: 25 },
  { key: 'recencyScore', labelKey: 'bdRecency', weight: 0.25, maxWeight: 25 },
  { key: 'expenseScore', labelKey: 'bdExpenseRatio', weight: 0.10, maxWeight: 10 },
  { key: 'repaymentScore', labelKey: 'bdRepayment', weight: 0.05, maxWeight: 5 },
];

export default function NudgePanel({ incomeScore, nudges }) {
  const { activePersona } = useUser();
  const t = useT();
  const { pickText } = useLang();
  const pattern = STREAK_PATTERNS[activePersona?.id] || [0,0,0,0,0,0,0];
  const streakCount = pattern.filter(d => d === 1).length;
  const breakdown = incomeScore?.breakdown || {};

  const PS = {
    critical: { bg: 'bg-red-500/15', text: 'text-red-400', label: t('priorityUrgent') },
    high: { bg: 'bg-amber-400/15', text: 'text-amber-400', label: t('priorityImportant') },
    medium: { bg: 'bg-[#1C2636]', text: 'text-gray-500', label: '' },
    low: { bg: 'bg-[#1C2636]', text: 'text-gray-500', label: '' },
  };

  return (
    <div className="relative pb-20">
      <div className="px-4 pt-4">
        <p className="text-xs font-medium uppercase tracking-widest text-gray-500 mb-3">{t('earningStreakLabel')}</p>
        <div className="flex gap-2 mb-2">
          {DAY_LABELS.map((label, i) => {
            const isOn = pattern[i] === 1;
            const isToday = i === 6;
            let cls;
            if (isToday) cls = 'w-9 h-9 rounded-full bg-amber-400 text-black text-xs flex items-center justify-center font-medium shadow-lg shadow-amber-400/30';
            else if (isOn) cls = 'w-9 h-9 rounded-full bg-[#1D9E75] text-white text-xs flex items-center justify-center font-medium shadow-lg shadow-[#1D9E75]/30';
            else cls = 'w-9 h-9 rounded-full bg-[#1C2636] text-gray-600 text-xs flex items-center justify-center border border-[#2A3544]';
            return <div key={i} className={cls}>{label}</div>;
          })}
        </div>
        <p className="text-xs text-gray-500">{t('daysThisWeek', { n: streakCount })}</p>
      </div>

      <div className="px-4 mt-4 space-y-3">
        <p className="text-xs font-medium uppercase tracking-widest text-gray-500 mb-2">{t('forYou')}</p>
        {(nudges ?? []).slice(0, 4).map((nudge, i) => {
          const pStyle = PS[nudge?.priority] || PS.low;
          return (
            <div key={i} className="bg-[#141B27] rounded-2xl border border-[#2A3544] p-4">
              <div className="flex items-center gap-2">
                <span className="text-2xl">{nudge?.icon ?? '💡'}</span>
                {pStyle.label && <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${pStyle.bg} ${pStyle.text}`}>{pStyle.label}</span>}
              </div>
              <p className="text-sm text-gray-300 mt-2">{pickText(nudge)}</p>
              {nudge?.type === 'good_day_save' && (
                <button onClick={() => fireToast(t('savingsComingSoon'))}
                  className="bg-[#1D9E75] text-white text-xs px-4 py-2 rounded-xl mt-3 active:scale-[0.98] cursor-pointer min-h-[36px] shadow-lg shadow-[#1D9E75]/20"
                >{t('save', { amount: nudge?.saveAmount ?? 0 })}</button>
              )}
              {nudge?.type === 'coaching' && nudge?.factors && (
                <div className="mt-2 space-y-1">{nudge.factors.map((f, j) => <p key={j} className="text-xs text-gray-500">• {f}</p>)}</div>
              )}
            </div>
          );
        })}
        {(!nudges || nudges.length === 0) && (
          <div className="bg-[#141B27] rounded-2xl border border-[#2A3544] p-4 text-center">
            <p className="text-4xl mb-2">✨</p>
            <p className="text-sm text-gray-500">{t('noNudges')}</p>
          </div>
        )}
      </div>

      <div className="px-4 mt-4 pb-4">
        <p className="text-xs font-medium uppercase tracking-widest text-gray-500 mb-2">{t('scoreBreakdown')}</p>
        <div className="bg-[#141B27] rounded-2xl border border-[#2A3544] p-4 space-y-3">
          {BREAKDOWN_KEYS.map((item) => {
            const raw = breakdown?.[item.key] ?? 0;
            const w = Math.round(raw * item.weight);
            const pct = Math.round((w / item.maxWeight) * 100);
            return (
              <div key={item.key}>
                <div className="flex justify-between items-center mb-1">
                  <span className="text-sm text-gray-400">{t(item.labelKey)}</span>
                  <span className="text-xs text-gray-600">{w}/{item.maxWeight}</span>
                </div>
                <div className="h-1.5 bg-[#1C2636] rounded-full overflow-hidden">
                  <div className="h-full bg-[#1D9E75] rounded-full transition-all duration-500" style={{ width: `${Math.min(pct, 100)}%` }} />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
