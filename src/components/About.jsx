export default function About() {
  return (
    <section id="about" className="section">
      <div className="wrap">
        <h2 className="h2">About</h2>
        <div className="about-top">
          <img className="portrait" src="/mayank-gandhi.jpg" alt="Portrait of Mayank Gandhi" width="280" height="350" />
          <div>
            <p>I'm a bioinformatics engineer who builds sequencing analysis pipelines and cares a lot about whether their results can be trusted. My path started at the bench, doing pharmaceutical QA at Micro Labs. It moved into modeling Parkinson's synaptic signaling at NCBS-TIFR, and most recently ran through bulk, single-cell and spatial transcriptomics at Century Therapeutics, where I built analysis pipelines, method benchmarks, dashboards and reference data for an AI research agent.</p>
            <p>When existing tools are too slow or too memory-hungry, I rewrite their core in Rust and ship it as R and Python packages: doubletrs is on CRAN, and cellchatr was accepted into Bioconductor. Lately I'm building SeqSentinel, which catches silent errors in genomics analyses before they become conclusions, and Seqly.bio, a platform that teaches bioinformatics through games.</p>
            <p>I enjoy making complex data usable for people who don't code, whether that's through a dashboard, a clear write-up or an AI tool built into their workflow. I finish my MS in Bioinformatics at Northeastern in December 2026, and I'm always happy to talk about bioinformatics engineering and computational biology roles.</p>
          </div>
        </div>
      </div>
    </section>
  )
}
