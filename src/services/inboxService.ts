import type { Message, DemoMode } from '../data/schema';
import { MESSAGES, FILTERS } from '../data/messages';

// --------------------------------------------------------
// Simulated async service layer.
//
// Keeps state in clean local mock data while exposing an
// async, promise-based API. Swapping in a real backend later
// is trivial: replace these functions with fetch calls to the
// same endpoints and keep the component layer unchanged.
// --------------------------------------------------------

const LATENCY_MS = 300;

const delay = (ms = LATENCY_MS) => new Promise((resolve) => setTimeout(resolve, ms));

// Working copy of mock data so demo-mode mutations don't
// corrupt the canonical dataset.
let _messages = [...MESSAGES];

export const inboxService = {
  /** Fetch all messages (respects demo mode set via setDemoMode). */
  async listMessages(): Promise<Message[]> {
    await delay();
    return [..._messages];
  },

  /** Mark a single message as read. */
  async markRead(messageId: string): Promise<Message> {
    await delay();
    const msg = _messages.find((m) => m.id === messageId);
    if (!msg) throw new Error('Message not found');
    msg.read = true;
    msg.status = 'read';
    return { ...msg };
  },

  /** Archive a message. */
  async archiveMessage(messageId: string): Promise<void> {
    await delay();
    const msg = _messages.find((m) => m.id === messageId);
    if (!msg) throw new Error('Message not found');
    msg.status = 'archived';
  },

  /** Send a reply (returns the new message). */
  async sendReply(threadId: string, body: string): Promise<Message> {
    await delay();
    const thread = _messages.find((m) => m.threadId === threadId);
    if (!thread) throw new Error('Thread not found');
    const reply: Message = {
      id: `msg-reply-${Date.now()}`,
      threadId,
      sender: STUDENT_SENDER,
      subject: `Re: ${thread.subject}`,
      body,
      preview: body.slice(0, 100),
      sentAt: new Date().toISOString(),
      read: true,
      category: thread.category,
      priority: thread.priority,
      status: 'read',
      hasAttachment: false,
    };
    _messages.push(reply);
    return reply;
  },

  /** Toggle demo mode for edge-state inspection. */
  setDemoMode(mode: DemoMode): void {
    if (mode === 'loading') {
      _messages = []; // skeletons shown while "loading"
    } else if (mode === 'empty') {
      _messages = [];
    } else if (mode === 'error') {
      _messages = [];
    } else {
      _messages = [...MESSAGES];
    }
  },

  /** Force the service to throw on the next call (error state). */
  async failNext(): Promise<never> {
    await delay();
    throw new Error('Unable to load messages. Please try again.');
  },
};

const STUDENT_SENDER = {
  id: 'student-1',
  name: 'Jordan Avery',
  company: 'Riverstone State University',
  role: 'Student',
  avatarUrl: 'https://ui-avatars.com/api/?name=Jordan+Avery&background=B4E01A&color=0F1B33&bold=true',
  isRecruiter: false,
};

export { FILTERS };
export type { DemoMode, Message, Recruiter } from '../data/schema';
