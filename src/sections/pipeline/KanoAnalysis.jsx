export default function KanoAnalysis() {
  return (
    <section className="ws-section" id="ws-kano" data-panel="base">
      <div className="ws-num-sticky" aria-hidden="true">
        <span className="ws-num">02</span>
      </div>
      <div className="wrap">
        <div className="split">
          <div className="split-text">
            <h2 className="h2 reveal">KANO Analysis</h2>
            <p className="lede reveal" style={{ marginTop: "16px" }}>
              Not every feature matters equally to customers, some are simply expected, some
              delight, and some barely register. Kano analysis allows you to sorts features into
              those categories so investment goes where it will actually be felt. We're building the
              tools to run this automatically and turn it into a clear, visual chart.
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
                Identify what drives customer satisfaction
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
                Prioritise features that matter most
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
                Separate must-haves from delighters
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
                Turn customer feedback into action
              </span>
            </div>
          </div>
          <div className="split-media">
            <figure
              className="frame reveal"
              data-lightbox=""
              data-caption="A feature priority chart plotting satisfaction against dissatisfaction, sorting product features into Attractive, Performance, Must-be and Indifferent categories."
            >
              <div className="frame-chrome" aria-hidden="true">
                <i />
                <i />
                <i /> <span className="addr">3gem.com/analysis</span>
              </div>
              <div className="frame-media" style={{ "--ar": "2025/1275" }}>
                <img
                  src="/media/asset-022.jpg"
                  alt="Feature priority chart with quadrants labelled Attractive, Performance, Must-be and Indifferent, plotting product features by how they affect customer satisfaction"
                  loading="lazy"
                  width="2025"
                  height="1275"
                />
              </div>
              <figcaption className="frame-caption">
                <span>
                  <strong>Feature priority chart.</strong>Example favoured features among EVs.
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
