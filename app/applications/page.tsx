'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from "@/lib/api";
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'react-hot-toast';
import ProtectedRoute from "@/components_CSS/ProtectedRoute";
import { useAuth } from "@/hook/useAuth";
import { useState } from "react";

function ApplicationsContent() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const { handleAuthError } = useAuth();

  const [editingId, setEditingId] = useState<number | null>(null);
  const [updatedMessage, setUpdatedMessage] = useState('');

  // Fetch Applications
  const { data, isLoading, error } = useQuery({
    queryKey: ['applications'],
    queryFn: async () => {
      const res = await api.get('/adopters/applications');
      return res.data.data || res.data;
    },
    retry: 1,
  });

  // Handle 401
  useEffect(() => {
    if (error) handleAuthError(error);
  }, [error, handleAuthError]);

  // Update Application
  const updateMutation = useMutation({
    mutationFn: async ({ applicationId, message }: { applicationId: number; message: string }) => {
      return api.patch(`/adopters/applications/${applicationId}`, { message }); // ← Fixed backticks
    },
    onSuccess: () => {
      toast.success('Application updated successfully');
      queryClient.invalidateQueries({ queryKey: ['applications'] });
      setEditingId(null);
      setUpdatedMessage('');
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || 'Failed to update application');
    },
  });

  // Cancel Application
  const cancelMutation = useMutation({
    mutationFn: async (applicationId: number) => {
      return api.delete(`/adopters/applications/${applicationId}`); // ← Fixed backticks
    },
    onSuccess: () => {
      toast.success('Application cancelled successfully');
      queryClient.invalidateQueries({ queryKey: ['applications'] });
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || 'Failed to cancel application');
    },
  });

  return (
    <div className="min-h-screen bg-base-200 py-10">
      <div className="max-w-7xl mx-auto px-6">
        <h1 className="text-4xl font-bold mb-8">📋 My Applications</h1>

        {isLoading && (
          <div className="text-center py-20">
            <span className="loading loading-spinner loading-lg"></span>
            <p className="mt-4">Loading your applications...</p>
          </div>
        )}

        {data && data.length > 0 ? (
          <div className="space-y-6">
            {data.map((app: any) => (
              <div key={app.id} className="card bg-base-100 shadow-xl">
                <div className="card-body">
                  <div className="flex justify-between items-start">
                    <div>
                      <h2 className="card-title">{app.pet?.name || "Unknown Pet"}</h2>
                      <p className="text-base-content/70">{app.pet?.breed}</p>
                    </div>
                    <div className={`badge text-lg ${app.status === 'APPROVED' ? 'badge-success' : app.status === 'REJECTED' ? 'badge-error' : 'badge-warning'}`}>
                      {app.status}
                    </div>
                  </div>

                  {/* Message Section */}
                  <div className="mt-4">
                    {editingId === app.id ? (
                      <div className="space-y-4">
                        <textarea
                          value={updatedMessage}
                          onChange={(e) => setUpdatedMessage(e.target.value)}
                          className="textarea textarea-bordered w-full h-28"
                        />
                        <div className="flex gap-3">
                          <button
                            onClick={() => updateMutation.mutate({ applicationId: app.id, message: updatedMessage })}
                            className="btn btn-primary"
                          >
                            Save Changes
                          </button>
                          <button
                            onClick={() => setEditingId(null)}
                            className="btn btn-outline"
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    ) : (
                      <p className="italic text-base-content/80">"{app.message}"</p>
                    )}
                  </div>

                  {/* Action Buttons */}
                  {app.status === 'PENDING' && editingId !== app.id && (
                    <div className="flex gap-4 mt-6">
                      <button
                        onClick={() => {
                          setEditingId(app.id);
                          setUpdatedMessage(app.message || '');
                        }}
                        className="btn btn-info"
                      >
                        Edit Application
                      </button>

                      <button
                        onClick={() => {
                          if (window.confirm('Are you sure you want to cancel this application?')) {
                            cancelMutation.mutate(app.id);
                          }
                        }}
                        className="btn btn-error"
                      >
                        Cancel Application
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : !isLoading && (
          <div className="text-center py-20">
            <p className="text-3xl">No Applications Yet</p>
            <p className="text-base-content/60 mt-4">Start applying for pets you like!</p>
          </div>
        )}
      </div>
    </div>
  );
}

// Wrap with ProtectedRoute
export default function ApplicationsPage() {
  return (
    <ProtectedRoute>
      <ApplicationsContent />
    </ProtectedRoute>
  );
}