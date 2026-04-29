// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// FILE 3: src/engine/scorer.js
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
import { isGigPayout } from '../data/merchants.js';

function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }
function mean(a) { return a.length ? a.reduce((s,v)=>s+v,0)/a.length : 0; }
function stdDev(a) { const m=mean(a); return Math.sqrt(a.reduce((s,v)=>s+(v-m)**2,0)/a.length); }
function ym(d) { return d.slice(0,7); }
function wk(d) { const dt=new Date(d),j=new Date(dt.getFullYear(),0,1); return `${dt.getFullYear()}-W${String(Math.ceil(((dt-j)/864e5+j.getDay()+1)/7)).padStart(2,'0')}`; }
function isWknd(d) { const day=new Date(d).getDay(); return day===0||day===6; }

export function computeIncomeScore(transactions, repaymentHistory = null) {
  const credits = transactions.filter(t => t.direction === 'credit');
  const debits = transactions.filter(t => t.direction === 'debit');
  const totalInflow = credits.reduce((s,t) => s+t.amount, 0);
  const totalOutflow = debits.reduce((s,t) => s+t.amount, 0);

  if (!credits.length) return { score:0, error:'no_credits', eligible:false, months:0, monthlyAvg:0, totalInflow:0, totalOutflow:0 };

  // Group by month
  const mm = {};
  credits.forEach(t => { const k=ym(t.date); mm[k]=(mm[k]||0)+t.amount; });
  const mKeys = Object.keys(mm).sort();
  const monthsCovered = mKeys.length;
  const mTotals = mKeys.map(k => mm[k]);
  const monthlyAvg = Math.round(mean(mTotals));

  if (monthsCovered < 2) return { score:0, error:'insufficient_data', eligible:false, months:monthsCovered, monthlyAvg, totalInflow, totalOutflow };

  // C1: varianceScore (0.35)
  const wm = {};
  credits.forEach(t => { const k=wk(t.date); wm[k]=(wm[k]||0)+t.amount; });
  const wTotals = Object.values(wm);
  const cv = mean(wTotals) > 0 ? stdDev(wTotals)/mean(wTotals) : 1;
  const varianceScore = clamp(Math.round(100 - cv*100), 0, 100);

  // C2: payoutScore (0.25)
  const gigCount = credits.filter(t => isGigPayout(t.merchantTag)).length;
  const payoutScore = Math.round((gigCount/credits.length)*100);

  // C3: recencyScore (0.25)
  const DECAY = 0.8, MAX_M = 30000;
  let rWS=0, rWT=0;
  [...mKeys].reverse().forEach((_,i) => {
    const w = Math.pow(DECAY, i);
    const norm = clamp(mTotals[mKeys.length-1-i]/MAX_M, 0, 1)*100;
    rWS += norm*w; rWT += w;
  });
  const recencyScore = rWT > 0 ? Math.round(rWS/rWT) : 0;

  // C4: expenseScore (0.10)
  const expenseScore = totalInflow > 0 ? clamp(Math.round((1 - totalOutflow/totalInflow)*100), 0, 100) : 0;

  // C5: repaymentScore (0.05)
  let repaymentScore = 100;
  if (repaymentHistory?.length) {
    const onTime = repaymentHistory.filter(r => r.status==='on_time'||r.status==='paid').length;
    const overdue = repaymentHistory.filter(r => r.status==='overdue').length;
    repaymentScore = clamp(Math.round((onTime/repaymentHistory.length)*100 - overdue*15), 0, 100);
  }

  const weights = { variance:0.35, payout:0.25, recency:0.25, expense:0.10, repayment:0.05 };
  const score = clamp(Math.round(
    varianceScore*weights.variance + payoutScore*weights.payout +
    recencyScore*weights.recency + expenseScore*weights.expense +
    repaymentScore*weights.repayment
  ), 0, 100);

  // Weekday vs Weekend
  const wdC = credits.filter(t => !isWknd(t.date)), weC = credits.filter(t => isWknd(t.date));
  const wdDays = new Set(wdC.map(t=>t.date)).size||1, weDays = new Set(weC.map(t=>t.date)).size||1;
  const weekdayAvg = Math.round(wdC.reduce((s,t)=>s+t.amount,0)/wdDays);
  const weekendAvg = Math.round(weC.reduce((s,t)=>s+t.amount,0)/weDays);

  // Trend
  let trend = 'stable';
  if (mKeys.length >= 4) {
    const r3 = mean(mTotals.slice(-3)), pr = mean(mTotals.slice(0,-3));
    if (r3 > pr*1.10) trend = 'up'; else if (r3 < pr*0.90) trend = 'down';
  }

  // Insights
  const insights = [];
  if (weekendAvg > weekdayAvg*1.15) insights.push({ type:'weekend_higher', text:`Weekend earnings ₹${weekendAvg}/day are ${Math.round((weekendAvg/weekdayAvg-1)*100)}% higher than weekdays.`, textHi:`वीकेंड की कमाई ₹${weekendAvg}/दिन, वीकडे से ${Math.round((weekendAvg/weekdayAvg-1)*100)}% ज़्यादा है।` });
  if (trend==='up') insights.push({ type:'trend_up', text:'Your income is trending upward. Keep it up!', textHi:'आपकी कमाई बढ़ रही है। ऐसे ही जारी रखें!' });
  else if (trend==='down') insights.push({ type:'trend_down', text:'Income dipped recently. Increasing active days can help.', textHi:'हाल ही में कमाई कम हुई है। एक्टिव दिन बढ़ाने से मदद मिलेगी।' });
  if (varianceScore >= 70) insights.push({ type:'consistent', text:`Solid consistency (${varianceScore}/100). Lenders value this.`, textHi:`${varianceScore}/100 — बहुत अच्छी कंसिस्टेंसी। लेंडर इसे महत्व देते हैं।` });
  else insights.push({ type:'low_consistency', text:`Income varies week to week (${varianceScore}/100). Regular earnings boost score.`, textHi:`हफ़्ते-दर-हफ़्ते कमाई में फ़र्क है (${varianceScore}/100)। नियमित कमाई से स्कोर बढ़ेगा।` });

  return { score, monthlyAvg, consistency:varianceScore, eligible:score>=35, months:monthsCovered, totalInflow, totalOutflow, weekdayAvg, weekendAvg, trend, breakdown:{ varianceScore, payoutScore, recencyScore, expenseScore, repaymentScore, weights }, insights };
}

export default computeIncomeScore;
