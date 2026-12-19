import { User } from 'lucide-react';

export function ProfilePage() {
  return (
    <div className="p-6">
      <div className="flex items-center gap-2 mb-6">
        <User className="w-4 h-4 text-handshake-mutedSoft" />
        <h2 className="font-semibold text-handshake-ink text-sm">Profile</h2>
      </div>
      <div className="rounded-xl border border-handshake-border bg-handshake-surface shadow-card p-6">
        <div className="flex items-center gap-4">
          <div className="h-12 w-12 rounded-full overflow-hidden border border-handshake-border">
            <img
              src="https://ui-avatars.com/api/?name=Jordan+Avery&background=B4E01A&color=0F1B33&bold=true"
              alt=""
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <p className="font-semibold text-handshake-ink text-sm">Jordan Avery</p>
            <p className="text-xs text-handshake-muted">Computer Science • Riverstone State University • Class of 2026</p>
          </div>
        </div>
        <p className="mt-4 text-xs text-handshake-muted">Profile details and document uploads appear here.</p>
      </div>
    </div>
  );
}
