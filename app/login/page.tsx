'use client';

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, Mail, Lock, Heart } from "lucide-react";
import { toast } from "react-hot-toast";
import api from "@/lib/api";

const loginSchema = z.object({
    email: z.string().email("Invalid email format"),
    password: z.string().min(6, "Password must be at least 6 characters"),
});
type LoginInput = z.infer<typeof loginSchema>;

export default function LoginPage() {
    const router = useRouter();
    const [showPassword, setShowPassword] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const { register, handleSubmit, formState: { errors } } = useForm<LoginInput>({
        resolver: zodResolver(loginSchema),
    });

    const onSubmit = async (data: LoginInput) => {
    setIsSubmitting(true);

    try {
        const response = await api.post('/adopters/login', data);

        const token = response.data.data?.token || response.data.token;

        if (token) {
        localStorage.setItem('token', token);
        window.dispatchEvent(new Event('loginSuccess'));   // ← Important line

        toast.success("Login successful! Welcome back 🎉");
        router.push("/dashboard");
        } else {
        toast.error("Login failed - No token received");
        }
    } catch (error: any) {
        toast.error(error.response?.data?.message || "Invalid email or password");
    } finally {
        setIsSubmitting(false);
    }
};
    return (
        <div className="min-h-screen bg-base-200">

            <div className="hero min-h-[80vh] flex items-center justify-center py-12">
                <div className="card w-full max-w-md bg-base-100 shadow-2xl">
                    <div className="card-body p-8">
                        <div className="text-center mb-8">
                            <div className="flex justify-center mb-4">
                                <Heart className="w-16 h-16 text-primary" />
                            </div>
                            <h2 className="text-3xl font-bold">Welcome Back</h2>
                            <p className="text-base-content/70 mt-2">Login to continue your adoption journey</p>
                        </div>

                        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                            <div className="form-control">
                                <label className="label">
                                    <span className="label-text font-medium">Email</span>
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
                                        className="input input-bordered w-full pl-11"
                                    />
                                </div>
                                {errors.email && <span className="text-error text-sm mt-1">{errors.email.message}</span>}
                            </div>

                            <div className="form-control">
                                <label className="label">
                                    <span className="label-text font-medium">Password</span>
                                </label>
                                <div className="relative">
                                    <input
                                        type={showPassword ? "text" : "password"}
                                        {...register("password")}
                                        placeholder="••••••••"
                                        className="input input-bordered w-full pr-12"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute right-4 top-4 text-base-content/60 hover:text-base-content"
                                    >
                                        {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                                    </button>
                                </div>
                                {errors.password && <span className="text-error text-sm mt-1">{errors.password.message}</span>}
                            </div>

                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="btn btn-primary btn-block text-lg h-12"
                            >
                                {isSubmitting ? "Logging in..." : "Login"}
                            </button>
                        </form>

                        <div className="text-center mt-6">
                            <p className="text-sm">
                                Don't have an account?{" "}
                                <a href="/register" className="link link-primary font-medium">Register here</a>
                            </p>
                        </div>
                    </div>
                </div>
            </div>

        </div>
    );
}