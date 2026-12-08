export default function Dashboard() {
  return (
    <section className="panel-pad" id="dashboard" data-panel="base">
      <div className="wrap">
        <div className="dev-header">
          <div>
            <span className="big-num" aria-hidden="true">
              01
            </span>{" "}
            <p className="eyebrow reveal">Why 3Gem · Research Intelligence Platform</p>
            <h2 className="h2 reveal">Actionable insights, straight from fieldwork</h2>
          </div>
          <div>
            <p className="lede reveal">
              Traditional fieldwork means days of collection followed by a wait for results. On the
              3Gem platform, every response flows through automated quality checks, lands on the
              dashboard the moment it's submitted, and is charted automatically so results are
              visible right after fieldwork closes, not days later.
            </p>
            <div className="pill-row reveal">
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
                Charted the moment data arrives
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
                Automated, AI-assisted review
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
                Customisable dataset exports
              </span>
            </div>
          </div>
        </div>
        {/* large hero screenshot */}
        <div className="showcase showcase-solo reveal">
          <figure
            className="frame"
            data-lightbox=""
            data-caption="The survey overview dashboard — live response counts, question breakdowns and field performance in one view."
          >
            <div className="frame-chrome" aria-hidden="true">
              <i />
              <i />
              <i /> <span className="addr">3gem.com/dashboard</span>
            </div>
            <div className="frame-media" style={{ "--ar": "1904/912" }}>
              <img
                src="/media/asset-004.png"
                alt="3Gem dashboard survey overview screen showing total responses, question breakdown, a response trend chart and a device breakdown donut chart"
                loading="lazy"
                width="1904"
                height="912"
              />
            </div>
            <figcaption className="frame-caption">
              <span>
                <strong>Survey overview.</strong>
              </span>{" "}
              <span className="frame-expand">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                  <path d="M8 3H3v5M16 3h5v5M8 21H3v-5M16 21h5v-5" />
                </svg>
                View larger
              </span>
            </figcaption>
          </figure>
        </div>
        {/* easy access to results */}
        <div className="split reverse">
          <div className="split-text reveal">
            <h3 className="h3">Easy access to results</h3>
            <p className="body-text" style={{ marginTop: "14px" }}>
              Interactive charts for every closed question and automated word-cloud presentation of
              open-ends and AI generated coding of open end responses for quicker analysis. With
              quick crosstab analysis options and response netting at the dashboard level.
            </p>
          </div>
          <div className="split-media reveal" style={{ "--reveal-delay": ".1s" }}>
            <figure
              className="frame"
              data-lightbox=""
              data-caption="Interactive chart presentation of closed-question results."
            >
              <div className="frame-media" style={{ "--ar": "1568/805" }}>
                <img
                  src="/media/asset-005.png"
                  alt="Interactive bar chart showing survey results for how often respondents upgrade or replace their primary smartphone"
                  loading="lazy"
                  width="1568"
                  height="805"
                />
              </div>
              <figcaption className="frame-caption">
                <span>Every closed question, charted automatically.</span>{" "}
                <span className="frame-expand">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                    <path d="M8 3H3v5M16 3h5v5M8 21H3v-5M16 21h5v-5" />
                  </svg>
                </span>
              </figcaption>
            </figure>
          </div>
        </div>
        {/* open ends coded by AI */}
        <div className="reveal" style={{ marginTop: "100px" }}>
          <span className="tag" style={{ display: "block", marginBottom: "14px" }}>
            Open ends, coded by AI
          </span>
          <h3 className="h3" style={{ maxWidth: "26ch" }}>
            Verbatim responses, understood at scale
          </h3>
          <div className="feature-grid">
            <div className="feature-card">
              <h4>Real-time translation</h4>
              <p>
                Responses in any language are translated to English as they arrive, keeping analysis
                consistent across markets.
              </p>
            </div>
            <div className="feature-card">
              <h4>Thematic coding</h4>
              <p>
                Every verbatim is auto-tagged with themes, counts and percentages are visible
                instantly, with no manual code frames.
              </p>
            </div>
            <div className="feature-card">
              <h4>Sentiment analysis</h4>
              <p>
                Positive, neutral, mixed and negative classifications show the emotional shape of
                the data at a glance where applicable.
              </p>
            </div>
            <div className="feature-card">
              <h4>Word clouds &amp; trend summaries</h4>
              <p>
                Dominant phrases visualised dynamically, with readable AI-written summaries of
                open-end responses.
              </p>
            </div>
          </div>
        </div>
        <div className="showcase showcase-solo reveal">
          <figure
            className="frame"
            data-lightbox=""
            data-caption="Auto-coded themes with sentiment analysis applied to open-ended responses, alongside word clouds and trend summaries."
          >
            <div className="frame-chrome" aria-hidden="true">
              <i />
              <i />
              <i /> <span className="addr">3gem.com/analysis</span>
            </div>
            <div className="frame-media" style={{ "--ar": "1902/852" }}>
              <img
                src="/media/asset-006.png"
                alt="Dashboard screen showing AI-coded open-end themes, a theme sentiment overview bar and a table of theme names with percentages and sentiment breakdowns"
                loading="lazy"
                width="1902"
                height="852"
              />
            </div>
            <figcaption className="frame-caption">
              <span>
                <strong>Theme &amp; sentiment view.</strong> Every open-end answer, auto-coded and
                ready to read.
              </span>{" "}
              <span className="frame-expand">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                  <path d="M8 3H3v5M16 3h5v5M8 21H3v-5M16 21h5v-5" />
                </svg>
                View larger
              </span>
            </figcaption>
          </figure>
        </div>
        {/* intelligent probing videos */}
        <div className="reveal" style={{ marginTop: "100px" }}>
          <span className="tag" style={{ display: "block", marginBottom: "14px" }}>
            Intelligent probing
          </span>
          <h3 className="h3" style={{ maxWidth: "30ch" }}>
            Follow-up questions, generated from the respondent's own words
          </h3>
          <p className="body-text" style={{ marginTop: "14px" }}>
            Rather than a fixed follow-up, a probe is generated from what a respondent has just
            written, drawing out fuller, more usable detail without adding extra questions to every
            survey.
          </p>
        </div>
        <div className="showcase showcase-duo reveal">
          <div className="frame video-frame" data-video-card="">
            <div className="frame-media" style={{ "--ar": "16/9" }}>
              <video
                playsInline
                muted
                controls
                preload="none"
                poster="/media/asset-007.jpg"
                aria-label="Demonstration of intelligent probing in English"
              >
                <source src="/media/asset-008.mp4" type="video/mp4" />
              </video>
              <div
                className="play-badge"
                role="button"
                tabIndex="0"
                aria-label="Play intelligent probing demonstration"
              >
                <svg viewBox="0 0 80 80" fill="none">
                  <circle cx="40" cy="40" r="39" fill="#FFC900" />
                  <path d="M33 26l24 14-24 14V26z" fill="#241D00" />
                </svg>
              </div>
            </div>
            <div className="frame-caption">
              <span>See a follow-up probe generated live from a respondent's answer.</span>
            </div>
          </div>
          <div className="frame video-frame" data-video-card="">
            <div className="frame-media" style={{ "--ar": "16/9" }}>
              <video
                playsInline
                muted
                controls
                preload="none"
                poster="/media/asset-009.jpg"
                aria-label="Demonstration of translation and probing together"
              >
                <source src="/media/asset-010.mp4" type="video/mp4" />
              </video>
              <div
                className="play-badge"
                role="button"
                tabIndex="0"
                aria-label="Play translation and probing demonstration"
              >
                <svg viewBox="0 0 80 80" fill="none">
                  <circle cx="40" cy="40" r="39" fill="#FFC900" />
                  <path d="M33 26l24 14-24 14V26z" fill="#241D00" />
                </svg>
              </div>
            </div>
            <div className="frame-caption">
              <span>The same capability running on a translated, non-English survey.</span>
            </div>
          </div>
        </div>
        {/* quotas */}
        <div className="split reveal" style={{ marginTop: "100px" }}>
          <div className="split-text">
            <span className="tag">Quotas you never have to chase</span>
            <h3 className="h3">Every target group, visible at a glance</h3>
            <p className="body-text" style={{ marginTop: "14px" }}>
              The quota dashboard shows exactly how every target group is progressing throughout
              fieldwork, with colour-coded indicators updating live. Issues surface early, so
              corrective action can be taken while fieldwork is still running.
            </p>
          </div>
          <div className="split-media">
            <figure
              className="frame"
              data-lightbox=""
              data-caption="Real-time quota dashboard with colour-coded progress across all target groups."
            >
              <div className="frame-media" style={{ "--ar": "1730/851" }}>
                <img
                  src="/media/asset-011.png"
                  alt="Quota dashboard showing overall progress, completed quotas, and a breakdown of gender quota progress bars for a UK sample"
                  loading="lazy"
                  width="1730"
                  height="851"
                />
              </div>
              <figcaption className="frame-caption">
                <span>Colour-coded, live and drillable by segment.</span>{" "}
                <span className="frame-expand">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                    <path d="M8 3H3v5M16 3h5v5M8 21H3v-5M16 21h5v-5" />
                  </svg>
                </span>
              </figcaption>
            </figure>
          </div>
        </div>
        {/* data exports outcome */}
        <div className="split reverse reveal" style={{ marginTop: "100px" }}>
          <div className="split-text">
            <h3 className="h3">One-click data downloads</h3>
            <ul className="checklist" style={{ gridTemplateColumns: "1fr", marginTop: "22px" }}>
              <li>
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
                Full datasets exported in .SAV, .CSV or .XLSX
              </li>
              <li>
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
                Coded open-end themes grouped and export-ready
              </li>
              <li>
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
                Export cross-breaks at question and survey level within minutes.
              </li>
            </ul>
          </div>
          <div className="split-media">
            <figure className="frame">
              <div className="frame-media no-zoom" style={{ "--ar": "2888/2227" }}>
                <img
                  src="/media/asset-012.jpg"
                  alt="Laptop on a wooden desk showing the 3Gem dashboard, in a bright home-office setting"
                  loading="lazy"
                  width="2888"
                  height="2227"
                />
              </div>
            </figure>
          </div>
        </div>
        {/* Felix the Analyst — AI-assisted analysis */}
        <div className="split reveal" style={{ marginTop: "100px" }}>
          <div className="split-text">
            <span className="tag">Meet Felix the Analyst</span>
            <h3 className="h3">Ask your survey data a question, get the answer straight away</h3>
            <p className="body-text" style={{ marginTop: "14px" }}>
              Felix is an AI-powered research assistant built directly into the dashboard, making it
              easier to explore survey results without manually building tables or applying multiple
              filters. Simply ask a question in plain English and Felix will analyse the relevant
              survey data and return the answer straight away.
            </p>
            <ul className="checklist" style={{ gridTemplateColumns: "1fr", marginTop: "22px" }}>
              {[
                "Ask questions in plain English",
                "Get instant answers from survey data",
                "Explore results across audience segments",
                "Analyse and summarise open-ended responses",
              ].map((item) => (
                <li key={item}>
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
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="split-media">
            <figure
              className="frame"
              data-lightbox=""
              data-caption="Felix the Analyst — conversational survey analysis directly within the dashboard."
            >
              <div className="frame-chrome" aria-hidden="true">
                <i />
                <i />
                <i /> <span className="addr">3gem.com/felix</span>
              </div>
              <div className="frame-media" style={{ "--ar": "1864/1009" }}>
                <img
                  src="/media/asset-024.jpg"
                  alt="Illustration of a friendly robot at a laptop replying &quot;Hello, how can I help you?&quot; to a user in a chat exchange"
                  loading="lazy"
                  width="1864"
                  height="1009"
                />
              </div>
              <figcaption className="frame-caption">
                <span>
                  <strong>Felix — ask your survey data directly.</strong>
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
        <div className="outcome reveal">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M13 2L3 14h7l-1 8 10-12h-7l1-8z" />
          </svg>
          <p>
            Move beyond static reports. Give your team a clearer, more flexible way to explore
            fieldwork, uncover insights and access quality-checked, with AI assisted analysis.
          </p>
        </div>
      </div>
    </section>
  );
}
