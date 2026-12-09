# From Planning to Safety: A Technical Taxonomy of Language Models in Robotics

Companion repository of the review paper by Tharun Kumar Korine Palli, Philipp Kranz, and Erik Schaffernicht, Technologietransferzentrum Kitzingen (TTZ-KT), Technische Hochschule Würzburg-Schweinfurt (THWS). The manuscript is under review at *Robotics and Autonomous Systems* (Elsevier).

**Website:** https://tharun-kumar-korinepalli.github.io/llm-robotics-review/

The review covers 101 peer-reviewed papers from 2019 to 2026 in which a language model plays an active role in a robotic or embodied system. Each paper is placed in one of eight application categories by the main role the language model plays. The paper also names eight recurring architecture patterns and sorts the works by when the robot calls the language model.

## Contents of this repository

```
index.html            website (GitHub Pages)
static/               website style, script, and images
data/papers.csv       the 101 reviewed papers, one row each
data/papers.json      the same data as JSON
figures/*.pdf         figures as used in the paper
figures/source/       TikZ sources of the eight pattern figures
search/README.md      search queries and screening counts
CITATION.cff          how to cite
LICENSE               CC BY 4.0
```

## Data fields

| Field | Meaning |
|---|---|
| `id` | Number of the work in Table A.1 of the paper |
| `category` | Application category |
| `work` | Short name of the work |
| `year` | Conference or journal year |
| `lm_role` | How the language model is used |
| `description` | One-sentence description |
| `models` | Models used or evaluated (a dash means none is reported) |
| `when_used` | When the robot pipeline calls the language model |
| `reference` | Full reference as printed in the paper |

`when_used` takes one of these values: Offline, Once, Per action, Closed loop, Event-triggered, Per step, and Not applicable (benchmarks, simulators, datasets, and audit or attack studies that place no language model inside a robot control pipeline).

## Categories

| Category | Papers |
|---|---|
| Task Planning and Decomposition | 33 |
| Object Manipulation | 28 |
| Spatial Reasoning and Navigation | 12 |
| Scene Understanding and Perception | 6 |
| Reasoning | 6 |
| Human-Robot Interaction | 6 |
| Safety and Evaluation | 6 |
| Simulation Frameworks | 4 |
| **Total** | **101** |

## Paper list

### Task Planning and Decomposition

| # | Work | Year | Role of the LM | When used |
|---|---|---|---|---|
| 1 | Zero-Shot Planners | 2022 | Plan generator | Once |
| 2 | SayCan | 2022 | Action scorer | Per action |
| 3 | SayCanPay | 2024 | Action scorer | Per action |
| 4 | Grounded Decoding | 2023 | Token scorer | Per action |
| 5 | Inner Monologue | 2022 | Replanner | Closed loop |
| 6 | LLM-Planner | 2023 | Replanner | Closed loop |
| 7 | SayPlan | 2023 | Graph query and planner | Closed loop |
| 8 | Code as Policies | 2023 | Code generator | Once |
| 9 | ProgPrompt | 2023 | Code generator | Once |
| 10 | LLM-MCTS | 2023 | World model and search heuristic | Per action |
| 11 | Text2Motion | 2023 | Sequence proposer and verifier | Per action |
| 12 | LLM-DM | 2023 | Domain model writer | Closed loop |
| 13 | Gato | 2022 | End-to-end policy | Per step |
| 14 | PaLM-E | 2023 | High-level planner | Per action |
| 15 | BTGenBot | 2024 | Behavior tree generator | Offline |
| 16 | CoPAL | 2024 | Replanner | Closed loop |
| 17 | FLTRNN | 2024 | Subtask decomposer | Per action |
| 18 | LLM3 | 2024 | Symbolic replanner | Closed loop |
| 19 | AutoTAMP | 2024 | Specification translator and checker | Closed loop |
| 20 | Embodied Agent Interface | 2024 | Benchmark | Not applicable |
| 21 | PRED | 2024 | Pre-emptive reviser | Closed loop |
| 22 | DoReMi | 2024 | Planner and constraint generator | Closed loop |
| 23 | LABOR Agent | 2024 | Bimanual coordinator | Closed loop |
| 24 | FLARE | 2025 | Multimodal plan generator | Once |
| 25 | AdaptBot | 2025 | Abstract sequence generator | Closed loop |
| 26 | ConceptAgent | 2025 | Precondition generator and search guide | Closed loop |
| 27 | SELP | 2025 | Constrained plan generator | Once |
| 28 | Code-as-Symbolic-Planner | 2025 | Solver code generator | Closed loop |
| 29 | STEP Planner | 2025 | Subgoal tree builder | Closed loop |
| 30 | DRP | 2025 | Decomposer and reflector | Per action |
| 31 | ET-Plan-Bench | 2025 | Benchmark | Not applicable |
| 32 | Code-as-Monitor | 2025 | Monitor code generator | Closed loop |
| 33 | FDEC | 2026 | Event-triggered verifier and corrector | Event-triggered |

### Object Manipulation

| # | Work | Year | Role of the LM | When used |
|---|---|---|---|---|
| 34 | CLIPort | 2021 | Semantic stream of the policy | Per step |
| 35 | PerAct | 2022 | Language-conditioned policy | Per step |
| 36 | VoxPoser | 2023 | Value map code generator | Once |
| 37 | TidyBot | 2023 | Preference summarizer | Offline |
| 38 | GraspGPT | 2023 | Concept describer | Once |
| 39 | FoundationGrasp | 2025 | Semantic and geometric knowledge source | Once |
| 40 | BOSS | 2023 | Skill chaining guide | Offline |
| 41 | VIMA | 2023 | Multimodal policy | Per step |
| 42 | Plan-Seq-Learn | 2024 | Region and termination planner | Once |
| 43 | Language to Rewards | 2023 | Reward generator | Once |
| 44 | Eureka | 2024 | Reward generator | Offline |
| 45 | ManipVQA | 2024 | Affordance question answerer | Once |
| 46 | A3VLM | 2024 | Articulation predictor | Once |
| 47 | Manipulate-Anything | 2024 | Decomposer and verifier | Closed loop |
| 48 | MOKA | 2024 | Keypoint affordance predictor | Per action |
| 49 | Meta-Control | 2024 | Controller synthesizer | Offline |
| 50 | AffordGrasp | 2025 | Part-level reasoner | Once |
| 51 | RT-1 | 2023 | End-to-end policy | Per step |
| 52 | RT-2 | 2023 | End-to-end policy | Per step |
| 53 | Open X-Embodiment | 2024 | End-to-end policy | Per step |
| 54 | Octo | 2024 | End-to-end policy | Per step |
| 55 | OpenVLA | 2024 | End-to-end policy | Per step |
| 56 | ARNOLD | 2023 | Benchmark | Not applicable |
| 57 | RoboVLMs | 2026 | End-to-end policy | Per step |
| 58 | VLABench | 2025 | Benchmark | Not applicable |
| 59 | OmniManip | 2025 | Interaction primitive reasoner | Closed loop |
| 60 | REALM | 2026 | Benchmark | Not applicable |
| 61 | A Taxonomy for Evaluating Generalist Policies | 2026 | Evaluation taxonomy | Not applicable |

### Spatial Reasoning and Navigation

| # | Work | Year | Role of the LM | When used |
|---|---|---|---|---|
| 62 | Recurrent VLN-BERT | 2021 | Recurrent navigation policy | Per step |
| 63 | ADAPT | 2022 | Prompt-conditioned policy | Per step |
| 64 | LM-Nav | 2022 | Landmark extractor | Once |
| 65 | VLMaps | 2023 | Map query and code generator | Once |
| 66 | OVSG | 2023 | Scene graph query | Once |
| 67 | NavGPT | 2024 | Zero-shot navigation agent | Closed loop |
| 68 | NavCoT | 2025 | Disentangled navigation reasoner | Per step |
| 69 | EvolveNav | 2026 | Self-improving reasoner | Per step |
| 70 | OK-Robot | 2024 | Query grounding | Once |
| 71 | VLN-Game | 2026 | Equilibrium-based candidate scorer | Closed loop |
| 72 | osmAG-LLM | 2026 | Semantic map reasoner | Closed loop |
| 73 | ImagineNav++ | 2026 | Best-view selector | Closed loop |

### Scene Understanding and Perception

| # | Work | Year | Role of the LM | When used |
|---|---|---|---|---|
| 74 | Embodied-CLIP | 2022 | Frozen visual encoder | Per step |
| 75 | ConceptGraphs | 2024 | Edge labeler and graph query | Once |
| 76 | 3D-LLM | 2023 | 3D question answerer | Once |
| 77 | 3DLLM-Mem | 2025 | Memory-augmented reasoner | Closed loop |
| 78 | ReMEmbR | 2025 | Memory builder and retriever | Closed loop |
| 79 | Target-Aware Change Detection | 2026 | Gated scene reasoner | Event-triggered |

### Reasoning

| # | Work | Year | Role of the LM | When used |
|---|---|---|---|---|
| 80 | Matcha | 2023 | Epistemic action selector | Closed loop |
| 81 | OpenEQA | 2024 | Benchmark | Not applicable |
| 82 | Octopi | 2024 | Tactile property reasoner | Once |
| 83 | SPINE | 2025 | Online subtask refiner | Closed loop |
| 84 | ELLMER | 2025 | Retrieval-augmented planner | Closed loop |
| 85 | RoboSpatial | 2025 | Dataset and trained model | Not applicable |

### Human-Robot Interaction

| # | Work | Year | Role of the LM | When used |
|---|---|---|---|---|
| 86 | Sharma et al. | 2022 | Cost function editor | Closed loop |
| 87 | LILAC | 2023 | Control space shaper | Closed loop |
| 88 | ChatGPT for Robotics | 2024 | Function call generator | Once |
| 89 | Hundt et al. | 2022 | Audit study | Not applicable |
| 90 | LLM-Handover | 2025 | Part relevance reasoner | Once |
| 91 | GRACE | 2025 | Social appropriateness scorer | Once |

### Safety and Evaluation

| # | Work | Year | Role of the LM | When used |
|---|---|---|---|---|
| 92 | Plug in the Safety Chip | 2024 | Constraint translator and violation explainer | Closed loop |
| 93 | HAZOP-GPT | 2024 | Hazard analysis assistant | Offline |
| 94 | RoboPAIR | 2025 | Attack study | Not applicable |
| 95 | VerifyLLM | 2025 | Pre-execution plan verifier | Per action |
| 96 | RoboGuard | 2026 | Root-of-trust rule grounder | Closed loop |
| 97 | Adversarial Patch Attacks | 2026 | Attack study | Not applicable |

### Simulation Frameworks

| # | Work | Year | Role of the LM | When used |
|---|---|---|---|---|
| 98 | BabyAI | 2019 | Simulation platform | Not applicable |
| 99 | ALFRED | 2020 | Benchmark | Not applicable |
| 100 | Habitat 2.0 | 2021 | Simulation platform | Not applicable |
| 101 | BEHAVIOR-1K | 2023 | Benchmark | Not applicable |

## Citation

The paper is under review. Until it is published, please cite it as:

```bibtex
@article{korinepalli2026planning,
  title   = {From Planning to Safety: A Technical Taxonomy of Language Models in Robotics},
  author  = {Korine Palli, Tharun Kumar and Kranz, Philipp and Schaffernicht, Erik},
  journal = {Robotics and Autonomous Systems},
  note    = {Manuscript under review},
  year    = {2026}
}
```

## License

Text, data, and figures in this repository are released under [CC BY 4.0](LICENSE).

## Contact

Tharun Kumar Korine Palli, tharunkumar.korinepalli@thws.de
