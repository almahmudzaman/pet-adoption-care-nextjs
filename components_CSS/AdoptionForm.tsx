'use client';

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "react-hot-toast";
import api from "@/lib/api";

const adoptionSchema = z.object({
  message: z
    .string()
    .min(20, "Please write at least 20 characters about why you want to adopt this pet"),
});

type AdoptionFormData = z.infer<typeof adoptionSchema>;

interface AdoptionFormProps {
  petId: string;
  petName: string;
  onSuccess?: () => void;
}

export default function AdoptionForm({
  petId,
  petName,
  onSuccess,
}: AdoptionFormProps) {

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<AdoptionFormData>({
    resolver: zodResolver(adoptionSchema),
  });

  const onSubmit = async (data: AdoptionFormData) => {

    try {

      const payload = {
        petId: Number(petId),
        message: data.message,
      };

      const response = await api.post(
        "/adopters/applications",
        payload
      );

      console.log("✅ Application Submitted:", response.data);

      toast.success("Application submitted successfully!");

      reset();

      onSuccess?.();

    } catch (error: any) {

      console.error("❌ Application Error:", error.response?.data);

      toast.error(
        error.response?.data?.message ||
        "Failed to submit application"
      );
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-5"
    >

      {/* Header */}
      <div>
        <h2 className="text-3xl font-bold">
          Apply for {petName}
        </h2>

        <p className="text-base-content/70 mt-1">
          Please fill this form carefully
        </p>
      </div>

      {/* Message */}
      <div className="flex flex-col gap-2">

        <label className="font-medium">
          Why do you want to adopt this pet?
        </label>

        <textarea
          {...register("message")}
          className="textarea textarea-bordered w-full h-32"
          placeholder="I have always wanted a Golden Retriever..."
        />

        {errors.message && (
          <p className="text-error text-sm">
            {errors.message.message}
          </p>
        )}
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={isSubmitting}
        className="btn btn-primary btn-block text-lg h-14"
      >
        {isSubmitting
          ? "Submitting Application..."
          : "Submit Adoption Application"}
      </button>
    </form>
  );
}