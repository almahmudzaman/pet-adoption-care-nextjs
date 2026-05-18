'use client';

import ProtectedRoute from "@/components_CSS/ProtectedRoute";
import { useQuery } from '@tanstack/react-query';
import api from "@/lib/api";
import { useAuth } from "@/hook/useAuth";
import { useEffect } from "react";
import Link from "next/link";

interface UserProfile {
  name: string;
  email: string;
  phone: string;
  address: string;
  gender: string;
}

function ProfileContent() {
  const { handleAuthError } = useAuth();

  const { data: user, isLoading, error } = useQuery({
    queryKey: ['profile'],
    queryFn: async () => {
      const res = await api.get('/adopters/profile');
      return res.data.data || res.data;
    },
  });

  // Handle 401 Unauthorized
  useEffect(() => {
    if (error) handleAuthError(error);
  }, [error, handleAuthError]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-base-200">
        <span className="loading loading-spinner loading-lg"></span>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-base-200">
        <p className="text-error text-xl">Failed to load profile</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-base-200 py-10">
      <div className="max-w-2xl mx-auto px-6">
        <h1 className="text-4xl font-bold mb-8">👤 My Profile</h1>

        <div className="card bg-base-100 shadow-xl">
          <div className="card-body space-y-6">

            {/* Avatar */}
            <div className="flex flex-col items-center">
              <div className="w-32 h-32 bg-base-300 rounded-full flex items-center justify-center text-5xl mb-4">
                👤
              </div>
              <h2 className="text-2xl font-bold">{user.name}</h2>
            </div>

            <div className="divider"></div>

            {/* User Information */}
            <div className="space-y-4 text-lg">
              <div>
                <strong>Email:</strong> {user.email}
              </div>
              <div>
                <strong>Phone:</strong> {user.phone}
              </div>
              <div>
                <strong>Gender:</strong> {user.gender}
              </div>
              <div>
                <strong>Address:</strong> {user.address || "Not provided"}
              </div>
            </div>

            {/* Edit Button */}
            <Link
              href="/profile/edit"
              className="btn btn-primary w-full mt-6"
            >
              ✏️ Edit Profile
            </Link>

          </div>
        </div>
      </div>
    </div>
  );
}

// Wrap with ProtectedRoute
export default function ProfilePage() {
  return (
    <ProtectedRoute>
      <ProfileContent />
    </ProtectedRoute>
  );
}