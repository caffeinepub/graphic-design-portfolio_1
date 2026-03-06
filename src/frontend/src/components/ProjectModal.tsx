import { motion, AnimatePresence } from "motion/react";
import { X } from "lucide-react";
import { Category, type Project } from "../backend.d";

const CATEGORY_IMAGES: Record<string, string> = {
  [Category.branding]: "/assets/generated/project-branding.dim_800x600.jpg",
  [Category.ui_ux]: "/assets/generated/project-uiux.dim_800x600.jpg",
  [Category.print]: "/assets/generated/project-print.dim_800x600.jpg",
  [Category.illustration]:
    "/assets/generated/project-illustration.dim_800x600.jpg",
  [Category.social_media]: "/assets/generated/project-social.dim_800x600.jpg",
};

const CATEGORY_LABELS: Record<string, string> = {
  [Category.branding]: "Branding",
  [Category.ui_ux]: "UI/UX",
  [Category.print]: "Print",
  [Category.illustration]: "Illustration",
  [Category.social_media]: "Social Media",
};

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  return (
    <AnimatePresence>
      {project && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-[oklch(0.05_0_0/90%)] backdrop-blur-sm"
          />

          {/* Modal panel */}
          <motion.div
            initial={{ opacity: 0, y: 60, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.98 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-x-4 top-[5vh] bottom-[5vh] z-50 max-w-4xl mx-auto overflow-y-auto bg-[oklch(0.12_0_0)] border border-[oklch(0.22_0_0)]"
          >
            {/* Image */}
            <div className="relative aspect-[16/9] overflow-hidden">
              <img
                src={CATEGORY_IMAGES[project.category] ?? CATEGORY_IMAGES[Category.branding]}
                alt={project.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[oklch(0.12_0_0)] via-transparent to-transparent" />

              {/* Category badge */}
              <div className="absolute top-4 left-4">
                <span className="font-body text-xs tracking-[0.2em] uppercase px-3 py-1.5 bg-[oklch(0.78_0.17_78)] text-[oklch(0.1_0_0)] font-semibold">
                  {CATEGORY_LABELS[project.category] ?? project.category}
                </span>
              </div>

              {/* Close button */}
              <button
                type="button"
                onClick={onClose}
                className="absolute top-4 right-4 w-10 h-10 flex items-center justify-center bg-[oklch(0.1_0_0/80%)] text-[oklch(0.94_0.012_95)] hover:bg-[oklch(0.78_0.17_78)] hover:text-[oklch(0.1_0_0)] transition-colors duration-200 backdrop-blur-sm"
              >
                <X size={18} />
              </button>
            </div>

            {/* Content */}
            <div className="p-8 md:p-12">
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-6">
                <h2 className="font-display font-black text-3xl md:text-4xl text-[oklch(0.94_0.012_95)] leading-tight">
                  {project.title}
                </h2>
                <span className="font-body text-sm text-[oklch(0.55_0.01_95)] shrink-0 mt-1">
                  {project.year.toString()}
                </span>
              </div>

              <p className="font-body text-base text-[oklch(0.65_0.01_95)] leading-relaxed mb-8 max-w-2xl">
                {project.description}
              </p>

              {/* Tags */}
              {project.tags.length > 0 && (
                <div>
                  <p className="font-body text-xs tracking-[0.2em] uppercase text-[oklch(0.45_0.008_95)] mb-3">
                    Tags
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="font-body text-xs px-3 py-1.5 border border-[oklch(0.28_0_0)] text-[oklch(0.65_0.01_95)] hover:border-[oklch(0.78_0.17_78)] hover:text-[oklch(0.78_0.17_78)] transition-colors duration-200"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
