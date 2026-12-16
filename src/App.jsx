import { useEffect } from "react";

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
  // Keep the browser tab (favicon + title) driven by portfolioData.js.
  // The favicon uses profile.avatarUrl when set, and falls back to
  // profile.faviconUrl (e.g. "./favicon.png") when avatarUrl is null.
  // The PNG default is also declared statically in index.html so
  // Google Search can use it without running JavaScript.
  useEffect(() => {
    document.title = `${profile.name} — Portfolio`;

    const faviconHref = profile.avatarUrl ?? profile.faviconUrl;
    if (!faviconHref) return;

    let link = document.querySelector('link[rel="icon"]');
    if (!link) {
      link = document.createElement("link");
      link.rel = "icon";
      document.head.appendChild(link);
    }
    link.href = faviconHref;
    if (faviconHref.endsWith(".svg")) {
      link.type = "image/svg+xml";
    } else if (faviconHref.endsWith(".png")) {
      link.type = "image/png";
    } else if (faviconHref.endsWith(".ico")) {
      link.type = "image/x-icon";
    } else {
      // Raster avatars (e.g. GitHub) are not SVG — let the browser infer.
      link.removeAttribute("type");
    }
  }, []);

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
