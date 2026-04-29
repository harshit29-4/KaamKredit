# KaamKredit

**Earned Wage Access for India's 300M gig workers**

> Built as a product-thinking portfolio project — demonstrates fintech domain knowledge, behavioral UX design, and real credit scoring logic.

---

## The Problem

Raju rides for Swiggy and earns ₹700/day — enough to live, but not enough to survive a single emergency. Banks reject him outright: no salary slip, no employment letter, no CIBIL score. When his auto breaks down, his only option is a local moneylender charging 72% annual interest — a debt trap disguised as help.

## Why Existing Solutions Fail

BNPL apps like LazyPay and Slice require a CIBIL score above 650; gig workers don't have one because they've never had a formal credit product. Traditional banks require salary slips and ITR filings — documents that don't exist for someone paid per-delivery via UPI. **300 million gig workers fall through every gap in India's lending infrastructure.**

## The Solution

KaamKredit uses **UPI transaction history as an income proxy** — no salary slip, no CIBIL score, no branch visit required. We pull 6 months of inflow data via RBI's Account Aggregator framework (consent-based, no password sharing) and compute a real-time income score from consistency, gig payout ratio, recency, expense discipline, and repayment behavior. Repayment happens automatically via **UPI AutoPay** on the next gig payout — the user doesn't have to remember anything.

---

## Live Demo

Try these UPI IDs:

| UPI ID | Persona | Score | Decision |
|--------|---------|-------|----------|
| `raju@ybl` | Swiggy rider, ₹18K/mo | ~74 | ✅ Approved — ₹4,500 |
| `meena@paytm` | Domestic worker, ₹9K/mo | ~51 | ✅ Approved — ₹1,500 |
| `vikram@upi` | Rapido driver, ₹24K/mo | ~81 | ✅ Approved — ₹7,000 |

---

## How the Credit Engine Works

```
UPI History → Gate Check → Income Score → Loan Sizing → Pricing → Offer
```

- **Stage 1 — Gate check:** Minimum 2 months history, ₹3,500/mo income, max 2 active loans. Hard-reject if any gate fails.
- **Stage 2 — Income scoring:** 5-component weighted score:
  | Component | Weight | Method |
  |-----------|--------|--------|
  | Consistency | 35% | Coefficient of variation on weekly inflows |
  | Gig payout ratio | 25% | Tagged merchant detection (Swiggy, Zomato, Ola, etc.) |
  | Recency | 25% | Exponential decay — last month weighs 2× more than 6 months ago |
  | Expense ratio | 10% | `1 − (outflow ÷ inflow)` — lower spend = more creditworthy |
  | Repayment history | 5% | On-time % minus overdue penalty; defaults to 100 for new users |
- **Stage 3 — Loan sizing:** `offer = min(monthlyAvg × 0.30, ₹10,000)` — never more than 30% of monthly income
- **Stage 4 — Pricing:** Rate 16–30% annual, tenure 21–60 days, based on tier (Gold / Silver / Bronze)

---

## Key Product Decisions

1. **Language first:** Screen 0 is language selection — before any data collection. Our user may not read English.
2. **Progressive data collection:** Name and phone collected after the offer is shown, not before. We earn trust first.
3. **Soft decline > Hard reject:** Score 35–49 gets coaching tips + a recheck timeline, not a dead-end rejection screen.
4. **AutoPay repayment:** Deducted from the next gig payout via UPI AutoPay — zero cognitive load on the user.
5. **Behavioral nudges:** "Good day" nudge fires when today's income exceeds 120% of daily average — asks to save 15%.

---

## Regulatory Context

Built within RBI's **Account Aggregator** framework (DEPA architecture). Interest rates (16–30%) align with RBI's digital lending FLDG guidelines. No SMS scraping — consent-based data access only. Repayment via RBI-approved UPI AutoPay mandate.

---

## What I'd Validate Before Scaling

- [ ] Real AA consent API (Finvu / Setu sandbox)
- [ ] UPI AutoPay mandate via Razorpay / PayU
- [ ] NBFC partner for capital deployment (Liquiloans, Northern Arc)
- [ ] Hindi NLP voice onboarding for low-literacy users
- [ ] Fraud detection — velocity checks on merchant tag patterns
- [ ] Collections workflow for 30+ DPD accounts

---

## Stack

React · Tailwind CSS · react-router-dom · lucide-react · Vite

---

## Run Locally

```bash
git clone <repo-url>
cd kaamkredit
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in a mobile-sized viewport (390×844).

---

## Project Structure

```
src/
├── components/          # All 11 screen components
│   ├── LanguageSelector.jsx
│   ├── ValueProp.jsx
│   ├── UpiEntry.jsx
│   ├── ConsentScreen.jsx
│   ├── ScanningScreen.jsx
│   ├── ScoreReveal.jsx
│   ├── CreditOffer.jsx
│   ├── Dashboard.jsx
│   ├── TransactionFeed.jsx
│   ├── NudgePanel.jsx
│   ├── DemoSwitcher.jsx
│   └── Toast.jsx
├── engine/              # Credit decisioning logic
│   ├── scorer.js        # 5-factor income scoring
│   ├── credit.js        # Gate → Size → Price model
│   ├── repayment.js     # Weekly repayment scheduler
│   └── nudge.js         # Behavioral nudge generator
├── data/
│   ├── mockUsers.js     # 3 demo personas with 6mo tx history
│   └── merchants.js     # Gig merchant tag detection
├── i18n/
│   ├── strings.js       # 300+ translated UI strings (Hindi + English)
│   └── useT.js          # Translation hook + pickText helper
├── context/
│   └── UserContext.jsx   # Global state management
└── App.jsx              # Routes + ProtectedRoute + infrastructure
```

---

*Built by Harshit · 2026*
