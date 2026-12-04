import type { DraftResearchProject, ResearchProject } from "@/lib/types";

export const projects: ResearchProject[] = [
  {
    slug: "neurojscc-ldpc",
    title: "Investigating Graph Structure in Neural LDPC Decoding",
    summary:
      "A controlled study of explicit Tanner-graph connectivity, feature-only MLP decoding, and neural graph decoding under AWGN.",
    status: "completed",
    statusLabel: "Completed independent research project",
    classification: "Independent experimental study",
    domains: ["artificial-intelligence", "communications", "machine-learning"],
    topics: ["Graph neural networks", "LDPC decoding", "Communication systems"],
    year: 2026,
    repository: "https://github.com/D4azai/NeuroJSCC-LDPC",
    repositoryLabel: "D4azai/NeuroJSCC-LDPC",
    abstract:
      "This project studies whether explicit graph structure in a Tanner graph improves neural LDPC decoding over a feature-only multilayer perceptron. The public repository contains a controlled comparison with normalized min-sum belief propagation, five seeds, multiple SNR conditions, edge-reconstruction experiments, and degree-preserving graph perturbations. The results are bounded to the configured cyclic code family and simulated channel.",
    contentModule: "neurojscc-ldpc",
    featured: true,
    hasResults: true,
  },
  {
    slug: "co2-fem-simulator",
    title: "CO₂ FieldLab: A Finite-Element Diffusion Simulator",
    summary:
      "A three-dimensional P1 tetrahedral finite-element prototype for stationary CO₂ diffusion toward a reactive electrode.",
    status: "experimental",
    statusLabel: "Experimental prototype",
    classification: "Computational science prototype",
    domains: ["computational-science", "scientific-computing"],
    topics: ["Finite elements", "Scientific computing", "Reactive transport"],
    year: 2026,
    repository: "https://github.com/D4azai/co2-fem-simulator",
    repositoryLabel: "D4azai/co2-fem-simulator",
    abstract:
      "CO₂ FieldLab is an interactive stationary diffusion simulator for a reactive electrode. It assembles a three-dimensional P1 tetrahedral finite-element system with Dirichlet, Robin, and no-flux boundary conditions, then solves it with conjugate gradient and diagonal preconditioning. Its current evidence is numerical implementation validation, including analytical and limiting-case tests, rather than a validated physical prediction.",
    contentModule: "co2-fem-simulator",
    featured: true,
    hasResults: false,
  },
];

export const draftProjects: DraftResearchProject[] = [
  {
    slug: "polytg-benchmark",
    title: "PolyTg-Bench",
    summary:
      "A planned benchmark for molecular representations in polymer glass-transition temperature prediction.",
    status: "experimental",
    statusLabel: "Draft — experimental prototype",
    classification: "Benchmark framework",
    domains: ["machine-learning", "scientific-computing"],
    topics: [
      "Molecular representations",
      "Polymer informatics",
      "Benchmarking",
    ],
    year: 2026,
    repository: "https://github.com/D4azai/polytg-benchmark",
    repositoryLabel: "D4azai/polytg-benchmark",
    abstract:
      "The public repository defines a leakage-aware benchmark design, but no dataset or completed benchmark result was verified.",
    featured: false,
    hasResults: false,
    contentModule: "polytg-benchmark",
  },
  {
    slug: "poseadapt",
    title: "PoseAdapt",
    summary:
      "A research scaffold for parameter-efficient, low-data human pose estimation and robustness evaluation.",
    status: "ongoing",
    statusLabel: "Draft — ongoing research scaffold",
    classification: "Research engineering scaffold",
    domains: ["artificial-intelligence", "machine-learning"],
    topics: ["Pose estimation", "Parameter-efficient learning", "Robustness"],
    year: 2026,
    repository: "https://github.com/D4azai/PoseAdapt",
    repositoryLabel: "D4azai/PoseAdapt",
    abstract:
      "The public repository defines a planned low-data pose-estimation study, but training, checkpoints, benchmark metrics, and robustness experiments were not verified.",
    featured: false,
    hasResults: false,
    contentModule: "poseadapt",
  },
];

export function getProjectBySlug(slug: string) {
  return projects.find((project) => project.slug === slug);
}
