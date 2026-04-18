import { createContext, useContext, useState, useCallback } from 'react';

const ToastContext = createContext(null);

export function ToastProvider({ children }) {
  const [toast, setToast] = useState({ visible: false, message: '' });

  const showToast = useCallback((message) => {
    setToast({ visible: true, message });
    setTimeout(() => setToast({ visible: false, message: '' }), 2500);
  }, []);

  return (
    <ToastContext.Provider value={showToast}>
      {children}
      <div style={{
        position: 'fixed', bottom: '28px', left: '50%',
        transform: `translateX(-50%) translateY(${toast.visible ? '0' : '12px'})`,
        opacity: toast.visible ? 1 : 0,
        transition: 'all 0.25s cubic-bezier(.16,1,.3,1)',
        background: 'var(--green-800)',
        color: 'var(--white)',
        padding: '10px 22px',
        borderRadius: 'var(--radius-md)',
        fontSize: '13px',
        fontWeight: '500',
        boxShadow: 'var(--shadow-lg)',
        border: '1px solid var(--border-gold)',
        pointerEvents: 'none',
        zIndex: 9999,
        whiteSpace: 'nowrap',
      }}>
        {toast.message}
      </div>
    </ToastContext.Provider>
  );
}

export const useToast = () => useContext(ToastContext);
