import { useLayoutEffect, useState } from "react";
import ScrollProgress from "./components/ScrollProgress";
import Lightbox from "./components/Lightbox";
import HomeView from "./views/HomeView";
import PipelineView from "./views/PipelineView";
import useShowcaseBehaviors from "./hooks/useShowcaseBehaviors";

// Section ids that live on the pipeline view: deep links to them open that view.
const PIPELINE_IDS = [
  "pipeline-index",
  "ws-bridge",
  "ws-iat",
  "ws-kano",
  "ws-maxdiff",
  "ws-tracker",
  "ws-feasibility",
  "pipe-hero",
  "pipe-closing",
];

function initialRoute() {
  const hash = (window.location.hash || "").slice(1);
  if (PIPELINE_IDS.includes(hash)) return { view: "pipeline", target: hash };
  if (hash === "pipeline") return { view: "pipeline", target: null };
  return { view: "home", target: hash || null };
}

export default function App() {
  const [route, setRoute] = useState(initialRoute);

  useShowcaseBehaviors((view) => {
    setRoute({ view, target: null });
    window.history.replaceState(null, "", "#" + view);
  });

  // Runs on load and on every view switch (route is a fresh object each time).
  useLayoutEffect(() => {
    document.title =
      route.view === "pipeline"
        ? "3Gem — Developments in the Pipeline"
        : "3Gem — Development Showcase";
    const target = route.target ? document.getElementById(route.target) : null;
    if (target) {
      requestAnimationFrame(() => target.scrollIntoView({ block: "start" }));
    } else {
      window.scrollTo(0, 0);
    }
  }, [route]);

  return (
    <>
      <ScrollProgress />
      <HomeView active={route.view === "home"} />
      <PipelineView active={route.view === "pipeline"} />
      <Lightbox />
    </>
  );
}
