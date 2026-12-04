export const researchContent = {
  introduction: {
    eyebrow: "Research / 01",
    title: "Questions about learning in the real world",
    paragraphs: [
      "My research interests sit between machine learning, scientific computing, and the practical conditions that make learning systems useful. I am especially interested in models that can work with more than one kind of information and remain dependable when data, domains, or resources change.",
      "I am preparing for doctoral research in Artificial Intelligence. The questions below describe the direction I am developing, rather than a list of completed research contributions.",
    ],
  },
  directions: [
    {
      number: "01",
      title: "Machine Learning & Multimodal AI",
      description:
        "Learning from complementary forms of information, with attention to how representations can connect language, vision, and structured data.",
      keywords: [
        "Representation learning",
        "Multimodal learning",
        "Deep learning",
      ],
    },
    {
      number: "02",
      title: "Scientific Machine Learning",
      description:
        "Using computational learning methods alongside scientific knowledge, simulation, and measurement to study problems where data and physical structure meet.",
      keywords: [
        "Scientific computing",
        "Data-driven modelling",
        "AI for science",
      ],
    },
    {
      number: "03",
      title: "Robust & Efficient Learning",
      description:
        "Understanding how learning systems can adapt across domains and operate with stronger reliability, better efficiency, and clearer limits.",
      keywords: ["Domain adaptation", "Robust learning", "Efficient models"],
    },
  ],
  experience: {
    status: "Upcoming research experience",
    position: "Incoming Research Intern",
    institution: "Laboratoire de Chimie et Biologie des Métaux (LCBM)",
    affiliation: "Université Grenoble Alpes · Grenoble, France",
    period: "February–June 2027",
    topic:
      "AI-assisted data analysis and optimization for electrocatalytic CO₂ capture and conversion.",
    supervisor: "Dr. Laurent Sévery",
    note: "This position is upcoming. The research activity and its outcomes will be documented after the internship has taken place.",
  },
  independentProjects: {
    title: "Independent research projects",
    description:
      "I document independent investigations with a clear account of their questions, methods, evidence, and limits.",
    status:
      "Two project companions are currently published: a neural LDPC decoding study and a finite-element diffusion prototype.",
  },
  doctoralInterests:
    "For doctoral research, I want to study learning systems that combine rich, heterogeneous data with useful structure from the world they describe. I am particularly interested in multimodal and scientific settings, where robustness, adaptation, and computational efficiency are part of the research problem rather than afterthoughts.",
} as const;
