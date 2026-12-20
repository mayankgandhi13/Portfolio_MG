import Timeline from './Timeline'
import Branches from './Branches'

const experiences = [
  {
    role: 'Bioinformatics Developer Co-op, Computational Biology and AI',
    id: 'job-century',
    org: 'Century Therapeutics, Inc.',
    logo: '/logos/century-full.png',
    location: 'Boston, MA · Hybrid',
    date: 'Jun 2026 – Dec 2026',
    color: 'var(--c1)',
    desc: "Proposed, designed and built a reference-data layer for the company's containerized LLM research agent: a pinned, queryable copy of public drug-gene databases, ingested in Python and PostgreSQL with the release and upstream source stamped on every row, so any agent answer traces back to an exact data release. Designed a with/without evaluation suite in which the layer more than doubled the agent's pass rate, and audited the run transcripts to fix a check that passed empty answers. Built the Omics section of the internal data portal in Python, Reflex and Plotly, with sample inventories and QC for scRNA-seq, bulk RNA-seq and Visium data, plus a cellxgene viewer of an scVI-integrated single-cell atlas. Ran CellChat cell-cell communication analysis across an iPSC-derived differentiation timecourse, where the result reversed the starting hypothesis. Benchmarked five bulk deconvolution methods (MuSiC2, AutoGeneS, BayesPrism, DWLS, Bisque) and showed the synthetic ranking reversed on real samples, changing the recommended method. Stress-tested claims before they reached decisions, tracing a potency proxy and a pathway claim to compositional confounds.",
    tags: ['LLM agents', 'PostgreSQL', 'Agent evaluation', 'Reflex & Plotly', 'scRNA-seq', 'CellChat', 'Deconvolution'],
  },
  {
    role: 'Software Developer Intern, Technical Delivery, D&S IT',
    id: 'job-cencora',
    org: 'Cencora (formerly AmerisourceBergen)',
    logo: '/logos/cencora.png',
    location: 'Conshohocken, PA · Remote',
    date: 'Jun 2025 – Aug 2025',
    color: 'var(--c4)',
    desc: 'Designed and shipped a Map Catalog app (Angular, TypeScript, Spring Boot) that pulled scattered EDI transaction workflows into one place. Built the Spring Boot REST API layer over an Oracle database behind it, so users could search and filter transaction mappings from the front end. Built Oracle SQL data mapping for X12 healthcare transactions (850 purchase orders, 810 invoices and related sets), with automated QC reports that caught bad data before it moved downstream. Worked remotely in an enterprise IT team, using Git, code review and formal release processes to move changes from development to production.',
    tags: ['Angular', 'Spring Boot', 'TypeScript', 'REST APIs', 'EDI / X12', 'Oracle SQL'],
  },
  {
    role: 'Application Specialist',
    id: 'job-letsexcel',
    org: "Let's Excel Analytics Solutions",
    logo: '/logos/letsexcel.png',
    location: 'Gandhinagar, India · Remote',
    date: 'Oct 2023 – Jan 2024',
    color: 'var(--c6)',
    desc: 'Supported DataPandit, a no-code predictive analytics platform for pharmaceutical quality management, translating QA requirements into Python analytics workflows. Onboarded users and helped them troubleshoot and interpret predictive model outputs.',
    tags: ['Python', 'Predictive Analytics', 'Pharma QA'],
  },
  {
    role: 'Computational Researcher & Modeler Intern',
    id: 'job-ncbs',
    org: 'National Centre for Biological Sciences (NCBS-TIFR)',
    logo: '/logos/ncbs-full.png',
    location: 'Bengaluru, India',
    date: 'Jan 2023 – Aug 2023',
    color: 'var(--c2)',
    desc: "Built and optimized ODE and HillTau models of dopaminergic synaptic signaling in Parkinson's disease, then compared healthy and disease versions to find cell-type-specific points of failure. Used HillTau's simplified representation alongside the detailed ODE models, so parameter changes could be explored quickly before running the full models. Curated experiments from published papers and turned them into quantitative benchmarks that FindSim could score model predictions against. Automated model runs, parameter optimization and validation with reproducible Bash and Python pipelines on the institute's research computing systems.",
    tags: ['ODE Modeling', 'HillTau', 'FindSim', 'Neuroscience', 'Python', 'Bash'],
  },
  {
    role: 'R&D Analyst & Quality Assurance Intern',
    id: 'job-microlabs',
    org: 'Micro Labs Limited',
    logo: '/logos/microlabs.png',
    location: 'Mumbai, India',
    date: 'Jun 2022 – Aug 2022',
    color: 'var(--c5)',
    desc: 'Hands-on pharmaceutical R&D and QA work across formulation and analytical testing: dissolution, HPLC, GC, FTIR and UV spectroscopy.',
    tags: ['HPLC', 'GC', 'FTIR', 'Dissolution', 'QA'],
  },
]

export default function Experience() {
  return (
    <Timeline
      id="experience"
      title="Work experience"
      intro="Different labs, different industries, but each one fed into the work I do now. Hover a branch to see what it brought with it."
      items={experiences}
    >
      <Branches />
    </Timeline>
  )
}
