'use client';

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import api from "@/lib/api";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";

const updateProfileSchema = z.object({
  name: z.string().min(3, "Name must be at least 3 characters"),
  phone: z.string().min(11, "Phone number is too short"),
  address: z.string().optional(),
});

type UpdateProfileInput = z.infer<typeof updateProfileSchema>;

export default function EditProfilePage() {

  const router = useRouter();
  const [loading, setLoading] = useState(true);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting }
  } = useForm<UpdateProfileInput>({
    resolver: zodResolver(updateProfileSchema),
  });

  // Load existing profile
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await api.get('/adopters/profile');
        const user = response.data.data || response.data;

        reset({
          name: user.name || "",
          phone: user.phone || "",
          address: user.address || "",
        });
      } catch (error: any) {
        toast.error(error.response?.data?.message || "Failed to load profile");
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [reset]);

  // Update profile
  const onSubmit = async (data: UpdateProfileInput) => {
    try {
      const response = await api.put('/adopters/profile', data);

      toast.success("Profile updated successfully!");

      // 🔥 Trigger notification in Navbar
      window.dispatchEvent(new Event('profileUpdated'));

      router.push('/profile');

    } catch (error: any) {
      console.error(error.response?.data);
      toast.error(
        error.response?.data?.message || 
        "Failed to update profile"
      );
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <span className="loading loading-spinner loading-lg"></span>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-base-200 py-10">
      <div className="max-w-2xl mx-auto px-6">
        <div className="card bg-base-100 shadow-2xl">
          <div className="card-body p-8">
            <h1 className="text-4xl font-bold mb-8">✏️ Edit Profile</h1>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              {/* Name */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium">Full Name</span>
                </label>
                <input
                  type="text"
                  {...register("name")}
                  className="input input-bordered w-full"
                  placeholder="Your full name"
                />
                {errors.name && <p className="text-error text-sm mt-1">{errors.name.message}</p>}
              </div>

              {/* Phone */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium">Phone Number</span>
                </label>
                <input
                  type="text"
                  {...register("phone")}
                  className="input input-bordered w-full"
                  placeholder="017XXXXXXXX"
                />
                {errors.phone && <p className="text-error text-sm mt-1">{errors.phone.message}</p>}
              </div>

              {/* Address */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium">Address</span>
                </label>
                <textarea
                  {...register("address")}
                  className="textarea textarea-bordered w-full h-28"
                  placeholder="Your full address"
                />
              </div>

              {/* Buttons */}
              <div className="flex gap-4 pt-4">
                <button
                  type="button"
                  onClick={() => router.push('/profile')}
                  className="btn btn-outline flex-1"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn btn-primary flex-1"
                >
                  {isSubmitting ? "Updating..." : "Save Changes"}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}