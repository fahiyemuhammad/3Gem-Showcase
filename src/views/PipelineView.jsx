import PipelineNav from "../sections/pipeline/PipelineNav";
import PipelineHero from "../sections/pipeline/PipelineHero";
import PipelineIndex from "../sections/pipeline/PipelineIndex";
import ImplicitTesting from "../sections/pipeline/ImplicitTesting";
import KanoAnalysis from "../sections/pipeline/KanoAnalysis";
import MaxDiffAnalysis from "../sections/pipeline/MaxDiffAnalysis";
import PipelineClosing from "../sections/pipeline/PipelineClosing";

export default function PipelineView({ active }) {
  return (
    <div className="app-view" id="view-pipeline" hidden={!active}>
      <PipelineNav />
      <main id="pipe-main">
        <PipelineHero />
        <PipelineIndex />
        <ImplicitTesting />
        <KanoAnalysis />
        <MaxDiffAnalysis />
        <PipelineClosing />
      </main>
      <footer className="site-footer">
        <p>
          © <span data-year="">{new Date().getFullYear()}</span> 3Gem. Internal development showcase
          — prepared for client presentation.
        </p>
      </footer>
    </div>
  );
}
