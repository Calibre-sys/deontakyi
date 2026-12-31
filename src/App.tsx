import { MotionConfig } from "motion/react";
import { useEffect } from "react";
import { AboutSection, BlogPage, BuiltSection, HomeFooter, HomeHero, JobsSection, DeskSection, NavBar, ResearchSection } from "@/components/home";
import { ProjectsPage } from "@/components/site";
import { ViewerProvider } from "@/components/viewer";
import { COLLECTIONS } from "@/data";

export function App() {
  const path = window.location.pathname.replace(/\/+$/, "") || "/";
  const collection = COLLECTIONS.find((c) => c.path === path);
  const blog = path === "/blog";

  useEffect(() => {
    document.title = collection ? `${collection.title}, Deon Takyi-Amponsem` : blog ? "Blog, Deon Takyi-Amponsem" : "Deon Takyi-Amponsem";
  }, [collection, blog]);

  return (
    <MotionConfig reducedMotion="user">
      <ViewerProvider>
        <a href="#main" className="sr-only z-50 bg-foreground px-4 py-2 text-background focus:not-sr-only focus:fixed focus:top-2 focus:left-2">
          Skip to content
        </a>
        <NavBar />
        <main id="main">
          {blog ? (
            <BlogPage />
          ) : collection ? (
            <div className="pt-20">
              <ProjectsPage id={collection.id} />
            </div>
          ) : (
            <>
              <HomeHero />
              <BuiltSection />
              <ResearchSection />
              <AboutSection />
              <JobsSection />
              <DeskSection />
            </>
          )}
        </main>
        <HomeFooter />
      </ViewerProvider>
    </MotionConfig>
  );
}
