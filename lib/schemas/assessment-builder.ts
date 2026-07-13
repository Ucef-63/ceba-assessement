import { z } from "zod"

export const metadataSchema = z.object({
  title: z.string().min(5, "Title must be at least 5 characters"),
  description: z.string().min(10, "Description must be at least 10 characters"),
  program: z.string().min(1, "Select a training program"),
  module: z.string().min(1, "Select a module"),
  difficulty: z.enum(["Beginner", "Intermediate", "Advanced"]),
  duration: z.coerce
    .number()
    .min(5, "Minimum duration is 5 minutes")
    .max(300, "Maximum duration is 300 minutes"),
  passMark: z.coerce
    .number()
    .min(1, "Pass mark must be at least 1%")
    .max(100, "Pass mark cannot exceed 100%"),
})

export const optionSchema = z.object({
  id: z.string(),
  text: z.string().min(1, "Option text is required"),
})

export const questionSchema = z.object({
  id: z.string(),
  statement: z.string().min(5, "Question must be at least 5 characters"),
  options: z.array(optionSchema).length(4),
  correctOptionId: z.string().min(1, "Select the correct answer"),
  timeLimit: z.coerce.number().min(10).max(600),
  competency: z.string().min(1, "Select a competency"),
  points: z.coerce.number().min(1).max(10),
})

export type MetadataValues = z.infer<typeof metadataSchema>
export type QuestionValues = z.infer<typeof questionSchema>
export type OptionValues = z.infer<typeof optionSchema>

export const COMPETENCIES = [
  "AML & Financial Intelligence",
  "Risk Management",
  "Regulatory Compliance",
  "Cybersecurity",
  "Banking Operations",
  "Financial Analysis",
  "Leadership & Governance",
]

export function makeEmptyQuestion(): QuestionValues {
  return {
    id: `q-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    statement: "",
    options: [
      { id: "a", text: "" },
      { id: "b", text: "" },
      { id: "c", text: "" },
      { id: "d", text: "" },
    ],
    correctOptionId: "",
    timeLimit: 60,
    competency: "",
    points: 1,
  }
}
