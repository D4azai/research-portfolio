export const aboutContent = {
  introduction: {
    eyebrow: "About / 01",
    title: "A wider view of the work",
    paragraphs: [
      "I am Aymane Chellak, a final-year engineering student in Data Science and Computer Science. My studies have led me toward Artificial Intelligence, while my interests continue to extend across mathematics, teaching, music, and independent software work.",
      "I am interested in pursuing doctoral research in Artificial Intelligence. This site is a place to keep that direction clear while documenting the work, questions, and practices that shape it.",
    ],
  },
  photograph: {
    path: "/figures/aymane-portrait.jpg",
    alt: "Portrait of Aymane Chellak",
    available: false,
  },
  academicJourney: [
    {
      period: "Current",
      title: "Engineering in Data Science & Computer Science",
      institution:
        "Faculty of Sciences and Technologies of Mohammedia, Morocco",
      description:
        "My current engineering studies bring together data, computation, and the foundations I want to carry into AI research.",
    },
    {
      period: "Earlier studies",
      title: "Mathematics & Computer Science",
      institution: "FSDM",
      description:
        "Previous studies in mathematics and computer science continue to influence how I approach technical problems.",
    },
    {
      period: "Additional training",
      title: "Programming education",
      institution: "1337 Coding School",
      description:
        "An additional programming education that developed my interest in learning through practice and collaboration.",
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
