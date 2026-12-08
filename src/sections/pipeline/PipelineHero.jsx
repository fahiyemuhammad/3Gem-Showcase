export default function PipelineHero() {
  return (
    <section className="hero" id="pipe-hero" data-panel="base">
      <div className="hero-field" aria-hidden="true" />
      <div className="hero-grid" aria-hidden="true" />
      <div className="wrap">
        <p className="eyebrow reveal">3Gem · Product &amp; Analytics</p>
        <h1 className="reveal" style={{ "--reveal-delay": ".08s" }}>
          Developments <em>in the pipeline.</em>
        </h1>
        <p className="hero-sub reveal" style={{ "--reveal-delay": ".16s" }}>
          A look at the tools and analysis capabilities we're actively building to support and
          enhance our analysis capabilities.
        </p>
        <div className="hero-actions reveal" style={{ "--reveal-delay": ".24s" }}>
          <a className="btn btn-primary" href="#pipeline-index">
            {" "}
            See what's in motion{" "}
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
            >
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>{" "}
          </a>{" "}
          <a className="btn btn-ghost" href="#home" data-view="home">
            ← Back to the Development Showcase
          </a>
        </div>
      </div>
      <div className="scroll-hint" aria-hidden="true">
        <span>Scroll</span> <span className="line" />
      </div>
    </section>
  );
}
