// app/pets/page.tsx
import PetCard from "@/components_CSS/petCard";
import PetFilters from "@/components_CSS/petFilters";
import api from "@/lib/api";

export default async function PetsPage() {
  let pets = [];

  try {
    const res = await api.get('/adopters/pets');
    pets = res.data.data || res.data;
  } catch (error) {
    console.error("Failed to fetch pets", error);
  }

  return (
    <div className="min-h-screen bg-base-200 py-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold mb-3">Find Your Perfect Pet</h1>
          <p className="text-xl text-base-content/70">Discover loving pets waiting for their forever home</p>
        </div>

        <PetFilters />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mt-10">
          {pets.map((pet: any) => (
            <PetCard key={pet.petId || pet.id} pet={pet} />
          ))}
        </div>
      </div>
    </div>
  );
}