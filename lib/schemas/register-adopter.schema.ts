import { z } from "zod";

export const registerAdopterSchema = z.object({
  name: z
    .string({ message: "Name is required" })
    .min(3, { message: "Name must be at least 3 characters long" })
    .max(100, "Name must not exceed 100 characters")
    .regex(/^[A-Za-z\s]+$/, {
      message: "Name can only contain letters and spaces",
    }),

  email: z
    .string({ message: "Email is required" })
    .email({ message: "Invalid email format" })
    .regex(/@(student\.)?aiub\.edu$/, {
      message: "Email must end with @aiub.edu or @student.aiub.edu",
    }),

  password: z
    .string({ message: "Password is required" })
    .min(6, { message: "Password must be at least 6 characters long" })
    .regex(/[A-Z]/, {
      message: "Password must contain at least one uppercase letter",
    }),

  gender: z
    .enum(["male", "female"], {
      error: () => ({ message: "Gender is required. Choose male or female" }),
    }),

  phone: z
    .string({ message: "Phone number is required" })
    .regex(/^\+?[\d]{11}$/, {
      message: "Phone number must be exactly 11 digits (e.g., 017xxxxxxxx or +88017xxxxxxxx)",
    }),

  address: z
    .string()
    .min(5, { message: "Address must be at least 5 characters long" })
    .max(300, "Address is too long")
    .optional()
    .nullable(),

  preferredSpecies: z
    .enum(["dog", "cat", "bird", "other"], {
      error: () => ({
        message: "Preferred species must be one of: dog, cat, bird, or other",
      }),
    })
    .optional()
    .nullable(),
});

// Type for TypeScript
export type RegisterAdopterInput = z.infer<typeof registerAdopterSchema>;