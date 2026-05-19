'use client';

import { useParams } from "next/navigation";
import { useQuery } from '@tanstack/react-query';
import Image from "next/image";
import { useState, useEffect } from "react";
import AdoptionForm from "@/components_CSS/AdoptionForm";
import api from "@/lib/api";
import { MessageCircle } from "lucide-react";
import toast from "react-hot-toast";
import { useAuth } from "@/hook/useAuth";

export default function PetDetailPage() {

  const { id } = useParams();

  const [showApplyModal, setShowApplyModal] = useState(false);
  const [authorized, setAuthorized] = useState(false);

  const { handleAuthError } = useAuth();

  // Check login before opening page
  useEffect(() => {

    const token = localStorage.getItem("token");

    if (!token) {
      toast.error("Login as adopter to view pet details");
      window.history.back();
    } else {
      setAuthorized(true);
    }

  }, []);

  const {
    data: pet,
    isLoading,
    error,
  } = useQuery({
    queryKey: ['pet', id],
    enabled: authorized,

    queryFn: async () => {
      try {

        const res = await api.get(`/adopters/pets/${id}`);
        return res.data.data || res.data;

      } catch (error: any) {

        handleAuthError(error);
        throw error;

      }
    },
  });

  if (!authorized) {
    return null;
  }

  if (isLoading) {
    return (
      <div className="text-center py-20 text-xl">
        Loading pet details...
      </div>
    );
  }

  if (error || !pet) {
    return (
      <div className="text-center py-20 text-error">
        Pet not found or error loading details
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-base-200 py-10">

      <div className="max-w-6xl mx-auto px-6">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">

          {/* Image */}
          <div className="relative h-[500px] rounded-3xl overflow-hidden shadow-2xl">

            <Image
              src={pet.image || "/default-pet.jpg"}
              alt={pet.name}
              fill
              className="object-cover"
              unoptimized
            />

          </div>

          {/* Details */}
          <div className="space-y-6">

            <div>

              <h1 className="text-5xl font-bold">
                {pet.name}
              </h1>

              <p className="text-2xl text-base-content/70 mt-1">
                {pet.breed} • {pet.age} years old
              </p>

            </div>

            <div className="flex gap-3">

              <div className="badge badge-lg badge-info">
                {pet.gender}
              </div>

              <div className="badge badge-lg badge-success">
                Vaccinated
              </div>

            </div>

            <p className="text-lg leading-relaxed text-base-content/80">
              {pet.description}
            </p>

            <div>

              <p className="text-sm text-base-content/60">
                📍 Location
              </p>

              <p className="text-xl font-medium">
                {pet.location}
              </p>

            </div>

            {/* Buttons */}
            <div className="flex gap-4 pt-6">

              <button
                onClick={() => setShowApplyModal(true)}
                className="btn btn-primary flex-1 text-lg h-14"
              >
                Apply for Adoption
              </button>

              <button className="btn btn-outline flex-1 text-lg h-14">

                <MessageCircle className="mr-2" />

                Message Seller

              </button>

            </div>

          </div>

        </div>

      </div>

      {/* Adoption Modal */}
      {showApplyModal && (

        <div className="fixed inset-0 bg-black/70 z-[100] flex items-center justify-center p-4">

          <div className="bg-base-100 rounded-3xl w-full max-w-2xl max-h-[95vh] overflow-auto relative">

            <button
              onClick={() => setShowApplyModal(false)}
              className="btn btn-circle btn-ghost absolute right-6 top-6 z-10"
            >
              ✕
            </button>

            <div className="p-8 pt-12">

              <AdoptionForm
                petId={id as string}
                petName={pet.name}
                onSuccess={() => setShowApplyModal(false)}
              />

            </div>

          </div>

        </div>

      )}

    </div>
  );
}