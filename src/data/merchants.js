// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// FILE 1: src/data/merchants.js
// Gig platform payout detection
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

const GIG_KEYWORDS = [
  'swiggy',
  'zomato',
  'dunzo',
  'blinkit',
  'zepto',
  'ola',
  'uber',
  'rapido',
  'nammayatri',
  'porter',
  'lalamove',
  'urbanclap',
  'payout',
  'earnings',
  'settlement',
  'weekly pay',
  'driver earnings',
  'partner payment',
  'gig',
];

/**
 * Returns true if the merchantTag matches any known
 * gig-platform payout keyword (case-insensitive).
 */
export function isGigPayout(merchantTag) {
  if (!merchantTag || typeof merchantTag !== 'string') return false;
  const lower = merchantTag.toLowerCase();
  return GIG_KEYWORDS.some((kw) => lower.includes(kw));
}

export default isGigPayout;
