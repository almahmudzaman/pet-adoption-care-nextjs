'use client';

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
    const router = useRouter();
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate login request
    await new Promise((resolve) => setTimeout(resolve, 1200));

    alert("Login successful!");
    router.push("/");

    setIsSubmitting(false);
  };

  return (
    <div style={{ 
      minHeight: "100vh", 
      display: "flex", 
      alignItems: "center", 
      justifyContent: "center", 
      backgroundColor: "#f8fafc", 
      fontFamily: "Arial, sans-serif" 
    }}>
      <div style={{ 
        width: "100%", 
        maxWidth: "400px", 
        backgroundColor: "white", 
        padding: "30px", 
        borderRadius: "8px", 
        boxShadow: "0 4px 12px rgba(0,0,0,0.1)" 
      }}>
        <h1 style={{ textAlign: "center", marginBottom: "20px" }}>Login</h1>
        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
          
          {/* Email */}
          <div>
            <label htmlFor="email" style={{ display: "block", marginBottom: "6px" }}>Email</label>
            <input 
              id="email" 
              type="email" 
              placeholder="yourname@aiub.edu" 
              style={{ width: "100%", padding: "10px", border: "1px solid #ccc", borderRadius: "4px" }} 
              required
            />
          </div>

          {/* Password */}
          <div>
            <label htmlFor="password" style={{ display: "block", marginBottom: "6px" }}>Password</label>
            <input 
              id="password" 
              type="password" 
              placeholder="••••••••" 
              style={{ width: "100%", padding: "10px", border: "1px solid #ccc", borderRadius: "4px" }} 
              required
            />
          </div>

          {/* Submit Button */}
          <button 
            type="submit" 
            disabled={isSubmitting} 
            style={{ 
              padding: "12px", 
              backgroundColor: isSubmitting ? "#93c5fd" : "#1e40af", 
              color: "white", 
              border: "none", 
              borderRadius: "4px", 
              fontWeight: "bold", 
              cursor: isSubmitting ? "not-allowed" : "pointer" 
            }}
          >
            {isSubmitting ? "Logging in..." : "Login"}
          </button>
        </form>
      </div>
    </div>
  );
}
