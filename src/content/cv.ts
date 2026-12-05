export const cvContent = {
  introduction: {
    eyebrow: "Curriculum vitae / academic record",
    title: "A record of study, research, and practice",
    text: "This page presents the current academic and technical record in a form that can be updated as verified work is added. A reviewed PDF will be linked here when an actual document is available.",
  },
  education: [
    {
      period: "Expected 2027",
      title: "Engineering in Data Science and Computer Science",
      institution:
        "Faculty of Sciences and Techniques of Mohammedia (FSTM), Morocco",
      detail: "State engineering degree.",
    },
    {
      period: "2024",
      title: "DEUG in Mathematics and Computer Science",
      institution: "Faculty of Sciences Dhar El Mahraz (FSDM), Fez, Morocco",
      detail: "University studies in mathematics and computer science.",
    },
    {
      period: "Additional education",
      title: "Intensive software engineering training",
      institution: "1337 Coding School — UM6P, Rabat, Morocco",
      detail:
        "Project-based training in C, Unix/Linux, algorithms, and debugging.",
      logo: "/images/experience/1337-coding-school.png",
    },
    {
      period: "2022–2023",
      title: "Programming qualification",
      institution:
        "Centre Social d’Éducation et de Formation Al Korb, Fès, Morocco",
      detail:
        "One-year qualification covering static websites, SQL databases, algorithms, C, C#, Java, stored procedures, and client/server application development.",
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
      period: "2026",
      title: "Data & AI Engineering Intern",
      institution: "Maroc Affiliate Network, Morocco",
      detail:
        "Python/FastAPI recommendation microservice, KPI dashboards, and PostgreSQL, Redis, and Docker data workflows.",
      logo: "/images/experience/maroc-affiliate.png",
    },
    {
      period: "2025",
      title: "AI & Recommendation Systems Engineering Intern",
      institution: "Leyton, Morocco",
      detail:
        "Content-based, collaborative, popularity-based, and hybrid recommendation models, with Kafka, FastAPI, and Elasticsearch workflows.",
      logo: "/images/experience/leyton.svg",
    },
    {
      period: "2025",
      title: "Software & Systems Engineering Intern",
      institution: "ALTEN, Morocco",
      detail:
        "Automotive sensor time-series processing, Kalman filtering, statistical signal analysis, classification, and anomaly detection.",
      logo: "/images/experience/alten.svg",
    },
    {
      period: "Independent",
      title: "Freelance software and AI engineer",
      institution: "Independent work",
      detail:
        "Ongoing Python automation, custom Odoo ERP modules, PostgreSQL workflows, Dockerized APIs, Redis, Linux, and AWS EC2/S3 work.",
      logo: "/images/experience/aynko.svg",
    },
    {
      period: "Independent",
      title: "Founder, AYNKO Studio",
      institution: "Independent software studio",
      detail:
        "A separate commercial and software activity. See the verified studio link in the site configuration.",
      logo: "/images/experience/aynko.svg",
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
    {
      title: "DocuGuard AI",
      detail:
        "Technical project · multilingual OCR, embeddings, hybrid search, and retrieval-augmented LLM workflows.",
    },
    {
      title: "FinRisk Sentinel",
      detail:
        "Technical project · financial time-series analysis, statistical risk indicators, and anomaly monitoring.",
    },
  ],
  skills: [
    { label: "Programming", values: "Python, R, SQL, Java, C/C++" },
    {
      label: "Data analysis",
      values:
        "Pandas, NumPy, SciPy, exploratory analysis, cleaning, feature engineering",
    },
    {
      label: "Statistics and machine learning",
      values:
        "Regression, time-series analysis, multivariate analysis, statistical modelling, scikit-learn, Random Forest, XGBoost, clustering, anomaly detection",
    },
    {
      label: "Deep learning and scientific methods",
      values:
        "PyTorch, MLPs, GNNs, numerical computing, baseline comparisons, controlled experimentation, reproducibility",
    },
    {
      label: "Data engineering",
      values: "PostgreSQL, Redis, Kafka, Spark, Power BI",
    },
    {
      label: "Development tools",
      values:
        "Linux, Git/GitHub, FastAPI, REST APIs, Docker, AWS EC2/S3, LangChain, LangGraph",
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
