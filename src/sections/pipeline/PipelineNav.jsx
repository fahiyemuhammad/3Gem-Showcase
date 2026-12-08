export default function PipelineNav() {
  return (
    <>
      <a className="skip-link" href="#pipe-main">
        Skip to content
      </a>
      <header className="site-nav">
        <a className="brand" href="#home" data-view="home" aria-label="3Gem — back to homepage">
          {" "}
          <img src="/media/asset-001.png" alt="3Gem" width="80" height="34" />{" "}
          <span className="brand-tag">← In the Pipeline</span>{" "}
        </a>
        <nav aria-label="Primary">
          <ul className="nav-links">
            <li>
              <a href="#pipeline-index">What's in Motion</a>
            </li>
            <li>
              <a href="#home" data-view="home">
                Development Showcase
              </a>
            </li>
          </ul>
        </nav>
        <button
          className="nav-toggle"
          aria-expanded="false"
          aria-controls="pipe-mobile-sheet"
          aria-label="Toggle menu"
        >
          {" "}
          <span />{" "}
        </button>
      </header>
      <div className="mobile-sheet" id="pipe-mobile-sheet">
        <a href="#pipeline-index">
          <span>00</span>What's in Motion
        </a>{" "}
        <a href="#ws-iat">
          <span>01</span>Implicit Testing
        </a>{" "}
        <a href="#ws-kano">
          <span>02</span>Feature Priority
        </a>{" "}
        <a href="#ws-maxdiff">
          <span>03</span>Best-Worst Ranking
        </a>{" "}
        <a href="#home" data-view="home">
          <span>—</span>Homepage
        </a>
      </div>
      <div className="rail" aria-hidden="true">
        <button data-target="pipe-hero" aria-label="Hero" />{" "}
        <button data-target="pipeline-index" aria-label="What's in motion" />{" "}
        <button data-target="ws-iat" aria-label="Workstream 01" />{" "}
        <button data-target="ws-kano" aria-label="Workstream 02" />{" "}
        <button data-target="ws-maxdiff" aria-label="Workstream 03" />{" "}
        <button data-target="pipe-closing" aria-label="Closing" />
      </div>
    </>
  );
}
