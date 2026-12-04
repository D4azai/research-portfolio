export type TeachingActivity = {
  number: string;
  title: string;
  label: string;
  introduction: string;
  practices: string[];
  closing: string;
};

export const teachingContent = {
  introduction: {
    eyebrow: "Teaching / 01",
    title: "Explaining clearly, practising patiently",
    paragraphs: [
      "Teaching is one of the ways I keep my interests in mathematics and music active. Online instruction asks for careful explanations, well-chosen exercises, and attention to the point where a learner is actually starting from.",
      "I teach mathematics and guitar independently. The two subjects are different, but both depend on building understanding step by step and making practice concrete.",
    ],
  },
  activities: [
    {
      number: "02",
      title: "Mathematics",
      label: "Online instruction",
      introduction:
        "I work with students on mathematical reasoning, problem-solving, and preparation for university-level mathematics.",
      practices: [
        "Algebra and functions",
        "Geometry and trigonometry",
        "Calculus preparation",
        "Personalized learning materials and exercises",
      ],
      closing:
        "The emphasis is on understanding why a method works, then using it on problems with increasing independence.",
    },
    {
      number: "03",
      title: "Music",
      label: "Online guitar instruction",
      introduction:
        "I teach guitar through a combination of technique, musical understanding, and practical exercises.",
      practices: [
        "Guitar technique",
        "Musical understanding",
        "Practical playing exercises",
        "Connecting notation, listening, and practice",
      ],
      closing:
        "My approach is shaped by seven years of music theory and solfège education and six years of guitar practice.",
    },
  ] satisfies TeachingActivity[],
  approach: {
    title: "A teaching practice",
    text: "I try to make each explanation precise without making it feel distant. In mathematics, that means separating a difficult idea into manageable steps. In music, it means connecting technique to what the player is trying to hear and play.",
  },
  materials: {
    title: "Educational materials",
    text: "Publicly shareable exercises, notes, and short teaching resources will be collected here when they are ready to publish.",
    status: "No public materials published yet.",
  },
} as const;
