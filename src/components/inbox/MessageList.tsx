import { Search, Inbox, Archive } from 'lucide-react';
import type { Message } from '../../data/schema';
import { MessageListItem } from './MessageListItem';
import { FILTERS } from '../../data/messages';

interface MessageListProps {
  messages: Message[];
  selectedId: string | null;
  onSelect: (message: Message) => void;
  onArchive: (id: string) => void;
  onFilterChange: (value: string) => void;
  activeFilter: string;
  searchQuery: string;
  onSearchChange: (value: string) => void;
}

export function MessageList({
  messages,
  selectedId,
  onSelect,
  onArchive,
  onFilterChange,
  activeFilter,
  searchQuery,
  onSearchChange,
}: MessageListProps) {
  const filtered = messages
    .filter((m) => {
      if (activeFilter === 'unread') return !m.read;
      if (activeFilter !== 'all') return m.category === activeFilter;
      return true;
    })
    .filter((m) => {
      const q = searchQuery.toLowerCase();
      return (
        m.sender.name.toLowerCase().includes(q) ||
        m.sender.company.toLowerCase().includes(q) ||
        m.subject.toLowerCase().includes(q) ||
        m.preview.toLowerCase().includes(q)
      );
    })
    .sort((a, b) => new Date(b.sentAt).getTime() - new Date(a.sentAt).getTime());

  return (
    <div className="flex flex-col h-full border-r border-handshake-border bg-handshake-surface">
      <div className="flex h-12 items-center justify-between border-b border-handshake-border px-4 bg-handshake-surface">
        <div className="flex items-center gap-2">
          <Inbox className="w-4 h-4 text-handshake-mutedSoft" />
          <span className="font-semibold text-handshake-ink text-sm">Inbox</span>
        </div>
        <div className="flex items-center gap-2">
          <button
            className="flex h-8 w-8 items-center justify-center rounded-lg text-handshake-mutedSoft hover:bg-handshake-borderSoft hover:text-handshake-ink transition-colors"
            aria-label="Compose new message"
          >
            <Archive className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="p-3 space-y-3">
        <div className="flex flex-wrap gap-2">
          {FILTERS.map((f) => {
            const active = activeFilter === f.value;
            const count = messages.filter((m) => {
              if (f.value === 'unread') return !m.read;
              if (f.value === 'all') return true;
              return m.category === f.value;
            }).length;
            return (
              <button
                key={f.value}
                onClick={() => onFilterChange(f.value)}
                className={`flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? 'bg-handshake-blueSoft border-handshake-blue text-handshake-blue'
                    : 'border-transparent text-handshake-ink hover:bg-handshake-borderSoft'
                }`}
              >
                {f.label} <span className="bg-black/5 px-1.5 rounded text-[10px]">{count}</span>
              </button>
            );
          })}
        </div>

        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-handshake-mutedSoft" />
          <input
            type="search"
            placeholder="Search messages…"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="input pl-9 w-full"
            aria-label="Search messages"
          />
        </div>

        <div className="flex-1 overflow-y-auto no-scrollbar">
          {filtered.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-12 text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-handshake-borderSoft text-handshake-mutedSoft mb-3">
                <Inbox className="w-5 h-5" />
              </div>
              <h3 className="font-semibold text-handshake-ink text-sm">No matching messages</h3>
              <p className="mt-1 text-xs text-handshake-muted">
                Try adjusting your filter or search terms.
              </p>
            </div>
          ) : (
            <div className="space-y-0.5">
              {filtered.map((message) => (
                <MessageListItem
                  key={message.id}
                  message={message}
                  isSelected={selectedId === message.id}
                  onSelect={onSelect}
                  onArchive={onArchive}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
