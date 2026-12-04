export const siteConfig = {
  name: "Aymane Chellak",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? null,
  title: "Data Science & AI researcher in training",
  description:
    "Academic and research portfolio of Aymane Chellak, a final-year engineering student in Data Science and Computer Science.",
  navigation: [
    { href: "/about", label: "About" },
    { href: "/research", label: "Research" },
    { href: "/projects", label: "Projects" },
    { href: "/teaching", label: "Teaching" },
    { href: "/reports", label: "Reports" },
    { href: "/cv", label: "CV" },
    { href: "/contact", label: "Contact" },
  ],
  links: {
    github: "https://github.com/D4azai",
    linkedin: null,
    scholar: "https://scholar.google.com/citations?user=6OFXmVgAAAAJ&hl=en",
    cv: "/cv",
    studio: "https://aynko.vercel.app",
  },
  contact: {
    email: null,
    location: "Morocco",
  },
  documents: {
    cvPdf: null,
  },
} as const;
