import { Paperclip, ChevronRight } from 'lucide-react';
import type { Message } from '../../data/schema';
import { CATEGORY_COLORS } from '../../data/messages';

interface MessageListItemProps {
  message: Message;
  isSelected: boolean;
  onSelect: (message: Message) => void;
  onArchive: (id: string) => void;
}

export function MessageListItem({
  message,
  isSelected,
  onSelect,
  onArchive,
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

  return (
    <div
      data-testid="message-item"
      className={`group relative flex items-center gap-3 rounded-lg border border-transparent p-3 transition-colors cursor-pointer
        hover:bg-handshake-borderSoft hover:border-handshake-border/50
        ${isSelected ? 'bg-handshake-blueSoft border-handshake-blue shadow-sm' : ''}`}
      onClick={handleClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter') onSelect(message);
      }}
    >
      <div className="flex h-9 w-9 items-center justify-center rounded-full overflow-hidden flex-shrink-0 border border-handshake-border">
        <img
          src={message.sender.avatarUrl}
          alt=""
          className="w-full h-full object-cover"
        />
      </div>
      {!message.read && (
        <div className="absolute left-2 top-2 h-2 w-2 rounded-full bg-handshake-lime border-2 border-handshake-surface" />
      )}
      <div className="flex-1 min-w-0">
        <div className="flex items-baseline justify-between gap-2">
          <p className="truncate font-semibold text-handshake-ink text-sm leading-tight">
            {message.sender.name}
          </p>
          <p className="text-[10px] text-handshake-mutedSoft whitespace-nowrap">
            {timeAgo(message.sentAt)}
          </p>
        </div>
        <div className="flex items-center gap-2 mt-0.5">
          <span
            className={`px-1.5 py-0.5 rounded text-[9px] font-semibold border ${CATEGORY_COLORS[message.category]}`}
          >
            {message.sender.company}
          </span>
          {message.hasAttachment && (
            <Paperclip className="w-3 h-3 text-handshake-mutedSoft" />
          )}
        </div>
        <p className="mt-1 line-clamp-1 text-[12px] text-handshake-muted leading-snug">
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
        className="opacity-0 group-hover:opacity-100 flex items-center justify-center h-8 w-8 rounded-lg text-handshake-mutedSoft hover:bg-red-50 hover:text-red-600 transition-colors"
      >
        <ChevronRight className="w-3.5 h-3.5" />
      </button>
    </div>
  );
}
