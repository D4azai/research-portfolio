export const aboutContent = {
  introduction: {
    eyebrow: "About / 01",
    title: "A wider view of the work",
    paragraphs: [
      "I am a final-year engineering student in Data Science and Computer Science at FST Mohammedia, looking for doctoral research in Artificial Intelligence starting in 2027. My interests focus on multimodal learning, scientific machine learning, and robust, efficient learning systems.",
      "I am interested in pursuing doctoral research in Artificial Intelligence. This site is a place to keep that direction clear while documenting the work, questions, and practices that shape it.",
    ],
    currently:
      "completing my engineering degree and preparing for research experience in AI-assisted scientific data analysis.",
  },
  photograph: {
    path: "/figures/aymane-portrait.jpg",
    alt: "Portrait of Aymane Chellak",
    available: true,
  },
  academicJourney: [
    {
      period: "Expected 2027",
      title: "Engineering in Data Science & Computer Science",
      institution:
        "Faculty of Sciences and Techniques of Mohammedia (FSTM), Morocco",
      description:
        "State engineering degree in Data Science and Computer Science.",
    },
    {
      period: "2024",
      title: "DEUG in Mathematics & Computer Science",
      institution: "Faculty of Sciences Dhar El Mahraz (FSDM), Fez, Morocco",
      description:
        "Earlier university studies in mathematics and computer science.",
    },
    {
      period: "Additional training",
      title: "Intensive software engineering training",
      institution: "1337 Coding School — UM6P, Rabat, Morocco",
      description:
        "Project-based training in C, Unix/Linux, algorithms, debugging, peer review, version control, and testing.",
      logo: "/images/experience/1337-coding-school.png",
    },
    {
      period: "2022–2023",
      title: "Programming qualification",
      institution:
        "Centre Social d’Éducation et de Formation Al Korb, Fès, Morocco",
      description:
        "One-year programming qualification covering static websites, SQL databases, algorithms, C, C#, Java, stored procedures, and client/server application development.",
    },
  ],
  researchInterests: [
    "Machine learning",
    "Multimodal learning",
    "Scientific computing",
    "Domain adaptation",
    "Deep learning",
  ],
  beyondAcademia: [
    {
      label: "Teaching",
      title: "Mathematics and guitar",
      text: "I teach mathematics online and also teach guitar online. Both forms of teaching make me pay attention to sequence, clarity, and the different ways people build understanding.",
      link: null,
    },
    {
      label: "Music",
      title: "A long practice",
      text: "I studied music theory and solfège for seven years and have practised guitar for six years. Music remains a patient, practical part of how I spend time away from a screen.",
      link: null,
    },
    {
      label: "Independent work",
      title: "Software and AI engineering",
      text: "Alongside my studies, I work independently as a freelance software and AI engineer. I am also the founder of AYNKO Studio, where I develop software projects and technical experiments.",
      link: {
        label: "Visit AYNKO Studio",
        href: "https://aynko.vercel.app",
      },
    },
  ],
  languages: [
    { language: "Arabic", level: "Native" },
    { language: "French", level: "Fluent" },
    { language: "English", level: "Fluent" },
    { language: "Chinese", level: "HSK 3" },
  ],
} as const;
