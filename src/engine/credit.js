// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// FILE 4: src/engine/credit.js
// Credit offer generation (Gate → Size → Price)
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }

const TIERS = [
  { key:'A', label:'Gold',   minScore:75, rate:0.16, tenure:60, multiplier:0.30, min:1000, max:10000 },
  { key:'B', label:'Silver', minScore:50, rate:0.22, tenure:45, multiplier:0.25, min:500,  max:7500  },
  { key:'C', label:'Bronze', minScore:35, rate:0.30, tenure:30, multiplier:0.15, min:500,  max:3000  },
];

function pickTier(score) {
  return TIERS.find(t => score >= t.minScore) || null;
}

function nextTierLimit(currentTier) {
  const idx = TIERS.findIndex(t => t.key === currentTier);
  if (idx <= 0) return null;
  return { tier: TIERS[idx-1].label, limit: TIERS[idx-1].max, minScore: TIERS[idx-1].minScore };
}

export function generateCreditOffer(scoreResult, userProfile = {}) {
  const { score, monthlyAvg, months: monthsCovered } = scoreResult;

  // Stage 1 — Gate check (hard reject)
  if (monthsCovered < 2)
    return { decision:'HARD_REJECT', reason:'insufficient_history', reasonHi:'Kam se kam 2 mahine ka data chahiye', score, monthlyAvg, months:monthsCovered };
  if (monthlyAvg < 3500)
    return { decision:'HARD_REJECT', reason:'below_minimum_income', reasonHi:'Monthly income ₹3,500 se kam hai', score, monthlyAvg, months:monthsCovered };
  if ((userProfile.activeLoans || 0) > 2)
    return { decision:'HARD_REJECT', reason:'over_leveraged', reasonHi:'Bahut zyada active loans hain', score, monthlyAvg, months:monthsCovered };

  const tier = pickTier(score);

  // Stage 2 — Soft decline (score 35-49)
  if (!tier || score < 50) {
    const gap = 50 - score;
    const potentialTier = TIERS[1]; // Silver
    const potentialAmount = Math.round(monthlyAvg * potentialTier.multiplier / 100) * 100;
    return {
      decision: 'SOFT_DECLINE',
      score, monthlyAvg, months: monthsCovered,
      gap,
      factors: [
        score < 40 ? 'Increase consistency by working more regular days' : null,
        monthlyAvg < 8000 ? 'Boost monthly earnings above ₹8,000' : null,
        'Maintain active days for the next 30 days',
      ].filter(Boolean),
      factorsHi: [
        score < 40 ? 'Regular din kaam karke consistency badhayein' : null,
        monthlyAvg < 8000 ? 'Monthly kamai ₹8,000 se upar layein' : null,
        'Agle 30 din active rahein',
      ].filter(Boolean),
      potentialOffer: {
        tier: potentialTier.label,
        amount: clamp(potentialAmount, potentialTier.min, potentialTier.max),
      },
      recheckDays: 15,
    };
  }

  // Stage 3 — Approved (score >= 50)
  const offerAmount = clamp(
    Math.round(monthlyAvg * tier.multiplier / 100) * 100,
    tier.min,
    tier.max
  );
  const interest = Math.round(offerAmount * tier.rate * tier.tenure / 365);
  const totalRepayment = offerAmount + interest;
  const weeks = Math.ceil(tier.tenure / 7);
  const weeklyEMI = Math.round(totalRepayment / weeks);
  const nt = nextTierLimit(tier.key);

  return {
    decision: 'APPROVED',
    tier: tier.key,
    tierLabel: tier.label,
    offerAmount,
    annualRate: Math.round(tier.rate * 100),
    tenureDays: tier.tenure,
    interest,
    totalRepayment,
    weeklyEMI,
    weeks,
    score,
    monthlyAvg,
    months: monthsCovered,
    nextTierLimit: nt,
    graduationConditionHi: '3 baar samay pe chukaayen → limit badhegi',
  };
}

export function simulateCredit(monthlyIncome, consistency, months, payoutPct) {
  const mockScore = {
    score: clamp(Math.round(consistency * 0.35 + payoutPct * 0.25 + Math.min(monthlyIncome/30000,1)*100*0.25 + 50*0.10 + 100*0.05), 0, 100),
    monthlyAvg: monthlyIncome,
    months,
    consistency,
    eligible: true,
    totalInflow: monthlyIncome * months,
    totalOutflow: monthlyIncome * months * 0.6,
    breakdown: { varianceScore: consistency, payoutScore: payoutPct, recencyScore: Math.round(Math.min(monthlyIncome/30000,1)*100), expenseScore: 50, repaymentScore: 100 },
    insights: [],
    trend: 'stable',
    weekdayAvg: Math.round(monthlyIncome/22),
    weekendAvg: Math.round(monthlyIncome/8),
  };
  return generateCreditOffer(mockScore);
}

export default generateCreditOffer;
