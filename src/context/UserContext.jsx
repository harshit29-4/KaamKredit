// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// FILE 7: src/context/UserContext.jsx
// Global state management via React Context
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

import React, { createContext, useContext, useState } from 'react';

const UserContext = createContext(null);

export function UserProvider({ children }) {
  const [language, setLanguage] = useState('hindi');
  const [activePersona, setActivePersona] = useState(null);
  const [transactions, setTransactions] = useState([]);
  const [incomeScore, setIncomeScore] = useState(null);
  const [creditOffer, setCreditOffer] = useState(null);

  const value = {
    language,
    setLanguage,
    activePersona,
    setActivePersona,
    transactions,
    setTransactions,
    incomeScore,
    setIncomeScore,
    creditOffer,
    setCreditOffer,
  };

  return (
    <UserContext.Provider value={value}>
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  const ctx = useContext(UserContext);
  if (!ctx) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return ctx;
}

export default UserContext;
