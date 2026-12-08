export default function MaxDiffAnalysis() {
  return (
    <section className="ws-section" id="ws-maxdiff" data-panel="tint">
      <div className="ws-num-sticky" aria-hidden="true">
        <span className="ws-num">03</span>
      </div>
      <div className="wrap">
        <div className="split reverse">
          <div className="split-text">
            <h2 className="h2 reveal">MaxDiff Analysis</h2>
            <p className="lede reveal" style={{ marginTop: "16px" }}>
              MaxDiff (Maximum Difference Scaling) is a research technique that asks respondents to
              choose the most and least important options from a set, making it possible to quantify
              and rank preferences. It helps reveal what truly matters when respondents are forced
              to make meaningful trade-offs.
            </p>
            <div className="pill-row reveal" style={{ marginTop: "20px" }}>
              <span className="pill">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M20 6L9 17l-5-5" />
                </svg>
                Prioritise what matters most
              </span>{" "}
              <span className="pill">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M20 6L9 17l-5-5" />
                </svg>
                Create clear preference rankings
              </span>{" "}
              <span className="pill">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M20 6L9 17l-5-5" />
                </svg>
                Reveal meaningful trade-offs
              </span>{" "}
              <span className="pill">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M20 6L9 17l-5-5" />
                </svg>
                Compare priorities across segments
              </span>
            </div>
          </div>
          <div className="split-media">
            <figure
              className="frame reveal"
              data-lightbox=""
              data-caption="MaxDiff analysis chart — overall ranked indexed score across all tested attributes."
            >
              <div className="frame-chrome" aria-hidden="true">
                <i />
                <i />
                <i /> <span className="addr">3gem.com/maxdiff</span>
              </div>
              <div className="frame-media" style={{ "--ar": "1000/549" }}>
                <img src="/media/asset-023.jpg" />
              </div>
              <figcaption className="frame-caption">
                <span>
                  <strong>Overall MaxDiff — ranked indexed score.</strong>
                </span>{" "}
                <span className="frame-expand">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                    <path d="M8 3H3v5M16 3h5v5M8 21H3v-5M16 21h5v-5" />
                  </svg>
                </span>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
