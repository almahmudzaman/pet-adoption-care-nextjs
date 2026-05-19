'use client';

import Link from "next/link";
import {
  Heart,
  Stethoscope,
  ShoppingBag,
  PawPrint,
  ShieldCheck,
  CalendarCheck,
} from "lucide-react";

export default function HomePage() {
  const cards = [
    {
      title: "Pet Adopters",
      desc: "Find loving pets, apply for adoption and manage your journey.",
      icon: <Heart className="w-12 h-12 text-primary" />,
      route: "/home",
      btn: "Explore Pets",
      style: "from-primary/20 to-primary/5",
    },
    {
      title: "Veterinarians",
      desc: "Manage consultations, appointments and patient care efficiently.",
      icon: <Stethoscope className="w-12 h-12 text-success" />,
      route: "/vet-home",
      btn: "Vet Dashboard",
      style: "from-success/20 to-success/5",
    },
    {
      title: "Pet Sellers",
      desc: "Sell food, accessories and pet essentials in one platform.",
      icon: <ShoppingBag className="w-12 h-12 text-warning" />,
      route: "/seller-home",
      btn: "Seller Portal",
      style: "from-warning/20 to-warning/5",
    },
  ];

  return (
    <div className="min-h-screen bg-base-200">

      {/* HERO SECTION */}
      <section className="hero min-h-[85vh] bg-base-100">
        <div className="hero-content text-center flex-col max-w-6xl">

          {/* Logo */}
          <div className="mb-6">
            <div className="w-24 h-24 rounded-full bg-primary text-primary-content flex items-center justify-center shadow-xl">
              <PawPrint className="w-12 h-12" />
            </div>
          </div>

          {/* Heading */}
          <div className="max-w-3xl">
            <h1 className="text-5xl md:text-7xl font-extrabold leading-tight">
              Welcome to
              <span className="text-primary"> PetAdopt</span>
              <span className="text-secondary"> PetCare Ecosystem</span>
            </h1>

            <p className="py-6 text-lg md:text-xl text-base-content/70">
              One complete platform for pet adoption, veterinary consultation,
              and pet product management.
            </p>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row justify-center gap-4 mt-4">
              <Link
                href="/pets"
                className="btn btn-primary btn-lg"
              >
                Browse Pets
              </Link>

              <Link
                href="/register"
                className="btn btn-outline btn-lg"
              >
                Get Started
              </Link>
            </div>
          </div>

          {/* Features */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16 w-full">

            <div className="card bg-base-200 shadow-md">
              <div className="card-body items-center text-center">
                <ShieldCheck className="w-10 h-10 text-success" />
                <h3 className="font-bold text-lg">
                  Trusted Adoption
                </h3>
                <p className="text-sm text-base-content/70">
                  Safe and verified adoption process for pets and adopters.
                </p>
              </div>
            </div>

            <div className="card bg-base-200 shadow-md">
              <div className="card-body items-center text-center">
                <CalendarCheck className="w-10 h-10 text-primary" />
                <h3 className="font-bold text-lg">
                  Vet Consultation
                </h3>
                <p className="text-sm text-base-content/70">
                  Book appointments and receive professional pet care support.
                </p>
              </div>
            </div>

            <div className="card bg-base-200 shadow-md">
              <div className="card-body items-center text-center">
                <ShoppingBag className="w-10 h-10 text-warning" />
                <h3 className="font-bold text-lg">
                  Pet Marketplace
                </h3>
                <p className="text-sm text-base-content/70">
                  Buy and sell pet products, food and accessories easily.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ROLE CARDS */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">

          <div className="text-center mb-14">
            <h2 className="text-4xl font-bold">
              Choose Your Portal
            </h2>

            <p className="text-base-content/70 mt-3 text-lg">
              Access features tailored for your role.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

            {cards.map((item, i) => (
              <div
                key={i}
                className={`card bg-gradient-to-br ${item.style} shadow-xl border border-base-300 hover:scale-105 transition duration-300`}
              >
                <div className="card-body items-center text-center">

                  <div className="mb-4">
                    {item.icon}
                  </div>

                  <h2 className="card-title text-2xl">
                    {item.title}
                  </h2>

                  <p className="text-base-content/70">
                    {item.desc}
                  </p>

                  <div className="card-actions mt-5 w-full">
                    <Link
                      href={item.route}
                      className="btn btn-primary w-full"
                    >
                      {item.btn}
                    </Link>
                  </div>

                </div>
              </div>
            ))}

          </div>
        </div>
      </section>


    </div>
  );
}