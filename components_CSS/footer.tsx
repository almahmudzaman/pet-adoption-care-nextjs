export default function Footer() {
  return (
    <footer className="bg-base-300 text-base-content mt-auto">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div>
            <h2 className="text-2xl font-bold flex items-center gap-2">
              🐾 PetAdopt
            </h2>
            <p className="text-base-content/70 mt-2 max-w-md">
              Connecting loving homes with pets in need. A university project for Advanced Web Technology.
            </p>
          </div>

          <div className="text-center md:text-right">
            <p>© {new Date().getFullYear()} Pet Adoption Care</p>
            <p className="text-sm text-base-content/60">
              Group Project — Advance Programming in Web Technology
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}