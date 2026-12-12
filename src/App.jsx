import About from "./components/About";
import Contact from "./components/Contact";
import ProjectList from "./components/ProjectList";
import Sidebar from "./components/Sidebar";
import Skills from "./components/Skills";
import {
  profile,
  projects,
  sections,
  skillGroups,
  socials,
} from "./data/portfolioData";

const currentYear = new Date().getFullYear();

export default function App() {
  return (
    <div className="mx-auto w-full max-w-6xl lg:grid lg:grid-cols-[minmax(300px,380px)_minmax(0,1fr)]">
      <Sidebar profile={profile} sections={sections} socials={socials} />

      <main className="min-w-0 px-6 py-12 sm:px-10 lg:px-14 lg:py-16">
        <div className="max-w-2xl space-y-16 lg:space-y-20">
          <About profile={profile} />
          <ProjectList projects={projects} />
          <Skills skillGroups={skillGroups} />
          <Contact profile={profile} socials={socials} />
        </div>

        <footer className="mt-20 max-w-2xl border-t border-stone-800 pt-6 font-mono text-xs text-stone-500">
          {currentYear} {profile.name} Built with React, Vite, and
          Tailwind CSS.
        </footer>
      </main>
    </div>
  );
}
