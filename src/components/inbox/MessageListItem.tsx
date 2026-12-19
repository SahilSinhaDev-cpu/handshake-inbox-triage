import { Paperclip, ChevronRight } from 'lucide-react';
import type { Message } from '../../data/schema';
import { CATEGORY_COLORS, PRIORITY_COLORS, PRIORITY_LABELS } from '../../data/messages';

interface MessageListItemProps {
  message: Message;
  isSelected: boolean;
  onSelect: (message: Message) => void;
  onArchive: (id: string) => void;
  onFocus?: () => void;
  onBlur?: () => void;
}

export function MessageListItem({
  message,
  isSelected,
  onSelect,
  onArchive,
  onFocus,
  onBlur,
}: MessageListItemProps) {
  const handleClick = (e: React.MouseEvent) => {
    const target = e.target as Element | null;
    if (target?.closest('[data-action="archive"]')) return;
    onSelect(message);
  };

  const timeAgo = (iso: string) => {
    const d = new Date(iso);
    const now = new Date();
    const diffMs = now.getTime() - d.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    const diffHours = Math.floor(diffMs / 3600000);
    if (diffHours < 24) return `${diffHours}h ago`;
    const diffDays = Math.floor(diffMs / 86400000);
    if (diffDays < 7) return `${diffDays}d ago`;
    return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
  };

  const baseClasses = `group relative flex items-center gap-3 rounded-lg border p-3 transition-colors cursor-pointer
    ${isSelected
      ? 'bg-handshake-blueSoft border-handshake-blue shadow-sm'
      : 'border-transparent hover:bg-handshake-borderSoft hover:border-handshake-border/50'}`;

  const focusClasses = isSelected
    ? 'ring-2 ring-handshake-blue ring-offset-1'
    : 'focus-visible:ring-2 focus-visible:ring-handshake-blue focus-visible:ring-offset-1';

  return (
    <div
      data-testid="message-item"
      className={`${baseClasses} ${focusClasses}`}
      onClick={handleClick}
      onFocus={onFocus}
      onBlur={onBlur}
      role="button"
      tabIndex={0}
      aria-label={message.read ? undefined : `Unread message from ${message.sender.name}`}
      onKeyDown={(e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          onSelect(message);
        } else if (e.key === 'e') {
          e.preventDefault();
          onArchive(message.id);
        }
      }}
    >
      {message.read ? null : (
        <div className="flex-shrink-0 w-1.5 h-full rounded-l-xl bg-handshake-lime opacity-70" />
      )}
      <div className="flex h-9 w-9 items-center justify-center rounded-full overflow-hidden flex-shrink-0 border border-handshake-border">
        <img
          src={message.sender.avatarUrl}
          alt=""
          className="w-full h-full object-cover"
        />
      </div>
      {!message.read && (
        <div className="absolute left-2 top-2 h-2.5 w-2.5 rounded-full bg-handshake-lime border-2 border-handshake-surface" />
      )}
      <div className="flex-1 min-w-0">
        <div className="flex items-baseline justify-between gap-2">
          <p className={`truncate ${message.read ? '' : 'font-bold'} text-handshake-ink text-sm leading-tight`}>
            {message.sender.name}
          </p>
          <p className="text-[10px] text-handshake-mutedSoft whitespace-nowrap">
            {timeAgo(message.sentAt)}
          </p>
        </div>
        <div className="flex items-center gap-2 mt-0.5">
          <span
            className={`px-1.5 py-0.5 rounded text-[9px] font-semibold border ${PRIORITY_COLORS[message.priority]}`}
            title={message.priority === 'mass' ? 'Sent to many students' : PRIORITY_LABELS[message.priority]}
          >
            {message.priority === 'mass' ? 'Mass' : PRIORITY_LABELS[message.priority]}
          </span>
          {message.hasAttachment && (
            <Paperclip className="w-3 h-3 text-handshake-mutedSoft" />
          )}
        </div>
        <p className={`mt-1 line-clamp-1 text-[12px] ${message.read ? 'text-handshake-muted' : 'text-handshake-ink font-medium'} leading-snug`}>
          {message.preview}
        </p>
      </div>
      <button
        data-action="archive"
        aria-label={`Archive message from ${message.sender.name}`}
        onClick={(e) => {
          e.stopPropagation();
          onArchive(message.id);
        }}
        className="opacity-0 group-hover:opacity-100 focus-visible:opacity-100 flex items-center justify-center h-8 w-8 rounded-lg text-handshake-mutedSoft hover:bg-red-50 hover:text-red-600 transition-colors"
      >
        <ChevronRight className="w-3.5 h-3.5" />
      </button>
    </div>
  );
}
