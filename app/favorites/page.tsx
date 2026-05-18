'use client';

import ProtectedRoute from "@/components_CSS/ProtectedRoute";
import { useQuery } from '@tanstack/react-query';
import PetCard from "@/components_CSS/petCard";
import api from "@/lib/api";
import { useAuth } from "@/hook/useAuth";
import { useEffect } from "react";

function FavoritesContent() {
  const { handleAuthError } = useAuth();

  const { data: favorites, isLoading, error } = useQuery({
    queryKey: ['favorites'],
    queryFn: async () => {
      const res = await api.get('/adopters/favorites');
      return res.data.data || res.data;
    },
  });

  // Handle 401 Unauthorized
  useEffect(() => {
    if (error) handleAuthError(error);
  }, [error, handleAuthError]);

  return (
    <div className="min-h-screen bg-base-200 py-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold">❤️ My Favorites</h1>
            <p className="text-base-content/70 mt-1">Pets you loved</p>
          </div>
          <div className="text-sm text-base-content/60">
            {favorites?.length || 0} pets saved
          </div>
        </div>

        {isLoading && (
          <div className="text-center py-20">
            <span className="loading loading-spinner loading-lg"></span>
            <p className="mt-4">Loading your favorites...</p>
          </div>
        )}

        {error && ((error as any).response?.status !== 401) && (
          <div className="text-center py-20 text-error">
            Failed to load favorites. Please try again.
          </div>
        )}

        {!isLoading && favorites && favorites.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {favorites.map((item: any) => {
              const pet = item.pet || item;
              return <PetCard key={pet.petId || pet.id} pet={pet} />;
            })}
          </div>
        ) : (
          !isLoading && (
            <div className="text-center py-20 bg-base-100 rounded-3xl">
              <div className="text-6xl mb-6">❤️</div>
              <p className="text-3xl font-medium">No favorites yet</p>
              <p className="text-base-content/60 mt-4 max-w-md mx-auto">
                Start adding pets you like from the Find Pets page
              </p>
            </div>
          )
        )}
      </div>
    </div>
  );
}

// Wrap with ProtectedRoute
export default function FavoritesPage() {
  return (
    <ProtectedRoute>
      <FavoritesContent />
    </ProtectedRoute>
  );
}