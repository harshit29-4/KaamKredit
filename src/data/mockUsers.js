// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// FILE 2: src/data/mockUsers.js
// Three realistic gig-worker personas
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

/* ── helpers ─────────────────────────────── */
let _txId = 1000;
const txId = () => `TXN${_txId++}`;

function fmt(d) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${dd}`;
}

function rand(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function addDays(date, days) {
  const d = new Date(date);
  d.setDate(d.getDate() + days);
  return d;
}

/* ─────────────────────────────────────────
   RAJU — Swiggy delivery rider
   ~₹18,000/month  ·  6 months ending Apr 2026
   ───────────────────────────────────────── */
function generateRaju() {
  const txns = [];
  const startDate = new Date(2025, 10, 1); // Nov 2025
  const endDate = new Date(2026, 3, 28);   // Apr 28 2026

  let cursor = new Date(startDate);

  // Credit: Swiggy payouts every 2-3 days, ₹800-2500
  while (cursor <= endDate) {
    txns.push({
      id: txId(),
      date: fmt(cursor),
      merchant: 'Swiggy Delivery Payout',
      amount: rand(800, 2500),
      direction: 'credit',
      merchantTag: 'swiggy_payout',
    });
    cursor = addDays(cursor, rand(2, 3));
  }

  // Debit: Petrol every 3 days ₹250-400
  cursor = new Date(startDate);
  while (cursor <= endDate) {
    txns.push({
      id: txId(),
      date: fmt(cursor),
      merchant: 'HP Petrol Pump',
      amount: rand(250, 400),
      direction: 'debit',
      merchantTag: 'fuel',
    });
    cursor = addDays(cursor, rand(3, 4));
  }

  // Debit: Kirana weekly ₹300-600
  cursor = addDays(startDate, 2);
  while (cursor <= endDate) {
    txns.push({
      id: txId(),
      date: fmt(cursor),
      merchant: 'Sharma Kirana Store',
      amount: rand(300, 600),
      direction: 'debit',
      merchantTag: 'grocery',
    });
    cursor = addDays(cursor, rand(6, 8));
  }

  // Debit: Mobile recharge monthly ₹199
  for (let m = 0; m < 6; m++) {
    const d = new Date(2025, 10 + m, rand(10, 15));
    if (d <= endDate) {
      txns.push({
        id: txId(),
        date: fmt(d),
        merchant: 'Jio Prepaid Recharge',
        amount: 199,
        direction: 'debit',
        merchantTag: 'telecom',
      });
    }
  }

  // Sort by date
  txns.sort((a, b) => a.date.localeCompare(b.date));

  return {
    id: 'raju-001',
    name: 'Raju Kumar',
    upiId: 'raju@ybl',
    avatar: '🛵',
    occupation: 'Swiggy Delivery Rider',
    transactions: txns,
  };
}

/* ─────────────────────────────────────────
   MEENA — Domestic worker, 3 employers
   ~₹9,000/month  ·  4 months ending Apr 2026
   ───────────────────────────────────────── */
function generateMeena() {
  const txns = [];
  const employers = [
    { name: 'Mrs Sharma Transfer', upi: 'sharma@upi' },
    { name: 'Gupta Family Payment', upi: 'gupta@paytm' },
    { name: 'Iyer Household', upi: 'iyer@ybl' },
  ];

  const months = [
    [2026, 0],  // Jan
    [2026, 1],  // Feb
    [2026, 2],  // Mar
    [2026, 3],  // Apr
  ];

  // Credit: 3 transfers/month on ~1st, ~15th, ~28th
  const payDates = [1, 15, 28];
  months.forEach(([y, m]) => {
    employers.forEach((emp, idx) => {
      // Add occasional 3-5 day late variance
      const lateDays = Math.random() < 0.3 ? rand(3, 5) : rand(0, 1);
      const payDay = Math.min(payDates[idx] + lateDays, 28);
      const d = new Date(y, m, payDay);
      if (d <= new Date(2026, 3, 28)) {
        txns.push({
          id: txId(),
          date: fmt(d),
          merchant: emp.name,
          amount: rand(2000, 3500),
          direction: 'credit',
          merchantTag: 'employer_transfer',
        });
      }
    });
  });

  // Debit: Kirana ₹200-450 every 5-7 days
  let cursor = new Date(2026, 0, 3);
  const endDate = new Date(2026, 3, 28);
  while (cursor <= endDate) {
    txns.push({
      id: txId(),
      date: fmt(cursor),
      merchant: 'Local Kirana Store',
      amount: rand(200, 450),
      direction: 'debit',
      merchantTag: 'grocery',
    });
    cursor = addDays(cursor, rand(5, 7));
  }

  // Debit: Pharmacy ₹100-350 every 2-3 weeks
  cursor = new Date(2026, 0, 8);
  while (cursor <= endDate) {
    txns.push({
      id: txId(),
      date: fmt(cursor),
      merchant: 'Apollo Pharmacy',
      amount: rand(100, 350),
      direction: 'debit',
      merchantTag: 'pharmacy',
    });
    cursor = addDays(cursor, rand(14, 21));
  }

  // Debit: School fees ₹500-800 monthly
  months.forEach(([y, m]) => {
    const d = new Date(y, m, rand(5, 10));
    if (d <= endDate) {
      txns.push({
        id: txId(),
        date: fmt(d),
        merchant: 'Govt School Fee Payment',
        amount: rand(500, 800),
        direction: 'debit',
        merchantTag: 'education',
      });
    }
  });

  // Debit: Bus/auto fare ₹20-80 every 3-4 days
  cursor = new Date(2026, 0, 2);
  while (cursor <= endDate) {
    txns.push({
      id: txId(),
      date: fmt(cursor),
      merchant: 'Auto Rickshaw / Bus',
      amount: rand(20, 80),
      direction: 'debit',
      merchantTag: 'transport',
    });
    cursor = addDays(cursor, rand(3, 4));
  }

  // Debit: LPG cylinder ₹800-900 monthly
  months.forEach(([y, m]) => {
    const d = new Date(y, m, rand(18, 24));
    if (d <= endDate) {
      txns.push({
        id: txId(),
        date: fmt(d),
        merchant: 'Indane LPG Refill',
        amount: rand(800, 900),
        direction: 'debit',
        merchantTag: 'gas',
      });
    }
  });

  // Debit: Occasional bazaar/cloth ₹150-500 every 2-3 weeks
  cursor = new Date(2026, 0, 12);
  while (cursor <= endDate) {
    txns.push({
      id: txId(),
      date: fmt(cursor),
      merchant: 'Bazaar / Cloth Shop',
      amount: rand(150, 500),
      direction: 'debit',
      merchantTag: 'shopping',
    });
    cursor = addDays(cursor, rand(14, 21));
  }

  txns.sort((a, b) => a.date.localeCompare(b.date));

  return {
    id: 'meena-002',
    name: 'Meena Devi',
    upiId: 'meena@paytm',
    avatar: '🏠',
    occupation: 'Domestic Worker',
    transactions: txns,
  };
}

/* ─────────────────────────────────────────
   VIKRAM — Rapido auto driver
   ~₹24,000/month  ·  8 months ending Apr 2026
   3-week gap in Dec 2025 (vacation)
   ───────────────────────────────────────── */
function generateVikram() {
  const txns = [];
  const startDate = new Date(2025, 8, 1);  // Sep 2025
  const endDate = new Date(2026, 3, 28);

  // Dec vacation gap: Dec 8 - Dec 28
  const vacStart = new Date(2025, 11, 8);
  const vacEnd = new Date(2025, 11, 28);

  function inVacation(d) {
    return d >= vacStart && d <= vacEnd;
  }

  // Credit: daily Rapido aggregates ₹600-1400
  let cursor = new Date(startDate);
  while (cursor <= endDate) {
    if (!inVacation(cursor)) {
      txns.push({
        id: txId(),
        date: fmt(cursor),
        merchant: 'Rapido Daily Settlement',
        amount: rand(600, 1400),
        direction: 'credit',
        merchantTag: 'rapido_payout',
      });
    }
    cursor = addDays(cursor, 1);
  }

  // Debit: CNG ₹400-600 every 2 days
  cursor = new Date(startDate);
  while (cursor <= endDate) {
    if (!inVacation(cursor)) {
      txns.push({
        id: txId(),
        date: fmt(cursor),
        merchant: 'Adani CNG Station',
        amount: rand(400, 600),
        direction: 'debit',
        merchantTag: 'fuel',
      });
    }
    cursor = addDays(cursor, rand(2, 3));
  }

  // Debit: Vehicle EMI ₹3200/month on 5th
  for (let m = 0; m < 8; m++) {
    const monthIdx = 8 + m; // Sep=8
    const y = monthIdx > 11 ? 2026 : 2025;
    const mo = monthIdx > 11 ? monthIdx - 12 : monthIdx;
    const d = new Date(y, mo, 5);
    if (d <= endDate) {
      txns.push({
        id: txId(),
        date: fmt(d),
        merchant: 'Bajaj Finance EMI',
        amount: 3200,
        direction: 'debit',
        merchantTag: 'loan_emi',
      });
    }
  }

  // Debit: misc food/chai ₹50-150 daily (skip vacation)
  cursor = new Date(startDate);
  while (cursor <= endDate) {
    if (!inVacation(cursor) && Math.random() < 0.6) {
      txns.push({
        id: txId(),
        date: fmt(cursor),
        merchant: 'Chai & Snack Stall',
        amount: rand(50, 150),
        direction: 'debit',
        merchantTag: 'food',
      });
    }
    cursor = addDays(cursor, 1);
  }

  txns.sort((a, b) => a.date.localeCompare(b.date));

  return {
    id: 'vikram-003',
    name: 'Vikram Singh',
    upiId: 'vikram@upi',
    avatar: '🛺',
    occupation: 'Rapido Auto Driver',
    transactions: txns,
  };
}

/* ── export personas ─────────────────────── */
export const RAJU = generateRaju();
export const MEENA = generateMeena();
export const VIKRAM = generateVikram();

export default [RAJU, MEENA, VIKRAM];
