'use client';

import {useForm} from "react-hook-form";
import {zodResolver} from "@hookform/resolvers/zod";
import {registerAdopterSchema, type RegisterAdopterInput} from "@/lib/schemas/register-adopter.schema";
import {useState} from "react";
import { useRouter } from "next/navigation";

// Importing components
/*import Header from "@/components/header";
import Footer from "@/components/footer";
*/
import Header from "@/components_CSS/header";
import Footer from "@/components_CSS/footer";


export default function RegisterAdopter()
{
    const router = useRouter();
    const [showPassword, setShowPassword] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const {register, handleSubmit, reset, formState: {errors}} = useForm<RegisterAdopterInput>({
        resolver: zodResolver(registerAdopterSchema),
        mode: "onSubmit"
    });

    const onSubmit = async (data: RegisterAdopterInput) => {
        setIsSubmitting(true);

        await new Promise((resolve) => setTimeout(resolve, 1200));

        console.log("Form submitted with data:", data);
        alert("Registration successful!");
        reset();
        router.push("/login");
        setIsSubmitting(false);
    };

    return (
        <div>
        <Header />
        <div style={{ maxWidth: "1000px", margin: "10px auto", padding: "2rem" ,backgroundColor : "#f1f5f9"}}>
            <h2 style={{ fontSize: "1.5rem", color: "black", textAlign: "center" }}> Register as an Adopter</h2>
            <p style={{textAlign: "center"}}>Join our pet adoption community and find your perfect furry friend today!</p>
            <form onSubmit={handleSubmit(onSubmit)} >
                {/* Form fields for name, email, password, gender, phone, address, preferred species */}

                <div style={{marginBottom: "1rem", border: "1px solid #080808", padding: "0.5rem"}} >
                    <label htmlFor="name" >Name: </label>
                    <input id="name" type="text" {...register("name")} placeholder="Amir Khan" style={{ padding: "0.1rem", border: "1px solid #ccc", borderRadius: "4px"}}/>
                    {errors.name && <span style={{color: "red"}}>{errors.name.message}</span>}
                </div>

                <div style={{marginBottom: "1rem", border: "1px solid #080808", padding: "0.5rem"}} >
                    <label htmlFor="email">Email: </label>
                    <input id="email" type="email" {...register("email")} placeholder="amir@aiub.edu" style={{ padding: "0.1rem", border: "1px solid #ccc", borderRadius: "4px"}}/>
                    {errors.email && <span style={{color: "red"}}>{errors.email.message}</span>}
                </div>

                <div style={{marginBottom: "1rem", border: "1px solid #080808", padding: "0.5rem"}} >
                    <label htmlFor="password">Password: </label>
                    <input id="password" type={showPassword ? "text" : "password"} {...register("password")} placeholder="••••••••" style={{ padding: "0.1rem", border: "1px solid #ccc", borderRadius: "4px"}}/>
                    {errors.password && <span style={{color: "red"}}>{errors.password.message}</span>}
                    <button type="button" onClick={() => setShowPassword(!showPassword)}
                        style={{
                        padding: "0.3rem 0.3rem",
                        backgroundColor: "#181819",
                        color: "#fff",
                        border: "none",
                        borderRadius: "4px",
                        cursor: isSubmitting ? "not-allowed" : "pointer",
                        }}>
                        {showPassword ? "Hide" : "Show"}
                    </button>
                </div>

                <div style={{marginBottom: "1rem", border: "1px solid #080808", padding: "0.5rem"}} >
                    <label htmlFor="gender">Gender: </label>
                    <select id="gender" {...register("gender")} style={{ padding: "0.1rem", border: "1px solid #ccc", borderRadius: "4px"}}>
                        <option value="">Select Gender</option>
                        <option value="male">Male</option>
                        <option value="female">Female</option>
                    </select>
                    {errors.gender && <span style={{color: "red"}}>{errors.gender.message}</span>}
                </div>

                <div style={{marginBottom: "1rem", border: "1px solid #080808", padding: "0.5rem"}} >
                    <label htmlFor="phone">Phone: </label>
                    <input id="phone" type="tel" {...register("phone")} placeholder="01XXXXXXXXX" style={{ padding: "0.1rem", border: "1px solid #ccc", borderRadius: "4px"}}/>
                    {errors.phone && <span style={{color: "red"}}>{errors.phone.message}</span>}
                </div>

                <div style={{marginBottom: "1rem", border: "1px solid #080808", padding: "0.5rem"}} >
                    <label htmlFor="address">Address: </label>
                    <input id="address" type="text" {...register("address")} placeholder="Enter your full address" style={{ padding: "0.1rem", border: "1px solid #ccc", borderRadius: "4px"}}/>
                    {errors.address && <span style={{color: "red"}}>{errors.address.message}</span>}
                </div>

                <div style={{marginBottom: "1rem", border: "1px solid #080808", padding: "0.5rem"}} >
                    <label htmlFor="preferredSpecies">Preferred Species: </label>
                    <select id="preferredSpecies" {...register("preferredSpecies")} style={{ padding: "0.1rem", border: "1px solid #ccc", borderRadius: "4px"}}>
                        <option value="">Select Species</option>
                        <option value="dog">Dog</option>
                        <option value="cat">Cat</option>
                        <option value="bird">Bird</option>
                        <option value="smallAnimal">Small Animal</option>
                    </select>
                    {errors.preferredSpecies && <span style={{color: "red"}}>{errors.preferredSpecies.message}</span>}
                </div>

                <div style={{ display: "flex", justifyContent: "center" }}>
                    <button
                        type="submit"
                        disabled={isSubmitting}
                        style={{
                        padding: "0.5rem 1rem",
                        backgroundColor: "#0070f3",
                        color: "#fff",
                        border: "none",
                        borderRadius: "4px",
                        cursor: isSubmitting ? "not-allowed" : "pointer",
                        }}
                    >
                        {isSubmitting ? "Registering..." : "Register"}
                    </button>
                </div>
            </form>
        </div>
        <Footer/>
    </div>
    );
}
