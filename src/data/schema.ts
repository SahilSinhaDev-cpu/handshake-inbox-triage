export type MessageCategory = 'interview' | 'application' | 'general' | 'networking';
export type MessagePriority = 'interview' | 'needs_reply' | 'mass' | 'fyi';
export type MessageStatus = 'unread' | 'read' | 'archived';
export type DemoMode = 'default' | 'loading' | 'empty' | 'error';

export interface Recruiter {
  id: string;
  name: string;
  company: string;
  role: string;
  avatarUrl: string;
  isRecruiter: boolean;
}

export interface Message {
  id: string;
  threadId: string;
  sender: Recruiter;
  subject: string;
  body: string;
  preview: string;
  sentAt: string; // ISO
  read: boolean;
  category: MessageCategory;
  priority: MessagePriority;
  status: MessageStatus;
  hasAttachment: boolean;
  interviewDate?: string; // only for interview category
}

export interface FilterOption {
  value: string;
  label: string;
  count: number;
}

export interface DemoState {
  mode: DemoMode;
  errorMessage: string | null;
}
