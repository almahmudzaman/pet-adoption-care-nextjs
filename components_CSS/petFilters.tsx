'use client';

import { useState } from "react";

export default function PetFilters() {
  const [species, setSpecies] = useState("");
  const [gender, setGender] = useState("");
  const [minAge, setMinAge] = useState(0);
  const [maxAge, setMaxAge] = useState(10);
  const [location, setLocation] = useState("");

  const resetFilters = () => {
    setSpecies("");
    setGender("");
    setMinAge(0);
    setMaxAge(10);
    setLocation("");
  };

  return (
    <div className="bg-base-100 p-6 rounded-2xl shadow border border-base-200">
      <div className="flex flex-wrap items-center justify-between mb-6">
        <h3 className="text-xl font-semibold">Filter Pets</h3>
        <button onClick={resetFilters} className="btn btn-ghost btn-sm">Reset Filters</button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        
        {/* Species */}
        <div>
          <label className="label">
            <span className="label-text font-medium">Species</span>
          </label>
          <select 
            value={species} 
            onChange={(e) => setSpecies(e.target.value)}
            className="select select-bordered w-full"
          >
            <option value="">All Species</option>
            <option value="dog">Dog</option>
            <option value="cat">Cat</option>
            <option value="bird">Bird</option>
            <option value="other">Other</option>
          </select>
        </div>

        {/* Gender */}
        <div>
          <label className="label">
            <span className="label-text font-medium">Gender</span>
          </label>
          <select 
            value={gender} 
            onChange={(e) => setGender(e.target.value)}
            className="select select-bordered w-full"
          >
            <option value="">Any Gender</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
          </select>
        </div>

        {/* Age Range */}
        <div>
          <label className="label">
            <span className="label-text font-medium">Age Range (years)</span>
          </label>
          <div className="flex gap-3 items-center">
            <input 
              type="number" 
              value={minAge} 
              onChange={(e) => setMinAge(Number(e.target.value))}
              className="input input-bordered w-full" 
              min="0"
            />
            <span className="text-base-content/60">-</span>
            <input 
              type="number" 
              value={maxAge} 
              onChange={(e) => setMaxAge(Number(e.target.value))}
              className="input input-bordered w-full" 
              min="0"
            />
          </div>
        </div>

        {/* Location */}
        <div>
          <label className="label">
            <span className="label-text font-medium">Location</span>
          </label>
          <input 
            type="text" 
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="Dhaka, Chittagong..." 
            className="input input-bordered w-full" 
          />
        </div>
      </div>

      <button className="btn btn-primary w-full mt-8">
        Apply Filters
      </button>
    </div>
  );
}