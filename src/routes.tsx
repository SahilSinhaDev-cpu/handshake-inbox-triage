import { createBrowserRouter } from 'react-router-dom';
import { ShellLayout } from './components/shell/ShellLayout';
import { InboxPage } from './components/inbox/InboxPage';
import { JobsPage } from './pages/JobsPage';
import { EventsPage } from './pages/EventsPage';
import { EmployersPage } from './pages/EmployersPage';
import { ProfilePage } from './pages/ProfilePage';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <ShellLayout />,
    children: [
      { index: true, element: <InboxPage /> },
      { path: 'inbox', element: <InboxPage /> },
      { path: 'jobs', element: <JobsPage /> },
      { path: 'events', element: <EventsPage /> },
      { path: 'employers', element: <EmployersPage /> },
      { path: 'profile', element: <ProfilePage /> },
    ],
  },
]);
