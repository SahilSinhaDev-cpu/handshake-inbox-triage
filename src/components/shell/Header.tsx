import { Menu, Search, Bell, Settings, LogOut, ShieldCheck } from 'lucide-react';
import { useToast } from '../toast';

interface HeaderProps {
  onMenuToggle?: () => void;
}

export function Header({ onMenuToggle }: HeaderProps) {
  const { toast } = useToast();

  return (
    <header className="sticky top-0 z-20 border-b border-handshake-border bg-handshake-surface/95 backdrop-blur supports-[backdrop-filter]:bg-handshake-surface/80">
      <div className="flex items-center justify-between px-6 h-14">
        {/* Left: mobile menu + logo */}
        <div className="flex items-center gap-3">
          {onMenuToggle && (
            <button
              onClick={onMenuToggle}
              className="md:hidden flex items-center justify-center w-8 h-8 rounded-lg text-handshake-ink hover:bg-handshake-borderSoft transition-colors"
              aria-label="Open navigation menu"
              aria-expanded={false}
            >
              <Menu className="w-5 h-5" />
            </button>
          )}
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-handshake-lime text-handshake-navy font-bold text-xs tracking-tight shadow-sm">
            H
          </div>
          <span className="font-bold text-handshake-ink tracking-tight text-sm">
            Handshake<span className="text-handshake-muted">Student</span>
          </span>
        </div>

        {/* Center: search */}
        <div className="hidden md:flex flex-1 max-w-xl mx-10">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-handshake-mutedSoft" />
            <input
              type="search"
              placeholder="Search jobs, employers, events…"
              className="input pl-10"
              aria-label="Global search"
            />
          </div>
        </div>

        {/* Right: prototype badge + actions + avatar */}
        <div className="flex items-center gap-3 ml-auto">
          <span className="inline-flex items-center gap-1 rounded-full border border-handshake-lime/30 bg-handshake-lime/10 px-2 py-0.5 text-[10px] font-semibold text-handshake-navy whitespace-nowrap">
            Prototype with made-up data
          </span>
          <div className="hidden md:flex flex-col items-end gap-1">
            <button
              className="btn-ghost text-[10px] uppercase tracking-wider text-handshake-muted font-medium px-2 py-1"
              aria-label="Notifications"
              onClick={() => toast({ type: 'info', message: 'No new notifications' })}
            >
              <Bell className="mr-1.5 w-3 h-3" /> Notifications
            </button>
          </div>
          <div className="flex items-center gap-3 md:gap-4">
            <button
              className="hidden md:flex items-center gap-2 btn-ghost px-3 py-2 text-sm font-medium"
              aria-label="Account settings"
              onClick={() => toast({ type: 'info', message: 'Settings opened' })}
            >
              <Settings className="w-4 h-4" /> Settings
            </button>
            <button
              className="hidden md:flex items-center gap-2 btn-primary text-xs px-3 py-2"
              onClick={() => toast({ type: 'info', message: 'Signed out (demo)' })}
              aria-label="Sign out"
            >
              <LogOut className="w-3 h-3" /> Sign out
            </button>
            <button
              className="relative h-9 w-9 rounded-full border border-handshake-border overflow-hidden"
              aria-label="Student profile"
            >
              <img
                src="https://ui-avatars.com/api/?name=Jordan+Avery&background=B4E01A&color=0F1B33&bold=true"
                alt="Student avatar"
                className="absolute inset-0 w-full h-full object-cover"
              />
              <span className="absolute -right-1 -bottom-1 flex h-2 w-2 items-center justify-center rounded-full bg-handshake-lime border-2 border-handshake-surface">
                <ShieldCheck className="w-[8px] h-[8px] text-handshake-navy" />
              </span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
