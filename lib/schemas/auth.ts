import { z } from "zod"

// Allowed corporate email domains
const ALLOWED_DOMAINS = [
  "bank-of-algeria.dz",
  "ba-finance.dz",
  "mof.gov.dz",
  "ceba.dz",
  "tresor.gov.dz",
]

function isCorporateEmail(email: string) {
  const domain = email.split("@")[1]?.toLowerCase()
  if (!domain) return false
  // Accept any .dz domain or explicitly listed corporate domains
  return domain.endsWith(".dz") || ALLOWED_DOMAINS.includes(domain)
}

// ---------------------------------------------------------------------------
// Login
// ---------------------------------------------------------------------------
export const loginSchema = z.object({
  email: z
    .string()
    .min(1, "Email is required")
    .email("Please enter a valid email address"),
  password: z
    .string()
    .min(1, "Password is required")
    .min(8, "Password must be at least 8 characters"),
  rememberMe: z.boolean().optional(),
})

export type LoginValues = z.infer<typeof loginSchema>

// ---------------------------------------------------------------------------
// Register
// ---------------------------------------------------------------------------
export const registerSchema = z
  .object({
    fullName: z
      .string()
      .min(1, "Full name is required")
      .min(3, "Full name must be at least 3 characters")
      .max(80, "Full name must be less than 80 characters"),
    email: z
      .string()
      .min(1, "Email is required")
      .email("Please enter a valid email address")
      .refine(isCorporateEmail, {
        message: "Please use a corporate email address (.dz domain)",
      }),
    role: z.enum(["quizzer", "administrator"], {
      required_error: "Please select a role",
    }),
    password: z
      .string()
      .min(1, "Password is required")
      .min(8, "Password must be at least 8 characters")
      .regex(/[A-Z]/, "Must contain at least one uppercase letter")
      .regex(/[0-9]/, "Must contain at least one number"),
    confirmPassword: z.string().min(1, "Please confirm your password"),
    acceptTerms: z
      .boolean()
      .refine((val) => val === true, {
        message: "You must accept the terms and conditions",
      }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  })

export type RegisterValues = z.infer<typeof registerSchema>

// ---------------------------------------------------------------------------
// Forgot Password
// ---------------------------------------------------------------------------
export const forgotPasswordSchema = z.object({
  email: z
    .string()
    .min(1, "Email is required")
    .email("Please enter a valid email address"),
})

export type ForgotPasswordValues = z.infer<typeof forgotPasswordSchema>

// ---------------------------------------------------------------------------
// Join Assessment (guest quizzee)
// ---------------------------------------------------------------------------
export const joinAssessmentSchema = z.object({
  roomCode: z
    .string()
    .min(1, "Room code is required")
    .length(6, "Room code must be exactly 6 digits")
    .regex(/^\d{6}$/, "Room code must contain only digits"),
  firstName: z
    .string()
    .min(1, "First name is required")
    .min(2, "First name must be at least 2 characters")
    .max(50),
  lastName: z
    .string()
    .min(1, "Last name is required")
    .min(2, "Last name must be at least 2 characters")
    .max(50),
  employeeId: z.string().max(20).optional().or(z.literal("")),
  department: z.string().max(80).optional().or(z.literal("")),
})

export type JoinAssessmentValues = z.infer<typeof joinAssessmentSchema>
