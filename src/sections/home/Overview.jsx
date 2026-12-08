export default function Overview() {
  return (
    <section className="panel-pad" id="overview" data-panel="tint">
      <div className="wrap">
        <div className="section-head">
          <div>
            <p className="eyebrow reveal">Overview</p>
            <h2 className="h2 reveal" style={{ "--reveal-delay": ".06s" }}>
              Your Research At a Glance.
            </h2>
          </div>
          <p className="lede reveal" style={{ "--reveal-delay": ".1s" }}>
            Explore key findings, monitor fieldwork and dive deeper into your data through
            interactive visualisations such as charts and word-clouds. We combine engaging survey
            experiences with multi-layered quality controls and in-house AI-powered checks, helping
            ensure that only clean, reliable data reaches you. Discover how we bring it all together
            below.
          </p>
        </div>
        {/* cinematic overview video */}
        <div className="overview-video reveal">
          <div className="frame video-frame" data-video-card="">
            <div className="frame-media" style={{ "--ar": "16/9" }}>
              <video
                playsInline
                muted
                controls
                preload="none"
                poster="/media/asset-002.jpg"
                aria-label="3Gem platform overview video"
              >
                <source src="/media/asset-003.mp4" type="video/mp4" />
              </video>
              <div
                className="play-badge"
                role="button"
                tabIndex="0"
                aria-label="Play platform overview video"
              >
                <svg viewBox="0 0 80 80" fill="none">
                  <circle cx="40" cy="40" r="39" fill="#FFC900" />
                  <path d="M33 26l24 14-24 14V26z" fill="#241D00" />
                </svg>
              </div>
            </div>
          </div>
          {/* development cards */}
          <div className="dev-cards">
            <a className="dev-card reveal" href="#dashboard">
              {" "}
              <span className="card-ghost-num" aria-hidden="true">
                01
              </span>{" "}
              <span className="card-num">01 — Survey Dashboard</span>
              <h3>Actionable insights, straight from fieldwork</h3>
              <p>
                A live dashboard that charts, AI-analyses open-end responses and export-readies
                every response. With full automation of charting, review and multiple export
                formats.
              </p>
              <span className="card-go">
                Explore this development{" "}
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
            <a
              className="dev-card reveal"
              href="#data-integrity"
              style={{ "--reveal-delay": ".08s" }}
            >
              {" "}
              <span className="card-ghost-num" aria-hidden="true">
                02
              </span>{" "}
              <span className="card-num">02 — Data Integrity</span>
              <h3>Built to outsmart evolving fraud</h3>
              <p>
                A multi-layered quality framework, including, scripted checks, live fieldwork
                monitoring and AI-assisted review, with every exclusion signed off by a person.
              </p>
              <span className="card-go">
                Explore this development{" "}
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
            <a
              className="dev-card reveal"
              href="#respondent-experience"
              style={{ "--reveal-delay": ".16s" }}
            >
              {" "}
              <span className="card-ghost-num" aria-hidden="true">
                03
              </span>{" "}
              <span className="card-num">03 — Respondent Experience</span>
              <h3>Interactive and accessible survey design</h3>
              <p>
                Surveys tailored to each brief with interactive question types, bespoke themes and
                builds that stay open to every respondent.
              </p>
              <span className="card-go">
                Explore this development{" "}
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
      </div>
    </section>
  );
}
