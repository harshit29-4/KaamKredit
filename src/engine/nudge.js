// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// FILE 6: src/engine/nudge.js
// Behavioral nudge engine
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

const PRIORITY_ORDER = { critical: 0, high: 1, medium: 2, low: 3 };

export function generateNudges(
  scoreResult,
  creditOffer,
  repaymentData,
  todayTransactions = [],
  streak = 0
) {
  const nudges = [];

  // 1. good_day_save — if today's income > 120% of daily avg
  const todayIncome = todayTransactions
    .filter(t => t.direction === 'credit')
    .reduce((s, t) => s + t.amount, 0);
  const dailyAvg = (scoreResult?.monthlyAvg || 0) / 30;

  if (todayIncome > dailyAvg * 1.2 && todayIncome > 0) {
    const saveAmt = Math.round(todayIncome * 0.15 / 10) * 10;
    nudges.push({
      type: 'good_day_save',
      priority: 'high',
      icon: '🌟',
      text: `आज अच्छा दिन रहा! ₹${todayIncome} कमाए। ₹${saveAmt} बचाएँ?`,
      textEn: `Great day! Earned ₹${todayIncome}. Save ₹${saveAmt}?`,
      saveAmount: saveAmt,
    });
  }

  // 2. overdue warning
  if (repaymentData?.summary?.isOverdue) {
    const od = repaymentData.summary.nextDue;
    nudges.push({
      type: 'overdue_warning',
      priority: 'critical',
      icon: '🚨',
      text: `₹${od?.amount || '?'} का भुगतान बाकी है! अभी भुगतान करें।`,
      textEn: `₹${od?.amount || '?'} payment is overdue! Pay now to protect your score.`,
    });
  }

  // 3. coaching for SOFT_DECLINE
  if (creditOffer?.decision === 'SOFT_DECLINE') {
    nudges.push({
      type: 'coaching',
      priority: 'high',
      icon: '📈',
      text: `${creditOffer.gap} पॉइंट्स और बढ़ाएँ → ₹${creditOffer.potentialOffer?.amount} तक का लोन मिलेगा!`,
      textEn: `Improve ${creditOffer.gap} more points to unlock ₹${creditOffer.potentialOffer?.amount} credit.`,
      factors: creditOffer.factorsHi || creditOffer.factors,
    });
  }

  // 4. trend_down
  if (scoreResult?.trend === 'down') {
    nudges.push({
      type: 'trend_down',
      priority: 'high',
      icon: '📉',
      text: 'पिछले महीने कमाई कम हुई है। एक्टिव दिन बढ़ाएँ!',
      textEn: 'Income dipped last month. Increase active days!',
    });
  }

  // 5. seasonal — if next month is June or July
  const nextMonth = new Date().getMonth() + 2; // 0-indexed + 1 for next
  if (nextMonth === 6 || nextMonth === 7) {
    nudges.push({
      type: 'seasonal',
      priority: 'medium',
      icon: '🌧️',
      text: 'बारिश का मौसम आने वाला है। थोड़ा अतिरिक्त बचाकर रखें!',
      textEn: 'Monsoon season ahead. Build a small buffer!',
    });
  }

  // 6. streak nudges
  if (streak >= 7) {
    nudges.push({
      type: 'streak_7',
      priority: 'medium',
      icon: '🔥',
      text: '7 दिन की स्ट्रीक! ज़बरदस्त! 🔥',
      textEn: '7-day streak! Amazing!',
    });
  } else if (streak >= 3) {
    nudges.push({
      type: 'streak_3',
      priority: 'low',
      icon: '⚡',
      text: `${streak} दिन की लड़ी! ऐसे ही चलते रहो।`,
      textEn: `${streak}-day streak! Keep going.`,
    });
  }

  // 7. graduation nudge
  if (creditOffer?.decision === 'APPROVED' && creditOffer.nextTierLimit) {
    nudges.push({
      type: 'graduation',
      priority: 'medium',
      icon: '🎯',
      text: `समय पर 3 बार चुकाएँ → ₹${creditOffer.nextTierLimit.limit} तक लिमिट!`,
      textEn: `Repay 3 times on time to unlock ₹${creditOffer.nextTierLimit.limit} limit!`,
    });
  }

  // 8. savings suggestion
  if ((scoreResult?.monthlyAvg || 0) > 15000) {
    nudges.push({
      type: 'savings',
      priority: 'low',
      icon: '🐖',
      text: `₹${Math.round(scoreResult.monthlyAvg * 0.10)} महीने का बचत लक्ष्य रखें।`,
      textEn: `Set a ₹${Math.round(scoreResult.monthlyAvg * 0.10)}/month savings goal.`,
    });
  }

  // Sort by priority
  nudges.sort((a, b) => PRIORITY_ORDER[a.priority] - PRIORITY_ORDER[b.priority]);

  return nudges;
}

export default generateNudges;
