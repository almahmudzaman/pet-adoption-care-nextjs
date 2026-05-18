'use client';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from 'react-hot-toast';
import { useState, useEffect } from 'react';
import { subscribeUser } from '@/lib/pusher';

export default function Providers({
  children,
}: {
  children: React.ReactNode;
}) {

  const [queryClient] = useState(() => new QueryClient());

  // Pusher Notification Subscription
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      // Replace with actual userId from your login response if possible
      const userId = "user-123"; // Temporary — improve this later
      subscribeUser(userId);
    }
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      {children}
      <Toaster position="top-center" />
    </QueryClientProvider>
  );
}