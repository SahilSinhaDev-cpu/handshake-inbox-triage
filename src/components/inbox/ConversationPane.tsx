import { useState } from 'react';
import type { Message } from '../../data/schema';

export function MessageBubble({ message }: { message: Message }) {
  const isMe = !message.sender.isRecruiter;
  const time = new Date(message.sentAt).toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
  });

  return (
    <div className={`flex ${isMe ? 'justify-end' : 'justify-start'} mb-4 px-2`}>
      <div
        className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed shadow-sm ${
          isMe
            ? 'bg-handshake-lime text-handshake-navy border border-handshake-limeDark/30 ml-auto'
            : 'bg-handshake-surface border border-handshake-border text-handshake-ink'
        }`}
      >
        {!isMe && (
          <p className="mb-1 text-[10px] font-semibold text-handshake-muted uppercase tracking-wider">
            {message.sender.name}
          </p>
        )}
        <p className="whitespace-pre-line">{message.body}</p>
        <div className="flex items-baseline gap-1.5 mt-1.5">
          <span className="text-[9px] text-handshake-mutedSoft">{time}</span>
          {message.read && (
            <span className="flex items-center gap-1">
              <CheckIcon className="w-3 h-3 text-handshake-mutedSoft" />
              <span className="text-[9px] text-handshake-mutedSoft">Read</span>
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

function CheckIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

const QUICK_REPLIES = [
  'Yes, I\'m available',
  'Can we reschedule?',
  'Thanks, not a fit right now',
];

interface ReplyComposerProps {
  value: string;
  onChange: (body: string) => void;
  onSend: (body: string) => void;
  sending: boolean;
}

export function ReplyComposer({ value, onChange, onSend, sending }: ReplyComposerProps) {
  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!value.trim() || sending) return;
    onSend(value.trim());
    onChange('');
  };

  return (
    <form onSubmit={handleSend} className="border-t border-handshake-border bg-handshake-surface p-4">
      <div className="flex items-end gap-2">
        <div className="relative flex-1">
          <textarea
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder="Write a reply…"
            rows={1}
            className="input h-10 w-full resize-none focus:ring-0 focus:border-transparent"
            aria-label="Reply composer"
          />
        </div>
        <button
          type="submit"
          disabled={!value.trim() || sending}
          className="btn-primary disabled:opacity-50"
        >
          {sending ? 'Sending…' : <SendIcon className="w-4 h-4" />}
        </button>
      </div>
    </form>
  );
}

function SendIcon({ className }: { className?: string }) {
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
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="5 12 14 5 19 12 14 19" />
    </svg>
  );
}

interface ConversationPaneProps {
  message: Message | null;
  onArchive: (id: string) => void;
  onSendReply: (body: string) => void;
  sending: boolean;
}

export function ConversationPane({
  message,
  onArchive,
  onSendReply,
  sending,
}: ConversationPaneProps) {
  const [draft, setDraft] = useState('');

  if (!message) {
    return (
      <div className="flex h-full flex-col items-center justify-center py-20 text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-handshake-borderSoft text-handshake-mutedSoft mb-4">
          <MoreIcon className="w-7 h-7" />
        </div>
        <h3 className="font-semibold text-handshake-ink text-sm">Select a conversation</h3>
        <p className="mt-1 text-xs text-handshake-muted">
          Choose a message from your inbox to view the thread.
        </p>
      </div>
    );
  }

  const daysWaiting = message.read
    ? null
    : Math.floor((new Date().getTime() - new Date(message.sentAt).getTime()) / 86400000);

  return (
    <div className="flex flex-col h-full border-l border-handshake-border bg-handshake-surface">
      <div className="flex items-center justify-between border-b border-handshake-border px-5 py-4 bg-handshake-surface">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full overflow-hidden border border-handshake-border">
            <img src={message.sender.avatarUrl} alt="" className="w-full h-full object-cover" />
          </div>
          <div className="min-w-0">
            <p className="font-semibold text-handshake-ink text-sm leading-tight truncate">
              {message.sender.name}
            </p>
            <p className="text-xs text-handshake-muted truncate">
              {message.sender.role} • {message.sender.company}
            </p>
            {daysWaiting !== null && daysWaiting > 0 && (
              <p className="mt-0.5 text-[10px] font-semibold text-handshake-blue whitespace-nowrap">
                Waiting {daysWaiting} day{daysWaiting !== 1 ? 's' : ''}
              </p>
            )}
          </div>
        </div>
        <button
          onClick={() => onArchive(message.id)}
          className="btn-danger text-xs px-2.5 py-1.5"
          aria-label="Archive conversation"
        >
          Archive
        </button>
      </div>

      <div className="flex-1 overflow-y-auto no-scrollbar p-5">
        <MessageBubble message={message} />
      </div>

      <div className="border-t border-handshake-border bg-handshake-surface p-4">
        <p className="mb-2 text-[10px] uppercase tracking-wider text-handshake-muted font-semibold">
          Quick reply
        </p>
        <div className="flex flex-wrap gap-2 mb-3">
          {QUICK_REPLIES.map((reply) => (
            <button
              key={reply}
              onClick={() => setDraft(reply)}
              disabled={sending}
              className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                sending
                  ? 'border-transparent text-handshake-mutedSoft opacity-50'
                  : 'border-handshake-border text-handshake-ink hover:bg-handshake-borderSoft hover:text-handshake-blue'
              }`}
            >
              {reply}
            </button>
          ))}
        </div>
        <ReplyComposer
          value={draft}
          onChange={setDraft}
          onSend={onSendReply}
          sending={sending}
        />
      </div>
    </div>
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
