import { useState, useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { Header } from './Header';
import { SidebarNav } from './SidebarNav';

export function ShellLayout() {
  const [isMobileDrawerOpen, setIsMobileDrawerOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isMobileDrawerOpen) {
        setIsMobileDrawerOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isMobileDrawerOpen]);

  return (
    <div className="min-h-screen bg-handshake-body">
      <Header />
      {/* Mobile hamburger (overlays header on small screens) */}
      <button
        onClick={() => setIsMobileDrawerOpen((open) => !open)}
        className="lg:hidden fixed top-4 left-4 z-50 flex items-center justify-center w-10 h-10 rounded-lg border border-handshake-border bg-handshake-surface text-handshake-ink shadow-card hover:bg-handshake-borderSoft transition-colors"
        aria-label={isMobileDrawerOpen ? 'Close navigation' : 'Open navigation'}
        aria-expanded={isMobileDrawerOpen}
      >
        {isMobileDrawerOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
      </button>
      {/* Mobile backdrop */}
      {isMobileDrawerOpen && (
        <div
          className="lg:hidden fixed inset-0 z-40 bg-black/40 backdrop-blur-sm"
          onClick={() => setIsMobileDrawerOpen(false)}
          aria-hidden="true"
        />
      )}
      <div className="flex">
        <SidebarNav
          isMobileDrawer={isMobileDrawerOpen}
          onClose={() => setIsMobileDrawerOpen(false)}
        />
        <main className="flex-1 relative">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
