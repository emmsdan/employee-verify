type InputEmployee = {
  id: number;
  companyId: number;
  employeeId: number;
  status: string;
  startDate: string;
  endDate: string | null;
  jobType: string;
  companyTimezoneId: string | null;
  isVerified: boolean;
  verifiedAt: string | null;
  createdAt: string;
  updatedAt: string;
  employee: {
    id: number;
    firstName: string;
    lastName: string;
    companyEmail: string;
    nationalIdHash: string;
    nationalIdType: string;
    meta: any;
    createdAt: string;
    updatedAt: string;
  };
  alert?: { status: string };
};

type OutputEmployee = {
  id: string;
  name: string;
  email: string;
  phone?: string;
  position?: string;
  role?: string;
  nationalIdType: string;
  startDate: string;
  status: string;
  riskLevel: string;
  timezone: string;
  avatar: string;
  lastVerification: string | null;
  employmentType: string;
  numberOfEmployments: number;
  employerName: string;
  recentStartDate: string;
};

export default function transformEmployee(input: InputEmployee): OutputEmployee {
  return {
    id: String(input.id),
    name: `${input.employee.firstName} ${input.employee.lastName}`,
    email: input.employee.companyEmail,
    phone: "", // ← fallback (no phone in input yet)
    position: "", // ← placeholder until mapped
    nationalIdType:  input.employee.nationalIdType,
    startDate: input.startDate,
    status: input.isVerified && input.alert?.status === 'employee_verified' ? "verified" : "pending",
    riskLevel: input.alert?.status || "unknown", 
    timezone: input.companyTimezoneId || "UTC+1 (Lagos)",
    avatar: "/placeholder.svg?height=40&width=40",
    lastVerification: input.verifiedAt,
    employmentType: input.jobType === "fulltime" ? "Full-time" : "Part-time",
    numberOfEmployments: 1, // until you calculate based on DB
    employerName: input.company.name, // placeholder, can map from company
    recentStartDate: input.startDate,
  };
}
