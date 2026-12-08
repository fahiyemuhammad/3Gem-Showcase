export default function HomeNav() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className="site-nav">
        <a className="brand" href="#hero">
          {" "}
          <img src="/media/asset-001.png" alt="3Gem" width="80" height="34" />{" "}
          <span className="brand-tag">Development Showcase</span>{" "}
        </a>
        <nav aria-label="Primary">
          <ul className="nav-links">
            <li>
              <a href="#overview">Overview</a>
            </li>
            <li>
              <a href="#dashboard">
                <span className="nav-num">01</span>Insight Platform
              </a>
            </li>
            <li>
              <a href="#data-integrity">
                <span className="nav-num">02</span>Data Integrity
              </a>
            </li>
            <li>
              <a href="#respondent-experience">
                <span className="nav-num">03</span>Respondent Experience
              </a>
            </li>
            <li>
              <a href="#pipeline" data-view="pipeline">
                In the Pipeline
              </a>
            </li>
          </ul>
        </nav>
        <button
          className="nav-toggle"
          aria-expanded="false"
          aria-controls="mobile-sheet"
          aria-label="Toggle menu"
        >
          {" "}
          <span />{" "}
        </button>
      </header>
      <div className="mobile-sheet" id="mobile-sheet">
        <a href="#overview">
          <span>00</span>Overview
        </a>{" "}
        <a href="#dashboard">
          <span>01</span>Insight Platform
        </a>{" "}
        <a href="#data-integrity">
          <span>02</span>Data Integrity
        </a>{" "}
        <a href="#respondent-experience">
          <span>03</span>Respondent Experience
        </a>{" "}
        <a href="#pipeline" data-view="pipeline">
          <span>—</span>In the Pipeline
        </a>
      </div>
      <div className="rail" aria-hidden="true">
        <button data-target="hero" aria-label="Hero" />{" "}
        <button data-target="overview" aria-label="Overview" />{" "}
        <button data-target="dashboard" aria-label="Development 01" />{" "}
        <button data-target="data-integrity" aria-label="Development 02" />{" "}
        <button data-target="respondent-experience" aria-label="Development 03" />{" "}
        <button data-target="closing" aria-label="Closing" />
      </div>
    </>
  );
}
