export interface Project {
  id: string;
  title: string;
  description: string;
  highlight?: string;
  tech: string[];
  tags: string[];
  liveDemo: string;
  github: string;
  image?: string;
}

export const projects: Project[] = [
  {
    id: "archaeolearn",
    title: "ArchaeoLearn",
    description: "Interactive full-stack learning platform featuring operational tracking dashboards, AI/ML artifact recognition (TensorFlow.js & Python ML models), real-time activity logging, and responsive interface.",
    highlight: "TensorFlow.js artifact detection · Socket.IO real-time rooms · RBAC security",
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "TensorFlow.js", "Socket.IO", "Tailwind CSS", "Docker"],
    tags: ["MERN Stack", "AI/ML"],
    liveDemo: "https://archeao-learn.vercel.app/",
    github: "https://github.com/Deep-Bhanushali/ArchaeoLearn",
    image: "/images/archaeolearn.png",
  },
  {
    id: "farmmart",
    title: "FarmMart",
    description: "Consumer marketplace logistics and inventory tracking platform designed for managing order lifecycles and real-time dispatch updates. Features dual-role dashboards, API response caching, and MongoDB indexing.",
    highlight: "Dual role auth · Liveblocks inventory · Stripe payment gateway · In-memory caching",
    tech: ["Next.js 14", "TypeScript", "MongoDB", "Mongoose", "Node.js", "JWT", "Stripe", "Tailwind CSS", "Liveblocks"],
    tags: ["MERN Stack", "Next.js"],
    liveDemo: "https://farm-mart-seven.vercel.app/",
    github: "https://github.com/Deep-Bhanushali/FarmMart",
    image: "/images/farmmart.png",
  },
  {
    id: "rentify",
    title: "Rentify",
    description: "Full-stack tracking and platform management application featuring operational dashboards, automated PDF invoicing, and transactional data modeling using Prisma ORM with PostgreSQL.",
    highlight: "PostgreSQL & Prisma ORM · OAuth2/JWT security · Stripe payments & Webhooks",
    tech: ["Next.js", "TypeScript", "PostgreSQL", "Prisma ORM", "Stripe", "JWT", "Tailwind CSS", "Nodemailer", "Webhooks"],
    tags: ["Next.js"],
    liveDemo: "https://rental-management-ten.vercel.app/",
    github: "https://github.com/Deep-Bhanushali/Rentify",
    image: "/images/rentify.png",
  },
  {
    id: "oliv-booking",
    title: "Oliv Booking System",
    description: "Reservation management platform featuring live seat availability calendars, streamlined customer reservation flows, and administrative oversight.",
    highlight: "Real-time availability slotting · Admin reservation desk",
    tech: ["Next.js", "Tailwind CSS", "Node.js", "MongoDB"],
    tags: ["MERN Stack", "Next.js"],
    liveDemo: "https://dev-oliv-booking-system.vercel.app",
    github: "https://github.com/Deep-Bhanushali",
    image: "/images/oliv.png",
  },
  {
    id: "taxlay",
    title: "Taxlay",
    description: "Financial advisory and taxation service platform with client inquiry scheduling, service catalog browsing, and structured filing workflows.",
    highlight: "Service discovery catalog · Responsive client inquiry funnel",
    tech: ["React", "Next.js", "Tailwind CSS", "TypeScript"],
    tags: ["Next.js"],
    liveDemo: "https://taxlay.com",
    github: "https://github.com/Deep-Bhanushali",
    image: "/images/taxlay.png",
  },
  {
    id: "mangoadmi",
    title: "MaangoAdmi",
    description: "Hyperlocal community marketplace facilitating direct commerce, community notices, and local vendor discovery.",
    highlight: "REST API architecture · Secure JWT authentication",
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "Tailwind CSS"],
    tags: ["MERN Stack"],
    liveDemo: "https://mango-admi.vercel.app/",
    github: "https://github.com/Deep-Bhanushali",
    image: "/images/mangoadmi.png",
  },
];
