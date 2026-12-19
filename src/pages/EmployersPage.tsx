import { Building2 } from 'lucide-react';

export function EmployersPage() {
  return (
    <div className="p-6">
      <div className="flex items-center gap-2 mb-6">
        <Building2 className="w-4 h-4 text-handshake-mutedSoft" />
        <h2 className="font-semibold text-handshake-ink text-sm">Employers</h2>
      </div>
      <div className="rounded-xl border border-handshake-border bg-handshake-surface shadow-card p-6 text-center">
        <p className="text-handshake-ink text-sm">Employer profiles and company collections appear here.</p>
        <p className="mt-1 text-xs text-handshake-muted">This prototype focuses on the Inbox feature.</p>
      </div>
    </div>
  );
}
