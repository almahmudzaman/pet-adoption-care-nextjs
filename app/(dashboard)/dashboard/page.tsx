'use client';

import ProtectedRoute from "@/components_CSS/ProtectedRoute";
import { useQuery } from '@tanstack/react-query';
import { Heart, FileText, Calendar } from "lucide-react";
import api from "@/lib/api";
import Link from "next/link";
import { useAuth } from "@/hook/useAuth";
import { useEffect } from "react";

function DashboardContent() {
  const { handleAuthError } = useAuth();

  // Favorites Query
  const {
    data: favorites = [],
    isLoading: favoritesLoading,
    error: favoritesError
  } = useQuery({
    queryKey: ['favorites'],
    queryFn: async () => {
      const res = await api.get('/adopters/favorites');
      return res.data.data || [];
    },
  });

  // Applications Query
  const {
    data: applications = [],
    isLoading: applicationsLoading,
    error: applicationsError
  } = useQuery({
    queryKey: ['applications'],
    queryFn: async () => {
      const res = await api.get('/adopters/applications');
      return res.data.data || [];
    },
  });

  // Handle 401 Unauthorized
  useEffect(() => {
    if (favoritesError) handleAuthError(favoritesError);
    if (applicationsError) handleAuthError(applicationsError);
  }, [favoritesError, applicationsError, handleAuthError]);

  // Loading State
  if (favoritesLoading || applicationsLoading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <span className="loading loading-spinner loading-lg"></span>
      </div>
    );
  }

  return (
    <div>
      {/* Header */}
      <div className="mb-10">
        <h1 className="text-4xl font-bold">Welcome back! 👋</h1>
        <p className="text-base-content/70 mt-2 text-lg">
          Here's an overview of your adoption journey
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        <div className="card bg-base-100 shadow-xl">
          <div className="card-body">
            <div className="flex items-center gap-4">
              <Heart className="w-10 h-10 text-red-500" />
              <div>
                <p className="text-3xl font-bold">{favorites.length}</p>
                <p className="text-base-content/70">Favorites</p>
              </div>
            </div>
          </div>
        </div>

        <div className="card bg-base-100 shadow-xl">
          <div className="card-body">
            <div className="flex items-center gap-4">
              <FileText className="w-10 h-10 text-blue-500" />
              <div>
                <p className="text-3xl font-bold">{applications.length}</p>
                <p className="text-base-content/70">Applications</p>
              </div>
            </div>
          </div>
        </div>

        <div className="card bg-base-100 shadow-xl">
          <div className="card-body">
            <div className="flex items-center gap-4">
              <Calendar className="w-10 h-10 text-purple-500" />
              <div>
                <p className="text-3xl font-bold">0</p>
                <p className="text-base-content/70">Consultations</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Applications */}
      <div className="card bg-base-100 shadow-xl">
        <div className="card-body">
          <div className="flex justify-between items-center mb-6">
            <h2 className="card-title text-xl">Recent Applications</h2>
            <Link href="/applications" className="text-primary hover:underline">
              View All →
            </Link>
          </div>

          {applications.length > 0 ? (
            applications.slice(0, 3).map((app: any) => (
              <div
                key={app.id}
                className="flex justify-between items-center p-4 bg-base-200 rounded-2xl mb-3"
              >
                <div>
                  <p className="font-medium">{app.pet?.name || "Unknown Pet"}</p>
                  <p className="text-sm text-base-content/60">
                    {app.pet?.breed || "Unknown Breed"}
                  </p>
                </div>
                <div className={`badge ${app.status === 'APPROVED' ? 'badge-success' : app.status === 'REJECTED' ? 'badge-error' : 'badge-warning'}`}>
                  {app.status}
                </div>
              </div>
            ))
          ) : (
            <p className="text-center py-12 text-base-content/60">
              You haven't applied for any pets yet.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

// Wrap with ProtectedRoute
export default function AdopterDashboard() {
  return (
    <ProtectedRoute>
      <DashboardContent />
    </ProtectedRoute>
  );
}