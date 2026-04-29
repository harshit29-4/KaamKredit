import React, { useState, useEffect } from 'react';

export function fireToast(message, type = 'success') {
  window.dispatchEvent(new CustomEvent('kk-toast', { detail: { message, type } }));
}

export default function Toast() {
  const [toast, setToast] = useState(null);

  useEffect(() => {
    const handler = (e) => {
      setToast(e.detail);
      setTimeout(() => setToast(null), 2500);
    };
    window.addEventListener('kk-toast', handler);
    return () => window.removeEventListener('kk-toast', handler);
  }, []);

  if (!toast) return null;

  const bg = toast.type === 'error'
    ? 'bg-red-500/90 border-red-400/30'
    : toast.type === 'info'
    ? 'bg-blue-500/90 border-blue-400/30'
    : 'bg-[#1D9E75]/90 border-[#1D9E75]/30';

  return (
    <div className={`fixed top-6 left-1/2 -translate-x-1/2 z-[100] ${bg} backdrop-blur-md text-white text-xs px-4 py-2.5 rounded-full shadow-2xl border animate-bounce max-w-[360px] text-center`}>
      {toast.message}
    </div>
  );
}
