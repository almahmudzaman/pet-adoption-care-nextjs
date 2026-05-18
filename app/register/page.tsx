'use client';

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
    registerAdopterSchema,
    type RegisterAdopterInput
} from "@/lib/schemas/register-adopter.schema";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "react-hot-toast";
import api from "@/lib/api";

import {
    Eye,
    EyeOff,
    User,
    Mail,
    Phone,
    MapPin,
    Heart,
    PawPrint
} from "lucide-react";


export default function RegisterAdopter() {

    const router = useRouter();

    const [showPassword, setShowPassword] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors }
    } = useForm<RegisterAdopterInput>({
        resolver: zodResolver(registerAdopterSchema),
        mode: "onSubmit"
    });

    const onSubmit = async (data: RegisterAdopterInput) => {
    setIsSubmitting(true);

    try {
        const response = await api.post('/adopters/register', data);   // ← Make sure endpoint matches backend

        console.log("✅ Registration Response:", response.data);

        toast.success("Registration successful! Please login.");
        reset();
        router.push("/login");

    } catch (error: any) {
        console.error("Registration Error:", error.response?.data || error);
                
        const errorMessage =
        error?.response?.data?.message ||
        error?.response?.data?.error ||
        error?.message ||
        "Registration failed";
        toast.error(errorMessage);
    } finally {
        setIsSubmitting(false);
    }
    };
    return (
        <div className="min-h-screen bg-base-200">

            <div className="min-h-[85vh] flex items-center justify-center py-10 px-4">

                <div className="card w-full max-w-3xl mx-auto bg-base-100 shadow-2xl border border-gray-200">

                    <div className="card-body p-8 md:p-10">


                        {/* Header */}
                        <div className="text-center mb-8">

                            <div className="flex justify-center mb-4">
                                <Heart className="w-16 h-16 text-primary" />
                            </div>

                            <h2 className="text-4xl font-bold text-base-content">
                                Register as Adopter
                            </h2>

                            <p className="text-base-content/70 mt-3 text-lg">
                                Join our community and find your perfect companion 🐾
                            </p>
                        </div>

                        <form
                            onSubmit={handleSubmit(onSubmit)}
                            className="space-y-6"
                        >

                            {/* Full Name */}
                            <div className="form-control">

                                <label className="label">
                                    <span className="label-text font-medium text-base">
                                        Full Name
                                    </span>
                                </label>

                                <div className="relative">

                                    <User
                                        size={20}
                                        className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 z-10"
                                    />

                                    <input
                                        type="text"
                                        {...register("name")}
                                        placeholder="Amir Khan"
                                        className="
                                            input input-bordered
                                            h-12
                                            w-full
                                            pl-12
                                            border border-gray-300
                                            focus:border-primary
                                            focus:outline-none
                                        "
                                    />
                                </div>

                                {errors.name && (
                                    <span className="text-error text-sm mt-1">
                                        {errors.name.message}
                                    </span>
                                )}
                            </div>

                            {/* Email */}
                            <div className="form-control">

                                <label className="label">
                                    <span className="label-text font-medium text-base">
                                        Email Address
                                    </span>
                                </label>

                                <div className="relative">

                                    <Mail
                                        size={20}
                                        className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 z-10"
                                    />

                                    <input
                                        type="email"
                                        {...register("email")}
                                        placeholder="amir@aiub.edu"
                                        className="
                                            input input-bordered
                                            h-12
                                            w-full
                                            pl-12
                                            border border-gray-300
                                            focus:border-primary
                                        "
                                    />
                                </div>

                                {errors.email && (
                                    <span className="text-error text-sm mt-1">
                                        {errors.email.message}
                                    </span>
                                )}
                            </div>

                            {/* Password */}
                            <div className="form-control">

                                <label className="label">
                                    <span className="label-text font-medium text-base">
                                        Password
                                    </span>
                                </label>

                                <div className="relative">

                                    <input
                                        type={showPassword ? "text" : "password"}
                                        {...register("password")}
                                        placeholder="••••••••"
                                        className="
                                            input input-bordered
                                            h-12
                                            w-full
                                            pr-12
                                            border border-gray-300
                                            focus:border-primary
                                        "
                                    />

                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="
                                            absolute right-4 top-1/2 -translate-y-1/2
                                            text-gray-500 hover:text-black
                                        "
                                    >
                                        {showPassword ? (
                                            <EyeOff size={20} />
                                        ) : (
                                            <Eye size={20} />
                                        )}
                                    </button>
                                </div>

                                {errors.password && (
                                    <span className="text-error text-sm mt-1">
                                        {errors.password.message}
                                    </span>
                                )}
                            </div>

                            {/* Gender + Phone */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                                {/* Gender */}
                                <div className="form-control">

                                    <label className="label">
                                        <span className="label-text font-medium text-base">
                                            Gender
                                        </span>
                                    </label>

                                    <select
                                        {...register("gender")}
                                        className="
                                            select select-bordered
                                            h-12
                                            w-full
                                            border border-gray-300
                                            focus:border-primary
                                        "
                                    >
                                        <option value="">Select Gender</option>
                                        <option value="male">Male</option>
                                        <option value="female">Female</option>
                                    </select>

                                    {errors.gender && (
                                        <span className="text-error text-sm mt-1">
                                            {errors.gender.message}
                                        </span>
                                    )}
                                </div>

                                {/* Phone */}
                                <div className="form-control">

                                    <label className="label">
                                        <span className="label-text font-medium text-base">
                                            Phone Number
                                        </span>
                                    </label>

                                    <div className="relative">

                                        <Phone
                                            size={20}
                                            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 z-10"
                                        />

                                        <input
                                            type="tel"
                                            {...register("phone")}
                                            placeholder="017XXXXXXXX"
                                            className="
                                                input input-bordered
                                                h-12
                                                w-full
                                                pl-12
                                                border border-gray-300
                                                focus:border-primary
                                            "
                                        />
                                    </div>

                                    {errors.phone && (
                                        <span className="text-error text-sm mt-1">
                                            {errors.phone.message}
                                        </span>
                                    )}
                                </div>
                            </div>

                            {/* Address */}
                            <div className="form-control">

                                <label className="label">
                                    <span className="label-text font-medium text-base">
                                        Address
                                        <span className="text-base-content/60 ml-1">
                                            (Optional)
                                        </span>
                                    </span>
                                </label>

                                <div className="relative">

                                    <MapPin
                                        size={20}
                                        className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 z-10"
                                    />

                                    <input
                                        type="text"
                                        {...register("address")}
                                        placeholder="Enter your full address"
                                        className="
                                            input input-bordered
                                            h-12
                                            w-full
                                            pl-12
                                            border border-gray-300
                                            focus:border-primary
                                        "
                                    />
                                </div>

                                {errors.address && (
                                    <span className="text-error text-sm mt-1">
                                        {errors.address.message}
                                    </span>
                                )}
                            </div>

                            {/* Preferred Species */}
                            <div className="form-control">

                                <label className="label">
                                    <span className="label-text font-medium text-base">
                                        Preferred Species
                                    </span>
                                </label>

                                <div className="relative">

                                    <PawPrint
                                        size={20}
                                        className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 z-10"
                                    />

                                    <select
                                        {...register("preferredSpecies")}
                                        className="
                                            select select-bordered
                                            h-12
                                            w-full
                                            pl-12
                                            border border-gray-300
                                            focus:border-primary
                                        "
                                    >
                                        <option value="">Any Species</option>
                                        <option value="dog">Dog</option>
                                        <option value="cat">Cat</option>
                                        <option value="bird">Bird</option>
                                        <option value="other">Other</option>
                                    </select>
                                </div>
                            </div>

                            {/* Submit Button */}
                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="
                                    btn btn-primary
                                    w-full
                                    h-12
                                    text-lg
                                    mt-4
                                "
                            >
                                {isSubmitting
                                    ? "Creating Account..."
                                    : "Register as Adopter"}
                            </button>
                        </form>

                        {/* Login Link */}
                        <p className="text-center mt-6 text-sm">

                            Already have an account?{" "}

                            <a
                                href="/login"
                                className="link link-primary font-medium"
                            >
                                Login here
                            </a>
                        </p>

                    </div>
                </div>
            </div>

        </div>
    );
}