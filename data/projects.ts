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
    description: "History and archaeology learning web platform with client-side artifact recognition via TensorFlow.js, interactive visual timelines, and multiplayer quiz rooms.",
    highlight: "TensorFlow.js artifact detection · Real-time Socket.IO quiz rooms",
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "TensorFlow.js", "Socket.IO", "Tailwind CSS", "Docker"],
    tags: ["MERN Stack", "AI/ML"],
    liveDemo: "https://archeao-learn.vercel.app/",
    github: "https://github.com/Deep-Bhanushali/ArchaeoLearn",
    image: "/images/archaeolearn.png",
  },
  {
    id: "farmmart",
    title: "FarmMart",
    description: "Direct-to-consumer farm marketplace connecting local agricultural producers with buyers. Features dual role dashboards, live inventory sync, and Stripe checkout.",
    highlight: "Dual role auth · Liveblocks inventory · Stripe payment flow",
    tech: ["Next.js 14", "TypeScript", "MongoDB", "Mongoose", "Node.js", "JWT", "Stripe", "Tailwind CSS"],
    tags: ["MERN Stack", "Next.js"],
    liveDemo: "https://farm-mart-seven.vercel.app/",
    github: "https://github.com/Deep-Bhanushali/FarmMart",
    image: "/images/farmmart.png",
  },
  {
    id: "rentify",
    title: "Rentify",
    description: "Equipment and asset rental platform with custom availability booking, Stripe-powered payment escrow, automated PDF invoicing, and email alerts.",
    highlight: "Prisma & PostgreSQL schema · Automated invoice generation",
    tech: ["Next.js", "TypeScript", "PostgreSQL", "Prisma ORM", "Stripe", "JWT", "Tailwind CSS", "Nodemailer"],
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
