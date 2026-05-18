import Link from "next/link";

export default function Hero() {
  return (
    <section className="hero bg-base-200 py-20">

      <div className="hero-content text-center">

        <div className="max-w-3xl">

          <h1 className="text-5xl md:text-6xl font-bold leading-tight">
            Find Your Forever Friend
          </h1>

          <p className="py-6 text-lg md:text-xl text-base-content/80">
            Register • Search Pets • Apply • Book Consultation —
            All in one platform
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4">

            <Link
              href="/register"
              className="btn btn-primary btn-lg"
            >
              Register as Adopter
            </Link>

            <Link
              href="/pets"
              className="btn btn-outline btn-lg"
            >
              Browse Pets
            </Link>

          </div>

        </div>
      </div>
    </section>
  );
}