export const siteConfig = {
  name: "Aymane Chellak",
  siteUrl:
    process.env.NEXT_PUBLIC_SITE_URL ??
    "https://research-portfolio-liard.vercel.app",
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
    linkedin: "https://www.linkedin.com/in/aymane-chellak/",
    scholar: "https://scholar.google.com/citations?user=6OFXmVgAAAAJ&hl=en",
    x: "https://x.com/ayn_koji",
    instagram: "https://www.instagram.com/aynko.studio/",
    cv: "/cv",
    studio: "https://aynko.vercel.app",
  },
  contact: {
    email: "aymane.chellak@outlook.fr",
    location: "Morocco",
    invitation:
      "I welcome research collaborations, academic enquiries, and doctoral opportunities beginning in 2027.",
  },
  documents: {
    cvPdf: null,
  },
} as const;
