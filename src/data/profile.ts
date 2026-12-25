export const profile = {
  name: "Rami Babas",
  email: "babas.rami@gmail.com",
  location: "EU",
  orcid: "https://orcid.org/0009-0006-5466-2482",
  github: "https://github.com/babasrami",
  summary:
    "Computational biologist and biotechnology engineer specialising in survival modelling, multi-omics integration and reproducible NGS pipelines — bridging wet-lab molecular biology with FAIR, publication-ready computation.",
};

export const metrics = [
  { v: "0.797", l: "Internal C-index", s: "RSF, integrated" },
  { v: "942", l: "TCGA-BRCA", s: "patients" },
  { v: "1,979", l: "METABRIC", s: "external validation" },
  { v: "44", l: "ECM proteases", s: "MMP · ADAM · ADAMTS" },
];

export const projects = [
  { tag: "Publication", title: "ECM Protease Survival Models", desc: "Random Survival Forest reaching a held-out C-index of 0.797 on TCGA-BRCA, externally tested on METABRIC. Cox, CoxNet, RSF and Gradient Boosting Survival benchmarked.", stack: "scikit-survival · Python", url: "https://github.com/babasrami/ECM-Protease-Breast-Cancer-Survival-Model" },
  { tag: "Bioinformatics", title: "scRNA-seq Pipeline", desc: "Single-cell workflow on GSE147821 — QC, dimensionality reduction, graph clustering and pseudotime inference with Scanpy.", stack: "Python · Scanpy", url: "https://github.com/babasrami/Single-Cell-RNA-seq-Analysis-Pipeline" },
  { tag: "Bioinformatics", title: "RNA A-to-I Editing", desc: "Genome-wide quantification of A-to-I editing in Drosophila Mettl3 mutants with gene-level statistics and visualisation.", stack: "Python · R", url: "https://github.com/babasrami/RNA-A-to-I-editing-statistical-analysis" },
  { tag: "Bioinformatics", title: "Germline Variant Calling", desc: "FreeBayes on GRCh38 with multi-tool consensus calling and structured VCF outputs for cohort-scale analysis.", stack: "FreeBayes · GRCh38", url: "https://github.com/babasrami/Germline-Variant-Calling-Pipeline" },
  { tag: "Deep Learning", title: "CNN Crop Diagnostics", desc: "ResNet-50 transfer-learning classifier for multi-class crop disease, 87.44% accuracy with k-fold cross-validation.", stack: "TensorFlow · Keras", url: "https://github.com/babasrami/High-Precision-Crop-Diagnostic-System-Using-Deep-Learning" },
  { tag: "Process Control", title: "Cybernetic Digital Twin", desc: "gPROMS refinery simulation integrating cybernetic control, generating large synthetic sensor time-series for digital-twin validation.", stack: "gPROMS · STU Bratislava", url: "https://github.com/babasrami" },
];

export const experience = [
  { date: "2025 — 2026", place: "Patras, GR", title: "Integrative Survival Prediction in Breast Cancer", org: "MSc Thesis · University of Patras / NCSR Demokritos", points: ["End-to-end survival pipeline integrating ECM protease signatures with TCGA-BRCA clinical covariates", "Univariate Cox screening and subtype-stratified analysis across four molecular subtypes", "Locked RSF model externally validated on METABRIC (log-rank p < 0.0001)"] },
  { date: "07 — 10 / 2025", place: "Bratislava, SK", title: "Cybernetics & Digital Twin Research", org: "Slovak University of Technology", points: ["gPROMS refinery simulation with cybernetic control strategies", "Large-scale synthetic physicochemical sensor datasets for control-algorithm validation", "Teaching Assistant — Spreadsheet & Database, Erasmus+ Summer School"] },
  { date: "2025", place: "Patras, GR", title: "NGS Analysis & Pipeline Development", org: "University of Patras", points: ["A-to-I RNA editing pipeline", "Germline variant calling with FreeBayes", "Reproducible scRNA-seq workflow"] },
  { date: "01 — 07 / 2023", place: "Algeria", title: "Crop Disease Diagnosis with CNNs", org: "MSc Thesis · National Superior School of Biotechnology", points: ["TensorFlow/Keras CNN, 87% test accuracy", "Transfer learning, augmentation, k-fold CV"] },
  { date: "2021 — 2023", place: "Algeria", title: "Lab & Industry Internships", org: "CRBt · SNC Officinal Boufama · Abdallah Chaoui Polyclinic", points: ["Cell culture, microscopy, microfluidic fabrication", "Pharmaceutical packaging QA", "Clinical diagnostic laboratory testing"] },
];

export const education = [
  { years: "2024 — 2026", deg: "MSc Applied Biochemistry (J-MSc)", inst: "University of Patras / NCSR Demokritos" },
  { years: "2023 — 2024", deg: "MSc Food Quality & Chemistry of Natural Products", inst: "CIHEAM — MAI Chania" },
  { years: "2021 — 2023", deg: "MSc Health Biotechnology", inst: "National Superior School of Biotechnology" },
  { years: "2018 — 2023", deg: "Biotechnology Engineering Diploma", inst: "National Superior School of Biotechnology" },
];

export const skills: Record<string, string[]> = {
  Bioinformatics: ["scRNA-seq", "RNA editing", "Variant calling", "Scanpy", "BLAST", "Clustal Omega", "Galaxy"],
  "ML & Statistics": ["scikit-survival", "scikit-learn", "PyTorch", "TensorFlow/Keras", "Cox regression", "Kaplan–Meier", "Multi-omics"],
  Programming: ["Python", "MATLAB", "C++", "SQL", "pandas", "NumPy", "SciPy"],
  Simulation: ["gPROMS", "ANSYS", "Mathematica", "Gaussian", "ChemDraw"],
  "Wet Lab": ["PCR", "DNA/RNA extraction", "Electrophoresis", "Protein purification", "Cell culture", "Microfluidics"],
  "Cloud & Tools": ["AWS", "Azure", "Git", "Colab", "OpenCV", "ImageJ/Fiji", "BioRender"],
};

export const certs = [
  { y: "2025", n: "gPROMS Foundational Skills", o: "Siemens" },
  { y: "2024", n: "Machine Learning Professional Certificate", o: "IBM" },
  { y: "2023", n: "Decision Making with Data · Statistical Thinking · Quality Methods · EDA", o: "SAS" },
];
