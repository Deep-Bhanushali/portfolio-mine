import { IconType } from "react-icons";
import { FaAws } from "react-icons/fa";
import { ShieldCheck, KeyRound, Lock } from "lucide-react";
import {
  SiFramer,
  SiVercel,
  SiPostman,
  SiGooglecloud,
  SiRedis,
  SiDrizzle,
  SiZod,
  SiVitest,
  SiCypress,
  SiSentry,
  SiRedux,
  SiFirebase,
} from "react-icons/si";

export interface Skill {
  name: string;
  icon: string | IconType;
}

export interface SkillCategory {
  category: string;
  skills: Skill[];
}

export const skillCategories: SkillCategory[] = [
  {
    category: "Languages & Core",
    skills: [
      { name: "TypeScript", icon: "devicon-typescript-plain" },
      { name: "JavaScript (ES6+)", icon: "devicon-javascript-plain" },
      { name: "Python", icon: "devicon-python-plain" },
      { name: "HTML5", icon: "devicon-html5-plain" },
      { name: "CSS3", icon: "devicon-css3-plain" },
      { name: "DSA & OOP", icon: "devicon-java-plain" },
    ],
  },
  {
    category: "Frontend & Dashboards",
    skills: [
      { name: "React.js", icon: "devicon-react-original" },
      { name: "Next.js", icon: "devicon-nextjs-plain" },
      { name: "Redux", icon: SiRedux },
      { name: "Tailwind CSS", icon: "devicon-tailwindcss-plain" },
      { name: "Framer Motion", icon: SiFramer },
      { name: "React Hooks", icon: "devicon-react-original" },
    ],
  },
  {
    category: "Backend & APIs",
    skills: [
      { name: "Node.js", icon: "devicon-nodejs-plain" },
      { name: "Express.js", icon: "devicon-express-original" },
      { name: "RESTful APIs", icon: "devicon-nodejs-plain" },
      { name: "Redis Caching", icon: SiRedis },
      { name: "Zod Validation", icon: SiZod },
      { name: "WebSockets", icon: "devicon-socketio-original" },
    ],
  },
  {
    category: "Database & Modeling",
    skills: [
      { name: "PostgreSQL", icon: "devicon-postgresql-plain" },
      { name: "Drizzle ORM", icon: SiDrizzle },
      { name: "Prisma ORM", icon: "devicon-prisma-original" },
      { name: "MongoDB", icon: "devicon-mongodb-plain" },
      { name: "MySQL", icon: "devicon-mysql-plain" },
    ],
  },
  {
    category: "Security, AI & QA",
    skills: [
      { name: "JWT & OAuth2", icon: KeyRound },
      { name: "RBAC & bcrypt", icon: Lock },
      { name: "Agentic QA", icon: ShieldCheck },
      { name: "Vitest & Playwright", icon: SiVitest },
      { name: "Cypress", icon: SiCypress },
      { name: "TensorFlow.js", icon: "devicon-tensorflow-original" },
    ],
  },
  {
    category: "Cloud, DevOps & Tools",
    skills: [
      { name: "Docker", icon: "devicon-docker-plain" },
      { name: "Sentry", icon: SiSentry },
      { name: "Postman", icon: SiPostman },
      { name: "Vercel", icon: SiVercel },
      { name: "GCP & Firebase", icon: SiGooglecloud },
      { name: "AWS", icon: FaAws },
      { name: "Git & CI/CD", icon: "devicon-github-original" },
      { name: "Firebase", icon: SiFirebase },
    ],
  },
];
