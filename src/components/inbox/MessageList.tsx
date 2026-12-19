import { useState } from 'react';
import { Search, Inbox, Archive } from 'lucide-react';
import type { Message } from '../../data/schema';
import { MessageListItem } from './MessageListItem';
import { FILTERS, PRIORITY_RANK } from '../../data/messages';

interface MessageListProps {
  messages: Message[];
  selectedId: string | null;
  onSelect: (message: Message) => void;
  onArchive: (id: string) => void;
  onFilterChange: (value: string) => void;
  activeFilter: string;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  isMobile?: boolean;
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
  isMobile = false,
}: MessageListProps) {
  const [sortOrder, setSortOrder] = useState<'priority' | 'newest'>('priority');

  const needsReplyCount = messages.filter(
    (m) => m.priority === 'needs_reply' && !m.read && m.status !== 'archived'
  ).length;
  const interviewCount = messages.filter(
    (m) => m.priority === 'interview' && !m.read && m.status !== 'archived'
  ).length;

  let filtered = messages
    .filter((m) => m.status !== 'archived')
    .filter((m) => {
      if (activeFilter === 'unread') return !m.read;
      if (activeFilter === 'interview') return m.category === 'interview';
      if (activeFilter === 'needs_reply') return m.priority === 'needs_reply';
      if (activeFilter === 'application') return m.category === 'application';
      if (activeFilter === 'networking') return m.category === 'networking';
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
    });

  if (sortOrder === 'priority') {
    filtered.sort(
      (a, b) =>
        PRIORITY_RANK[a.priority] - PRIORITY_RANK[b.priority] ||
        new Date(b.sentAt).getTime() - new Date(a.sentAt).getTime()
    );
  } else {
    filtered.sort(
      (a, b) => new Date(b.sentAt).getTime() - new Date(a.sentAt).getTime()
    );
  }

  return (
    <div className="flex flex-col h-full border-r border-handshake-border bg-handshake-surface">
      <div className="flex h-12 items-center justify-between border-b border-handshake-border px-4 bg-handshake-surface">
        <div className="flex items-center gap-2">
          <button
            className="flex h-8 w-8 items-center justify-center rounded-lg text-handshake-mutedSoft hover:bg-handshake-borderSoft hover:text-handshake-ink transition-colors"
            aria-label="Compose new message"
          >
            <Archive className="w-4 h-4" />
          </button>
        </div>
      </div>

      {(needsReplyCount > 0 || interviewCount > 0) && (
        <div className="px-4 py-2 border-b border-handshake-border bg-handshake-border/50">
          <div className="flex items-center gap-1.5 text-xs text-handshake-muted whitespace-nowrap">
            {needsReplyCount > 0 && (
              <button
                onClick={() => onFilterChange('needs_reply')}
                className="flex items-center gap-1 font-medium text-handshake-ink hover:text-handshake-blue underline-offset-4 hover:underline"
              >
                {needsReplyCount} need a reply
              </button>
            )}
            {needsReplyCount > 0 && interviewCount > 0 && (
              <span className="text-handshake-mutedSoft">·</span>
            )}
            {interviewCount > 0 && (
              <button
                onClick={() => onFilterChange('interview')}
                className="flex items-center gap-1 font-medium text-handshake-ink hover:text-handshake-blue underline-offset-4 hover:underline"
              >
                {interviewCount} interview invite{interviewCount !== 1 ? 's' : ''}
              </button>
            )}
          </div>
        </div>
      )}

      <div className="p-3 space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          {FILTERS.map((f) => {
            const active = activeFilter === f.value;
            const count = messages.filter((m) => {
              if (f.value === 'unread') return !m.read && m.status !== 'archived';
              if (f.value === 'interview') return m.category === 'interview' && m.status !== 'archived';
              if (f.value === 'needs_reply') return m.priority === 'needs_reply' && m.status !== 'archived';
              if (f.value === 'application') return m.category === 'application' && m.status !== 'archived';
              if (f.value === 'networking') return m.category === 'networking' && m.status !== 'archived';
              return m.status !== 'archived';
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
          <button
            onClick={() => setSortOrder((prev) => (prev === 'priority' ? 'newest' : 'priority'))}
            className="flex items-center gap-1.5 rounded-lg border border-handshake-border px-3 py-1.5 text-xs font-medium text-handshake-ink hover:bg-handshake-borderSoft transition-colors"
            aria-label={sortOrder === 'priority' ? 'Sort by newest first' : 'Sort by priority first'}
          >
            {sortOrder === 'priority' ? 'Newest first' : 'Priority first'}
          </button>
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

        <div className="flex-1 overflow-y-auto no-scrollbar pb-16">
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
