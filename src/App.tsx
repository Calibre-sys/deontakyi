import { MotionConfig } from "motion/react";
import { useEffect } from "react";
import { AboutSection, BuiltSection, HomeFooter, HomeHero, JobsSection, LearningSection, NavBar, ResearchSection, Stats } from "@/components/home";
import { ProjectsPage } from "@/components/site";
import { ViewerProvider } from "@/components/viewer";
import { COLLECTIONS } from "@/data";

export function App() {
  const path = window.location.pathname.replace(/\/+$/, "") || "/";
  const collection = COLLECTIONS.find((c) => c.path === path);

  useEffect(() => {
    document.title = collection ? `${collection.title}, Deon Takyi-Amponsem` : "Deon Takyi-Amponsem";
  }, [collection]);

  return (
    <MotionConfig reducedMotion="user">
      <ViewerProvider>
        <a href="#main" className="sr-only z-50 bg-foreground px-4 py-2 text-background focus:not-sr-only focus:fixed focus:top-2 focus:left-2">
          Skip to content
        </a>
        <NavBar />
        <main id="main">
          {collection ? (
            <div className="pt-20">
              <ProjectsPage id={collection.id} />
            </div>
          ) : (
            <>
              <HomeHero />
              <Stats />
              <BuiltSection />
              <ResearchSection />
              <AboutSection />
              <JobsSection />
              <LearningSection />
            </>
          )}
        </main>
        <HomeFooter />
      </ViewerProvider>
    </MotionConfig>
  );
}
