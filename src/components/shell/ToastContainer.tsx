import { CheckCircle, AlertCircle, Info } from 'lucide-react';
import { useToast, type Toast } from '../toast';
import { useEffect } from 'react';

const ICONS: Record<string, React.ReactNode> = {
  success: <CheckCircle className="w-4 h-4" />,
  error: <AlertCircle className="w-4 h-4" />,
  info: <Info className="w-4 h-4" />,
};

const COLORS: Record<string, string> = {
  success: 'border-green-100 bg-green-50 text-green-800',
  error: 'border-red-100 bg-red-50 text-red-800',
  info: 'border-blue-100 bg-blue-50 text-blue-800',
};

export function ToastContainer() {
  const { toasts, remove } = useToast();

  useEffect(() => {
    // toasts self-remove via setTimeout in useToast; this keeps component mounted
  }, [toasts]);

  return (
    <div className="fixed top-5 right-5 z-50 flex flex-col gap-2 pointer-events-none">
      {toasts.map((t: Toast) => (
        <div
          key={t.id}
          className={`pointer-events-auto flex items-center gap-3 rounded-lg border px-4 py-3 shadow-card ${
            COLORS[t.type]
          } animate-[fade-in_0.2s_ease-out]`}
          role="alert"
          aria-live="polite"
        >
          <div className="flex-shrink-0">{ICONS[t.type]}</div>
          <p className="text-sm font-medium">{t.message}</p>
          {t.action && (
            <button
              onClick={() => {
                const action = t.action;
                if (action) {
                  action.onClick();
                }
                remove(t.id);
              }}
              className="ml-auto text-[10px] uppercase tracking-wider text-handshake-blue font-medium hover:text-handshake-blue transition-colors"
              aria-label={t.action.label}
            >
              {t.action.label}
            </button>
          )}
          <button
            onClick={() => remove(t.id)}
            className="ml-auto opacity-50 hover:opacity-100"
            aria-label="Dismiss"
          >
            ✕
          </button>
        </div>
      ))}
    </div>
  );
}
