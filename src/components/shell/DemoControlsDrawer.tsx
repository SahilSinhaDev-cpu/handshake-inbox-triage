import { useState, useCallback, useEffect } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import type { DemoMode } from '../../services/inboxService';

type DemoControlsDrawerProps = {
  mode: DemoMode;
  setMode: (mode: DemoMode) => void;
  retry: () => void;
  errorMessage: string | null;
};

const MODES: { value: DemoMode; label: string }[] = [
  { value: 'default', label: 'Default' },
  { value: 'loading', label: 'Loading' },
  { value: 'empty', label: 'Empty' },
  { value: 'error', label: 'Error' },
];

export function DemoControlsDrawer({
  mode,
  setMode,
  retry,
  errorMessage,
}: DemoControlsDrawerProps) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open) {
        setOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  const handleRetry = useCallback(() => {
    setMode('default');
    retry();
  }, [setMode, retry]);

  return (
    <div className="fixed z-50 right-3 bottom-3 max-w-[calc(100vw-1.5rem)] sm:right-4 sm:bottom-4 flex flex-col-reverse items-end gap-1">
      <button
        onClick={() => setOpen((prev) => !prev)}
        className="flex w-fit items-center gap-2 rounded-full border border-handshake-border bg-handshake-surface text-handshake-navy shadow-card text-sm font-medium px-3 py-2 h-10 whitespace-nowrap hover:bg-handshake-borderSoft transition-colors"
        aria-expanded={open}
        aria-label="Demo controls"
      >
        Demo Controls
        {open ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
      </button>

      {open && (
        <div className="w-72 sm:w-80 rounded-xl border border-handshake-border bg-white shadow-lg p-3 flex flex-col gap-3">
          <p className="text-xs text-handshake-mutedSoft whitespace-nowrap">
            Prototype with made-up data
          </p>
          <p className="text-[10px] uppercase tracking-wider text-handshake-muted font-semibold">
            Simulate state
          </p>
          <div className="grid grid-cols-2 gap-2">
            {MODES.map((m) => (
              <button
                key={m.value}
                onClick={() => {
                  setMode(m.value);
                  setOpen(false);
                }}
                className={`flex flex-col items-center gap-1 rounded-lg border px-3 py-2 text-sm transition-colors ${
                  mode === m.value
                    ? 'bg-handshake-blueSoft border-handshake-blue text-handshake-blue font-medium'
                    : 'border-transparent text-handshake-ink font-medium hover:bg-handshake-borderSoft hover:border-handshake-border'
                }`}
              >
                <span>{m.label}</span>
                {mode === m.value && <span className="w-2 h-2 rounded-full bg-handshake-blue" />}
              </button>
            ))}
          </div>

          {mode === 'error' && errorMessage && (
            <div className="rounded-lg border border-red-100 bg-red-50 p-3">
              <div className="flex gap-2">
                <svg className="w-4 h-4 text-red-600 flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10" />
                  <line x1="12" y1="8" x2="12.01" y2="12" />
                  <line x1="12" y1="16" x2="12.01" y2="16" />
                </svg>
                <p className="text-xs text-red-700 leading-relaxed">{errorMessage}</p>
              </div>
              <button
                onClick={handleRetry}
                className="mt-2 w-full inline-flex items-center justify-center gap-1 rounded-lg border border-red-200 bg-white px-3 py-1.5 text-xs font-medium text-red-700 hover:bg-red-50 transition-colors"
              >
                <svg className="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="1 4 12 9 23 4" />
                  <polyline points="1 20 12 15 23 20" />
                </svg>
                Retry
              </button>
            </div>
          )}

          <div className="pt-2 border-t border-handshake-border">
            <p className="text-[10px] uppercase tracking-wider text-handshake-muted font-semibold whitespace-nowrap">
              All data is invented
            </p>
            <p className="text-xs text-handshake-mutedSoft leading-relaxed">
              Student, recruiters, university, and messages are 100% made-up for
              this demo. No real personal data is used.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

export default DemoControlsDrawer;
