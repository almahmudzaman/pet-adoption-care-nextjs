'use client';

import ConsultationForm from "@/components_CSS/consultationForm";

export default function ConsultationsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-base-200 to-base-300 py-12 px-4">

      <div className="max-w-3xl mx-auto">

        {/* Header */}
        <div className="text-center mb-10">

          <div className="text-6xl mb-4">
            🩺
          </div>

          <h1 className="text-4xl md:text-5xl font-bold">
            Veterinary Consultation
          </h1>

          <p className="text-base-content/70 mt-4 text-lg">
            Connect with trusted veterinarians and get professional care for your pet
          </p>

        </div>

        {/* Main Card */}
        <div className="card bg-base-100 shadow-2xl border border-base-300">

          <div className="card-body p-6 md:p-10">

            {/* Section Title */}
            <div className="mb-8">

              <h2 className="text-2xl font-bold">
                Consultation Request Form
              </h2>

              <p className="text-base-content/60 mt-2">
                Fill in the information below to schedule your consultation
              </p>

            </div>

            {/* Form Wrapper */}
            <div className="space-y-6">

              {/* IMPORTANT:
                  Your ConsultationForm inputs should use:
                  label ABOVE inputs
              */}

              <ConsultationForm />

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}