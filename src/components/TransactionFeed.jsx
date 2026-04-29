import React, { useState, useMemo } from 'react';
import { isGigPayout } from '../data/merchants';
import { useT } from '../i18n/useT';

export default function TransactionFeed({ transactions }) {
  const t = useT();

  const months = useMemo(() => {
    const set = new Set((transactions ?? []).map((tx) => tx.date.slice(0, 7)));
    return [...set].sort().reverse();
  }, [transactions]);

  const [selectedMonth, setSelectedMonth] = useState(months[0] || '');

  const filtered = useMemo(() => {
    return (transactions ?? [])
      .filter((tx) => tx.date.startsWith(selectedMonth))
      .sort((a, b) => b.date.localeCompare(a.date));
  }, [transactions, selectedMonth]);

  const formatMonth = (ym) => {
    const [y, m] = ym.split('-');
    const names = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
    return `${names[parseInt(m, 10) - 1]} ${y}`;
  };

  return (
    <div className="relative pb-20">
      {/* Month selector */}
      <div className="flex gap-2 px-4 py-3 overflow-x-auto bg-[#0F1419] border-b border-[#2A3544] sticky top-[120px] z-10">
        {months.map((ym) => (
          <button key={ym} onClick={() => setSelectedMonth(ym)}
            className={`px-3 py-1.5 rounded-full text-xs whitespace-nowrap transition-colors cursor-pointer min-h-[32px] ${
              selectedMonth === ym ? 'bg-[#1D9E75] text-white shadow-lg shadow-[#1D9E75]/20' : 'bg-[#1C2636] text-gray-400 hover:bg-[#243040] border border-[#2A3544]'
            }`}
          >{formatMonth(ym)}</button>
        ))}
      </div>

      {/* Transaction list */}
      <div className="px-4 pt-2">
        {filtered.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-4xl mb-2">📭</p>
            <p className="text-sm text-gray-500">{t('noTxThisMonth')}</p>
          </div>
        ) : (
          filtered.map((tx) => {
            const isCredit = tx.direction === 'credit';
            const isGig = isCredit && isGigPayout(tx.merchantTag);
            return (
              <div key={tx.id}
                className={`flex justify-between items-center py-3 border-b border-[#1C2636] ${
                  isCredit ? 'border-l-2 border-l-[#1D9E75] pl-3' : 'pl-3'
                }`}
              >
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium text-gray-200 truncate">{tx.merchant}</p>
                  <p className="text-xs text-gray-600 mt-0.5">{tx.date}</p>
                  {isGig && (
                    <span className="inline-block bg-[#1D9E75]/15 text-[#1D9E75] text-[10px] px-2 py-0.5 rounded-full mt-1">
                      {t('incomeLabel')}
                    </span>
                  )}
                </div>
                <p className={`text-sm ml-3 flex-shrink-0 ${isCredit ? 'font-semibold text-[#1D9E75]' : 'text-gray-500'}`}>
                  {isCredit ? '+' : '-'}₹{tx.amount.toLocaleString('en-IN')}
                </p>
              </div>
            );
          })
        )}
      </div>

      {/* Sticky bottom note */}
      <div className="fixed bottom-[60px] left-0 right-0 bg-[#1D9E75]/10 border-t border-[#1D9E75]/20 py-2 text-center max-w-[390px] mx-auto z-10">
        <p className="text-xs text-[#1D9E75]">{t('incomeNote')}</p>
      </div>
    </div>
  );
}
