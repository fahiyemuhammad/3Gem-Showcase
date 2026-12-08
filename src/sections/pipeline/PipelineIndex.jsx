export default function PipelineIndex() {
  return (
    <section className="panel-pad" id="pipeline-index" data-panel="tint">
      <div className="wrap">
        <div className="section-head">
          <div>
            <p className="eyebrow reveal">Development Roundup</p>
            <h2 className="h2 reveal" style={{ "--reveal-delay": ".06s" }}>
              What's in motion.
            </h2>
          </div>
          <p className="lede reveal" style={{ "--reveal-delay": ".1s" }}>
            Three workstreams, from IRT platforms to MaxDiff Analysis. Select any card to jump to
            the details.
          </p>
        </div>
        <div className="dev-cards index-grid">
          <a className="dev-card reveal" href="#ws-iat">
            {" "}
            <span className="card-ghost-num" aria-hidden="true">
              01
            </span>
            <div className="card-top-row">
              <span className="card-num">01</span>{" "}
              <span className="status-pill">Live platform demo</span>
            </div>
            <h3>Implicit Response Testing</h3>
            <p>Measuring split-second reactions, not just stated opinions.</p>
            <span className="card-go">
              View this workstream{" "}
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
              >
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>{" "}
            </span>{" "}
          </a>{" "}
          <a className="dev-card reveal" href="#ws-kano" style={{ "--reveal-delay": ".05s" }}>
            {" "}
            <span className="card-ghost-num" aria-hidden="true">
              02
            </span>
            <div className="card-top-row">
              <span className="card-num">02</span> <span className="status-pill">Analysis</span>
            </div>
            <h3>KANO Analysis</h3>
            <p>
              Understand not just what customers want, but which features have the greatest
              potential to satisfy or delight them.
            </p>
            <span className="card-go">
              View this workstream{" "}
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
              >
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>{" "}
            </span>{" "}
          </a>{" "}
          <a className="dev-card reveal" href="#ws-maxdiff" style={{ "--reveal-delay": ".1s" }}>
            {" "}
            <span className="card-ghost-num" aria-hidden="true">
              03
            </span>
            <div className="card-top-row">
              <span className="card-num">03</span> <span className="status-pill">Analysis</span>
            </div>
            <h3>MaxDiff Analysis</h3>
            <p>Go beyond ratings to discover what customers truly prioritise.</p>
            <span className="card-go">
              View this workstream{" "}
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
              >
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>{" "}
            </span>{" "}
          </a>
        </div>
      </div>
    </section>
  );
}
