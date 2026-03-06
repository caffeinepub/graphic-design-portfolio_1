import { useEffect, useRef } from "react";
import { Toaster } from "@/components/ui/sonner";
import { useAllProjects, useProfile, usePrepopulate } from "./hooks/useQueries";
import { Navigation } from "./components/Navigation";
import { HeroSection } from "./components/HeroSection";
import { WorkSection } from "./components/WorkSection";
import { AboutSection } from "./components/AboutSection";
import { ContactSection } from "./components/ContactSection";
import { Footer } from "./components/Footer";

const PREPOPULATE_KEY = "portfolio_prepopulated_v1";

export default function App() {
  const { mutate: prepopulate } = usePrepopulate();
  const prepopulatedRef = useRef(false);

  const { data: projects = [], isLoading: projectsLoading } = useAllProjects();
  const { data: profile, isLoading: profileLoading } = useProfile();

  // Prepopulate projects once on first load
  useEffect(() => {
    if (prepopulatedRef.current) return;
    const alreadyDone = localStorage.getItem(PREPOPULATE_KEY);
    if (!alreadyDone) {
      prepopulatedRef.current = true;
      prepopulate(undefined, {
        onSuccess: () => {
          localStorage.setItem(PREPOPULATE_KEY, "true");
        },
      });
    }
  }, [prepopulate]);

  return (
    <div className="min-h-screen bg-[oklch(0.1_0_0)]">
      <Navigation />

      <main>
        <HeroSection />
        <WorkSection projects={projects} isLoading={projectsLoading} />
        <AboutSection profile={profile} isLoading={profileLoading} />
        <ContactSection />
      </main>

      <Footer />
      <Toaster
        theme="dark"
        toastOptions={{
          style: {
            background: "oklch(0.14 0 0)",
            border: "1px solid oklch(0.22 0 0)",
            color: "oklch(0.94 0.012 95)",
          },
        }}
      />
    </div>
  );
}
