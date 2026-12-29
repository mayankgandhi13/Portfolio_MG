import { useEffect, useRef, useState } from 'react'
import Icon, { hasIcon } from './Icon'

const projects = [
  {
    type: 'R package, Rust',
    name: 'cellchatr',
    fullName: 'cellchatr — Fast Ligand-Receptor Screening in Rust',
    desc: "Grew out of my cell-cell communication pipeline at Century, where CellChat's pre-processing was the bottleneck. I reimplemented those steps in Rust: subsetting to ligand-receptor genes, a one-sided Wilcoxon test for over-expressed genes, and ligand-receptor pair matching. It works as a standalone package with any ligand-receptor table, including CellChatDB. Accepted into Bioconductor in November 2026 after formal code review, during which I added S4 methods for SummarizedExperiment and SingleCellExperiment, caught and fixed a two-sided versus one-sided test bug, and added unit tests that check results against R's wilcox.test.",
    stack: ['Rust', 'extendr', 'R', 'Bioconductor', 'S4', 'SingleCellExperiment'],
    color: '#3d9eff',
    github: 'https://github.com/mayankgandhi13/cellchatr',
    live: 'https://bioconductor.org/packages/cellchatr',
    liveLabel: 'Bioconductor',
    lines: [
      '> Loading a ligand-receptor table (e.g. CellChatDB)...',
      '> Subsetting expression to ligand-receptor genes...',
      '> One-sided Wilcoxon test for over-expressed genes...',
      '> Matching ligand-receptor pairs...',
      '> Checking results against wilcox.test...',
      '✓ Accepted into Bioconductor.',
    ],
  },
  {
    type: 'Single-cell, Rust',
    name: 'doubletrs',
    stats: [{ v: '64 GB+', l: "DoubletFinder's memory on large datasets" }, { v: '16 GB', l: 'Laptop target for doubletrs' }],
    fullName: 'doubletrs — Memory-Efficient DoubletFinder in Rust',
    desc: 'DoubletFinder needs 64 GB+ of memory on large datasets, so I rewrote its core in Rust with sparse matrices, batched artificial-doublet simulation and an HNSW approximate nearest-neighbor index, parallelized with rayon. Published on CRAN (v0.1.0), with R (extendr) and Python (PyO3) bindings. The goal is to run on a 16 GB laptop, benchmarked on peak memory against the original.',
    stack: ['Rust', 'rayon', 'sprs', 'hnsw_rs', 'extendr', 'PyO3'],
    color: '#00e5b0',
    github: 'https://github.com/mayankgandhi13/doublet-rs',
    live: 'https://CRAN.R-project.org/package=doubletrs',
    liveLabel: 'CRAN',
    lines: [
      '> Loading normalized Seurat object...',
      '> Simulating artificial doublets in batches...',
      '> Sparse matrices, no dense distance matrix...',
      '> HNSW approximate nearest neighbors (rayon)...',
      '> Computing pANN doublet scores...',
      '> Benchmarking peak memory vs. DoubletFinder...',
      '✓ Published on CRAN (v0.1.0).',
    ],
  },
  {
    type: 'Immunology, Rust',
    name: 'gliph2-rs',
    stats: [{ v: '1 s vs 90 s', l: '100K CDR3s, vs turboGliph' }, { v: '151M', l: 'TCR rows in 4.4 min' }],
    fullName: 'gliph2-rs — Deterministic GLIPH2 in Rust',
    desc: "Rust reimplementation of GLIPH2's TCR clustering engine that reproduces turboGliph's convergence groups exactly on the Emerson et al. cohort, with byte-identical output at any thread count. It clusters the full 151M-row cohort in 4.4 minutes on 64 cores and adds CMV-association and HLA-restriction scoring. CLI, R and Python packages work and pass CRAN and PyPI checks; not yet released.",
    stack: ['Rust', 'rayon', 'TCR-seq', 'extendr', 'PyO3', 'SLURM'],
    color: '#a78bfa',
    github: 'https://github.com/mayankgandhi13/gliph2-rs',
    lines: [
      '> Parsing CDR3 sequences...',
      '> Bucketing by length...',
      '> Global clustering (Hamming ≤ 1)...',
      '> Motif enrichment vs. 1.19M-CDR3 reference...',
      '> Union-find cluster assembly...',
      '> Scoring CMV association and HLA restriction...',
      '✓ Groups identical to turboGliph.',
    ],
  },
  {
    type: 'Single-cell, spatial',
    name: 'pdac-pipeline',
    stats: [{ v: '82,733', l: 'scRNA-seq cells kept from 17 samples' }, { v: '4 / 4', l: 'Patients where basal-like cells sit among more CAFs' }],
    fullName: 'PDAC Single-cell QC and Spatial Analysis',
    desc: 'Two pipelines on public pancreatic cancer data released in December 2026. Single-cell QC of PDAC tumoroid scRNA-seq applies sample-adaptive MAD filters, a mitochondrial rule that spares a healthy high-mito population, and Scrublet doublet calls. Spatial analysis of CosMx primary-tumour data (about 340,000 cells, four patients) labels cell types (checked against PanCK protein), maps niches and neighbourhoods, and measures tumour-to-neighbour distances. In all four patients, basal-like tumour cells sit among more fibroblasts and fewer tumour cells than classical ones.',
    stack: ['Python', 'Scanpy', 'Squidpy', 'Scrublet', 'CosMx', 'R', 'pytest'],
    color: '#00e5b0',
    github: 'https://github.com/mayankgandhi13/pdac_pipline',
    lines: [
      '> Fetching tumoroid scRNA-seq and CosMx data from Zenodo...',
      '> Per-sample MAD QC and Scrublet doublets...',
      '> Merge, normalise, UMAP, Leiden clusters...',
      '> CosMx cell QC and marker-based labels...',
      '> Neighbourhood enrichment, niches, distances...',
      '> Classical vs. basal-like tumour neighbourhoods...',
      '✓ Same direction in all four patients.',
    ],
  },
  {
    type: 'RNA-seq, LLM agent',
    name: 'SeqSentinel',
    status: 'in-progress',
    stats: [{ v: '148', l: 'Planted-bug benchmark cases (20 clean controls)' }, { v: '110 / 128', l: 'Planted bugs that changed the conclusions' }],
    fullName: 'SeqSentinel — Catching Silent Errors in Genomics Analyses',
    desc: 'A research prototype that detects silent scientific errors in bulk RNA-seq analyses: code that runs and gives plausible output while the conclusions are wrong, such as normalized counts passed to DESeq2, swapped samples, uncorrected p-values, gene names turned into dates, flipped contrasts and unmodelled batch effects. It combines static code analysis, input-data checks and an optional Claude agent with data tools. A planted-bug benchmark runs every bug beside its clean twin with pydeseq2 to measure its real effect; the rules engine caught every case of three error types with zero false alarms on controls. LLM baselines are pre-registered, with hypotheses, metrics and a held-out test split fixed before any run.',
    stack: ['Python', 'pytest', 'pydeseq2', 'Anthropic API (Claude)', 'ruff', 'mypy'],
    github: 'https://github.com/mayankgandhi13/Seqsentinel',
    lines: [
      '> Parsing the analysis script (static checks)...',
      '> Checking input data: raw counts? sample labels?',
      '> Optional Claude agent with data tools...',
      '> Running each planted bug beside its clean twin...',
      '> Scoring vs. pre-registered LLM baselines...',
      '⚙ Work in progress.',
    ],
  },
  {
    type: 'Decision support, LLM',
    name: 'Bloodwork-to-Action',
    stats: [{ v: '79%', l: 'US adults with prediabetes-range A1c never told (95% CI 75–82%)' }, { v: '4', l: 'Guideline sets encoded: ADA, USPSTF, KDIGO, AHA/ACC' }],
    fullName: 'Bloodwork to Action — Diabetes Follow-Up Plans, Sundai × MIT Hack Day (team)',
    desc: 'Team hackathon project: a decision-support tool that turns a blood panel into a ranked, dated follow-up plan with a guideline citation on every action. I built the core backend: a lab-value normalizer (units, CKD-EPI 2021 eGFR), a CSV rule engine with a safe expression evaluator covering ADA, USPSTF, KDIGO and AHA/ACC guidelines, the planner and FastAPI endpoints, and PubMed-verified evidence linked to each rule. I also built an LLM grader that extracts actions from a clinician\'s free-text plan with schema-validated structured outputs and scores them against the rule plan, and analyzed NHANES with survey weights, benchmarking a decision tree against ADA and USPSTF screening criteria.',
    stack: ['Python', 'FastAPI', 'pandas', 'scikit-learn', 'Claude API', 'NHANES', 'pytest'],
    github: 'https://github.com/mayankgandhi13/SundAI-Bloodwork-Evaluation',
    lines: [
      '> Normalizing lab values (units, CKD-EPI 2021 eGFR)...',
      '> Evaluating ADA, USPSTF, KDIGO, AHA/ACC rules...',
      '> Ranking and dating follow-up actions...',
      '> Grading a free-text plan with structured outputs...',
      '> NHANES, survey-weighted estimates...',
      '✓ Plan ready, every action cited.',
    ],
  },
  {
    type: 'Nextflow pipeline',
    name: 'nextflow-fastq-qc',
    fullName: 'nextflow-fastq-qc — FASTQ Quality Control in Nextflow',
    desc: 'A Nextflow DSL2 pipeline that computes per-sample FASTQ statistics (read count, length, GC content, mean Phred quality, and percent of bases above a quality threshold) from a samplesheet, summarizes them into a TSV and HTML report, and optionally runs FastQC and MultiQC.',
    stack: ['Nextflow (DSL2)', 'Python', 'FastQC', 'MultiQC', 'Docker', 'Conda'],
    github: 'https://github.com/mayankgandhi13/nextflow-fastq-qc',
    lines: [
      '> Reading samplesheet...',
      '> Per-sample read count, length, GC, mean Phred...',
      '> Percent of bases above quality threshold...',
      '> Optional FastQC + MultiQC...',
      '> Writing TSV and HTML report...',
      '✓ Pipeline complete.',
    ],
  },
  {
    type: 'Rust, WebAssembly',
    name: 'Seqly.bio',
    status: 'in-progress',
    fullName: 'Seqly.bio — Bioinformatics Learning Games',
    desc: 'A platform where students learn bioinformatics through games that simulate real analyses, from restriction digests to DESeq2 and scRNA-seq, each ending with the real code. I built the Rust simulation engine, compiled to WebAssembly, with two deterministic games that match natively and in WASM, property tests across 150 seeds, and a CI content checker.',
    stack: ['Rust', 'WebAssembly', 'serde', 'property testing', 'CI'],
    github: 'https://github.com/mayankgandhi13/Bigfly',
    lines: [
      '> Building the Rust simulation engine...',
      '> Compiling to WebAssembly...',
      '> Native and WASM runs must match exactly',
      '> Property tests across 150 seeds...',
      '> CI content checker...',
      '⚙ Work in progress.',
    ],
  },
  {
    type: 'Machine learning, microbial genomics',
    name: 'AMR-Benchmark',
    stats: [{ v: '2,300+', l: 'Isolates, 2 species, 8 drug pairs' }, { v: '1 of 8', l: 'Pairs where fusion clearly helps' }],
    fullName: 'AMR Genome Benchmark — Lineage-aware ML vs. the resistance-gene catalogue',
    desc: 'Can you read antibiotic resistance straight off a genome? Extending Ren et al. (2022), I built a reads-to-models pipeline (fastp, Shovill, Bakta, Panaroo, Snippy) for ~1,900 E. coli and 414 P. aeruginosa isolates, then fused SNPs, pangenome gene content and gene expression with a per-prediction attention model, scored with lineage-aware CV and SHAP. I measured every model against a rule-based AMRFinderPlus lookup: the models win only where resistance is quantitative or combinatorial (ciprofloxacin, tobramycin), and a paired lineage-clustered bootstrap showed fusion clearly helps on just one drug. I kept two claims that failed that check in the README as withdrawn results.',
    stack: ['PyTorch', 'scikit-learn', 'SHAP', 'Python', 'AMRFinderPlus', 'Panaroo', 'Apptainer', 'SLURM'],
    color: '#f472b6',
    github: 'https://github.com/mayankgandhi13/Multi-Omics-AMR-Prediction-with-Attention-Fusion',
    lines: [
      '> Reads to assemblies, annotation and SNPs (SLURM arrays)...',
      '> Layers: SNPs | pangenome genes | expression',
      '> Attention fusion and 7-variant ablation...',
      '> Lineage-aware CV: clonal families kept apart...',
      '> Yardstick: AMRFinderPlus catalogue lookup...',
      '> Lineage-clustered bootstrap on every claim...',
      '✓ Complete: 2 wins, 2 ties, 4 losses vs. the catalogue.',
    ],
  },
  {
    type: 'Single-cell, Rust',
    name: 'scqc',
    fullName: 'scqc — Single-cell QC in Rust',
    desc: 'Reads a count matrix, computes per-cell QC metrics, flags low-quality cells, and writes a filtered matrix ready for Seurat or Scanpy.',
    stack: ['Rust', 'scRNA-seq', 'QC'],
    color: '#00e5b0',
    github: 'https://github.com/mayankgandhi13/scqc',
    lines: [
      '> Reading count matrix...',
      '> Computing per-cell QC metrics...',
      '> Flagging low-quality cells...',
      '> Writing filtered matrix for Seurat / Scanpy...',
      '✓ QC complete.',
    ],
  },
  {
    type: 'Deconvolution',
    name: 'pancreas-deconv',
    fullName: 'Pancreatic Islet Deconvolution Pipeline',
    desc: 'Bulk RNA-seq deconvolution with MuSiC/MuSiC2 against an islet scRNA-seq reference, including bulk QC, validation and benchmarking, producing per-sample cell-composition outputs.',
    stack: ['MuSiC', 'MuSiC2', 'R', 'Shell', 'Bulk RNA-seq'],
    color: '#a78bfa',
    github: 'https://github.com/mayankgandhi13/pancreas-deconv-pipeline',
    lines: [
      '> Loading islet scRNA-seq reference...',
      '> Running bulk QC...',
      '> Deconvolving with MuSiC / MuSiC2...',
      '> Benchmarking & validation...',
      '> Writing per-sample cell composition...',
      '✓ Pipeline complete.',
    ],
  },
  {
    type: 'Deconvolution',
    name: 'scRef-LiverDeconv',
    fullName: 'GTEx Liver Deconvolution by Age and Sex',
    desc: 'Deconvolved GTEx liver bulk RNA-seq against a single-cell reference with CIBERSORTx and BayesPrism, compared the two methods, and characterized how liver cell composition differs by age and sex.',
    stack: ['CIBERSORTx', 'BayesPrism', 'R', 'GTEx'],
    color: '#f472b6',
    github: 'https://github.com/mayankgandhi13/scRef-LiverDeconv',
    lines: [
      '> Loading GTEx liver bulk RNA-seq...',
      '> Building single-cell reference...',
      '> Running CIBERSORTx & BayesPrism...',
      '> Comparing the two methods...',
      '> Comparing composition by age & sex...',
      '✓ Analysis complete.',
    ],
  },
  {
    type: 'Transcriptomics',
    name: 'NeuroExprViz',
    stats: [{ v: '3,358', l: 'DEGs found' }, { v: '27', l: 'Hallmark pathways' }],
    fullName: "NeuroExprViz — Alzheimer's Transcriptomics",
    desc: "Alzheimer's transcriptomics on GSE5281 (n=161, 6 brain regions): limma differential expression and clusterProfiler enrichment surfaced 3,358 DEGs and 27 Hallmark pathways. The same results are visualized in R, Python (Seaborn) and JavaScript (Plotly.js) to compare which stack works best for bioinformatics.",
    stack: ['R', 'limma', 'clusterProfiler', 'Seaborn', 'Plotly.js', 'GEO'],
    color: '#00e5b0',
    github: 'https://github.com/mayankgandhi13/NeuroExprViz',
    live: 'https://mayankgandhi13.github.io/NeuroExprViz/dashboard/index.html',
    lines: [
      '> Loading GSE5281 (n=161, 6 regions)...',
      '> Running limma differential expression...',
      '> DEA complete: 3,358 sig. genes',
      '> clusterProfiler: 27 Hallmark pathways',
      '> Rendering in R | Seaborn | Plotly.js...',
      '✓ Pipeline complete.',
    ],
  },
  {
    type: 'RNA-seq',
    name: 'COPD-TX',
    stats: [{ v: '111', l: 'COPD samples' }, { v: '40', l: 'Controls' }],
    fullName: 'COPD Transcriptomic Analysis',
    desc: 'Statistical workflow (limma, clusterProfiler, fgsea) across GSE76925 (111 COPD vs 40 controls) that flagged biologically significant process signals, such as ECM remodelling and ribosomal suppression, missed by standard differential expression alone.',
    stack: ['R', 'limma', 'fgsea', 'clusterProfiler'],
    color: '#a78bfa',
    github: 'https://github.com/mayankgandhi13/Transcriptomics-Analysis-of-COPD-vs-Control-Lung-Tissue-GSE76925',
    lines: [
      '> Loading GSE76925 (111 COPD, 40 control)...',
      '> QC & normalization complete',
      '> Differential expression: limma',
      '> Enrichment: ECM remodelling flagged',
      '> Ribosomal suppression detected',
      '✓ Analysis complete.',
    ],
  },
  {
    type: 'Machine learning',
    name: 'SleepDisorder-ML',
    fullName: 'Predicting Sleep Disorders with ML',
    desc: 'Academic machine-learning project on predicting sleep disorders, written up in R Markdown.',
    stack: ['R', 'R Markdown', 'Machine Learning'],
    color: '#3d9eff',
    github: 'https://github.com/mayankgandhi13/Predicting-Sleep-Disorder_ML',
    lines: [
      '> Loading sleep health dataset...',
      '> Preprocessing features...',
      '> Training classifiers...',
      '> Evaluating performance...',
      '✓ Report knitted.',
    ],
  },
  {
    type: 'Biotech finance',
    name: 'ivSYTE',
    stats: [{ v: '$120M', l: 'Series A ask' }, { v: '2029', l: 'Break-even' }],
    fullName: 'ivSYTE Diagnostics — CFO Investor Dashboard',
    desc: 'CFO investor dashboard for a hypothetical blood-based multi-cancer early-detection company, built for the BIOT 5219 team pitch at Northeastern. Covers a $120M Series A ask, TAM/SAM/SOM, revenue vs. burn to 2029 break-even, competitive landscape and use of proceeds.',
    stack: ['JavaScript', 'Chart.js', 'HTML/CSS', 'GitHub Pages'],
    color: '#f472b6',
    live: 'https://mayankgandhi13.github.io/ivSYTE/landing.html',
    liveLabel: 'Landing Page',
    github: 'https://github.com/mayankgandhi13/ivSYTE',
    lines: [
      '> Loading IvSYTE financials...',
      '> Funding timeline rendered',
      '> Market opportunity charted',
      '> Revenue projections loaded',
      '✓ Dashboard ready.',
    ],
  },
  {
    type: 'Clinical NGS, PostgreSQL',
    name: 'ngs-lims-postgres',
    fullName: 'ngs-lims-postgres — Clinical NGS LIMS in PostgreSQL',
    desc: 'A mini LIMS for a molecular pathology lab running three clinical NGS assays, built almost entirely in SQL. It enforces CLIA-style rules in the database: an append-only audit trail, a sample status state machine, locked signed-out results and row-level security per role. Six months of synthetic lab history drive analyses for bad-run detection, turnaround time, serial VAF monitoring and assay validation (sensitivity, PPV, limit of detection).',
    stack: ['PostgreSQL', 'PL/pgSQL', 'Row-level security', 'JSONB', 'Docker'],
    color: '#3d9eff',
    github: 'https://github.com/mayankgandhi13/ngs-lims-postgres',
    lines: [
      '> Building lims, audit and reporting schemas...',
      '> Installing audit, status and sign-out triggers...',
      '> Applying roles and row-level security...',
      '> Seeding 6 months of synthetic lab history...',
      '> Running SQL test assertions...',
      '✓ Validation report written.',
    ],
  },
  {
    type: 'Clinical NGS, SQLite',
    name: 'ngs-qc-validation',
    fullName: 'Clinical NGS QC and Validation Database',
    desc: 'A SQLite model of a hospital lab running clinical NGS panels, with real GRCh38 hotspot coordinates and fully synthetic patients. Eight SQL queries answer the weekly questions a lab bioinformatician gets: which samples failed QC and why, whether a whole run was bad, turnaround against targets, reportable variants, and whether the assay still meets its validated sensitivity, PPV and limit of detection.',
    stack: ['SQL', 'SQLite', 'Python', 'Window functions'],
    color: '#a78bfa',
    github: 'https://github.com/mayankgandhi13/ngs_qc-validation_SQL',
    lines: [
      '> Rebuilding ngs_lab.db from schema.sql...',
      '> Seeding 60 patients, 12 weekly runs...',
      '> QC status against the thresholds table...',
      '> Concordance vs. truth set (TP / FP / FN)...',
      '> Detection rate by VAF bin...',
      '✓ report.html written.',
    ],
  },
  {
    type: 'Wet lab, nanomaterials',
    name: 'Cu-NPs',
    undergrad: true,
    fullName: 'Bio-templated Copper Nanoparticles — Antimicrobial, anti-cancer and wound-healing applications',
    desc: 'Undergraduate team project at MIT ADT University (Jan 2022 – Feb 2023). Green co-precipitation synthesis of copper nanoparticles on a polysaccharide template, characterised with XRD, FTIR, FE-SEM, TEM and UV-Vis, then tested in MIC, MTT, biofilm and photocatalytic degradation assays and against four cancer cell lines (A549, MCF7, PA1, PC3).',
    stack: ['Co-precipitation', 'XRD', 'FTIR', 'FE-SEM', 'MIC', 'MTT', 'Cell culture'],
    lines: [
      '> Synthesising Cu-NPs on a polysaccharide template...',
      '> Characterising with XRD, FTIR, FE-SEM, TEM, UV-Vis...',
      '> Antimicrobial: MIC and biofilm assays...',
      '> Photocatalytic degradation...',
      '> MTT on A549, MCF7, PA1, PC3...',
      '✓ Applications evaluated.',
    ],
  },
  {
    type: 'Drug repurposing, docking',
    name: 'MDR-SA-Docking',
    undergrad: true,
    fullName: 'Drug Repurposing for MDR S. aureus — FDA-approved kinase inhibitors',
    desc: 'Undergraduate team project at MIT ADT University (Apr 2021 – Jan 2023). Screened FDA-approved kinase inhibitors as candidate ligands against public PDB structures of drug-resistant S. aureus, docking with AutoDock Vina and analysing poses in PyMOL, Discovery Studio and MarvinView, with data from PDB, PubChem, DrugBank and NCBI.',
    stack: ['AutoDock Vina', 'PyMOL', 'Discovery Studio', 'GROMACS', 'PDB', 'DrugBank'],
    lines: [
      '> Fetching resistant S. aureus structures from PDB...',
      '> Preparing kinase inhibitors from PubChem and DrugBank...',
      '> Docking with AutoDock Vina...',
      '> Inspecting poses in PyMOL and Discovery Studio...',
      '✓ Docking complete.',
    ],
  },
]

// Filter domains; colours match the clusters in Figure 1.
const DOMAINS = [
  { id: 'rnaseq', label: 'RNA-seq & single-cell', color: 'var(--c1)' },
  { id: 'rust', label: 'Rust tools', color: 'var(--c2)' },
  { id: 'ml', label: 'Machine learning', color: 'var(--c3)' },
  { id: 'pipelines', label: 'Pipelines & AI tools', color: 'var(--c6)' },
  { id: 'clinical', label: 'Clinical NGS & SQL', color: 'var(--accent)' },
  { id: 'finance', label: 'Biotech finance', color: 'var(--c4)' },
  { id: 'undergrad', label: 'Undergrad research', color: 'var(--c5)' },
  { id: 'building', label: 'In progress', color: 'var(--muted)' },
]

function domainsOf(p) {
  const t = p.type
  const d = []
  if (p.undergrad) d.push('undergrad')
  if (/single-cell|rna-seq|deconvolution|transcriptomics|R package|immunology/i.test(t)) d.push('rnaseq')
  if (/rust/i.test(t)) d.push('rust')
  if (/learning|llm/i.test(t)) d.push('ml')
  if (/nextflow|llm|agent/i.test(t)) d.push('pipelines')
  if (/clinical/i.test(t)) d.push('clinical')
  if (/finance/i.test(t)) d.push('finance')
  if (p.status === 'in-progress') d.push('building')
  return d
}

function mainColor(p) {
  const d = domainsOf(p)
  const pick = d.includes('rust') ? 'rust' : d.includes('ml') ? 'ml' : d[0]
  return (DOMAINS.find(x => x.id === pick) || DOMAINS[0]).color
}

function steps(p) {
  return (p.lines || [])
    .filter(l => l.startsWith('>'))
    .map(l => l.replace(/^>\s*/, '').replace(/\.\.\.$/, ''))
}

function ProjectCard({ p, index }) {
  const [open, setOpen] = useState(false)
  const [title, sub] = p.fullName.split(' — ')
  const color = mainColor(p)
  const st = steps(p)
  const icons = p.stack.filter(hasIcon).slice(0, 2)
  const links = []
  if (p.github) links.push({ label: 'GitHub', href: p.github })
  if (p.live) links.push({ label: p.liveLabel || 'Live demo', href: p.live })
  if (p.extraLinks) p.extraLinks.forEach(l => links.push(l))
  const panelId = 'steps-' + p.name

  return (
    <article className="pcard" style={{ '--dom': color }}>
      <div className="pcard-head">
        <div className="pcard-top">
          <span className="pill">{p.type}</span>
          <div className="pcard-icons">
            {icons.map(n => <Icon key={n} name={n} size={42} />)}
          </div>
        </div>
        <span className="pcard-num" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
        {p.status === 'in-progress' && <span className="pill pill-status">In progress</span>}
        <h3 className="pcard-title">{title}</h3>
        {sub && <div className="pcard-sub">{sub}</div>}
      </div>
      <div className="pcard-body">
        <p>{p.desc}</p>
        {p.stats && (
          <div className="stats">
            {p.stats.map(x => (
              <div key={x.l} className="stat"><strong>{x.v}</strong><span>{x.l}</span></div>
            ))}
          </div>
        )}
        {open && st.length > 0 && (
          <ol id={panelId} className="proj-steps">
            {st.map(x => <li key={x}>{x}</li>)}
          </ol>
        )}
        <div className="pcard-foot">
          <div className="pcard-stack">{p.stack.join(' · ')}</div>
          <div className="pcard-actions">
            {st.length > 0 && (
              <button type="button" className="steps-btn" aria-expanded={open} aria-controls={panelId} onClick={() => setOpen(o => !o)}>
                {open ? 'Hide workflow' : p.status === 'in-progress' ? 'Planned workflow' : 'Show workflow'}
              </button>
            )}
            <div className="proj-links">
              {links.map(l => <a key={l.href} href={l.href} target="_blank" rel="noreferrer">{l.label}</a>)}
            </div>
          </div>
        </div>
      </div>
    </article>
  )
}

export default function Projects() {
  const [filter, setFilter] = useState('all')
  const [pos, setPos] = useState(0)
  const track = useRef(null)
  const visible = projects
    .filter(p => filter === 'all' || domainsOf(p).includes(filter))
    .sort((a, b) => (a.status === 'in-progress') - (b.status === 'in-progress'))
  const count = id => projects.filter(p => id === 'all' || domainsOf(p).includes(id)).length

  useEffect(() => {
    setPos(0)
    if (track.current) track.current.scrollTo({ left: 0 })
  }, [filter])

  const onScroll = () => {
    const el = track.current
    if (!el || !el.firstChild) return
    const w = el.firstChild.getBoundingClientRect().width + 24
    setPos(Math.round(el.scrollLeft / w))
  }
  const go = dir => {
    const el = track.current
    if (!el || !el.firstChild) return
    const w = el.firstChild.getBoundingClientRect().width + 24
    el.scrollBy({ left: dir * w, behavior: 'smooth' })
  }
  const jump = i => {
    const el = track.current
    if (!el || !el.firstChild) return
    const w = el.firstChild.getBoundingClientRect().width + 24
    el.scrollTo({ left: i * w, behavior: 'smooth' })
  }

  return (
    <section id="projects" className="section">
      <div className="wrap">
        <div className="proj-header">
          <div>
            <h2 className="h2 big">Projects</h2>
            <p className="intro">Pipelines, packages and analyses, LLM-backed tools, my undergraduate wet-lab and docking research, and the Rust and deep learning tools I am building now. Filter by area, or open a card to see its workflow.</p>
          </div>
          <div className="carousel-ctrl">
            <button type="button" className="round-btn" onClick={() => go(-1)} disabled={pos === 0} aria-label="Previous project">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M15 6l-6 6 6 6" /></svg>
            </button>
            <button type="button" className="round-btn" onClick={() => go(1)} disabled={pos >= visible.length - 1} aria-label="Next project">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M9 6l6 6-6 6" /></svg>
            </button>
            <span className="counter">{String(Math.min(pos + 1, visible.length)).padStart(2, '0')} / {String(visible.length).padStart(2, '0')}</span>
          </div>
        </div>

        <div className="filters" role="group" aria-label="Filter projects">
          {[{ id: 'all', label: 'All', color: 'var(--ink)' }, ...DOMAINS].map(d => (
            <button key={d.id} type="button" className={'filter' + (filter === d.id ? ' on' : '')} style={{ '--dom': d.color }} aria-pressed={filter === d.id} onClick={() => setFilter(d.id)}>
              {d.id !== 'all' && <span className="dot" style={{ background: d.color }} aria-hidden="true" />}
              {d.label}
              <span className="filter-count">{count(d.id)}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="track-wrap">
        <div className="track" ref={track} onScroll={onScroll}>
          {visible.map((p, i) => <ProjectCard key={p.name} p={p} index={i} />)}
        </div>
      </div>

      <div className="wrap">
        <div className="dots" role="group" aria-label="Choose project">
          {visible.map((p, i) => (
            <button key={p.name} type="button" className={'dotbtn' + (i === pos ? ' on' : '')} onClick={() => jump(i)} aria-label={'Go to ' + p.name} />
          ))}
        </div>
      </div>
    </section>
  )
}
