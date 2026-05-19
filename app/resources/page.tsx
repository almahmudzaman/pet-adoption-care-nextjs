'use client';

import Link from "next/link";
import {
  BookOpen,
  FileText,
  Video,
  PawPrint,
  HeartPulse,
  ShieldCheck,
  ArrowRight,
} from "lucide-react";
import { JSX } from "react";

type Resource = {
  id: number;
  title: string;
  description: string;
  category: string;
  icon: JSX.Element;
  route: string;
  color: string;
};

export default function ResourcesPage() {

  const resources: Resource[] = [
    {
      id: 1,
      title: "Pet Care Guides",
      description:
        "Learn daily pet care, feeding routines, grooming, and healthy habits.",
      category: "Guide",
      icon: <PawPrint className="w-8 h-8" />,
      route: "/resources/pet-care",
      color: "bg-blue-100 text-blue-700",
    },

    {
      id: 2,
      title: "Vaccination Information",
      description:
        "Understand vaccine schedules and preventive healthcare for pets.",
      category: "Health",
      icon: <ShieldCheck className="w-8 h-8" />,
      route: "/resources/vaccination",
      color: "bg-green-100 text-green-700",
    },

    {
      id: 3,
      title: "Emergency Pet Tips",
      description:
        "Quick actions and first-aid tips during emergency situations.",
      category: "Emergency",
      icon: <HeartPulse className="w-8 h-8" />,
      route: "/resources/emergency",
      color: "bg-red-100 text-red-700",
    },

    {
      id: 4,
      title: "Training Videos",
      description:
        "Watch training videos to improve pet behavior and obedience.",
      category: "Video",
      icon: <Video className="w-8 h-8" />,
      route: "/resources/training",
      color: "bg-purple-100 text-purple-700",
    },

    {
      id: 5,
      title: "Adoption Guidelines",
      description:
        "Everything you need to know before adopting a new pet.",
      category: "Adoption",
      icon: <BookOpen className="w-8 h-8" />,
      route: "/resources/adoption",
      color: "bg-amber-100 text-amber-700",
    },

    {
      id: 6,
      title: "Nutrition & Food",
      description:
        "Healthy diet plans and nutrition guides for cats and dogs.",
      category: "Nutrition",
      icon: <FileText className="w-8 h-8" />,
      route: "/resources/nutrition",
      color: "bg-cyan-100 text-cyan-700",
    },
  ];

  return (
    <div className="min-h-screen bg-base-200">

      {/* HERO SECTION */}
      <div className="bg-gradient-to-r from-primary to-secondary text-white py-16">
        <div className="max-w-7xl mx-auto px-6 text-center">

          <div className="flex justify-center mb-5">
            <div className="bg-white/20 p-5 rounded-full">
              <BookOpen className="w-12 h-12" />
            </div>
          </div>

          <h1 className="text-5xl font-bold mb-4">
            Pet Care Resources
          </h1>

          <p className="max-w-2xl mx-auto text-lg opacity-90">
            Access useful articles, guides, videos, and health resources
            to provide the best care for your pets.
          </p>
        </div>
      </div>

      {/* RESOURCE CARDS */}
      <div className="max-w-7xl mx-auto px-6 py-14">

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">

          {resources.map((resource) => (
            <div
              key={resource.id}
              className="card bg-base-100 shadow-lg hover:shadow-2xl transition-all duration-300 border border-base-300"
            >

              <div className="card-body">

                {/* ICON */}
                <div
                  className={`w-16 h-16 rounded-2xl flex items-center justify-center ${resource.color}`}
                >
                  {resource.icon}
                </div>

                {/* CATEGORY */}
                <div className="badge badge-outline mt-4">
                  {resource.category}
                </div>

                {/* TITLE */}
                <h2 className="card-title text-2xl mt-3">
                  {resource.title}
                </h2>

                {/* DESCRIPTION */}
                <p className="text-base-content/70 leading-relaxed">
                  {resource.description}
                </p>

                {/* BUTTON */}
                <div className="card-actions mt-6">
                  <Link
                    href={resource.route}
                    className="btn btn-primary w-full"
                  >
                    Explore Resource
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>

              </div>
            </div>
          ))}
        </div>

        {/* FOOTER INFO */}
        <div className="mt-20 text-center">

          <h2 className="text-3xl font-bold mb-4">
            Learn Better Pet Parenting
          </h2>

          <p className="max-w-3xl mx-auto text-base-content/70">
            Our platform provides educational materials, healthcare guidance,
            and adoption resources to help pet owners maintain healthier and
            happier lives for their pets.
          </p>
        </div>
      </div>
    </div>
  );
}