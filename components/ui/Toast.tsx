'use client';

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { AlertCircle, CheckCircle2, Info, X } from 'lucide-react';

type ToastVariant = 'success' | 'error' | 'info';

interface ToastItem {
  id: number;
  message: string;
  variant: ToastVariant;
}

interface ToastContextValue {
  showToast: (message: string, variant?: ToastVariant) => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const dismiss = useCallback((id: number) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const showToast = useCallback(
    (message: string, variant: ToastVariant = 'success') => {
      const id = Date.now() + Math.random();
      setToasts((prev) => [...prev, { id, message, variant }]);
      window.setTimeout(() => dismiss(id), 4500);
    },
    [dismiss],
  );

  const value = useMemo(() => ({ showToast }), [showToast]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div
        aria-live="polite"
        className="pointer-events-none fixed inset-x-4 top-4 z-[60] flex flex-col gap-2.5 sm:inset-x-auto sm:bottom-6 sm:right-6 sm:top-auto sm:max-w-sm"
      >
        {toasts.map((toast) => {
          const isError = toast.variant === 'error';
          const isInfo = toast.variant === 'info';
          return (
            <div
              key={toast.id}
              role="status"
              className={`animate-fade-up pointer-events-auto flex items-center justify-between gap-3 rounded-xl border px-4 py-3 shadow-lg ${
                isError
                  ? 'border-status-critical bg-status-critical-soft text-status-critical'
                  : isInfo
                    ? 'border-status-soon bg-status-soon text-white'
                    : 'border-maroon-dark bg-ink text-white'
              }`}
            >
              <div className="flex min-w-0 items-center gap-2.5">
                {isError ? (
                  <AlertCircle className="h-5 w-5 shrink-0" strokeWidth={2} aria-hidden="true" />
                ) : isInfo ? (
                  <Info className="h-5 w-5 shrink-0 text-gold" strokeWidth={2} aria-hidden="true" />
                ) : (
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-gold" strokeWidth={2} aria-hidden="true" />
                )}
                <span className="text-sm font-medium leading-snug">{toast.message}</span>
              </div>
              <button
                type="button"
                onClick={() => dismiss(toast.id)}
                aria-label="Tutup notifikasi"
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg opacity-80 hover:opacity-100"
              >
                <X className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
              </button>
            </div>
          );
        })}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast(): ToastContextValue {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useToast harus dipakai di dalam ToastProvider.');
  return ctx;
}
