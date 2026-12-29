import { useMemo, useState } from 'react'

// A periodic table of skills. Each block is one area of work, laid out where
// that block sits on the real table. Levels: 3 = Expert, 2 = Advanced, 1 = Familiar.
const BLOCKS = {
  s: { label: 'Software', color: 'var(--c2)', note: 'Languages & engineering' },
  d: { label: 'Bioinformatics', color: 'var(--c1)', note: 'Omics analysis' },
  p: { label: 'Pipelines & systems', color: 'var(--c6)', note: 'Workflows, HPC, cloud, apps, LLM agents' },
  f: { label: 'ML & AI', color: 'var(--c3)', note: 'ML, statistics, modeling & visualization' },
}

// [symbol, name, level, row, col, detail?]
// Grid: s-block rows 1–7, cols 1–2 (R sits at row 1, col 18 like He). d-block rows 4–7, cols 3–12
// (rows 1–3 hold the detail panel). p-block rows 2–6, cols 13–18. f-block rows 9–10, cols 4–17.
const ELEMENTS = {
  s: [
    ['Py', 'Python', 3, 1, 1, 'scanpy, anndata, pandas: analysis, pipelines, ML and FastAPI backends'],
    ['R', 'R', 3, 1, 18, 'Bioconductor, Seurat, ggplot2, tidyverse'],
    ['Sq', 'SQL', 3, 2, 1, 'PostgreSQL with schema migrations (LLM-agent reference data at Century), Oracle SQL at Cencora, SQLite'],
    ['Gi', 'Git', 3, 2, 2, 'Git and GitHub; work handed off as pull requests across repositories'],
    ['Jv', 'Java', 2, 3, 1, 'Spring Boot services'],
    ['Ts', 'TypeScript', 2, 3, 2, 'Angular front ends and REST integrations'],
    ['Ap', 'REST APIs', 2, 4, 1, 'Spring Boot REST API over Oracle at Cencora; FastAPI endpoints'],
    ['Ng', 'Angular', 2, 4, 2, 'Map Catalog app at Cencora'],
    ['Sb', 'Spring Boot', 2, 5, 1, 'Map Catalog backend at Cencora'],
    ['Rs', 'Rust', 3, 5, 2, 'cellchatr, doubletrs, gliph2-rs, scqc and the Seqly.bio engine'],
    ['Rp', 'R package development', 3, 6, 1, 'doubletrs on CRAN, cellchatr in Bioconductor'],
    ['Bc', 'Bioconductor packaging', 3, 6, 2, 'cellchatr accepted after formal review: S4 methods for SummarizedExperiment and SingleCellExperiment'],
    ['Sy', 'Shiny', 2, 7, 1, 'Interactive R apps'],
    ['Te', 'pytest / testthat', 3, 7, 2, 'Unit testing in Python and R, with ruff and mypy'],
  ],
  d: [
    ['Se', 'Seurat', 3, 4, 3, 'QC, integration, clustering, annotation; R/Seurat surface-marker pipeline at Century'],
    ['Sc', 'Scanpy', 3, 4, 4, 'Single-cell analysis in Python'],
    ['Sv', 'scVI', 2, 4, 5, 'scVI-integrated single-cell atlas at Century'],
    ['Hm', 'Harmony', 2, 4, 6, 'Batch correction'],
    ['Bi', 'Batch-aware integration', 3, 4, 7, 'Reference atlas engineering'],
    ['Ra', 'Reference atlases', 3, 4, 8, 'Showed reference resolution, more than algorithm choice, drives deconvolution accuracy'],
    ['Cg', 'cellxgene', 2, 4, 9, 'Atlas viewer proxied through the Century data portal'],
    ['Cr', 'Cell Ranger', 2, 4, 10, '10x single-cell processing'],
    ['Gp', 'scGPT', 1, 4, 11, 'Single-cell foundation model'],
    ['Gf', 'Geneformer', 1, 4, 12, 'Single-cell foundation model'],
    ['Vs', '10x Visium', 2, 5, 3, 'Spatial transcriptomics; Visium inventories in the data portal'],
    ['Sr', 'Space Ranger', 2, 5, 4, 'Visium processing'],
    ['Xe', 'Xenium / CosMx', 2, 5, 5, 'In situ spatial transcriptomics; CosMx PDAC analysis'],
    ['Cl', 'cell2location', 2, 5, 6, 'Spatial cell-type mapping'],
    ['Sd', 'Squidpy', 2, 5, 7, 'Neighbourhood enrichment and niches in the PDAC spatial pipeline'],
    ['Mu', 'MuSiC2', 3, 5, 8, 'Five-method deconvolution benchmark at Century; pancreatic islet pipeline'],
    ['Cx', 'CIBERSORTx', 2, 5, 9, 'GTEx liver deconvolution'],
    ['Bp', 'BayesPrism', 3, 5, 10, 'Century benchmark and GTEx liver deconvolution'],
    ['Lm', 'limma', 3, 5, 11, 'NeuroExprViz, COPD-TX'],
    ['Ds', 'DESeq2', 3, 5, 12, 'Bulk differential expression'],
    ['Cp', 'clusterProfiler', 3, 6, 3, 'Enrichment for NeuroExprViz and COPD-TX'],
    ['Gs', 'GSEA', 3, 6, 4],
    ['Fg', 'fgsea', 2, 6, 5, 'COPD-TX'],
    ['Re', 'Reactome', 2, 6, 6],
    ['Go', 'Gene Ontology', 2, 6, 7],
    ['Mo', 'Multi-omics integration', 2, 6, 8, 'SNP, pangenome and expression fusion in the AMR Genome Benchmark'],
    ['St', 'STAR', 2, 6, 9, 'Alignment'],
    ['Ht', 'HISAT2', 2, 6, 10, 'Alignment'],
    ['Sa', 'Salmon', 2, 6, 11, 'Quantification'],
    ['Bw', 'BWA', 1, 6, 12, 'Alignment'],
    ['Ba', 'SAMtools & BAM', 2, 7, 3, 'SAM/BAM processing'],
    ['Gk', 'GATK', 1, 7, 4, 'Variant calling'],
    ['Fq', 'FastQC', 2, 7, 5, 'Read QC'],
    ['Ka', 'Kallisto', 2, 7, 6, 'Pseudoalignment, with tximport'],
    ['Iv', 'IGV', 3, 7, 7, 'Genome browser'],
    ['Er', 'edgeR', 2, 7, 8, 'Bulk differential expression'],
    ['Pq', 'pydeseq2', 2, 7, 9, 'Measures each planted bug against its clean twin in SeqSentinel'],
    ['Dw', 'DWLS / AutoGeneS / Bisque', 2, 7, 10, 'Benchmarked with MuSiC2 and BayesPrism at Century'],
    ['Ch', 'CellChat', 3, 7, 11, 'Cell-cell communication across an iPSC differentiation timecourse; led to cellchatr'],
    ['Gl', 'GLIPH2', 2, 7, 12, 'TCR CDR3 clustering; gliph2-rs'],
  ],
  p: [
    ['Nf', 'Nextflow', 2, 2, 13, 'DSL2 pipelines, e.g. nextflow-fastq-qc'],
    ['Nc', 'nf-core', 1, 2, 14, 'Community Nextflow pipelines and conventions'],
    ['Sl', 'SLURM', 3, 2, 15, 'Job scheduling on HPC; AMR model training'],
    ['Hc', 'HPC clusters', 2, 2, 16, 'Northeastern Discovery cluster, NCBS research computing'],
    ['Sh', 'Bash', 3, 2, 17, 'Unix scripting and HPC jobs'],
    ['Lx', 'Linux', 2, 2, 18],
    ['Dk', 'Docker', 3, 3, 13, 'Containerized pipelines and agents'],
    ['Si', 'Singularity', 1, 3, 14, 'Containers on HPC'],
    ['Cd', 'Conda', 2, 3, 15, 'Environments and Bioconda'],
    ['Aw', 'AWS', 2, 3, 16, 'EC2, EFS, S3'],
    ['Ci', 'CI/CD', 2, 3, 17, 'CI content checker for Seqly.bio; CRAN and Bioconductor checks'],
    ['Rw', 'Reproducible workflows', 3, 3, 18, 'Release-stamped data, byte-for-byte verified loads, fresh-clone reproduction'],
    ['Bk', 'Benchmarking', 3, 4, 13, 'Five-method deconvolution benchmark; AMR models vs. a catalogue yardstick with lineage-clustered bootstrap'],
    ['Gr', 'Ground-truth simulation', 2, 4, 14, 'In-silico bulk mixtures; planted-bug benchmark in SeqSentinel'],
    ['Ry', 'rayon', 3, 4, 15, 'Parallel Rust'],
    ['Ex', 'extendr', 3, 4, 16, 'Rust ↔ R bindings for doubletrs and cellchatr'],
    ['Po', 'PyO3', 2, 4, 17, 'Rust ↔ Python bindings'],
    ['Wa', 'WebAssembly', 2, 4, 18, 'Seqly.bio game engine, identical natively and in WASM'],
    ['Ag', 'LLM agents', 2, 5, 13, "Reference-data layer for Century's containerized research agent"],
    ['Ai', 'LLM APIs', 2, 5, 14, 'Claude and OpenAI APIs'],
    ['Mc', 'MCP', 2, 5, 15, 'Model Context Protocol tools for agents'],
    ['So', 'Structured outputs', 2, 5, 16, 'Schema-validated LLM grader in Bloodwork to Action'],
    ['Ev', 'LLM agent evaluation', 2, 5, 17, 'With/without eval suite that more than doubled the agent pass rate; transcript audits'],
    ['Cc', 'Claude Code', 2, 5, 18],
    ['Fa', 'FastAPI', 2, 6, 13, 'Bloodwork to Action backend'],
    ['Rx', 'Reflex', 2, 6, 14, "Omics section of Century's data portal"],
    ['Pl', 'Plotly', 2, 6, 15, 'Portal QC plots and timelines; Plotly.js dashboards'],
    ['Mq', 'MultiQC', 2, 6, 16, 'Aggregated QC reports'],
    ['Pm', 'Podman', 1, 6, 17, 'Containers'],
    ['Uv', 'uv', 2, 6, 18, 'Python environments'],
  ],
  f: [
    ['Pt', 'PyTorch', 2, 9, 4, 'Attention-fusion AMR model'],
    ['Cn', 'CNN', 2, 9, 5, 'Convolutional neural networks on FCGR genome images'],
    ['Sk', 'scikit-learn', 2, 9, 6],
    ['Xg', 'XGBoost', 2, 9, 7],
    ['Hf', 'Hugging Face', 2, 9, 8, 'Transformers and model hub'],
    ['Pd', 'pandas', 3, 9, 9],
    ['Np', 'NumPy', 2, 9, 10],
    ['Jp', 'Jupyter', 3, 9, 11],
    ['Su', 'Supervised learning', 2, 9, 12],
    ['Us', 'Unsupervised learning', 2, 9, 13, 'Cluster analysis'],
    ['Dr', 'Dimensionality reduction', 2, 9, 14, 'PCA, UMAP'],
    ['En', 'Ensemble methods', 2, 9, 15, 'Random forests and boosting'],
    ['Lc', 'Lineage-aware CV', 2, 9, 16, 'Keeps clonal families out of shared folds in AMR prediction'],
    ['Xp', 'SHAP', 2, 9, 17, 'Explainability and ablation'],
    ['Au', 'AUC-ROC', 2, 10, 4, 'Model evaluation'],
    ['F1', 'F1 score', 2, 10, 5, 'Model evaluation'],
    ['Tb', 'Tableau', 2, 10, 6, 'GSG finance dashboards'],
    ['Pb', 'Power BI', 1, 10, 7],
    ['Gg', 'ggplot2', 3, 10, 8],
    ['Sn', 'Seaborn', 2, 10, 9, 'NeuroExprViz'],
    ['Lr', 'Linear & logistic regression', 3, 10, 10],
    ['Dt', 'Decision trees', 2, 10, 11, 'Benchmarked against ADA and USPSTF screening criteria'],
    ['Fd', 'FDR control', 3, 10, 12, 'Multiple-testing correction; uncorrected p-values are a SeqSentinel check'],
    ['Sw', 'Survey-weighted estimation', 2, 10, 13, 'NHANES prediabetes awareness estimates'],
    ['Sm', 'Simulation', 2, 10, 14, 'In-silico mixtures and planted-bug benchmarks'],
    ['Od', 'ODE modeling', 2, 10, 15, "Parkinson's synaptic signaling at NCBS-TIFR"],
    ['Hl', 'HillTau', 2, 10, 16, 'Simplified signaling models for fast parameter exploration'],
    ['Fs', 'FindSim', 2, 10, 17, 'Scoring models against curated experiments'],
  ],
}

const LEVELS = { 3: 'Expert', 2: 'Advanced', 1: 'Familiar' }

function Level({ n }) {
  return (
    <span className="lvl" role="img" aria-label={LEVELS[n]}>
      {[1, 2, 3].map(i => <span key={i} className={i <= n ? 'on' : ''} />)}
    </span>
  )
}

export default function Skills() {
  const [active, setActive] = useState(null)
  const [block, setBlock] = useState(null)

  const elements = useMemo(() => {
    const all = []
    Object.entries(ELEMENTS).forEach(([b, list]) =>
      list.forEach(([sym, name, lvl, row, col, detail]) => all.push({ b, sym, name, lvl, row, col, detail }))
    )
    all.sort((x, y) => x.row - y.row || x.col - y.col)
    all.forEach((e, i) => { e.n = i + 1 })
    return all
  }, [])

  const cur = active && elements.find(e => e.sym === active)
  const dim = e => (block && e.b !== block) || (active && e.sym !== active && !block)

  return (
    <section id="skills" className="section">
      <div className="wrap">
        <h2 className="h2 big">Periodic table of skills</h2>
        <p className="intro">Every tool I work with, arranged like the elements. Each block is one area: s for software, d for bioinformatics, p for pipelines, f for ML. Hover or tap an element.</p>

        <div className="ptable" onMouseLeave={() => setActive(null)}>
          {/* detail panel sits in the gap above the d-block, like the legend on a real table */}
          <div className="pt-panel" aria-live="polite">
            {cur ? (
              <div className="pt-detail" style={{ '--dom': BLOCKS[cur.b].color }}>
                <div className="pt-big">
                  <span className="pt-n">{cur.n}</span>
                  <span className="pt-sym">{cur.sym}</span>
                  <Level n={cur.lvl} />
                </div>
                <div>
                  <div className="pt-name">{cur.name}</div>
                  <div className="pt-meta">{cur.b}-block · {BLOCKS[cur.b].label} · {LEVELS[cur.lvl]}</div>
                  {cur.detail && <div className="pt-note">{cur.detail}</div>}
                </div>
              </div>
            ) : (
              <div className="pt-legend">
                {Object.entries(BLOCKS).map(([k, v]) => (
                  <button
                    key={k}
                    type="button"
                    className={'pt-key' + (block === k ? ' on' : '')}
                    style={{ '--dom': v.color }}
                    aria-pressed={block === k}
                    onClick={() => setBlock(b => (b === k ? null : k))}
                  >
                    <span className="pt-key-b">{k}</span>
                    <span><b>{v.label}</b><small>{v.note}</small></span>
                  </button>
                ))}
                <div className="pt-levels">
                  {[3, 2, 1].map(n => <span key={n}><Level n={n} /> {LEVELS[n]}</span>)}
                </div>
              </div>
            )}
          </div>

          {elements.map(e => (
            <button
              key={e.sym}
              type="button"
              className={'el' + (dim(e) ? ' dim' : '') + (active === e.sym ? ' on' : '')}
              style={{ gridRow: e.row, gridColumn: e.col, '--dom': BLOCKS[e.b].color }}
              onMouseEnter={() => setActive(e.sym)}
              onFocus={() => setActive(e.sym)}
              onBlur={() => setActive(null)}
              onClick={() => setActive(a => (a === e.sym ? null : e.sym))}
              aria-label={`${e.name}, ${BLOCKS[e.b].label}, ${LEVELS[e.lvl]}`}
            >
              <span className="el-n">{e.n}</span>
              <span className="el-sym">{e.sym}</span>
              <span className="el-name">{e.name}</span>
              <Level n={e.lvl} />
            </button>
          ))}

          <div className="pt-blocklabel" style={{ gridRow: 8, gridColumn: '1 / 3', '--dom': BLOCKS.s.color }}>s · Software</div>
          <div className="pt-blocklabel" style={{ gridRow: 8, gridColumn: '3 / 13', '--dom': BLOCKS.d.color }}>d · Bioinformatics</div>
          <div className="pt-blocklabel" style={{ gridRow: 7, gridColumn: '13 / 19', '--dom': BLOCKS.p.color }}>p · Pipelines & systems</div>
          <div className="pt-blocklabel" style={{ gridRow: '9 / 11', gridColumn: '1 / 4', '--dom': BLOCKS.f.color, alignSelf: 'center' }}>f · ML & AI</div>
        </div>

        {/* small screens: same elements, grouped by block */}
        <div className="pt-mobile">
          {Object.entries(BLOCKS).map(([k, v]) => (
            <div key={k} className="pt-mgroup">
              <h3 className="tool-group-title"><span className="dot" style={{ background: v.color }} aria-hidden="true" />{k}-block · {v.label}</h3>
              <div className="pt-mgrid">
                {elements.filter(e => e.b === k).map(e => (
                  <div key={e.sym} className="el static" style={{ '--dom': v.color }}>
                    <span className="el-n">{e.n}</span>
                    <span className="el-sym">{e.sym}</span>
                    <span className="el-name">{e.name}</span>
                    <Level n={e.lvl} />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
