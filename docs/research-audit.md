# Public GitHub research audit

**Account:** [D4azai](https://github.com/D4azai)  
**Audit date:** 4 December 2026  
**Scope:** Public repositories visible from the account profile at the time of review

## Scope and method

This is a read-only audit of the public GitHub account. I inspected the public repository list, repository trees, READMEs, selected source files, configuration files, tests, notebooks, evaluation files, result summaries, figures, and repository documentation through GitHub's public web and raw-file interfaces. No external repository was cloned, written to, or otherwise modified.

The report distinguishes between:

- **Verified evidence:** a file, configuration, test, result, or repository structure that was publicly accessible during the audit.
- **Planned work:** described by a README or configuration but not demonstrated by a committed result.
- **Missing evidence:** information that could not be verified from the public repository.

GitHub access was available. Local clones are therefore not required to establish this initial audit, but they are required to execute the projects, inspect ignored files, validate dependency resolution, and reproduce experiments locally.

## Candidate-name verification

| Requested name   | Verified public repository or outcome                                                                                                                    |
| ---------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| DocuGuard AI     | No matching public repository was found in the account's public repository list. `DocuGuard-AI` returned a public GitHub 404 during direct verification. |
| DiffuseAdapt     | No matching public repository was found; the direct repository URL returned a public GitHub 404.                                                         |
| PoseAdapt        | Verified as [`D4azai/PoseAdapt`](https://github.com/D4azai/PoseAdapt).                                                                                   |
| NeuroJSCC-LDPC   | Verified as [`D4azai/NeuroJSCC-LDPC`](https://github.com/D4azai/NeuroJSCC-LDPC).                                                                         |
| PolyTg-Bench     | Verified under the actual name [`D4azai/polytg-benchmark`](https://github.com/D4azai/polytg-benchmark).                                                  |
| ConceptCare-OCT  | No matching public repository was found under the tested exact and separator variants.                                                                   |
| VineReach-RL     | No matching public repository was found under the tested exact and separator variants.                                                                   |
| FinRisk Sentinel | Verified under the actual name [`D4azai/finrisk-sentinel`](https://github.com/D4azai/finrisk-sentinel).                                                  |
| AirSense Map     | No matching public repository was found under the tested exact and separator variants.                                                                   |

The account exposed 21 public repositories during the audit. The most relevant repositories for an AI, machine learning, computational science, or research portfolio are audited below. Other repositories were screened and are summarized later.

## Ranking by scientific maturity and PhD relevance

The ranking rewards committed experimental evidence, a defined research question, controlled comparisons, reproducibility practices, and relevance to doctoral research. It does not treat repository size or product polish as evidence of scientific maturity.

| Rank | Repository                                                       | Classification                         | Assessment                                                                                                                                                               |
| ---: | ---------------------------------------------------------------- | -------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
|    1 | [NeuroJSCC-LDPC](https://github.com/D4azai/NeuroJSCC-LDPC)       | Completed independent research project | The only audited project with a committed comparative experiment, repeated seeds, versioned result summaries, and a clearly bounded research question.                   |
|    2 | [polytg-benchmark](https://github.com/D4azai/polytg-benchmark)   | Experimental prototype                 | Strong benchmark and leakage-control design with broad PhD relevance, but no public dataset or completed benchmark results.                                              |
|    3 | [co2-fem-simulator](https://github.com/D4azai/co2-fem-simulator) | Experimental prototype                 | A working finite-element computational science prototype with analytical validation tests; physical fidelity and research claims remain limited.                         |
|    4 | [PoseAdapt](https://github.com/D4azai/PoseAdapt)                 | Experimental prototype                 | Well-structured research scaffold for low-data pose estimation, but the README confirms that training, checkpoints, robustness experiments, and metrics are not yet run. |
|    5 | [autonomous_car_ai](https://github.com/D4azai/autonomous_car_ai) | Engineering project                    | A useful computer-vision demonstration using a pretrained detector and rules, without a research dataset, training protocol, or evaluation study.                        |
|    6 | [finrisk-sentinel](https://github.com/D4azai/finrisk-sentinel)   | Engineering project                    | The public tree exposes only a small scaffold, so no research method or evidence can be verified.                                                                        |

## 1. NeuroJSCC-LDPC

**Repository:** [github.com/D4azai/NeuroJSCC-LDPC](https://github.com/D4azai/NeuroJSCC-LDPC)  
**Classification:** Completed independent research project, with a limited experimental scope  
**Rank:** 1

### Evidence inspected

The audit covered [`README.md`](https://github.com/D4azai/NeuroJSCC-LDPC/blob/main/README.md), [`docs/repository_audit.md`](https://github.com/D4azai/NeuroJSCC-LDPC/blob/main/docs/repository_audit.md), the experiment modules under `experiments/`, graph-learning modules under `graph_learning/`, LDPC modules under `ldpc/`, model modules under `models/`, training modules under `training/`, evaluation scripts under `evaluation/`, configuration files under `configs/`, tests under `tests/`, and committed result summaries under `results/`.

### Research problem and question

The central study investigates whether explicit graph structure in a Tanner graph improves neural LDPC decoding over a feature-only multilayer perceptron. The repository also contains an earlier neural joint source-channel coding video-reconstruction prototype.

The stated questions are whether edges can be reconstructed from node attributes, whether explicit Tanner connectivity improves decoding, how degree-preserving graph perturbations affect the result, and whether edge reconstructibility relates to the GNN-versus-MLP performance gap.

### Methodology, models, and algorithms

The graph study compares:

- a classical normalized min-sum belief-propagation decoder;
- a feature-only MLP decoder; and
- a Tanner-graph GNN decoder.

The communication simulation uses binary codewords, BPSK modulation, and AWGN. Edge reconstruction uses logistic and small-MLP predictors with uniform or hard negative sampling, together with cosine and negative-Euclidean similarity features. Degree-preserving double-edge swaps are used for graph perturbation.

The earlier branch contains convolutional semantic encoder and decoder modules, differentiable AWGN JSCC, UCF101 preparation utilities, reconstruction visualization, and PSNR/MSE/MAE evaluation.

### Dataset and experimental protocol

The LDPC study uses the configured `cyclic_24_12` code family. The README reports matched codewords, noise conditions, splits, seeds, epochs, optimizer settings, and validation selection for the MLP and GNN, with graph connectivity as the additional GNN input. It reports five seeds and 25 seed/SNR comparisons for the decoding study.

The video branch references UCF101 preparation, but the data and checkpoints are not versioned in the repository. The graph study is therefore the stronger auditable experiment.

### Baselines and metrics

The primary baseline is normalized min-sum belief propagation, with the feature-only MLP as the learned non-graph baseline. The reported decoding metric is bit error rate (BER). Edge reconstruction reports ROC-AUC and average precision. The repository also includes reconstruction metrics and visualization scripts for the earlier video branch.

### Verified results

The committed `results/decoding_summary.csv` and README report the following mean BER values across the configured runs:

|  SNR |  Belief propagation |                 GNN |                 MLP | GNN improvement over MLP |
| ---: | ------------------: | ------------------: | ------------------: | -----------------------: |
| 0 dB | 0.102374 ± 0.000386 | 0.139872 ± 0.000833 | 0.160272 ± 0.000571 |                   0.0204 |
| 1 dB | 0.067489 ± 0.001363 | 0.112484 ± 0.000660 | 0.132782 ± 0.001141 |                   0.0203 |
| 2 dB | 0.039836 ± 0.000965 | 0.087056 ± 0.000701 | 0.106893 ± 0.001125 |                   0.0198 |
| 3 dB | 0.021391 ± 0.000733 | 0.052155 ± 0.015339 | 0.082503 ± 0.000813 |                   0.0303 |
| 4 dB | 0.010612 ± 0.000554 | 0.028314 ± 0.014251 | 0.061402 ± 0.001534 |                   0.0331 |

The README states that the GNN has lower BER than the MLP in all 25 seed/SNR comparisons, while belief propagation remains the strongest decoder. GNN variance is higher at high SNR. Edge reconstruction is substantially easier for hard negatives than uniform negatives: uniform logistic ROC-AUC is `0.42595 ± 0.07027`, while hard-negative logistic ROC-AUC is `0.79062 ± 0.08651`. The perturbation summary reports a graph gain of approximately `0.0198` across requested rewiring levels from `0.0` to `1.0`, with no meaningful change under the tested degree-preserving rewiring.

These are verified repository results for the configured simulation. They do not establish a general result across code families, communication channels, or real deployment conditions.

### Reproducibility and maturity

This is the strongest repository in the account for a PhD-oriented research portfolio. It has separated experiment modules, YAML configurations, tests, evaluation scripts, repeated seeds, result CSV files, plots, and a prior repository audit. The main reproducibility gap is that the exact environment and generated artifacts still need to be run from a clean clone and the original video data/checkpoints are not included.

### Limitations and missing experiments

The README and audit documentation identify a single deterministic cyclic graph, a transductive split, and positional attributes that limit claims about general edge recovery. The graph study does not yet cover multiple LDPC code families, broader graph generators, matched parameter counts, or a wider range of channels and decoding conditions. The original analog JSCC and binary LDPC branches are not integrated through an explicit quantization and rate-allocation study. The video branch also lacks a fully auditable data-and-checkpoint release.

### Potential academic contribution

The controlled comparison of explicit Tanner connectivity, a matched feature-only MLP, and a classical decoder is a credible independent research direction. A stronger academic contribution would require multiple code families, carefully matched capacity and compute budgets, stronger statistical analysis, out-of-distribution graph tests, and a clear bridge between the JSCC and LDPC branches.

## 2. PolyTg-Bench / polytg-benchmark

**Repository:** [github.com/D4azai/polytg-benchmark](https://github.com/D4azai/polytg-benchmark)  
**Classification:** Experimental prototype  
**Rank:** 2

### Evidence inspected

The audit covered [`README.md`](https://github.com/D4azai/polytg-benchmark/blob/main/README.md), [`data/README.md`](https://github.com/D4azai/polytg-benchmark/blob/main/data/README.md), [`configs/benchmark.yaml`](https://github.com/D4azai/polytg-benchmark/blob/main/configs/benchmark.yaml), the `src/polytg/data/`, `src/polytg/models/`, `src/polytg/representations/`, `src/polytg/evaluation/`, and `src/polytg/training/` modules, [`notebooks/exploratory_analysis.ipynb`](https://github.com/D4azai/polytg-benchmark/blob/main/notebooks/exploratory_analysis.ipynb), scripts under `scripts/`, and tests under `tests/`.

### Research problem and question

The stated question is when richer molecular representations improve prediction of polymer glass-transition temperature over simpler two-dimensional representations. This is a relevant representation-learning and computational chemistry benchmark question.

### Methodology, models, and algorithms

The planned benchmark compares RDKit descriptors, Morgan/ECFP fingerprints, molecular graphs, and frozen ChemBERTa embeddings. Candidate predictors include linear models, random forests, XGBoost, MLPs, GCNs, and edge-aware GIN/GINE models.

### Dataset and protocol

The repository expects a user-provided CSV with `smiles` and `tg` columns. The dataset is intentionally not shipped; `data/raw/.gitkeep` is the only raw-data marker visible in the tree. The data pipeline is designed to canonicalize and validate SMILES, identify repeated structures and conflicts, preserve a dataset manifest and SHA-256 hash, avoid leakage, and optionally aggregate repeats.

The configuration specifies random and scaffold splits, a 70/15/15 train/validation/test allocation, repeated seeds `42`, `1337`, and `2027`, train-only preprocessing, validation-based early stopping, and final test evaluation only after model selection.

### Baselines and metrics

The baseline ladder is intentionally broad: linear and tree-based models over RDKit and ECFP representations, followed by neural MLP and graph models and frozen language-model embeddings. Planned metrics are MAE, RMSE, and R², with paired bootstrap comparisons.

### Verified results

No benchmark result is publicly verified. The README explicitly says that performance values are not reported before a real dataset and run are available. `results/raw/.gitkeep`, `results/figures/.gitkeep`, and `results/tables/.gitkeep` show that result directories are scaffolded but contain no committed empirical outputs.

### Reproducibility and maturity

The implementation design is unusually careful for an unrun benchmark: configurations, data validation, split strategies, multiple seeds, artifact paths, configuration hashes, dataset hashes, and tests are present. Scientific maturity remains below NeuroJSCC-LDPC because the central experiment has not been executed on a public, versioned dataset.

### Limitations and missing experiments

The project needs a documented dataset source and license, a fixed dataset release or hash, complete baseline runs, uncertainty intervals, ablations of preprocessing and representation choices, model-size and compute comparisons, and external or temporal validation. Polymer-specific metadata and the meaning and units of `tg` must be documented rather than inferred.

### Potential academic contribution

With a public dataset release and completed controlled experiments, this could become a useful benchmark study of representation complexity versus predictive value for polymer property modelling. Its strongest contribution would be methodological: a leakage-aware, reproducible comparison across classical, graph, and language-model representations.

## 3. CO₂ FieldLab / co2-fem-simulator

**Repository:** [github.com/D4azai/co2-fem-simulator](https://github.com/D4azai/co2-fem-simulator)  
**Classification:** Experimental prototype  
**Rank:** 3

### Evidence inspected

The audit covered [`README.md`](https://github.com/D4azai/co2-fem-simulator/blob/main/README.md), [`src/lib/fem.ts`](https://github.com/D4azai/co2-fem-simulator/blob/main/src/lib/fem.ts), [`tests/fem.test.ts`](https://github.com/D4azai/co2-fem-simulator/blob/main/tests/fem.test.ts), and the project configuration and CI files.

### Research problem and methodology

The project is an interactive stationary CO₂ diffusion simulator for a reactive electrode. It solves a three-dimensional P1 tetrahedral finite-element approximation with a top Dirichlet boundary, a bottom Robin reactive patch, and no-flux conditions elsewhere. The domain is `10 × 10 × 4 mm`. The implementation creates a structured Cartesian mesh subdivided into six tetrahedra per cell and solves the sparse linear system with conjugate gradient and diagonal preconditioning.

The typed implementation exposes geometry, mesh, FEM parameters, solver diagnostics, flux, average concentration, extrema, iterations, residual, convergence, and CSV export. The interface supports disk, square, and comb electrode geometries.

### Dataset, baselines, and metrics

This is a model-based simulation rather than a data-driven study. The README gives illustrative parameters such as `D = 2e-9 m²/s`, `k = 1e-5 m/s`, and bulk concentration `1`. The tests provide analytical and limiting-case checks: zero reaction produces a uniform solution and zero flux, and the fully reactive-bottom case is compared with a one-dimensional Robin analytical solution.

### Verified results

The repository verifies solver behavior through unit tests, including an analytical 1D Robin comparison within the test tolerance and monotonic behavior where higher reaction increases flux. These are implementation-validation results, not experimentally measured CO₂-capture results or evidence of a validated physical cell model.

### Reproducibility and maturity

The simulator is reasonably reproducible as a static TypeScript application and has typed numerical code plus automated tests. There is no experimental dataset, calibration study, mesh-convergence report, uncertainty analysis, or comparison with measured electrocatalytic data in the public tree.

### Limitations and missing experiments

The README explicitly excludes convection, electromigration, and detailed reaction chemistry. Geometry, boundary conditions, and mesh resolution are simplified, and the physical interpretation is described as illustrative. Needed work includes mesh refinement and convergence studies, sensitivity analysis, parameter calibration, comparison with analytical and published cases, and validation against experimental data.

### Potential academic contribution

The project can support a reproducible computational-science methods contribution or research-intern prototype. It should be presented as a validated numerical demonstrator until physical validation and a scientifically motivated study are added.

## 4. PoseAdapt

**Repository:** [github.com/D4azai/PoseAdapt](https://github.com/D4azai/PoseAdapt)  
**Classification:** Experimental prototype  
**Rank:** 4

### Evidence inspected

The audit covered [`README.md`](https://github.com/D4azai/PoseAdapt/blob/main/README.md), [`data/README.md`](https://github.com/D4azai/PoseAdapt/blob/main/data/README.md), [`configs/base.yaml`](https://github.com/D4azai/PoseAdapt/blob/main/configs/base.yaml), [`configs/inference.yaml`](https://github.com/D4azai/PoseAdapt/blob/main/configs/inference.yaml), the model adapters under `src/poseadapt/models/`, the image-inference script under `scripts/`, visualization utilities, and tests under `tests/`.

### Research problem and question

PoseAdapt proposes parameter-efficient adaptation for low-data human pose estimation in video. The planned questions concern whether LoRA adaptation of ViTPose can approach full fine-tuning with 20%, 10%, and 5% of COCO data, how models respond to controlled corruptions, and whether temporal filtering can improve upper-limb stability without unacceptable lag.

### Methodology, models, and datasets

The planned system uses MMPose integrations for ViTPose and RTMPose, with LoRA as the parameter-efficient adaptation method. The intended data source is COCO keypoints with deterministic subsets. Planned robustness conditions include blur, noise, darkness, JPEG compression, and partial occlusion. The repository currently exposes typed estimator interfaces, lazy MMPose integration, CPU/CUDA device selection, headless image decoding, COCO skeleton rendering, JSON output, and YAML inheritance.

### Experimental protocol, baselines, and metrics

The README describes planned comparisons among pretrained, fully fine-tuned, and parameter-efficient models, plus temporal smoothing with EMA or Kalman filtering. Planned pose metrics and robustness benchmarks are not yet committed as executed runs.

### Verified results

No checkpoint-backed inference, training run, benchmark metric, robustness result, plot, or experiment log is verified. The README labels these items as not run, TBD, or N/A and explicitly states that values and checkpoints were not fabricated.

### Reproducibility and maturity

The code organization and tests make this a promising research scaffold. It is not yet evidence of an independent experimental result. The data subset plan, model weights, environment lock, run artifacts, and benchmark outputs remain to be added.

### Limitations and missing experiments

The current scope is 2D pose estimation, full-frame single-person inference, generic public data, and an image-inference MVP. It has no detector/tracker, no health-specific data, no training implementation, no LoRA experiment, no temporal video protocol, and no robustness results.

### Potential academic contribution

The project could become a useful low-data and robustness study for human pose estimation if the proposed ablations are executed with fixed splits, matched compute budgets, confidence intervals, and a clearly defined application setting. At the audit date, its contribution is prospective.

## 5. autonomous_car_ai

**Repository:** [github.com/D4azai/autonomous_car_ai](https://github.com/D4azai/autonomous_car_ai)  
**Classification:** Engineering project  
**Rank:** 5

### Evidence inspected

The relevant documentation is the nested [`autonomous_car_ai/README.md`](https://github.com/D4azai/autonomous_car_ai/blob/main/autonomous_car_ai/README.md). The source tree contains `autonomous_car_ai/src/config.py`, `decision.py`, `detector.py`, `main.py`, and `utils.py`, with a small image directory under `autonomous_car_ai/data/images/` and placeholder output directories.

### Methodology and verified scope

This is a simplified perception demonstration using OpenCV and the pretrained `yolov8n.pt` detector. It detects common object classes and applies a rule-based decision: stop for a person, slow down for cars, trucks, or buses, and otherwise mark the scene safe to move. The README explicitly says that there is no custom training and that the system is not a real autonomous-driving system.

### Dataset, protocol, metrics, and results

The public tree contains a handful of sample images, but no labeled dataset, split, training protocol, baseline comparison, evaluation metric, or scientific result. No research claim can be verified.

### Maturity and follow-up

The code is a modular educational prototype. Lane detection, traffic-sign recognition, distance estimation, tracking, temporal smoothing, and logging are listed as future features. Those additions would improve the demonstration but would still require a research question and controlled evaluation to become a research project.

## 6. finrisk-sentinel

**Repository:** [github.com/D4azai/finrisk-sentinel](https://github.com/D4azai/finrisk-sentinel)  
**Classification:** Engineering project / insufficient public evidence  
**Rank:** 6

### Evidence inspected

The public repository tree exposed only [`.env.example`](https://github.com/D4azai/finrisk-sentinel/blob/main/.env.example), [`.gitignore`](https://github.com/D4azai/finrisk-sentinel/blob/main/.gitignore), [`README.md`](https://github.com/D4azai/finrisk-sentinel/blob/main/README.md), and [`docker-compose.yml`](https://github.com/D4azai/finrisk-sentinel/blob/main/docker-compose.yml). No source code, dataset, notebook, evaluation script, result file, figure, or research documentation was publicly visible in the audited tree.

### Audit conclusion

The repository name suggests a financial-risk system, but the public contents do not provide enough evidence to infer a research problem, model, data source, protocol, metric, result, limitation, or academic contribution. It should not be presented as a research project until the source and documentation are available for inspection.

## Screened repositories excluded from the research ranking

The following public repositories were visible on the account but did not provide evidence of a relevant research project in the audited public material:

| Repository                                                                                                                                                                                                                                                                                         | Reason for exclusion                                                                                                                                                                        |
| -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [TrackA](https://github.com/D4azai/TrackA)                                                                                                                                                                                                                                                         | A recommendation-service engineering project with FastAPI, Redis, monitoring, workers, and tests. No scientific dataset, experiment protocol, baseline study, or result evidence was found. |
| [Sira_Mathematics_assessment](https://github.com/D4azai/Sira_Mathematics_assessment)                                                                                                                                                                                                               | Instructor-designed online mathematics assessment product. Its tests and live checks verify software behavior; they are not a machine-learning or scientific experiment.                    |
| [Sira_Personalized_Student_Assessment](https://github.com/D4azai/Sira_Personalized_Student_Assessment)                                                                                                                                                                                             | Public repository was empty or had no accessible audit evidence.                                                                                                                            |
| [anomaly_detection](https://github.com/D4azai/anomaly_detection)                                                                                                                                                                                                                                   | GitHub reported an empty repository during tree inspection.                                                                                                                                 |
| [BPMN_Project](https://github.com/D4azai/BPMN_Project)                                                                                                                                                                                                                                             | Business-process and workflow engineering project; no research evidence relevant to the requested categories was identified.                                                                |
| [research-portfolio](https://github.com/D4azai/research-portfolio), [D4azai](https://github.com/D4azai/D4azai), [Portfolio](https://github.com/D4azai/Portfolio), [Mohammed_portfolio](https://github.com/D4azai/Mohammed_portfolio)                                                               | Personal/profile or portfolio repositories.                                                                                                                                                 |
| [storytelling](https://github.com/D4azai/storytelling), [dreamscroll](https://github.com/D4azai/dreamscroll), [marketplace-pulse](https://github.com/D4azai/marketplace-pulse), [projectpfa](https://github.com/D4azai/projectpfa), [Presentation_PFA](https://github.com/D4azai/Presentation_PFA) | Application, presentation, or product repositories without enough public evidence of scientific research.                                                                                   |
| [neetcode-submissions](https://github.com/D4azai/neetcode-submissions)                                                                                                                                                                                                                             | Programming-practice repository.                                                                                                                                                            |

## Reproducibility priorities

The highest-value next steps for a PhD-oriented evidence base are:

1. Add a clean-environment reproduction guide and pinned dependency lock for NeuroJSCC-LDPC, then rerun the committed experiments from a fresh clone.
2. Extend NeuroJSCC-LDPC to multiple code families, matched model capacity, more channel conditions, and out-of-distribution graph tests.
3. Supply a licensed, versioned PolyTg dataset or an exact acquisition script, then commit benchmark manifests, metrics, uncertainty intervals, and reports.
4. Run PolyTg-Bench's planned representation and split ablations before making claims about ChemBERTa or graph representations.
5. Add mesh-convergence, sensitivity, calibration, and measured-data comparisons to co2-fem-simulator.
6. Execute PoseAdapt's planned COCO subset, LoRA, full-fine-tuning, corruption, and temporal experiments with checkpoint and run metadata.
7. Keep engineering demonstrations clearly separated from research evidence in the portfolio. A functioning service or demo is useful experience, but it does not establish a scientific result by itself.

## Repositories to clone for execution

The audit did not require local clones. To run the most relevant projects and inspect ignored or generated artifacts, clone the following repositories into a separate local workspace:

```text
git clone https://github.com/D4azai/NeuroJSCC-LDPC.git
git clone https://github.com/D4azai/polytg-benchmark.git
git clone https://github.com/D4azai/PoseAdapt.git
git clone https://github.com/D4azai/co2-fem-simulator.git
git clone https://github.com/D4azai/autonomous_car_ai.git
git clone https://github.com/D4azai/finrisk-sentinel.git
```

The clones should be treated as read-only during the audit and reproduction work. The missing candidate repositories should only be added to the portfolio after their exact public or private location, contents, and authorship are verified.

## Portfolio interpretation

Based on publicly verifiable evidence, NeuroJSCC-LDPC is the clearest current research artifact for doctoral applications. PolyTg-Bench and PoseAdapt show strong research intent and useful infrastructure, but should be described as experimental frameworks until their central runs are completed. CO₂ FieldLab demonstrates computational modelling and numerical validation, while autonomous_car_ai, TrackA, SIRA, and FinRisk Sentinel should be presented as engineering work unless additional research evidence becomes available.

No publications, affiliations, citations, experimental results, or academic achievements were added to this audit beyond what was verifiable in the public repositories.
