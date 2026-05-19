'use client';

import Image from "next/image";
import Link from "next/link";
import { Search, MapPin, Star, Stethoscope } from "lucide-react";
import { useState } from "react";

type Vet = {
  id: number;
  name: string;
  specialization: string;
  experience: number;
  location: string;
  rating: number;
  image: string;
  availability: string;
};

export default function VetsPage() {
  const [search, setSearch] = useState("");

  // Demo Vet Data
  const vets: Vet[] = [
    {
      id: 1,
      name: "Dr. Ayesha Rahman",
      specialization: "Pet Surgery Specialist",
      experience: 8,
      location: "Dhaka",
      rating: 4.9,
      image:
        "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d",
      availability: "Available Today",
    },
    {
      id: 2,
      name: "Dr. Rahim Khan",
      specialization: "Cat & Dog Specialist",
      experience: 5,
      location: "Chittagong",
      rating: 4.7,
      image:
        "https://images.unsplash.com/photo-1559839734-2b71ea197ec2",
      availability: "Available Tomorrow",
    },
    {
      id: 3,
      name: "Dr. Nusrat Jahan",
      specialization: "Animal Nutrition Expert",
      experience: 6,
      location: "Sylhet",
      rating: 4.8,
      image:
        "https://images.unsplash.com/photo-1594824476967-48c8b964273f",
      availability: "Available Today",
    },
    {
      id: 4,
      name: "Dr. Tanvir Hasan",
      specialization: "Emergency Pet Care",
      experience: 10,
      location: "Khulna",
      rating: 5.0,
      image:
        "https://images.unsplash.com/photo-1537368910025-700350fe46c7",
      availability: "Busy",
    },
  ];

  const filteredVets = vets.filter((vet) =>
    vet.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-base-200">
      
      {/* HERO */}
      <div className="bg-gradient-to-r from-primary to-secondary text-white py-16">
        <div className="max-w-7xl mx-auto px-6 text-center">
          
          <div className="flex justify-center mb-4">
            <div className="bg-white/20 p-4 rounded-full">
              <Stethoscope className="w-12 h-12" />
            </div>
          </div>

          <h1 className="text-5xl font-bold mb-4">
            Find Trusted Veterinarians
          </h1>

          <p className="text-lg opacity-90 max-w-2xl mx-auto">
            Connect with experienced vets for pet treatment, consultation,
            vaccination, surgery, and emergency care.
          </p>

          {/* Search */}
          <div className="max-w-xl mx-auto mt-8 relative">
            <input
              type="text"
              placeholder="Search veterinarian..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="input input-bordered w-full pl-12 h-14 text-base-content rounded-2xl"
            />

            <Search className="absolute left-4 top-4 w-5 h-5 text-gray-400" />
          </div>
        </div>
      </div>

      {/* VETS GRID */}
      <div className="max-w-7xl mx-auto px-6 py-14">
        
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
          
          {filteredVets.map((vet) => (
            <div
              key={vet.id}
              className="card bg-base-100 shadow-lg hover:shadow-2xl transition-all duration-300 border border-base-300 overflow-hidden"
            >
              
              {/* IMAGE */}
              <figure className="relative h-72">
                <Image
                  src={vet.image}
                  alt={vet.name}
                  fill
                  className="object-cover"
                  unoptimized
                />

                <div className="absolute top-4 right-4 badge badge-success badge-lg">
                  {vet.availability}
                </div>
              </figure>

              {/* BODY */}
              <div className="card-body">
                
                <div className="flex justify-between items-start">
                  <div>
                    <h2 className="card-title text-2xl">
                      {vet.name}
                    </h2>

                    <p className="text-base-content/70 mt-1">
                      {vet.specialization}
                    </p>
                  </div>

                  <div className="flex items-center gap-1 badge badge-warning text-black">
                    <Star className="w-4 h-4 fill-current" />
                    {vet.rating}
                  </div>
                </div>

                {/* INFO */}
                <div className="space-y-3 mt-4 text-sm text-base-content/70">
                  
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4" />
                    {vet.location}
                  </div>

                  <div>
                    🩺 {vet.experience} Years Experience
                  </div>
                </div>

                {/* BUTTONS */}
                <div className="card-actions mt-6 grid grid-cols-2 gap-3">
                  
                  <Link
                    href={`/vets/${vet.id}`}
                    className="btn btn-outline"
                  >
                    View Profile
                  </Link>

                  <Link
                    href="/consultations"
                    className="btn btn-primary"
                  >
                    Book Now
                  </Link>

                </div>
              </div>
            </div>
          ))}
        </div>

        {/* EMPTY */}
        {filteredVets.length === 0 && (
          <div className="text-center py-20">
            <h2 className="text-3xl font-bold mb-3">
              No Veterinarian Found
            </h2>

            <p className="text-base-content/70">
              Try searching with another name.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}