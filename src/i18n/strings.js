// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// Centralized i18n strings for KaamKredit
// Supported: hindi, english, tamil, telugu, kannada, marathi
// Tamil/Telugu/Kannada/Marathi fall back to English for now
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

const strings = {
  // ── LanguageSelector ──
  chooseLang: {
    hindi: 'अपनी भाषा चुनें',
    english: 'Choose your language',
  },
  comingSoon: {
    hindi: '6 और भाषाओं में जल्द आएगा',
    english: 'More languages coming soon',
  },
  proceed: {
    hindi: 'आगे बढ़ें →',
    english: 'Continue →',
  },

  // ── ValueProp ──
  emergencyAmount: {
    hindi: 'जब ऑटो खराब हो',
    english: 'when your auto breaks down',
  },
  emergencyTagline: {
    hindi: 'इमरजेंसी में पैसे — सिर्फ आपकी कमाई से',
    english: 'Emergency cash — based only on your earnings',
  },
  noCibil: {
    hindi: 'कोई CIBIL स्कोर ज़रूरी नहीं',
    english: 'No CIBIL score needed',
  },
  fourMinPayout: {
    hindi: '4 मिनट में पैसे मिलते हैं',
    english: 'Money in 4 minutes',
  },
  autoRepay: {
    hindi: 'वापसी अपने आप UPI से',
    english: 'Auto-repayment via UPI',
  },
  letsStart: {
    hindi: 'शुरू करते हैं',
    english: "Let's get started",
  },
  rbiNote: {
    hindi: 'RBI पंजीकृत · Account Aggregator संचालित',
    english: 'RBI registered · Account Aggregator powered',
  },

  // ── UpiEntry ──
  stepOf: {
    hindi: 'चरण {n} का {total}',
    english: 'Step {n} of {total}',
  },
  enterUpi: {
    hindi: 'अपना UPI ID डालें',
    english: 'Enter your UPI ID',
  },
  onlyIncome: {
    hindi: 'हम सिर्फ आपकी कमाई देखेंगे।',
    english: 'We will only look at your income.',
  },
  upiHelper: {
    hindi: 'Paytm, PhonePe, या Google Pay में मिलेगा',
    english: 'Find it in Paytm, PhonePe, or Google Pay',
  },
  upiNotFound: {
    hindi: 'UPI ID नहीं मिला। कोशिश करें: raju@ybl, meena@paytm, vikram@upi',
    english: 'UPI ID not found. Try: raju@ybl, meena@paytm, vikram@upi',
  },
  noPassword: {
    hindi: 'कोई पासवर्ड या OTP नहीं माँगेंगे',
    english: 'We will never ask for password or OTP',
  },
  onlyIncomeTx: {
    hindi: 'सिर्फ इनकम ट्रांज़ैक्शन्स देखेंगे',
    english: 'Only income transactions will be checked',
  },

  // ── ConsentScreen ──
  whatYouShare: {
    hindi: 'आप क्या शेयर कर रहे हैं',
    english: 'What you are sharing',
  },
  fullySafe: {
    hindi: 'पूरी तरह सेफ — RBI का फ्रेमवर्क',
    english: 'Fully safe — RBI framework',
  },
  onlyShared: {
    hindi: '✓ सिर्फ यह शेयर होगा',
    english: '✓ Only this will be shared',
  },
  monthlyPattern: {
    hindi: 'आपकी मंथली इनकम का पैटर्न',
    english: 'Your monthly income pattern',
  },
  upiDuration: {
    hindi: 'कितने समय से UPI से कमा रहे हैं',
    english: 'How long you have been earning via UPI',
  },
  neverAsk: {
    hindi: '✕ कभी नहीं माँगेंगे',
    english: '✕ We will never ask for',
  },
  neverBank: {
    hindi: 'बैंक पासवर्ड या लॉगिन',
    english: 'Bank password or login',
  },
  neverOtp: {
    hindi: 'कोई OTP',
    english: 'Any OTP',
  },
  neverDocs: {
    hindi: 'आधार या PAN कॉपी',
    english: 'Aadhaar or PAN copy',
  },
  trustLine1: {
    hindi: 'RBI के Account Aggregator फ्रेमवर्क से सुरक्षित।',
    english: 'Secured by RBI Account Aggregator framework.',
  },
  trustLine2: {
    hindi: 'कभी भी बंद कर सकते हैं।',
    english: 'You can stop anytime.',
  },
  yesShare: {
    hindi: 'हाँ, शेयर करना ठीक है',
    english: 'Yes, I agree to share',
  },
  moreInfo: {
    hindi: 'और जानकारी चाहिए?',
    english: 'Need more info?',
  },
  aaExplainer: {
    hindi: 'Account Aggregator एक RBI-approved सिस्टम है जो आपका डेटा सुरक्षित तरीके से शेयर करता है बिना पासवर्ड दिए।',
    english: 'Account Aggregator is an RBI-approved system that securely shares your data without needing your password.',
  },

  // ── ScanningScreen ──
  scanTitle: {
    hindi: 'आपकी कमाई देख रहे हैं...',
    english: 'Analyzing your earnings...',
  },
  scanSub: {
    hindi: 'एक मिनट — कोई एक्शन नहीं चाहिए',
    english: 'One moment — no action needed',
  },
  scanStep1: {
    hindi: 'अप्रैल की इनकम चेक हो रही है...',
    english: 'Checking April income...',
  },
  scanStep2: {
    hindi: 'मार्च की इनकम चेक हो रही है...',
    english: 'Checking March income...',
  },
  scanStep3: {
    hindi: 'कंसिस्टेंसी कैलकुलेट हो रही है...',
    english: 'Calculating consistency...',
  },
  scanStep4: {
    hindi: 'आपका स्कोर बन रहा है...',
    english: 'Building your score...',
  },
  dataSecure: {
    hindi: 'आपका डेटा सुरक्षित है — RBI अप्रूव्ड',
    english: 'Your data is secure — RBI approved',
  },
  scanError: {
    hindi: 'कुछ गड़बड़ हो गई — फिर से कोशिश करें',
    english: 'Something went wrong — please retry',
  },

  // ── ScoreReveal ──
  yourScore: {
    hindi: 'आपका इनकम स्कोर',
    english: 'Your income score',
  },
  scoreBadgeGood: {
    hindi: 'बहुत अच्छा! 🎉',
    english: 'Excellent! 🎉',
  },
  scoreBadgeOk: {
    hindi: 'ठीक है',
    english: 'Fair',
  },
  scoreBadgeLow: {
    hindi: 'और कमाई करें',
    english: 'Needs improvement',
  },
  avgMonthly: {
    hindi: 'औसत मासिक',
    english: 'Avg monthly',
  },
  consistency: {
    hindi: 'कंसिस्टेंसी',
    english: 'Consistency',
  },
  history: {
    hindi: 'महीने',
    english: 'months',
  },
  gigPayouts: {
    hindi: 'गिग पेआउट',
    english: 'Gig payouts',
  },
  seeOffer: {
    hindi: 'मेरा क्रेडिट ऑफर देखें →',
    english: 'See my credit offer →',
  },

  // ── CreditOffer — Approved ──
  congrats: {
    hindi: 'बधाई हो!',
    english: 'Congratulations!',
  },
  youAreEligible: {
    hindi: 'आप एलिजिबल हैं',
    english: 'You are eligible',
  },
  totalInterest: {
    hindi: 'कुल ब्याज',
    english: 'Total interest',
  },
  repaymentWindow: {
    hindi: 'रीपेमेंट विंडो',
    english: 'Repayment window',
  },
  days: {
    hindi: 'दिन',
    english: 'days',
  },
  annualRate: {
    hindi: 'वार्षिक दर',
    english: 'Annual rate',
  },
  disbursalTime: {
    hindi: 'पैसे मिलने में',
    english: 'Disbursal time',
  },
  fourMin: {
    hindi: '4 मिनट',
    english: '4 minutes',
  },
  autoRepayNote: {
    hindi: 'वापसी अपने आप अगली UPI कमाई से कट जाएगी — याद रखने की ज़रूरत नहीं।',
    english: 'Repayment is automatically deducted from your next UPI earnings — no need to remember.',
  },
  onTimeRepay: {
    hindi: 'समय पर वापसी → लिमिट ₹{limit} हो जाएगी',
    english: 'On-time repayment → limit increases to ₹{limit}',
  },
  takeLoan: {
    hindi: 'पैसा लो →',
    english: 'Get loan →',
  },
  later: {
    hindi: 'बाद में लेना है',
    english: 'Maybe later',
  },

  // ── CreditOffer — Soft Decline ──
  notNow: {
    hindi: 'अभी नहीं, लेकिन जल्द!',
    english: 'Not yet, but soon!',
  },
  pointsAway: {
    hindi: 'आप {gap} पॉइंट्स दूर हैं अप्रूवल से',
    english: 'You are {gap} points away from approval',
  },
  yourScoreIs: {
    hindi: 'आपका स्कोर: {score} / {target}',
    english: 'Your score: {score} / {target}',
  },
  couldHaveGot: {
    hindi: 'मिल सकता था: ₹{amount}',
    english: 'Could have been: ₹{amount}',
  },
  improveTips: {
    hindi: 'स्कोर बढ़ाने के तरीके',
    english: 'Ways to improve your score',
  },
  recheckAuto: {
    hindi: '{days} दिन में दोबारा चेक करेंगे अपने आप।',
    english: 'We will automatically recheck in {days} days.',
  },
  viewDashboard: {
    hindi: 'डैशबोर्ड देखें',
    english: 'View dashboard',
  },

  // ── CreditOffer — Hard Reject ──
  cantGetCredit: {
    hindi: 'अभी क्रेडिट नहीं मिल सकता',
    english: 'Credit not available right now',
  },
  rejectInsufficient: {
    hindi: 'कम से कम 2 महीने का डेटा चाहिए',
    english: 'At least 2 months of data required',
  },
  rejectLowIncome: {
    hindi: 'मासिक आय ₹3,500 से कम है',
    english: 'Monthly income is below ₹3,500',
  },
  rejectOverLeveraged: {
    hindi: 'बहुत ज़्यादा एक्टिव लोन हैं',
    english: 'Too many active loans',
  },
  whatToDo: {
    hindi: 'क्या करें?',
    english: 'What to do?',
  },
  rejectTip1Insufficient: {
    hindi: 'अपना UPI अकाउंट एक्टिव रखें',
    english: 'Keep your UPI account active',
  },
  rejectTip2Insufficient: {
    hindi: '2 महीने बाद दोबारा कोशिश करें',
    english: 'Try again after 2 months',
  },
  rejectTip1LowIncome: {
    hindi: 'मासिक कमाई ₹3,500 से ऊपर लाएँ',
    english: 'Increase monthly earnings above ₹3,500',
  },
  rejectTip2LowIncome: {
    hindi: 'अतिरिक्त गिग प्लेटफॉर्म आज़माएँ',
    english: 'Try extra gig platforms',
  },
  rejectTip1Leveraged: {
    hindi: 'पहले के लोन बंद करें',
    english: 'Close existing loans first',
  },
  rejectTip2Leveraged: {
    hindi: 'एक्टिव लोन 2 से कम करें',
    english: 'Reduce active loans to fewer than 2',
  },
  willRecheckIn: {
    hindi: '{days} दिन बाद अपने आप चेक करेंगे।',
    english: 'We will automatically check again in {days} days.',
  },
  understood: {
    hindi: 'ठीक है, समझ गया',
    english: 'Okay, I understand',
  },
  defaultRejectReason: {
    hindi: 'स्कोर अभी काफ़ी नहीं है।',
    english: 'Score is not sufficient yet.',
  },

  // ── Dashboard ──
  namaste: {
    hindi: 'नमस्ते, {name}',
    english: 'Hi, {name}',
  },
  noDataTitle: {
    hindi: 'कोई डेटा नहीं मिला',
    english: 'No data found',
  },
  noDataSub: {
    hindi: 'डेमो के लिए नीचे से पर्सोना चुनें',
    english: 'Select a persona below for the demo',
  },
  tabDashboard: {
    hindi: 'डैशबोर्ड',
    english: 'Dashboard',
  },
  tabTransactions: {
    hindi: 'लेनदेन',
    english: 'Transactions',
  },
  tabNudges: {
    hindi: 'सुझाव',
    english: 'Nudges',
  },
  thisMonth: {
    hindi: 'इस महीने +{n}',
    english: '+{n} this month',
  },
  noChange: {
    hindi: 'कोई बदलाव नहीं',
    english: 'no change',
  },
  creditLimit: {
    hindi: 'क्रेडिट लिमिट',
    english: 'Credit limit',
  },
  earningStreak: {
    hindi: 'कमाई स्ट्रीक',
    english: 'Earning streak',
  },
  streakDays: {
    hindi: '{n} दिन',
    english: '{n} days',
  },
  activeLoan: {
    hindi: 'चालू लोन',
    english: 'Active Loan',
  },
  paid: {
    hindi: '₹{amount} चुकाया',
    english: '₹{amount} paid',
  },
  remaining: {
    hindi: '₹{amount} बाकी',
    english: '₹{amount} remaining',
  },
  availableCredit: {
    hindi: 'उपलब्ध क्रेडिट',
    english: 'Available Credit',
  },
  noActiveLoan: {
    hindi: 'कोई चालू लोन नहीं',
    english: 'No active loan',
  },
  overdue: {
    hindi: 'ओवरड्यू: ₹{amount} बाकी',
    english: 'Overdue: ₹{amount} remaining',
  },
  payNowWarning: {
    hindi: 'अभी भुगतान करें — पेनल्टी से बचें',
    english: 'Pay now — avoid penalty',
  },
  payNow: {
    hindi: 'अभी भुगतान करें',
    english: 'Pay Now',
  },
  available: {
    hindi: '₹{amount} उपलब्ध',
    english: '₹{amount} available',
  },
  takeNow: {
    hindi: 'अभी लो — 4 मिनट में',
    english: 'Take now — in 4 minutes',
  },
  getLoan: {
    hindi: 'लोन लो →',
    english: 'Get loan →',
  },
  pointsNeeded: {
    hindi: '{gap} पॉइंट्स और चाहिए',
    english: '{gap} more points needed',
  },
  viewScore: {
    hindi: 'स्कोर देखें',
    english: 'View score',
  },
  scoreGrowing: {
    hindi: 'आपका स्कोर बढ़ रहा है!',
    english: 'Your score is growing!',
  },
  payOnTime: {
    hindi: 'समय पर चुकाएँ → लिमिट बढ़ेगी',
    english: 'Pay on time → limit increases',
  },
  featureComingSoon: {
    hindi: 'यह फ़ीचर जल्द आएगा',
    english: 'Feature coming soon',
  },

  // ── TransactionFeed ──
  noTxThisMonth: {
    hindi: 'इस महीने कोई ट्रांज़ैक्शन नहीं',
    english: 'No transactions this month',
  },
  incomeLabel: {
    hindi: 'आय ✓',
    english: 'Income ✓',
  },
  incomeNote: {
    hindi: 'सिर्फ इनकम ट्रांज़ैक्शन आपका स्कोर बढ़ाती हैं',
    english: 'Only income transactions increase your score',
  },

  // ── NudgePanel ──
  earningStreakLabel: {
    hindi: 'कमाई स्ट्रीक',
    english: 'Earning streak',
  },
  daysThisWeek: {
    hindi: '{n} दिन इस हफ़्ते',
    english: '{n} days this week',
  },
  forYou: {
    hindi: 'आपके लिए',
    english: 'For you',
  },
  priorityUrgent: {
    hindi: 'ज़रूरी',
    english: 'Urgent',
  },
  priorityImportant: {
    hindi: 'महत्वपूर्ण',
    english: 'Important',
  },
  noNudges: {
    hindi: 'अभी कोई सुझाव नहीं',
    english: 'No suggestions right now',
  },
  savingsComingSoon: {
    hindi: 'सेविंग्स फ़ीचर जल्द आएगी!',
    english: 'Savings feature coming soon!',
  },
  save: {
    hindi: '₹{amount} बचाएँ',
    english: 'Save ₹{amount}',
  },
  scoreBreakdown: {
    hindi: 'स्कोर ब्रेकडाउन',
    english: 'Score breakdown',
  },
  bdConsistency: {
    hindi: 'कंसिस्टेंसी',
    english: 'Consistency',
  },
  bdGigPayouts: {
    hindi: 'गिग पेआउट',
    english: 'Gig Payouts',
  },
  bdRecency: {
    hindi: 'रीसेंसी',
    english: 'Recency',
  },
  bdExpenseRatio: {
    hindi: 'ख़र्चों का अनुपात',
    english: 'Expense Ratio',
  },
  bdRepayment: {
    hindi: 'रीपेमेंट',
    english: 'Repayment',
  },

  // ── DemoSwitcher ──
  switchedTo: {
    hindi: '{name} की प्रोफ़ाइल पर स्विच किया',
    english: "Switched to {name}'s profile",
  },
};

export default strings;
