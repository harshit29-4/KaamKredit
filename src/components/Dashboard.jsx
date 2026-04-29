import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Bell } from 'lucide-react';
import { useUser } from '../context/UserContext';
import { useT, useLang } from '../i18n/useT';
import { generateRepaymentSchedule } from '../engine/repayment';
import { generateNudges } from '../engine/nudge';
import { fireToast } from './Toast';
import TransactionFeed from './TransactionFeed';
import NudgePanel from './NudgePanel';

const DELTAS = { 'raju-001': 3, 'meena-002': 0, 'vikram-003': 7 };

export default function Dashboard() {
  const { activePersona, incomeScore, creditOffer, transactions } = useUser();
  const navigate = useNavigate();
  const t = useT();
  const { pickText } = useLang();
  const [activeTab, setActiveTab] = useState('dashboard');

  // Empty state
  if (!incomeScore || !transactions || transactions.length === 0) {
    return (
      <div className="max-w-[390px] mx-auto bg-[#0A0E13] min-h-screen relative flex items-center justify-center px-4 pb-24">
        <div className="bg-[#141B27] rounded-2xl p-4 w-full text-center border border-[#2A3544]">
          <p className="text-4xl mb-3">📊</p>
          <p className="text-base font-semibold text-white mb-1">{t('noDataTitle')}</p>
          <p className="text-sm text-gray-500">{t('noDataSub')}</p>
        </div>
      </div>
    );
  }

  const repaymentData = creditOffer?.decision === 'APPROVED' && creditOffer?.accepted
    ? generateRepaymentSchedule(creditOffer) : null;
  const nudges = generateNudges(incomeScore, creditOffer, repaymentData, [], 5);

  const { score, monthlyAvg, consistency } = incomeScore;
  const delta = DELTAS[activePersona?.id] ?? 0;
  const scoreColor = score >= 75 ? 'text-[#1D9E75]' : score >= 50 ? 'text-amber-400' : 'text-red-400';
  const barColor = score >= 75 ? 'bg-[#1D9E75]' : score >= 50 ? 'bg-amber-400' : 'bg-red-400';

  const TABS = [
    { key: 'dashboard', label: t('tabDashboard') },
    { key: 'transactions', label: t('tabTransactions') },
    { key: 'nudges', label: t('tabNudges') },
  ];

  return (
    <div className="max-w-[390px] mx-auto bg-[#0A0E13] min-h-screen relative pb-24">

      {/* Header */}
      <div className="sticky top-0 z-20 bg-gradient-to-b from-[#1D9E75] to-[#167A5B] px-4 pt-10 pb-4">
        <div className="flex justify-between items-start">
          <div>
            <p className="text-white text-sm font-semibold">KaamKredit</p>
            <p className="text-white/70 text-xs mt-0.5">{t('namaste', { name: activePersona?.name ?? 'User' })}</p>
          </div>
          <div className="relative">
            <Bell className="text-white/80 w-5 h-5" />
            {nudges?.[0]?.priority === 'critical' && (
              <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-[#1D9E75]" />
            )}
          </div>
        </div>
      </div>

      {/* Tab Bar */}
      <div className="sticky top-[76px] z-20 bg-[#0F1419] border-b border-[#2A3544] flex">
        {TABS.map((tab) => (
          <button key={tab.key} onClick={() => setActiveTab(tab.key)}
            className={`flex-1 py-3 text-sm text-center cursor-pointer transition-colors min-h-[44px] ${
              activeTab === tab.key ? 'text-[#1D9E75] border-b-2 border-[#1D9E75] font-medium' : 'text-gray-500'
            }`}
          >{tab.label}</button>
        ))}
      </div>

      {/* Dashboard Tab */}
      {activeTab === 'dashboard' && (
        <div className="px-4 pt-4 space-y-3 pb-4">
          {/* Score card */}
          <div className="bg-[#141B27] rounded-2xl border border-[#2A3544] p-4">
            <div className="flex items-center">
              <span className={`text-4xl font-bold ${scoreColor}`}>{score}</span>
              {delta > 0 ? (
                <span className="ml-2 text-xs px-2 py-0.5 rounded-full font-medium bg-[#1D9E75]/15 text-[#1D9E75]">
                  {t('thisMonth', { n: delta })}
                </span>
              ) : (
                <span className="ml-2 text-xs px-2 py-0.5 rounded-full font-medium bg-[#1C2636] text-gray-500">
                  {t('noChange')}
                </span>
              )}
            </div>
            <div className="mt-2 mb-3 h-1.5 bg-[#1C2636] rounded-full overflow-hidden">
              <div className={`h-full rounded-full transition-all duration-500 ${barColor}`} style={{ width: `${score}%` }} />
            </div>
            <div className="grid grid-cols-2 gap-2">
              {[
                { val: `₹${(monthlyAvg / 1000).toFixed(1)}K`, label: t('avgMonthly') },
                { val: `${consistency}%`, label: t('consistency') },
                { val: `₹${creditOffer?.offerAmount?.toLocaleString('en-IN') ?? '—'}`, label: t('creditLimit') },
                { val: t('streakDays', { n: 5 }), label: t('earningStreak') },
              ].map((s, i) => (
                <div key={i} className="bg-[#0F1419] rounded-xl p-3 text-center border border-[#1C2636]">
                  <p className="text-sm font-semibold text-white">{s.val}</p>
                  <p className="text-[10px] text-gray-500 mt-0.5">{s.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Loan status */}
          <div className="bg-[#141B27] rounded-2xl border border-[#2A3544] p-4">
            {repaymentData ? (
              <>
                <p className="text-xs font-medium uppercase tracking-widest text-gray-500 mb-2">{t('activeLoan')}</p>
                <div className="flex justify-between text-sm text-gray-400 mb-2">
                  <span>{t('paid', { amount: repaymentData.summary.totalPaid.toLocaleString('en-IN') })}</span>
                  <span>{t('remaining', { amount: repaymentData.summary.totalRemaining.toLocaleString('en-IN') })}</span>
                </div>
                <div className="h-1.5 bg-[#1C2636] rounded-full overflow-hidden">
                  <div className="h-full bg-[#1D9E75] rounded-full transition-all duration-500" style={{ width: `${repaymentData.summary.percentPaid}%` }} />
                </div>
                {repaymentData.summary?.nextDue && (
                  <p className="text-xs text-gray-600 mt-1">AutoPay: {repaymentData.summary.nextDue.dueDate}</p>
                )}
              </>
            ) : (
              <>
                <p className="text-xs font-medium uppercase tracking-widest text-gray-500 mb-2">{t('availableCredit')}</p>
                <p className="text-2xl font-bold text-white">₹{creditOffer?.offerAmount?.toLocaleString('en-IN') ?? '—'}</p>
                <p className="text-xs text-gray-500">{t('noActiveLoan')}</p>
              </>
            )}
          </div>

          {/* Action card */}
          {repaymentData?.summary?.isOverdue ? (
            <div className="bg-amber-500/10 rounded-2xl p-4 border border-amber-500/20">
              <p className="font-medium text-amber-400">{t('overdue', { amount: repaymentData.summary.totalRemaining.toLocaleString('en-IN') })}</p>
              <p className="text-xs text-amber-500/70 mt-1">{t('payNowWarning')}</p>
              <button onClick={() => fireToast(t('featureComingSoon'), 'info')}
                className="bg-amber-500 text-white px-4 py-2 rounded-xl text-sm mt-3 active:scale-[0.98] transition-transform duration-100 cursor-pointer min-h-[44px] shadow-lg shadow-amber-500/20"
              >{t('payNow')}</button>
            </div>
          ) : creditOffer?.decision === 'APPROVED' && !creditOffer?.accepted ? (
            <div className="bg-[#1D9E75]/10 rounded-2xl p-4 border border-[#1D9E75]/20">
              <p className="font-medium text-[#1D9E75]">{t('available', { amount: creditOffer?.offerAmount?.toLocaleString('en-IN') })}</p>
              <p className="text-xs text-[#1D9E75]/70 mt-1">{t('takeNow')}</p>
              <button onClick={() => navigate('/offer')}
                className="bg-[#1D9E75] text-white px-4 py-2 rounded-xl text-sm mt-3 active:scale-[0.98] transition-transform duration-100 cursor-pointer min-h-[44px] shadow-lg shadow-[#1D9E75]/20"
              >{t('getLoan')}</button>
            </div>
          ) : creditOffer?.decision === 'SOFT_DECLINE' ? (
            <div className="bg-purple-500/10 rounded-2xl p-4 border border-purple-500/20">
              <p className="font-medium text-purple-400">{t('pointsNeeded', { gap: creditOffer?.gap ?? 0 })}</p>
              {nudges?.[0] && <p className="text-xs text-purple-400/70 mt-1">{pickText(nudges[0])}</p>}
              <button onClick={() => navigate('/score')}
                className="bg-purple-500 text-white px-4 py-2 rounded-xl text-sm mt-3 active:scale-[0.98] transition-transform duration-100 cursor-pointer min-h-[44px] shadow-lg shadow-purple-500/20"
              >{t('viewScore')}</button>
            </div>
          ) : (
            <div className="bg-[#1D9E75]/10 rounded-2xl p-4 border border-[#1D9E75]/20">
              <p className="font-medium text-[#1D9E75]">{t('scoreGrowing')}</p>
              <p className="text-xs text-[#1D9E75]/70 mt-1">{t('payOnTime')}</p>
            </div>
          )}

          {incomeScore.insights?.[0] && (
            <p className="text-xs text-gray-600 text-center mt-1">
              {pickText(incomeScore.insights[0])}
            </p>
          )}
        </div>
      )}

      {activeTab === 'transactions' && <TransactionFeed transactions={transactions} />}
      {activeTab === 'nudges' && <NudgePanel incomeScore={incomeScore} nudges={nudges} repaymentData={repaymentData} />}
    </div>
  );
}
