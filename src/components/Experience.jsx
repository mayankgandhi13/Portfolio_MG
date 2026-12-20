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
    desc: "Proposed, designed and built a reference-data layer that gives the company's containerized LLM research agent a pinned, queryable copy of public drug-gene databases (Python, PostgreSQL), with the data release stamped on every row so any answer traces to its source. A with/without evaluation suite showed it more than doubled the agent's pass rate, and transcript audits caught a check that passed empty answers. Built the Omics section of the internal data portal (Reflex, Plotly) so scientists can self-serve scRNA-seq, bulk and Visium inventories and QC, including a cellxgene viewer of an scVI-integrated atlas. Ran CellChat across an iPSC-derived differentiation timecourse (the result reversed the starting hypothesis, and its runtime led me to write cellchatr), benchmarked five bulk deconvolution methods and showed the synthetic ranking flips on real samples, and stress-tested biological claims by tracing a potency proxy and a pathway claim to compositional confounds.",
    tags: ['LLM Agent Data', 'PostgreSQL', 'scRNA-seq', 'Spatial', 'Deconvolution', 'Reflex Dashboards'],
  },
  {
    role: 'Software Developer Intern — Technical Delivery, D&S IT',
    id: 'job-cencora',
    org: 'Cencora (formerly AmerisourceBergen)',
    logo: '/logos/cencora.png',
    location: 'Conshohocken, PA · Remote',
    date: 'Jun 2025 – Aug 2025',
    color: 'var(--c4)',
    desc: 'Designed and shipped a full-stack Map Catalog app (Angular, TypeScript, Spring Boot REST API over Oracle) that pulled scattered EDI transaction workflows into one searchable place. Built Oracle SQL data mapping for X12 healthcare transactions (850 purchase orders, 810 invoices and related sets) with automated QC reports that caught bad data before it moved downstream, and took changes through code review, testing and production release.',
    tags: ['Angular', 'Spring Boot', 'TypeScript', 'EDI / X12', 'Oracle SQL'],
  },
  {
    role: 'Application Specialist',
    id: 'job-letsexcel',
    org: "Let's Excel Analytics Solutions",
    logo: '/logos/letsexcel.png',
    location: 'Gandhinagar, India · Remote',
    date: 'Oct 2023 – Jan 2024',
    color: 'var(--c6)',
    desc: 'Supported DataPandit, a no-code predictive analytics platform for pharmaceutical quality management, translating QA requirements into Python analytics workflows, and onboarded users to troubleshoot and interpret model outputs.',
    tags: ['Python', 'Predictive Analytics'],
  },
  {
    role: 'Computational Researcher & Modeler Intern',
    id: 'job-ncbs',
    org: 'National Centre for Biological Sciences (NCBS-TIFR)',
    logo: '/logos/ncbs-full.png',
    location: 'Bengaluru, India',
    date: 'Jan 2023 – Aug 2023',
    color: 'var(--c2)',
    desc: "Built and optimized ODE and HillTau models of dopaminergic synaptic signalling in Parkinson's disease, comparing healthy and disease versions to find cell-type-specific points of failure. Curated published experiments into quantitative benchmarks that FindSim scored model predictions against, and automated model runs, parameter optimization and validation in reproducible Bash and Python pipelines on the institute's HPC.",
    tags: ['ODE Modeling', 'HillTau', 'FindSim', 'Neuroscience', 'Python'],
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
