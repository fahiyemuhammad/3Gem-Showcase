export default function DataIntegrity() {
  return (
    <section className="panel-pad" id="data-integrity" data-panel="tint">
      <div className="wrap">
        <div className="dev-header">
          <div>
            <span className="big-num" aria-hidden="true">
              02
            </span>{" "}
            <p className="eyebrow reveal">Why 3Gem · Data Integrity</p>
            <h2 className="h2 reveal">Built to outsmart evolving fraud</h2>
          </div>
          <div>
            <p className="lede reveal">
              Online panels are under sustained pressure from bots, click-farms, AI generated
              responses and geographical fraud. Our quality control runs throughout the life of a
              project from survey scripting, through fieldwork monitoring, to post-fieldwork review.
            </p>
          </div>
        </div>
        <div className="stat-row reveal">
          <div className="stat">
            <span className="num">Multi-layered</span>
            <p>Validation is applied at multiple stages of the research.</p>
          </div>
          <div className="stat">
            <span className="num">Human-Validation</span>
            <p>100% of flagged responses reviewed by a person before any exclusion is made.</p>
          </div>
          <div className="stat">
            <span className="num">Multi-lingual</span>
            <p>
              AI relevance checks run across multiple languages, not just English-language studies.
            </p>
          </div>
        </div>
        <p className="body-text reveal" style={{ marginTop: "36px", maxWidth: "70ch" }}>
          Our framework combines robust, human-led quality checks with recently adopted AI-assisted
          measures used strictly as a supporting tool. Every critical decision is still validated
          and actioned by our team.
        </p>
        {/* scripting stage checks */}
        <div className="reveal" style={{ marginTop: "90px" }}>
          <span className="tag">Quality controls at scripting stage</span>
          <h3 className="h3" style={{ marginTop: "12px", maxWidth: "36ch" }}>
            Preventive checks, built in before fieldwork starts
          </h3>
          <div className="grid-9">
            <div className="mini-card">
              <span className="mc-num">1</span>
              <h4>CAPTCHA validation</h4>
              <p>Prevents automated or bot-driven survey submissions.</p>
            </div>
            <div className="mini-card">
              <span className="mc-num">2</span>
              <h4>Logical routing checks</h4>
              <p>Flags or blocks contradictory, illogical response paths.</p>
            </div>
            <div className="mini-card">
              <span className="mc-num">3</span>
              <h4>Quality control questions</h4>
              <p>Attention checks identify disengaged or rushing respondents.</p>
            </div>
            <div className="mini-card">
              <span className="mc-num">4</span>
              <h4>Speeding detection</h4>
              <p>Flags respondents finishing significantly faster than expected.</p>
            </div>
            <div className="mini-card">
              <span className="mc-num">5</span>
              <h4>Straight-lining flags</h4>
              <p>Repeated identical answers across a grid are flagged for review.</p>
            </div>
            <div className="mini-card">
              <span className="mc-num">6</span>
              <h4>Engagement controls</h4>
              <p>Manages time on information-heavy screens before progression.</p>
            </div>
            <div className="mini-card">
              <span className="mc-num">7</span>
              <h4>IP address validation</h4>
              <p>Flags duplicate entries, blacklisted IPs and unusual patterns.</p>
            </div>
            <div className="mini-card">
              <span className="mc-num">8</span>
              <h4>Geolocation &amp; VPN detection</h4>
              <p>Flags respondents outside the intended research geography.</p>
            </div>
            <div className="mini-card">
              <span className="mc-num">9</span>
              <h4>Postcode validation</h4>
              <p>For UK studies, confirms entries against recognised postcodes.</p>
            </div>
          </div>
        </div>
        {/* video demos */}
        <div className="reveal" style={{ marginTop: "100px" }}>
          <span className="tag">See it in action</span>
          <h3 className="h3" style={{ marginTop: "12px", maxWidth: "34ch" }}>
            Two of the AI-assisted relevance checks, live
          </h3>
        </div>
        <div className="showcase-duo reveal" style={{ marginTop: "36px" }}>
          <div className="frame video-frame" data-video-card="">
            <div className="frame-media" style={{ "--ar": "16/9" }}>
              <video
                playsInline
                muted
                controls
                preload="none"
                poster="/media/asset-013.jpg"
                aria-label="Demonstration of gibberish response detection"
              >
                <source src="/media/asset-014.mp4" type="video/mp4" />
              </video>
              <div
                className="play-badge"
                role="button"
                tabIndex="0"
                aria-label="Play gibberish detection demonstration"
              >
                <svg viewBox="0 0 80 80" fill="none">
                  <circle cx="40" cy="40" r="39" fill="#FFC900" />
                  <path d="M33 26l24 14-24 14V26z" fill="#241D00" />
                </svg>
              </div>
            </div>
            <div className="frame-caption">
              <span>Spotting a nonsense, off-topic answer automatically.</span>
            </div>
          </div>
          <div className="frame video-frame" data-video-card="">
            <div className="frame-media" style={{ "--ar": "16/9" }}>
              <video
                playsInline
                muted
                controls
                preload="none"
                poster="/media/asset-015.jpg"
                aria-label="Demonstration of AI-generated response detection"
              >
                <source src="/media/asset-016.mp4" type="video/mp4" />
              </video>
              <div
                className="play-badge"
                role="button"
                tabIndex="0"
                aria-label="Play AI-generated response detection demonstration"
              >
                <svg viewBox="0 0 80 80" fill="none">
                  <circle cx="40" cy="40" r="39" fill="#FFC900" />
                  <path d="M33 26l24 14-24 14V26z" fill="#241D00" />
                </svg>
              </div>
            </div>
            <div className="frame-caption">
              <span>Catching an AI-written answer before it reaches the data.</span>
            </div>
          </div>
        </div>
        {/* fieldwork monitoring timeline */}
        <div className="reveal" style={{ marginTop: "100px" }}>
          <span className="tag">Quality monitoring throughout fieldwork</span>
          <h3 className="h3" style={{ marginTop: "12px", maxWidth: "36ch" }}>
            Checks that continue once fieldwork goes live
          </h3>
        </div>
        <div className="timeline reveal">
          <div className="t-item">
            <span className="t-num">01</span>
            <div>
              <h4>Contradictory response patterns</h4>
              <p>
                Answer combinations that logically conflict are reviewed: For example, saying you
                don't own a smartphone, then describing frequent mobile banking use.
              </p>
            </div>
          </div>
          <div className="t-item">
            <span className="t-num">02</span>
            <div>
              <h4>Consistency across related questions</h4>
              <p>
                Responses are checked for alignment across similar or dependent questions, to ensure
                coherence and reliability.
              </p>
            </div>
          </div>
          <div className="t-item">
            <span className="t-num">03</span>
            <div>
              <h4>Human-led pattern analysis</h4>
              <p>
                Our team manually reviews respondent behaviour to catch outliers that automated
                checks alone might miss.
              </p>
            </div>
          </div>
          <div className="t-item">
            <span className="t-num">04</span>
            <div>
              <h4>Historical &amp; external validation</h4>
              <p>
                Results may be compared against previous waves and reputable public sources to
                contextually validate the data.
              </p>
            </div>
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
            <path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11z" />
          </svg>
          <p>
            AI gives us scale and speed, but it never gets the final word. Every flagged case is
            reviewed by the 3Gem team before an exclusion is made.
          </p>
        </div>
      </div>
    </section>
  );
}
