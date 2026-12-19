import { Briefcase, Calendar, Building2, User, MessageCircle, ArrowRight, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

type NavItem = {
  href: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  active?: boolean;
};

const NAV: NavItem[] = [
  { href: '/jobs', label: 'Jobs', icon: Briefcase },
  { href: '/events', label: 'Events', icon: Calendar },
  { href: '/employers', label: 'Employers', icon: Building2 },
  { href: '/inbox', label: 'Inbox', icon: MessageCircle },
  { href: '/profile', label: 'Profile', icon: User },
];

interface SidebarNavProps {
  isMobileDrawer?: boolean;
  onClose?: () => void;
  className?: string;
}

export function SidebarNav({ isMobileDrawer = false, onClose, className = '' }: SidebarNavProps) {
  const location = useLocation();

  return (
    <aside
      className={`${
        isMobileDrawer
          ? 'fixed inset-y-0 left-0 z-50 w-64 flex-col border-r border-handshake-border bg-handshake-surface shadow-card transform transition-transform duration-300 translate-x-0'
          : 'fixed inset-y-0 left-0 z-50 w-64 flex-col border-r border-handshake-border bg-handshake-surface shadow-card transform transition-transform duration-300 translate-x-full lg:translate-x-0 lg:static lg:z-auto lg:w-60 lg:border-r lg:bg-handshake-surface lg:shadow-sidebar'
      } ${className}`}
      aria-label="Main navigation"
    >
      {isMobileDrawer && (
        <div className="flex items-center justify-between px-4 py-4 border-b border-handshake-border">
          <h2 className="font-semibold text-handshake-ink text-sm">Handshake</h2>
          <button
            onClick={onClose}
            className="flex items-center justify-center w-8 h-8 rounded-lg text-handshake-ink hover:bg-handshake-borderSoft transition-colors"
            aria-label="Close navigation menu"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      )}
      <div className="flex-1 overflow-y-auto no-scrollbar py-8">
        <nav className="space-y-1 px-4">
          {NAV.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.href || (item.active && location.pathname === '/');
            return (
              <Link
                key={item.href}
                to={item.href}
                onClick={onClose}
                className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors ${
                  isActive
                    ? 'bg-handshake-blueSoft text-handshake-blue border border-transparent shadow-sm'
                    : 'text-handshake-mutedSoft hover:bg-handshake-borderSoft hover:text-handshake-ink'
                }`}
                aria-current={isActive ? 'page' : undefined}
              >
                <Icon className="w-4 h-4 flex-shrink-0" />
                <span className="font-medium">{item.label}</span>
                {isActive && <ArrowRight className="ml-auto w-3 h-3 text-handshake-blue opacity-50" />}
              </Link>
            );
          })}
        </nav>
        <div className="px-4 pt-6 pb-4 border-t border-handshake-border">
          <div className="flex items-center gap-3 p-2 rounded-lg border border-handshake-border/50 hover:bg-handshake-borderSoft cursor-pointer transition-colors">
            <div className="h-8 w-8 rounded-full overflow-hidden border border-handshake-border">
              <img
                src="https://ui-avatars.com/api/?name=Jordan+Avery&background=B4E01A&color=0F1B33&bold=true"
                alt="Student avatar"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex flex-col leading-tight">
              <span className="text-sm font-semibold text-handshake-ink">Jordan Avery</span>
              <span className="text-xs text-handshake-muted">Riverstone State • '26</span>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}

export default SidebarNav;