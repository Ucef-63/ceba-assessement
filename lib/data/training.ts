export interface TrainingModule {
  id: string
  name: string
  assessments: number
  completionRate: number // 0–100
  status: "Active" | "Draft" | "Inactive"
}

export interface TrainingProgram {
  id: string
  name: string
  description: string
  icon: string // lucide icon name
  totalModules: number
  totalAssessments: number
  enrolledParticipants: number
  overallCompletion: number // 0–100
  modules: TrainingModule[]
}

export const trainingPrograms: TrainingProgram[] = [
  {
    id: "aml",
    name: "AML & Financial Intelligence",
    description: "Anti-money laundering procedures, suspicious transaction detection, and financial intelligence reporting.",
    icon: "ShieldCheckIcon",
    totalModules: 3,
    totalAssessments: 2,
    enrolledParticipants: 312,
    overallCompletion: 74,
    modules: [
      { id: "aml-fund", name: "Fundamentals", assessments: 1, completionRate: 89, status: "Active" },
      { id: "aml-adv", name: "Advanced Detection", assessments: 1, completionRate: 61, status: "Active" },
      { id: "aml-case", name: "Case Studies", assessments: 0, completionRate: 0, status: "Draft" },
    ],
  },
  {
    id: "risk",
    name: "Risk Management",
    description: "Comprehensive risk identification, assessment, and mitigation strategies across credit, market, and operational domains.",
    icon: "TrendingDownIcon",
    totalModules: 4,
    totalAssessments: 3,
    enrolledParticipants: 278,
    overallCompletion: 58,
    modules: [
      { id: "risk-credit", name: "Credit Risk", assessments: 1, completionRate: 45, status: "Active" },
      { id: "risk-market", name: "Market Risk", assessments: 0, completionRate: 0, status: "Draft" },
      { id: "risk-ops", name: "Operational Risk", assessments: 1, completionRate: 33, status: "Active" },
      { id: "risk-l2", name: "Level II", assessments: 1, completionRate: 82, status: "Active" },
    ],
  },
  {
    id: "compliance",
    name: "Regulatory Compliance",
    description: "Basel III capital requirements, IFRS 9 implementation, and local central bank regulatory framework.",
    icon: "ScaleIcon",
    totalModules: 4,
    totalAssessments: 3,
    enrolledParticipants: 445,
    overallCompletion: 81,
    modules: [
      { id: "reg-overview", name: "Overview", assessments: 1, completionRate: 91, status: "Active" },
      { id: "reg-basel", name: "Basel III", assessments: 1, completionRate: 77, status: "Active" },
      { id: "reg-ifrs", name: "IFRS 9", assessments: 1, completionRate: 65, status: "Active" },
      { id: "reg-local", name: "Local Framework", assessments: 0, completionRate: 0, status: "Inactive" },
    ],
  },
  {
    id: "cyber",
    name: "Cybersecurity",
    description: "Information security awareness, threat analysis, and incident response protocols for banking environments.",
    icon: "LockIcon",
    totalModules: 3,
    totalAssessments: 2,
    enrolledParticipants: 189,
    overallCompletion: 62,
    modules: [
      { id: "cyber-ess", name: "Essentials", assessments: 1, completionRate: 78, status: "Active" },
      { id: "cyber-threat", name: "Threat Analysis", assessments: 0, completionRate: 0, status: "Draft" },
      { id: "cyber-ir", name: "Incident Response", assessments: 1, completionRate: 44, status: "Active" },
    ],
  },
  {
    id: "ops",
    name: "Banking Operations",
    description: "Core banking system operations, trade finance processes, and treasury management fundamentals.",
    icon: "BuildingIcon",
    totalModules: 3,
    totalAssessments: 2,
    enrolledParticipants: 221,
    overallCompletion: 46,
    modules: [
      { id: "ops-core", name: "Core Banking", assessments: 1, completionRate: 66, status: "Active" },
      { id: "ops-trade", name: "Trade Finance", assessments: 1, completionRate: 28, status: "Active" },
      { id: "ops-treasury", name: "Treasury", assessments: 0, completionRate: 0, status: "Draft" },
    ],
  },
]
