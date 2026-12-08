export default function ImplicitTesting() {
  return (
    <section className="ws-section" id="ws-iat" data-panel="tint">
      <div className="ws-num-sticky" aria-hidden="true">
        <span className="ws-num">01</span>
      </div>
      <div className="wrap">
        <div className="split reverse">
          <div className="split-text">
            <h2 className="h2 reveal">Implicit Association Testing</h2>
            <p className="lede reveal" style={{ marginTop: "16px" }}>
              Some of the strongest brand and product associations aren't things people say out
              loud, they show up in how quickly someone reacts. Our in-house testing platform
              measures those split-second responses, giving a read on automatic associations that
              traditional questions can't capture.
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
                Uncover subconscious brand associations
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
                Measure intuitive consumer reactions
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
                Test creative and brand perceptions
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
                Reveal what stated responses may miss
              </span>
            </div>
            <div className="hero-actions reveal" style={{ marginTop: "26px" }}>
              <a
                className="btn btn-primary"
                href={
                  "https://iat.threegem.co.uk/?pid=test20&cell=1&survey_name=RDR0000IRT2&survey_id=2824&broker=5"
                }
                target="_blank"
                rel="noopener"
              >
                {" "}
                Try the live demo{" "}
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6v6M10 14L21 3" />
                </svg>{" "}
              </a>
            </div>
          </div>
          <div className="split-media">
            <figure
              className="frame reveal"
              data-lightbox=""
              data-caption="A live trial screen from the implicit association testing platform, timing a respondent's reaction to a brand association."
            >
              <div className="frame-chrome" aria-hidden="true">
                <i />
                <i />
                <i /> <span className="addr">irt.threegem.com</span>
              </div>
              <div className="frame-media" style={{ "--ar": "1118/1073" }}>
                <img
                  src="/media/asset-021.jpg"
                  alt="Implicit association test trial screen asking whether a respondent associates a supermarket brand with being a supermarket, with quick yes/no response buttons"
                  loading="lazy"
                  width="1118"
                  height="1073"
                />
              </div>
              <figcaption className="frame-caption">
                <span>
                  <strong>Trial screen example.</strong>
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
