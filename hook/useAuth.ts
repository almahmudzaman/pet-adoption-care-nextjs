'use client';

import { useRouter } from 'next/navigation';
import { useQueryClient } from '@tanstack/react-query';
import { toast } from 'react-hot-toast';

export const useAuth = () => {
  const router = useRouter();
  const queryClient = useQueryClient();

  const handleAuthError = (error: any) => {
    if (error?.response?.status === 401) {
      localStorage.removeItem('token');
      queryClient.clear();           // Clear cached data
      toast.error("Session expired. Please login again.");
      router.push('/login');
    }
  };

  return { handleAuthError };
};