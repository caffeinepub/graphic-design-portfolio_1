import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Skeleton } from "@/components/ui/skeleton";
import { Category, type Project } from "../backend.d";
import { ProjectCard } from "./ProjectCard";
import { ProjectModal } from "./ProjectModal";

const FILTER_TABS = [
  { label: "All", value: "all" },
  { label: "Branding", value: Category.branding },
  { label: "UI/UX", value: Category.ui_ux },
  { label: "Print", value: Category.print },
  { label: "Illustration", value: Category.illustration },
  { label: "Social Media", value: Category.social_media },
];

interface WorkSectionProps {
  projects: Project[];
  isLoading: boolean;
}

export function WorkSection({ projects, isLoading }: WorkSectionProps) {
  const [activeFilter, setActiveFilter] = useState("all");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filteredProjects =
    activeFilter === "all"
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  return (
    <section id="work" className="py-28 md:py-36 bg-[oklch(0.1_0_0)] relative">
      {/* Background index watermark */}
      <div
        className="absolute left-0 top-16 select-none pointer-events-none overflow-hidden"
        aria-hidden="true"
      >
        <span
          className="font-display font-black leading-none"
          style={{
            fontSize: "clamp(8rem,18vw,18rem)",
            color: "transparent",
            WebkitTextStroke: "1px oklch(0.94 0.012 95 / 3%)",
          }}
        >
          02
        </span>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <div className="flex items-center gap-3 mb-5">
            <span className="block w-8 h-px bg-[oklch(0.78_0.17_78)]" />
            <span className="font-body text-[10px] tracking-[0.4em] uppercase text-[oklch(0.78_0.17_78)]">
              Selected Work
            </span>
          </div>
          {/* Split-color headline */}
          <h2
            className="font-display font-black uppercase leading-[0.9] tracking-[-0.02em]"
            style={{ fontSize: "clamp(3.5rem,9vw,8.5rem)" }}
          >
            <span className="text-[oklch(0.94_0.012_95)]">Selected </span>
            <span
              style={{
                color: "transparent",
                WebkitTextStroke: "2px oklch(0.78 0.17 78)",
              }}
            >
              Projects
            </span>
          </h2>
        </motion.div>

        {/* Filter tabs */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex flex-wrap gap-1.5 mb-14"
        >
          {FILTER_TABS.map((tab) => (
            <button
              key={tab.value}
              type="button"
              onClick={() => setActiveFilter(tab.value)}
              className={`font-body text-[10px] tracking-[0.2em] uppercase px-4 py-2 transition-all duration-300 ${
                activeFilter === tab.value
                  ? "bg-[oklch(0.78_0.17_78)] text-[oklch(0.08_0_0)]"
                  : "bg-transparent text-[oklch(0.45_0.008_95)] border border-[oklch(0.2_0_0)] hover:border-[oklch(0.78_0.17_78/50%)] hover:text-[oklch(0.75_0.01_95)]"
              }`}
            >
              {tab.label}
            </button>
          ))}
          <span className="font-body text-[10px] text-[oklch(0.35_0_0)] ml-auto self-center tabular-nums">
            {filteredProjects.length} {filteredProjects.length === 1 ? "project" : "projects"}
          </span>
        </motion.div>

        {/* Projects grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {[1, 2, 3, 4].map((n) => (
              <div key={n} className={`space-y-0 ${n === 1 ? "md:col-span-2" : ""}`}>
                <Skeleton className={`w-full bg-[oklch(0.15_0_0)] ${n === 1 ? "h-72" : "h-56"}`} />
                <Skeleton className="h-12 w-full bg-[oklch(0.13_0_0)]" />
              </div>
            ))}
          </div>
        ) : filteredProjects.length === 0 ? (
          <div className="py-28 text-center border border-dashed border-[oklch(0.2_0_0)]">
            <p className="font-display font-bold text-2xl text-[oklch(0.3_0_0)] uppercase tracking-wider">
              No projects
            </p>
            <p className="font-body text-sm text-[oklch(0.35_0_0)] mt-2">
              Nothing in this category yet
            </p>
          </div>
        ) : (
          <AnimatePresence mode="wait">
            <motion.div
              key={activeFilter}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-5"
            >
              {filteredProjects.map((project, index) => (
                <ProjectCard
                  key={project.id.toString()}
                  project={project}
                  index={index}
                  wide={index === 0}
                  onClick={() => setSelectedProject(project)}
                />
              ))}
            </motion.div>
          </AnimatePresence>
        )}
      </div>

      {/* Project modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
