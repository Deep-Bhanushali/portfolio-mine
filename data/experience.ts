export interface TimelineItem {
  type: "experience" | "education";
  title: string;
  organization: string;
  location?: string;
  duration: string;
  description: string[];
  grade?: string;
}

export const timelineData: TimelineItem[] = [
  {
    type: "experience",
    title: "MERN Stack Developer (Associate Engineer)",
    organization: "EnactOn Technologies Pvt Ltd",
    location: "Surat, Gujarat",
    duration: "July 2025 – Present",
    description: [
      "Architected and built interactive internal dashboards and administrative panels using React.js, Tailwind CSS, Node.js, Express, PostgreSQL (Drizzle ORM), Redis, and MongoDB to track real-time operational data, transactions, user activity, and system logs.",
      "Engineered secure RESTful APIs with JWT authentication, OAuth2, Zod runtime schema validation, and role-based access control (RBAC), implementing optimized queries and database indexing for rapid reporting and data extraction.",
      "Built and executed Agentic QA workflows for Proposal.biz to automate end-to-end validation, regression testing, and release quality checks, supporting integration with backend APIs, Vitest, Playwright, Sentry observability, and CI/CD pipelines.",
      "Partnered cross-functionally with team leads and operations to convert business and operational requirements into simple, maintainable production software features.",
    ],
  },
  {
    type: "education",
    title: "B.Tech in Computer Science (AI Specialization)",
    organization: "Parul University",
    location: "Vadodara, Gujarat",
    duration: "June 2022 – Present",
    grade: "CGPA: 8.63",
    description: [
      "Computer Science Engineering Specialization in Artificial Intelligence.",
    ],
  },
  {
    type: "education",
    title: "Intermediate - CBSE (PCM)",
    organization: "M.K.Mehta School",
    location: "Umergaon, Gujarat",
    duration: "June 2020 – March 2022",
    grade: "Percentage: 70.0%",
    description: [
      "Focused on Physics, Chemistry, and Mathematics.",
    ],
  },
  {
    type: "education",
    title: "Matriculation - MHSE",
    organization: "St. Xavier's High School",
    location: "Virar, Maharashtra",
    duration: "April 2019 – March 2020",
    grade: "Percentage: 83.0%",
    description: [
      "Secondary education completed under Maharashtra State Board.",
    ],
  },
];
