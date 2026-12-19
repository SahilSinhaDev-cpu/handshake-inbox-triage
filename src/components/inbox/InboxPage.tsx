import { useState, useEffect, useCallback } from 'react';
import { ArrowLeft } from 'lucide-react';
import type { Message } from '../../data/schema';
import { inboxService } from '../../services/inboxService';
import type { DemoMode } from '../../services/inboxService';
import { PRIORITY_RANK } from '../../data/messages';
import { MessageList } from './MessageList';
import { ConversationPane } from './ConversationPane';
import { EmptyState } from './EmptyState';
import { DemoControlsDrawer } from '../shell/DemoControlsDrawer';
import { useToast } from '../toast';
import { ToastContainer } from '../shell/ToastContainer';

const SKELETON_COUNT = 8;

function SkeletonRow() {
  return (
    <div className="flex items-center gap-3 rounded-lg p-3 animate-pulse">
      <div className="h-9 w-9 rounded-full bg-handshake-borderSoft" />
      <div className="flex-1 space-y-2">
        <div className="h-3 w-3/4 skeleton" />
        <div className="h-3 w-1/2 skeleton" />
        <div className="h-4 w-full skeleton" />
      </div>
    </div>
  );
}

function SkeletonList() {
  return (
    <div className="p-4 space-y-1">
      {Array.from({ length: SKELETON_COUNT }).map((_, i) => (
        <SkeletonRow key={i} />
      ))}
    </div>
  );
}

function ErrorInline({ onRetry }: { onRetry: () => void }) {
  return (
    <div className="flex h-full flex-col items-center justify-center py-20 text-center rounded-xl border border-dashed border-handshake-border bg-handshake-border/30">
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-red-50 text-red-600 mb-4">
        <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="10" />
          <line x1="12" y1="8" x2="12.01" y2="12" />
          <line x1="12" y1="16" x2="12.01" y2="16" />
        </svg>
      </div>
      <h3 className="font-semibold text-handshake-ink text-sm">Unable to load inbox</h3>
      <p className="mt-1 text-xs text-handshake-muted max-w-xs">
        Something went wrong while fetching your messages.
      </p>
      <button onClick={onRetry} className="mt-6 btn-primary text-xs px-3.5 py-2">
        Try again
      </button>
    </div>
  );
}

export function InboxPage() {
  const { toast } = useToast();
  const [demoMode, setDemoMode] = useState<DemoMode>('default');
  const [error, setError] = useState<string | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [sending, setSending] = useState(false);
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [focusedIndex, setFocusedIndex] = useState<number | null>(null);

  const [isMobile, setIsMobile] = useState<boolean | null>(null);

  const handleRetry = useCallback(() => {
    setError(null);
    setDemoMode('default');
  }, []);

  const handleSelect = useCallback((msg: Message) => {
    setSelectedId(msg.id);
    setFocusedIndex(null);
    void inboxService.markRead(msg.id).catch(() => {});
  }, []);

  const handleArchive = useCallback(async (id: string) => {
    const msg = messages.find((m) => m.id === id);
    if (!msg) return;
    const originalStatus = msg.status;
    try {
      await inboxService.archiveMessage(id);
      toast({
        type: 'success',
        message: 'Archived',
        action: {
          label: 'Undo',
          onClick: () => {
            setMessages((prev) =>
              prev.map((m) => (m.id === id ? { ...m, status: originalStatus } : m))
            );
            if (selectedId === id) setSelectedId(id);
          },
        },
      });
      setMessages((prev) =>
        prev.map((m) => (m.id === id ? { ...m, status: 'archived' } : m))
      );
      if (selectedId === id) setSelectedId(null);
    } catch {
      setError('Failed to archive message.');
    }
  }, [selectedId, toast, messages]);

  const handleSendReply = useCallback(async (body: string) => {
    const msg = messages.find((m) => m.id === selectedId);
    if (!msg) return;
    setSending(true);
    try {
      await inboxService.sendReply(msg.threadId, body);
      toast({ type: 'success', message: 'Reply sent' });
    } catch {
      toast({ type: 'error', message: 'Failed to send reply.' });
    } finally {
      setSending(false);
    }
  }, [messages, selectedId, toast]);

  useEffect(() => {
    setIsMobile(window.innerWidth < 768);
    const onResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const el = e.target instanceof HTMLElement ? e.target : null;
      if (el?.tagName === 'INPUT' || el?.tagName === 'TEXTAREA' || el?.isContentEditable) return;
      if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
        e.preventDefault();
        const visible = messages.filter((m) => m.status !== 'archived');
        if (visible.length === 0) return;
        let next = focusedIndex ?? 0;
        if (e.key === 'ArrowUp') next = Math.max(0, next - 1);
        else next = Math.min(visible.length - 1, next + 1);
        setFocusedIndex(next);
        setSelectedId(visible[next]?.id ?? null);
      } else if (e.key === 'Enter') {
        if (selectedId) {
          e.preventDefault();
          void inboxService.markRead(selectedId).catch(() => {});
        }
      } else if (e.key === 'e') {
        if (selectedId) {
          e.preventDefault();
          handleArchive(selectedId);
        }
      } else if (e.key === 'r') {
        if (selectedId && !isMobile) {
          e.preventDefault();
          const composer = document.querySelector('textarea[aria-label="Reply composer"]') as HTMLTextAreaElement | null;
          composer?.focus();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [messages, selectedId, focusedIndex, isMobile, handleArchive]);

  // Auto-select highest-priority unread message on desktop first load.
  useEffect(() => {
    if (isMobile === false && !selectedId && messages.length > 0 && focusedIndex === null) {
      const unread = messages.filter((m) => !m.read && m.status !== 'archived');
      if (unread.length > 0) {
        const sorted = [...unread].sort(
          (a, b) =>
            PRIORITY_RANK[a.priority] - PRIORITY_RANK[b.priority] ||
            new Date(b.sentAt).getTime() - new Date(a.sentAt).getTime()
        );
        setSelectedId(sorted[0].id);
        setFocusedIndex(0);
      }
    }
  }, [isMobile, messages, selectedId, focusedIndex]);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      setError(null);
      if (demoMode === 'default') {
        setLoading(true);
        try {
          const data = await inboxService.listMessages();
          if (!cancelled) setMessages(data);
        } catch (e) {
          setError(e instanceof Error ? e.message : 'Failed to load messages.');
        } finally {
          if (!cancelled) setLoading(false);
        }
      } else if (demoMode === 'loading') {
        setMessages([]);
        setLoading(true);
      } else if (demoMode === 'empty') {
        setMessages([]);
        setLoading(false);
      } else if (demoMode === 'error') {
        setMessages([]);
        setLoading(false);
        setError('Unable to load messages. Please try again.');
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [demoMode]);

  const unreadCount = messages.filter((m) => !m.read && m.status !== 'archived').length;

  const showLoading = demoMode === 'loading' || loading;
  const showEmpty =
    demoMode === 'empty' ||
    (!error && messages.length === 0 && demoMode === 'default');
  const showError = demoMode === 'error' || (error && demoMode === 'default');

  const visibleMessages = messages.filter((m) => m.status !== 'archived');

  const mobileConversation =
    isMobile && selectedId ? (
      <div className="flex flex-col h-full border-l border-handshake-border bg-handshake-surface">
        <div className="flex items-center justify-between border-b border-handshake-border px-4 py-3 bg-handshake-surface">
          <button
            onClick={() => setSelectedId(null)}
            className="flex items-center gap-2 text-sm font-medium text-handshake-blue"
            aria-label="Back to inbox"
          >
            <ArrowLeft className="w-3 h-3" /> Back
          </button>
          <span className="font-semibold text-handshake-ink text-sm">
            Conversation
          </span>
        </div>
        <ConversationPane
          message={messages.find((m) => m.id === selectedId) ?? null}
          onArchive={handleArchive}
          onSendReply={handleSendReply}
          sending={sending}
        />
      </div>
    ) : null;

  return (
    <>
      <ToastContainer />
      <DemoControlsDrawer
        mode={demoMode}
        setMode={setDemoMode}
        retry={handleRetry}
        errorMessage={error}
      />
      <div className="flex flex-col h-full min-h-[calc(100vh-56px)]">
        <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-handshake-border bg-handshake-surface px-6 py-4">
          <div>
            <h1 className="font-bold text-handshake-ink text-sm tracking-tight">Inbox</h1>
            <p className="text-[11px] text-handshake-muted uppercase tracking-wider mt-0.5">
              {unreadCount} unread {unreadCount === 1 ? 'message' : 'messages'} •
              Riverstone State University
            </p>
          </div>
          <div className="mt-3 md:mt-0 flex items-center gap-2">
            <span className="hidden md:inline-flex items-center gap-1 rounded-full border border-handshake-lime/30 bg-handshake-lime/10 px-2 py-0.5 text-[10px] font-semibold text-handshake-navy">
              <span className="w-1.5 h-1.5 rounded-full bg-handshake-lime animate-pulse" />{' '}
              Active on Handshake
            </span>
          </div>
        </div>

        <div className="flex-1 min-h-[calc(100vh-56px)]">
          {!isMobile ? (
            <>
              <div className="grid lg:grid-cols-[minmax(360px,420px)_1fr] h-full">
                <div className="min-h-0 overflow-y-auto border-r border-handshake-border bg-handshake-surface">
                  {showLoading ? (
                    <SkeletonList />
                  ) : showError ? (
                    <ErrorInline onRetry={handleRetry} />
                  ) : showEmpty ? (
                    <EmptyState onRetry={handleRetry} />
                  ) : (
                    <MessageList
                      messages={messages}
                      selectedId={selectedId}
                      onSelect={handleSelect}
                      onArchive={handleArchive}
                      onFilterChange={setActiveFilter}
                      activeFilter={activeFilter}
                      searchQuery={searchQuery}
                      onSearchChange={setSearchQuery}
                    />
                  )}
                </div>
                <div className="min-h-0 overflow-y-auto flex flex-col">
                  {selectedId ? (
                    <ConversationPane
                      message={messages.find((m) => m.id === selectedId) ?? null}
                      onArchive={handleArchive}
                      onSendReply={handleSendReply}
                      sending={sending}
                    />
                  ) : (
                    <div className="flex h-full flex-col items-center justify-center py-20 text-center">
                      <MoreIcon className="w-7 h-7" />
                      <h3 className="font-semibold text-handshake-ink text-sm">Select a conversation</h3>
                      <p className="mt-1 text-xs text-handshake-muted">
                        Choose a message from your inbox to view the thread.
                      </p>
                    </div>
                  )}
                </div>
                {!isMobile && selectedId === null && visibleMessages.length > 0 && (
                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 flex items-center gap-1 rounded-full border border-handshake-border bg-handshake-surface/90 backdrop-blur px-3 py-1.5 text-[10px] text-handshake-muted">
                    <span className="text-handshake-ink font-medium">↑↓</span>
                    <span>navigate · </span>
                    <span className="text-handshake-ink font-medium">Enter</span>
                    <span> open · </span>
                    <span className="text-handshake-ink font-medium">e</span>
                    <span> archive · </span>
                    <span className="text-handshake-ink font-medium">r</span>
                    <span> reply</span>
                  </div>
                )}
              </div>
            </>
          ) : (
            <>
              {mobileConversation ?? (
                <>
                  {showLoading ? (
                    <SkeletonList />
                  ) : showError ? (
                    <ErrorInline onRetry={handleRetry} />
                  ) : showEmpty ? (
                    <EmptyState onRetry={handleRetry} />
                  ) : (
                    <MessageList
                      messages={messages}
                      selectedId={null}
                      onSelect={handleSelect}
                      onArchive={handleArchive}
                      onFilterChange={setActiveFilter}
                      activeFilter={activeFilter}
                      searchQuery={searchQuery}
                      onSearchChange={setSearchQuery}
                    />
                  )}
                </>
              )}
            </>
          )}
        </div>
      </div>
    </>
  );
}

function MoreIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="1" />
      <circle cx="19" cy="12" r="1" />
      <circle cx="5" cy="12" r="1" />
    </svg>
  );
}

export default InboxPage;
