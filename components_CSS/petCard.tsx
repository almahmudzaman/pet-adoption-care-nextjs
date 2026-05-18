'use client';

import Image from "next/image";
import Link from "next/link";
import { Heart } from "lucide-react";
import { useState } from "react";
import api from "@/lib/api";
import toast from "react-hot-toast";

type Pet = {
  petId?: string | number;
  id?: string | number;
  name: string;
  breed: string;
  age: number;
  gender: string;
  location: string;
  price?: number;
  image?: string;
};

export default function PetCard({ pet }: { pet: Pet }) {
  const [isFavorited, setIsFavorited] = useState(false);
  const petId = pet.petId || pet.id;

  const toggleFavorite = async () => {
    try {
      if (isFavorited) {
        await api.delete(`/adopters/favorites/${petId}`);
        toast.success("Removed from favorites");
      } else {
        await api.post('/adopters/favorites', { petId });
        toast.success("Added to favorites ❤️");
      }
      setIsFavorited(!isFavorited);
    } catch (error) {
      toast.error("Failed to update favorite");
    }
  };

  return (
    <div className="card bg-base-100 shadow-md hover:shadow-xl transition-all duration-300 border border-base-200 overflow-hidden group">
      <figure className="relative h-56">
        <Image
          src={pet.image || "/images/default-pet.jpg"}
          alt={pet.name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300"
          unoptimized
        />
        
        <button
          onClick={toggleFavorite}
          className="absolute top-3 right-3 btn btn-circle btn-sm bg-white/80 hover:bg-white border-none z-10"
        >
          <Heart className={`w-5 h-5 transition-colors ${isFavorited ? "fill-red-500 text-red-500" : "text-gray-600"}`} />
        </button>
      </figure>

      <div className="card-body p-5">
        <div className="flex justify-between items-start">
          <h2 className="card-title text-lg">{pet.name}</h2>
          <div className={`badge ${pet.gender?.toLowerCase() === "male" ? "badge-info" : "badge-secondary"}`}>
            {pet.gender}
          </div>
        </div>

        <p className="text-base-content/70">
          {pet.breed} • {pet.age} years old
        </p>

        <div className="flex items-center gap-2 text-sm text-base-content/60">
          📍 {pet.location}
        </div>

        <div className="card-actions justify-between items-center mt-4">
          <div>
            {pet.price && pet.price > 0 ? (
              <span className="font-bold text-primary">৳{pet.price}</span>
            ) : (
              <span className="text-success font-medium">Free Adoption</span>
            )}
          </div>

          <Link 
            href={`/pets/${petId}`} 
            className="btn btn-primary btn-sm"
          >
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
}