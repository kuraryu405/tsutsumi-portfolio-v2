import { useState } from "react";
import { SiteHeader } from "./components/SiteHeader";
import { WorkLaunch } from "./components/WorkLaunch";
import { useProjectNavigation } from "./hooks/useProjectNavigation";
import { useSectionTracking } from "./hooks/useSectionTracking";
import { AboutSection } from "./sections/AboutSection";
import { CommunitySection } from "./sections/CommunitySection";
import { IntroSection } from "./sections/IntroSection";
import { LinksSection } from "./sections/LinksSection";
import { ProfileSection } from "./sections/ProfileSection";
import { ProjectSection } from "./sections/ProjectSection";
import { WorksSection } from "./sections/WorksSection";

export function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const activeSection = useSectionTracking();
  const {
    launch,
    launchProject,
    planetSelection,
    projectSequence,
    resetProjectSequence,
    setPlanetSelection,
    setStackActiveIndex,
    stackActiveIndex,
  } = useProjectNavigation();

  return (
    <div className="site-shell">
      <SiteHeader
        active={activeSection}
        menuOpen={menuOpen}
        setMenuOpen={setMenuOpen}
        onProjectNavigate={resetProjectSequence}
      />
      <main>
        <IntroSection />
        <ProfileSection />
        <WorksSection
          selected={planetSelection}
          setSelected={setPlanetSelection}
          onOpen={launchProject}
        />
        <ProjectSection
          activeIndex={stackActiveIndex}
          sequence={projectSequence}
          onActiveChange={setStackActiveIndex}
        />
        <AboutSection />
        <CommunitySection />
        <LinksSection />
      </main>
      <WorkLaunch launch={launch} />
    </div>
  );
}
