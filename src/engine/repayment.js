// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// FILE 5: src/engine/repayment.js
// Weekly repayment schedule generator
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

function addDays(date, days) {
  const d = new Date(date);
  d.setDate(d.getDate() + days);
  return d;
}

function fmt(d) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${dd}`;
}

export function generateRepaymentSchedule(creditOffer, startDate = new Date()) {
  const { weeklyEMI, weeks, totalRepayment, offerAmount, interest } = creditOffer;

  const schedule = [];
  let allocated = 0;

  for (let w = 1; w <= weeks; w++) {
    const dueDate = addDays(startDate, w * 7);
    // Last week gets the remainder to avoid rounding errors
    const isLast = w === weeks;
    const amount = isLast ? totalRepayment - allocated : weeklyEMI;
    allocated += amount;

    let status;
    if (w <= 2) status = 'paid';
    else if (w === 3) status = 'overdue';
    else status = 'upcoming';

    schedule.push({
      week: w,
      dueDate: fmt(dueDate),
      amount,
      status,
    });
  }

  // Compute summary from schedule items (not from loop variable)
  const paidItems = schedule.filter(s => s.status === 'paid');
  const overdueItems = schedule.filter(s => s.status === 'overdue');
  const upcomingItems = schedule.filter(s => s.status === 'upcoming');

  const totalPaid = paidItems.reduce((s, i) => s + i.amount, 0);
  const totalRemaining = overdueItems.reduce((s, i) => s + i.amount, 0) +
                         upcomingItems.reduce((s, i) => s + i.amount, 0);
  const percentPaid = Math.round((totalPaid / totalRepayment) * 100);
  const isOverdue = overdueItems.length > 0;
  const nextDue = overdueItems[0] || upcomingItems[0] || null;

  return {
    schedule,
    summary: {
      totalPaid,
      totalRemaining,
      percentPaid,
      isOverdue,
      overdueCount: overdueItems.length,
      nextDue,
      paidCount: paidItems.length,
      totalWeeks: weeks,
    },
    offerAmount,
    interest,
    totalRepayment,
  };
}

export default generateRepaymentSchedule;
