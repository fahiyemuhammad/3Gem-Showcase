export default function PipelineClosing() {
  return (
    <section className="closing" id="pipe-closing" data-panel="base">
      <div className="closing-field" aria-hidden="true" />
      <div className="wrap">
        <p className="eyebrow reveal">3Gem</p>
        <h2 className="reveal" style={{ "--reveal-delay": ".08s" }}>
          See it on your next project.
        </h2>
        <p className="reveal" style={{ "--reveal-delay": ".16s" }}>
          That's where things stand today. If any of these would help on an upcoming project, we'd
          be glad to walk you through what's ready now and what's coming next.
        </p>
        <div className="closing-actions reveal" style={{ "--reveal-delay": ".24s" }}>
          <a className="btn btn-primary" href="#pipeline-index">
            Revisit what's in motion
          </a>{" "}
          <a className="btn btn-ghost" href="#home" data-view="home">
            ← Back to the Development Showcase
          </a>
        </div>
      </div>
    </section>
  );
}
