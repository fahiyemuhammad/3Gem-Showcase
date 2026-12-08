import HomeNav from "../sections/home/HomeNav";
import Hero from "../sections/home/Hero";
import Overview from "../sections/home/Overview";
import Dashboard from "../sections/home/Dashboard";
import DataIntegrity from "../sections/home/DataIntegrity";
import RespondentExperience from "../sections/home/RespondentExperience";
import Closing from "../sections/home/Closing";

export default function HomeView({ active }) {
  return (
    <div className="app-view" id="view-home" hidden={!active}>
      <HomeNav />
      <main id="main">
        <Hero />
        <Overview />
        <Dashboard />
        <DataIntegrity />
        <RespondentExperience />
        <Closing />
      </main>
      <footer className="site-footer">
        <p>
          © <span data-year="">{new Date().getFullYear()}</span> 3Gem. Development showcase.
        </p>
      </footer>
    </div>
  );
}
