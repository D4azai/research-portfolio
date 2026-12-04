export const siteConfig = {
  name: "Aymane Chellak",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? null,
  title: "Data Science & AI researcher in training",
  description:
    "Personal portfolio of Aymane Chellak, a final-year engineering student in Data Science and Computer Science preparing for doctoral research in Artificial Intelligence.",
  navigation: [
    { href: "/", label: "Home" },
    { href: "/research", label: "Research" },
    { href: "/beyond-academia", label: "Beyond Academia" },
    { href: "/cv", label: "CV" },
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
