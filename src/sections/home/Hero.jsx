export default function Hero() {
  return (
    <section className="hero" id="hero" data-panel="base">
      <div className="hero-field" aria-hidden="true" />
      <div className="hero-grid" aria-hidden="true" />
      <div className="wrap">
        <p className="eyebrow reveal">3Gem · Research Intelligence Platform</p>
        <h1 className="reveal" style={{ "--reveal-delay": ".08s" }}>
          From fieldwork, <em>to insights.</em>
        </h1>
        <p className="hero-sub reveal" style={{ "--reveal-delay": ".16s" }}>
          Explore your research through an interactive dashboard built for clarity and ease of use.
          Discover results through intuitive visualisations, monitor key metrics in real time and
          export the data you need, whenever and however you need it.
        </p>
        <div className="hero-actions reveal" style={{ "--reveal-delay": ".24s" }}>
          <a className="btn btn-primary" href="#overview">
            {" "}
            Explore the developments{" "}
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
          <a className="btn btn-ghost" href="#respondent-experience">
            See it in motion
          </a>
        </div>
      </div>
      <div className="scroll-hint" aria-hidden="true">
        <span>Scroll</span> <span className="line" />
      </div>
    </section>
  );
}
