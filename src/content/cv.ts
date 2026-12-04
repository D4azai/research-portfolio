export const cvContent = {
  introduction: {
    eyebrow: "Curriculum vitae / academic record",
    title: "A record of study, research, and practice",
    text: "This page presents the current academic and technical record in a form that can be updated as verified work is added. A reviewed PDF will be linked here when an actual document is available.",
  },
  education: [
    {
      period: "Current",
      title: "Engineering in Data Science and Computer Science",
      institution:
        "Faculty of Sciences and Technologies of Mohammedia, Morocco",
      detail: "Final-year engineering student.",
    },
    {
      period: "Earlier studies",
      title: "Mathematics and Computer Science",
      institution: "FSDM",
      detail: "Previous studies in mathematics and computer science.",
    },
    {
      period: "Additional education",
      title: "Programming education",
      institution: "1337 Coding School",
      detail: "Practice-oriented programming education.",
    },
  ],
  researchExperience: [
    {
      period: "February–June 2027",
      title: "Incoming Research Intern",
      institution:
        "Laboratoire de Chimie et Biologie des Métaux (LCBM), Université Grenoble Alpes",
      detail:
        "Grenoble, France · Upcoming. AI-assisted data analysis and optimization for electrocatalytic CO₂ capture and conversion. Supervisor: Dr. Laurent Sévery.",
    },
  ],
  technicalExperience: [
    {
      period: "Independent",
      title: "Freelance software and AI engineer",
      institution: "Independent work",
      detail:
        "Software and AI engineering activities documented separately from academic research.",
    },
    {
      period: "Independent",
      title: "Founder, AYNKO Studio",
      institution: "Independent software studio",
      detail:
        "A separate commercial and software activity. See the verified studio link in the site configuration.",
    },
  ],
  selectedProjects: [
    {
      title: "Investigating Graph Structure in Neural LDPC Decoding",
      detail: "Completed independent research project · 2026",
    },
    {
      title: "CO₂ FieldLab: A Finite-Element Diffusion Simulator",
      detail: "Experimental computational-science prototype · 2026",
    },
  ],
  skills: [
    { label: "Languages", values: "Python, SQL, Java, TypeScript" },
    {
      label: "Machine learning",
      values: "PyTorch, scikit-learn, Pandas, NumPy",
    },
    {
      label: "AI systems",
      values:
        "LangChain, LangGraph, retrieval-augmented generation, embeddings",
    },
    {
      label: "Engineering",
      values: "FastAPI, REST, PostgreSQL, Redis, Docker, Linux, AWS",
    },
  ],
  teaching: "Online mathematics instruction and online guitar instruction.",
  languages: [
    { language: "Arabic", level: "Native" },
    { language: "French", level: "Fluent" },
    { language: "English", level: "Fluent" },
    { language: "Chinese", level: "HSK 3" },
  ],
} as const;
