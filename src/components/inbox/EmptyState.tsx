import { Inbox, RefreshCw } from 'lucide-react';

interface EmptyStateProps {
  onRetry: () => void;
}

export function EmptyState({ onRetry }: EmptyStateProps) {
  return (
    <div className="flex h-full flex-col items-center justify-center py-20 text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-handshake-borderSoft text-handshake-mutedSoft mb-4">
        <Inbox className="w-7 h-7" />
      </div>
      <h3 className="font-semibold text-handshake-ink text-sm">Your inbox is empty</h3>
      <p className="mt-1 text-xs text-handshake-muted max-w-xs">
        You're all caught up — no messages match your current filters.
      </p>
      <button
        onClick={onRetry}
        className="mt-6 btn-primary text-xs px-3.5 py-2"
        aria-label="Refresh inbox"
      >
        <RefreshCw className="w-3 h-3 mr-1.5" /> Refresh
      </button>
    </div>
  );
}
