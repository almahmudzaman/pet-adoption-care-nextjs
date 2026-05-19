'use client';

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import api from "@/lib/api";
import toast from "react-hot-toast";

const consultationSchema = z.object({
  vetId: z.string().min(1, "Please select a vet"),
  bookingDate: z.string().min(1, "Please select date"),
  reason: z.string().min(20, "Please describe your reason"),
  petId: z.string().optional(),
});

type ConsultationFormData = z.infer<typeof consultationSchema>;

export default function ConsultationForm({
  onSuccess,
}: {
  onSuccess?: () => void;
}) {

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ConsultationFormData>({
    resolver: zodResolver(consultationSchema),
  });

  const onSubmit = async (data: ConsultationFormData) => {

    try {

      await api.post('/adopters/consultations', data);

      toast.success("Consultation booked successfully!");

      onSuccess?.();

    } catch (error: any) {

      toast.error(
        error.response?.data?.message ||
        "Failed to book consultation"
      );

    }
  };

  return (

    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-7"
    >

      {/* Title */}
      <div className="text-center mb-6">

        <div className="text-5xl mb-3">
          🩺
        </div>

        <h2 className="text-3xl font-bold">
          Book Veterinary Consultation
        </h2>

        <p className="text-base-content/70 mt-2">
          Schedule a consultation with experienced veterinarians
        </p>

      </div>

      {/* Vet Selection */}
      <div className="form-control w-full">

        <label className="label">

          <span className="label-text font-semibold text-base">
            Select Veterinarian
          </span>

        </label>

        <select
          {...register("vetId")}
          className={`select select-bordered w-full h-14 ${
            errors.vetId ? "select-error" : ""
          }`}
        >

          <option value="">
            Choose a Veterinarian
          </option>

          <option value="1">
            Dr. Ayesha Rahman
          </option>

          <option value="2">
            Dr. Rahim Khan
          </option>

          <option value="3">
            Dr. Nusrat Jahan
          </option>

        </select>

        {errors.vetId && (

          <label className="label">

            <span className="label-text-alt text-error">
              {errors.vetId.message}
            </span>

          </label>

        )}

      </div>

      {/* Date */}
      <div className="form-control w-full">

        <label className="label">

          <span className="label-text font-semibold text-base">
            Preferred Date & Time
          </span>

        </label>

        <input
          type="datetime-local"
          {...register("bookingDate")}
          className={`input input-bordered w-full h-14 ${
            errors.bookingDate ? "input-error" : ""
          }`}
        />

        {errors.bookingDate && (

          <label className="label">

            <span className="label-text-alt text-error">
              {errors.bookingDate.message}
            </span>

          </label>

        )}

      </div>

      {/* Symptoms */}
      <div className="form-control w-full">

        <label className="label">

          <span className="label-text font-semibold text-base">
            Reason / Symptoms
          </span>

        </label>

        <textarea
          {...register("reason")}
          placeholder="Describe your pet's symptoms, health issues, or consultation reason..."
          className={`textarea textarea-bordered w-full h-36 resize-none ${
            errors.reason ? "textarea-error" : ""
          }`}
        />

        {errors.reason && (

          <label className="label">

            <span className="label-text-alt text-error">
              {errors.reason.message}
            </span>

          </label>

        )}

      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={isSubmitting}
        className="btn btn-primary btn-block h-14 text-lg"
      >

        {isSubmitting
          ? "Booking Consultation..."
          : "Confirm Booking"}

      </button>

    </form>
  );
}