import type { Message, Recruiter, MessageCategory, MessagePriority } from './schema';

// --------------------------------------------------------
// 100% made-up data. Student, recruiters, university, and
// messages are entirely invented. Real company names are
// used only for recruiter employers (allowed by the brief).
// --------------------------------------------------------

export const STUDENT = {
  id: 'student-1',
  name: 'Jordan Avery',
  email: 'jordan.avery@riverstone.edu',
  university: 'Riverstone State University',
  major: 'Computer Science',
  graduationYear: 2026,
  avatarUrl: 'https://ui-avatars.com/api/?name=Jordan+Avery&background=B4E01A&color=0F1B33&bold=true',
};

const avatars: Record<string, string> = {
  'recruiter-1': 'https://ui-avatars.com/api/?name=Maya+Delgado&background=0066CC&color=fff&bold=true',
  'recruiter-2': 'https://ui-avatars.com/api/?name=Dean+Whitfield&background=8CC612&color=fff&bold=true',
  'recruiter-3': 'https://ui-avatars.com/api/?name=Priya+Nair&background=0F1B33&color=fff&bold=true',
  'recruiter-4': 'https://ui-avatars.com/api/?name=Luis+Ortega&background=0066CC&color=fff&bold=true',
  'recruiter-5': 'https://ui-avatars.com/api/?name=Sadie+Park&background=B4E01A&color=0F1B33&bold=true',
  'recruiter-6': 'https://ui-avatars.com/api/?name=Omar+Khalid&background=0F1B33&color=fff&bold=true',
};

const RECRUITERS: Recruiter[] = [
  {
    id: 'recruiter-1',
    name: 'Maya Delgado',
    company: 'Stripe',
    role: 'University Recruiter',
    avatarUrl: avatars['recruiter-1'],
    isRecruiter: true,
  },
  {
    id: 'recruiter-2',
    name: 'Dean Whitfield',
    company: 'Airbnb',
    role: 'Technical Recruiter, Early Career',
    avatarUrl: avatars['recruiter-2'],
    isRecruiter: true,
  },
  {
    id: 'recruiter-3',
    name: 'Priya Nair',
    company: 'Figma',
    role: 'Campus Programs Lead',
    avatarUrl: avatars['recruiter-3'],
    isRecruiter: true,
  },
  {
    id: 'recruiter-4',
    name: 'Luis Ortega',
    company: 'Shopify',
    role: 'Engineering Manager',
    avatarUrl: avatars['recruiter-4'],
    isRecruiter: true,
  },
  {
    id: 'recruiter-5',
    name: 'Sadie Park',
    company: 'Linear',
    role: 'Founding Engineer',
    avatarUrl: avatars['recruiter-5'],
    isRecruiter: true,
  },
  {
    id: 'recruiter-6',
    name: 'Omar Khalid',
    company: 'Notion',
    role: 'Talent Acquisition',
    avatarUrl: avatars['recruiter-6'],
    isRecruiter: true,
  },
];

const now = new Date();
const iso = (offsetDays: number, offsetHours = 0, offsetMinutes = 0) => {
  const d = new Date(now);
  d.setDate(d.getDate() + offsetDays);
  d.setHours(d.getHours() + offsetHours);
  d.setMinutes(d.getMinutes() + offsetMinutes);
  return d.toISOString();
};

export const MESSAGES: Message[] = [
  {
    id: 'msg-1',
    threadId: 'thread-1',
    sender: RECRUITERS[0],
    subject: 'Software Engineering Internship — Next Steps',
    body: `Hi Jordan,

Thanks for chatting at the Riverstone State career fair last week. We'd love to move you forward for our Summer 2026 Software Engineering Internship at Stripe.

Are you available for a 30-minute technical screen next week? I have openings on Tuesday and Thursday afternoons.

Best,
Maya`,
    preview: "Thanks for chatting at the Riverstone State career fair last week. We'd love to move you forward...",
    sentAt: iso(-2, -4),
    read: false,
    category: 'interview',
    priority: 'interview',
    status: 'unread',
    hasAttachment: false,
    interviewDate: iso(-2),
  },
  {
    id: 'msg-2',
    threadId: 'thread-2',
    sender: RECRUITERS[1],
    subject: 'Update on your Airbnb application',
    body: `Hi Jordan,

We've reviewed your application for the Product Design Intern role. Your portfolio stood out and we'd like to invite you to a virtual portfolio review.

Let me know what day works best for you, and I'll send over a calendar invite.

Congratulations,
Dean`,
    preview: "We've reviewed your application for the Product Design Intern role. Your portfolio stood out...",
    sentAt: iso(-3),
    read: true,
    category: 'application',
    priority: 'needs_reply',
    status: 'read',
    hasAttachment: false,
  },
  {
    id: 'msg-3',
    threadId: 'thread-3',
    sender: RECRUITERS[2],
    subject: 'Figma Campus Design Challenge',
    body: `Hi Jordan,

You're invited to Figma's annual Campus Design Challenge — a 48-hour design sprint with mentorship from our product team and a $5,000 prize for the winning team.

Registration closes Friday. Reply to this thread if you'd like to join the Riverstone State team.

Best,
Priya`,
    preview: "You're invited to Figma's annual Campus Design Challenge — a 48-hour design sprint...",
    sentAt: iso(-5),
    read: true,
    category: 'networking',
    priority: 'fyi',
    status: 'read',
    hasAttachment: true,
  },
  {
    id: 'msg-4',
    threadId: 'thread-4',
    sender: RECRUITERS[3],
    subject: 'Backend Engineering — Final Round',
    body: `Hi Jordan,

Congratulations on making it to the final round for Backend Engineering at Shopify!

We'd like to schedule a system design conversation with our engineering team. I have slots available on Monday morning or Wednesday afternoon.

Let me know what works and I'll confirm the details.

Luis`,
    preview: "Congratulations on making it to the final round for Backend Engineering at Shopify!",
    sentAt: iso(-1),
    read: false,
    category: 'interview',
    priority: 'interview',
    status: 'unread',
    hasAttachment: false,
    interviewDate: iso(-1),
  },
  {
    id: 'msg-5',
    threadId: 'thread-5',
    sender: RECRUITERS[4],
    subject: 'Quick question about your project',
    body: `Hi Jordan,

Saw your recent open-source contribution to the CLI tool — really impressive work. We're hiring founding engineers at Linear and would love to hear more about your experience building developer tools.

Do you have 15 minutes this week for a quick chat?

Sadie`,
    preview: "Saw your recent open-source contribution to the CLI tool — really impressive work.",
    sentAt: iso(-6, -2),
    read: true,
    category: 'networking',
    priority: 'needs_reply',
    status: 'read',
    hasAttachment: false,
  },
  {
    id: 'msg-6',
    threadId: 'thread-6',
    sender: RECRUITERS[5],
    subject: 'Notion Internship — Application received',
    body: `Hi Jordan,

Thanks for applying to the Notion Summer Internship program. We've received your application and our team is reviewing it now.

We'll be in touch within the next two weeks with next steps.

Best,
Omar`,
    preview: "Thanks for applying to the Notion Summer Internship program. We've received your application...",
    sentAt: iso(-10),
    read: true,
    category: 'application',
    priority: 'fyi',
    status: 'archived',
    hasAttachment: false,
  },
  {
    id: 'msg-7',
    threadId: 'thread-7',
    sender: RECRUITERS[0],
    subject: 'Re: Software Engineering Internship — Next Steps',
    body: `Hi Jordan,

Just following up on my earlier message. I'd love to get you scheduled for the technical screen before next week's deadline.

Let me know what works!

Maya`,
    preview: "Just following up on my earlier message. I'd love to get you scheduled...",
    sentAt: iso(-1, 3),
    read: false,
    category: 'interview',
    priority: 'needs_reply',
    status: 'unread',
    hasAttachment: false,
  },
  {
    id: 'msg-8',
    threadId: 'thread-8',
    sender: RECRUITERS[2],
    subject: 'Campus ambassador program',
    body: `Hi Jordan,

We're launching a Figma Campus Ambassador program at Riverstone State and thought you'd be a great fit. Ambassadors get early access to new features, swag, and a stipend for hosting events.

Interested? Let me know and I'll send over the application.

Priya`,
    preview: "We're launching a Figma Campus Ambassador program at Riverstone State...",
    sentAt: iso(-8),
    read: true,
    category: 'general',
    priority: 'fyi',
    status: 'read',
    hasAttachment: false,
  },
];

export const FILTERS: { value: string; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'unread', label: 'Unread' },
  { value: 'interview', label: 'Interviews' },
  { value: 'needs_reply', label: 'Needs reply' },
  { value: 'application', label: 'Applications' },
  { value: 'networking', label: 'Networking' },
];

export const PRIORITY_RANK: Record<MessagePriority, number> = {
  interview: 0,
  needs_reply: 1,
  fyi: 2,
  mass: 3,
};

export const PRIORITY_LABELS: Record<MessagePriority, string> = {
  interview: 'Interview invite',
  needs_reply: 'Needs reply',
  mass: 'Mass message',
  fyi: 'FYI',
};

export const PRIORITY_COLORS: Record<MessagePriority, string> = {
  interview: 'bg-handshake-blueSoft text-handshake-blue border-handshake-blue/30',
  needs_reply: 'bg-handshake-lime/10 text-handshake-navy border-handshake-lime/30',
  mass: 'bg-handshake-borderSoft text-handshake-muted border-handshake-border',
  fyi: 'bg-handshake-borderSoft text-handshake-muted border-handshake-border',
};

export const CATEGORY_LABELS: Record<MessageCategory, string> = {
  interview: 'Interview',
  application: 'Application',
  general: 'General',
  networking: 'Networking',
};

export const CATEGORY_COLORS: Record<MessageCategory, string> = {
  interview: 'bg-handshake-blueSoft text-handshake-blue border-handshake-blue/30',
  application: 'bg-handshake-blueSoft text-handshake-blue border-handshake-blue/30',
  general: 'bg-handshake-borderSoft text-handshake-muted border-handshake-border',
  networking: 'bg-handshake-borderSoft text-handshake-muted border-handshake-border',
};
