import { useState, useCallback } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import type { DemoMode } from '../../services/inboxService';

type DemoControlsDrawerProps = {
  mode: DemoMode;
  setMode: (mode: DemoMode) => void;
  retry: () => void;
  errorMessage: string | null;
};

const MODES: { value: DemoMode; label: string; hint: string }[] = [
  { value: 'default', label: 'Default', hint: 'Realistic inbox with made-up data' },
  { value: 'loading', label: 'Loading (skeletons)', hint: 'Simulated async fetch' },
  { value: 'empty', label: 'Empty State', hint: 'No messages match filters' },
  { value: 'error', label: 'Error State + Retry', hint: 'Failed load with retry' },
];

export function DemoControlsDrawer({
  mode,
  setMode,
  retry,
  errorMessage,
}: DemoControlsDrawerProps) {
  const [open, setOpen] = useState(false);

  const handleRetry = useCallback(() => {
    setMode('default');
    retry();
  }, [setMode, retry]);

  return (
    <div className="fixed top-24 left-4 z-50 w-[340px] rounded-xl border border-handshake-border bg-handshake-surface shadow-card transition-all duration-200">
      <button
        onClick={() => setOpen((prev) => !prev)}
        className="flex w-full items-center gap-2 rounded-t-xl px-4 py-3 bg-handshake-surface text-handshake-navy font-semibold border-b border-handshake-border hover:bg-handshake-borderSoft"
        aria-expanded={open}
        aria-label="Toggle demo controls"
      >
        <span>Demo Controls</span>
        {open ? <ChevronUp className="w-4 h-4 ml-auto" /> : <ChevronDown className="w-4 h-4 ml-auto" />}
        <span className="ml-auto text-[10px] uppercase tracking-wider text-handshake-muted font-medium">
          Prototype with made-up data
        </span>
      </button>

      {open && (
        <div className="p-4 space-y-3">
          <p className="text-[11px] uppercase tracking-wider text-handshake-muted font-semibold mb-1">
            Simulate state
          </p>
          <div className="space-y-1.5">
            {MODES.map((m) => (
              <button
                key={m.value}
                onClick={() => {
                  setMode(m.value);
                  setOpen(false);
                }}
                className={`flex items-center justify-between w-full rounded-lg border px-3 py-2 text-left text-sm transition-colors ${
                  mode === m.value
                    ? 'bg-handshake-blueSoft border-handshake-blue text-handshake-blue font-medium shadow-sm'
                    : 'border-transparent text-handshake-ink hover:bg-handshake-borderSoft hover:border-handshake-border'
                }`}
              >
                <div className="flex items-center gap-2">
                  <span className="font-medium">{m.label}</span>
                  <span className="text-[10px] text-handshake-mutedSoft">{m.hint}</span>
                </div>
                {mode === m.value && (
                  <span className="w-2 h-2 rounded-full bg-handshake-blue" />
                )}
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

          <div className="pt-3 border-t border-handshake-border">
            <p className="text-[10px] uppercase tracking-wider text-handshake-muted font-semibold">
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
