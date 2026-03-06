import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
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

interface ProjectCardProps {
  project: Project;
  onClick: () => void;
  index: number;
  /** When true, card spans full width (hero/featured treatment) */
  wide?: boolean;
}

export function ProjectCard({ project, onClick, index, wide = false }: ProjectCardProps) {
  const imageSrc =
    CATEGORY_IMAGES[project.category] ?? CATEGORY_IMAGES[Category.branding];
  const label = CATEGORY_LABELS[project.category] ?? project.category;

  return (
    <motion.article
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{
        duration: 0.7,
        delay: wide ? 0 : (index % 4) * 0.08,
        ease: [0.16, 1, 0.3, 1],
      }}
      onClick={onClick}
      className={`group relative cursor-pointer overflow-hidden bg-[oklch(0.11_0_0)] ${
        wide ? "col-span-full md:col-span-2" : ""
      }`}
    >
      {/* Image container */}
      <div
        className={`relative overflow-hidden ${
          wide ? "aspect-[16/7]" : "aspect-[4/3]"
        }`}
      >
        <img
          src={imageSrc}
          alt={project.title}
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />

        {/* Persistent subtle vignette — always present, not intrusive */}
        <div className="absolute inset-0 bg-gradient-to-t from-[oklch(0.07_0_0/70%)] via-transparent to-transparent" />

        {/* Hover reveal: bottom strip slides up — image stays visible */}
        <div
          className="absolute bottom-0 left-0 right-0 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out"
        >
          {/* Gold left-border accent strip */}
          <div className="relative border-l-2 border-[oklch(0.78_0.17_78)] bg-[oklch(0.07_0_0/92%)] backdrop-blur-sm px-5 py-4 flex items-center justify-between gap-4">
            <div>
              <span className="block font-body text-[9px] tracking-[0.3em] uppercase text-[oklch(0.78_0.17_78)] mb-1">
                {label} — {project.year.toString()}
              </span>
              <span className="block font-display font-bold text-base text-[oklch(0.94_0.012_95)] leading-tight">
                {project.title}
              </span>
            </div>
            <div className="shrink-0 w-9 h-9 flex items-center justify-center border border-[oklch(0.78_0.17_78/60%)] text-[oklch(0.78_0.17_78)]">
              <ArrowUpRight size={16} />
            </div>
          </div>
        </div>

        {/* Category pill — top left, always visible */}
        <div className="absolute top-4 left-4">
          <span className="font-body text-[9px] tracking-[0.25em] uppercase px-2.5 py-1 bg-[oklch(0.07_0_0/75%)] text-[oklch(0.78_0.17_78)] border border-[oklch(0.78_0.17_78/35%)] backdrop-blur-sm">
            {label}
          </span>
        </div>

        {/* Featured indicator */}
        {project.featured && (
          <div className="absolute top-4 right-4">
            <span className="font-body text-[9px] tracking-[0.2em] uppercase px-2.5 py-1 bg-[oklch(0.78_0.17_78)] text-[oklch(0.08_0_0)] font-semibold">
              Featured
            </span>
          </div>
        )}
      </div>

      {/* Card footer — minimal, below image */}
      <div className="px-5 py-4 flex items-center justify-between gap-3 border-t border-[oklch(0.16_0_0)]">
        <h3 className="font-display font-bold text-base text-[oklch(0.75_0.01_95)] group-hover:text-[oklch(0.94_0.012_95)] transition-colors duration-300 leading-tight">
          {project.title}
        </h3>
        <span className="font-body text-[10px] text-[oklch(0.38_0_0)] shrink-0 tabular-nums">
          {project.year.toString()}
        </span>
      </div>
    </motion.article>
  );
}
