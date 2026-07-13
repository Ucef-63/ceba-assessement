export type AssessmentStatus = "Draft" | "Published" | "Archived"
export type Difficulty = "Beginner" | "Intermediate" | "Advanced"

export interface Assessment {
  id: string
  title: string
  program: string
  module: string
  questions: number
  difficulty: Difficulty
  duration: number // minutes
  createdAt: string
  status: AssessmentStatus
}

export const PROGRAMS = [
  "All Programs",
  "AML & Financial Intelligence",
  "Risk Management",
  "Regulatory Compliance",
  "Cybersecurity",
  "Banking Operations",
]

export const MODULES: Record<string, string[]> = {
  "AML & Financial Intelligence": ["Fundamentals", "Advanced Detection", "Case Studies"],
  "Risk Management": ["Credit Risk", "Market Risk", "Operational Risk", "Level II"],
  "Regulatory Compliance": ["Overview", "Basel III", "IFRS 9", "Local Framework"],
  "Cybersecurity": ["Essentials", "Threat Analysis", "Incident Response"],
  "Banking Operations": ["Core Banking", "Trade Finance", "Treasury"],
}

export const DIFFICULTIES: Difficulty[] = ["Beginner", "Intermediate", "Advanced"]

export const assessments: Assessment[] = [
  {
    id: "aml-001",
    title: "AML Compliance Fundamentals",
    program: "AML & Financial Intelligence",
    module: "Fundamentals",
    questions: 40,
    difficulty: "Beginner",
    duration: 45,
    createdAt: "2025-05-12",
    status: "Published",
  },
  {
    id: "aml-002",
    title: "Advanced AML Detection Techniques",
    program: "AML & Financial Intelligence",
    module: "Advanced Detection",
    questions: 60,
    difficulty: "Advanced",
    duration: 90,
    createdAt: "2025-06-01",
    status: "Published",
  },
  {
    id: "risk-001",
    title: "Risk Management Level II",
    program: "Risk Management",
    module: "Level II",
    questions: 50,
    difficulty: "Intermediate",
    duration: 60,
    createdAt: "2025-04-18",
    status: "Published",
  },
  {
    id: "risk-002",
    title: "Credit Risk Assessment Basics",
    program: "Risk Management",
    module: "Credit Risk",
    questions: 30,
    difficulty: "Beginner",
    duration: 35,
    createdAt: "2025-06-20",
    status: "Draft",
  },
  {
    id: "reg-001",
    title: "Financial Regulation Overview",
    program: "Regulatory Compliance",
    module: "Overview",
    questions: 45,
    difficulty: "Intermediate",
    duration: 55,
    createdAt: "2025-03-30",
    status: "Published",
  },
  {
    id: "reg-002",
    title: "Basel III Capital Requirements",
    program: "Regulatory Compliance",
    module: "Basel III",
    questions: 55,
    difficulty: "Advanced",
    duration: 75,
    createdAt: "2025-05-28",
    status: "Published",
  },
  {
    id: "reg-003",
    title: "IFRS 9 Practical Application",
    program: "Regulatory Compliance",
    module: "IFRS 9",
    questions: 38,
    difficulty: "Advanced",
    duration: 50,
    createdAt: "2025-07-01",
    status: "Draft",
  },
  {
    id: "cyber-001",
    title: "Cybersecurity Essentials for Bankers",
    program: "Cybersecurity",
    module: "Essentials",
    questions: 35,
    difficulty: "Beginner",
    duration: 40,
    createdAt: "2025-05-05",
    status: "Published",
  },
  {
    id: "cyber-002",
    title: "Incident Response Procedures",
    program: "Cybersecurity",
    module: "Incident Response",
    questions: 28,
    difficulty: "Intermediate",
    duration: 35,
    createdAt: "2025-06-14",
    status: "Archived",
  },
  {
    id: "ops-001",
    title: "Core Banking System Operations",
    program: "Banking Operations",
    module: "Core Banking",
    questions: 42,
    difficulty: "Intermediate",
    duration: 50,
    createdAt: "2025-04-02",
    status: "Published",
  },
  {
    id: "ops-002",
    title: "Trade Finance Certification Prep",
    program: "Banking Operations",
    module: "Trade Finance",
    questions: 65,
    difficulty: "Advanced",
    duration: 80,
    createdAt: "2025-06-28",
    status: "Draft",
  },
  {
    id: "risk-003",
    title: "Operational Risk Framework",
    program: "Risk Management",
    module: "Operational Risk",
    questions: 33,
    difficulty: "Intermediate",
    duration: 40,
    createdAt: "2025-07-05",
    status: "Draft",
  },
]
