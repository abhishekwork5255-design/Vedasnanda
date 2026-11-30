import { useEffect } from 'react';
import { CheckCircle2, AlertCircle, X } from 'lucide-react';

export default function Toast({ toast, onDismiss }) {
  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => onDismiss(), 5500);
    return () => clearTimeout(timer);
  }, [toast, onDismiss]);

  if (!toast) return null;

  const isSuccess = toast.type === 'success';

  return (
    <div
      role="alert"
      aria-live="polite"
      className="fixed top-24 right-4 sm:right-6 z-50 max-w-sm w-[calc(100%-2rem)] rounded-2xl border shadow-2xl p-4 flex items-start gap-3 transition-all bg-white border-turmeric/40"
    >
      {isSuccess ? (
        <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
      ) : (
        <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
      )}
      <div className="flex-1 min-w-0">
        <p className="font-serif font-bold text-sm text-forest">{toast.title}</p>
        <p className="text-xs text-charcoal-muted mt-0.5 leading-relaxed">{toast.message}</p>
      </div>
      <button
        type="button"
        onClick={onDismiss}
        aria-label="Dismiss notification"
        className="text-charcoal-muted hover:text-forest p-1"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}
