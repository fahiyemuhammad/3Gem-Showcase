export default function Closing() {
  return (
    <section className="closing" id="closing" data-panel="tint">
      <div className="closing-field" aria-hidden="true" />
      <div className="wrap">
        <p className="eyebrow reveal">3Gem</p>
        <h2 className="reveal" style={{ "--reveal-delay": ".08s" }}>
          Act on Insights.
        </h2>
        <p className="reveal" style={{ "--reveal-delay": ".16s" }}>
          That's a look at what we've been building. Get in touch to book a live demo.
        </p>
        <div className="closing-actions reveal" style={{ "--reveal-delay": ".24s" }}>
          <a className="btn btn-primary" href="#overview">
            Revisit the developments
          </a>{" "}
          <a className="btn btn-ghost" href="https://3gem.com" target="_blank" rel="noopener">
            Visit 3gem.com
          </a>
        </div>
        <div className="closing-logo reveal" style={{ "--reveal-delay": ".3s" }}>
          <img src="/media/asset-001.png" alt="3Gem" width="70" height="30" /> <span>3gem.com</span>
        </div>
      </div>
    </section>
  );
}
