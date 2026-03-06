import { motion } from "motion/react";
import { Skeleton } from "@/components/ui/skeleton";
import { type Profile } from "../backend.d";

interface AboutSectionProps {
  profile: Profile | undefined;
  isLoading: boolean;
}

export function AboutSection({ profile, isLoading }: AboutSectionProps) {
  return (
    <section id="about" className="py-28 md:py-36 bg-[oklch(0.12_0_0)] relative overflow-hidden">
      {/* Subtle warm glow top-right */}
      <div
        className="absolute top-0 right-0 w-1/2 h-full pointer-events-none"
        style={{
          background: "radial-gradient(ellipse 60% 40% at 100% 0%, oklch(0.78 0.17 78 / 4%) 0%, transparent 70%)",
        }}
      />

      {/* Background index watermark */}
      <div
        className="absolute right-0 bottom-8 select-none pointer-events-none overflow-hidden"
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
          03
        </span>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <div className="flex items-center gap-3 mb-5">
            <span className="block w-8 h-px bg-[oklch(0.78_0.17_78)]" />
            <span className="font-body text-[10px] tracking-[0.4em] uppercase text-[oklch(0.78_0.17_78)]">
              About
            </span>
          </div>
          <h2
            className="font-display font-black uppercase leading-[0.9] tracking-[-0.02em]"
            style={{ fontSize: "clamp(3.5rem,9vw,8.5rem)" }}
          >
            <span className="text-[oklch(0.94_0.012_95)]">The </span>
            <span
              style={{
                color: "transparent",
                WebkitTextStroke: "2px oklch(0.78 0.17 78)",
              }}
            >
              Designer
            </span>
          </h2>
        </motion.div>

        {/* Two-column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          {/* Portrait */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
          >
            <div className="relative overflow-hidden aspect-[6/7]">
              <img
                src="/assets/generated/designer-portrait.dim_600x700.jpg"
                alt="Designer portrait"
                className="w-full h-full object-cover"
              />
              {/* Gold frame accent */}
              <div className="absolute inset-0 ring-1 ring-inset ring-[oklch(0.78_0.17_78/20%)]" />
            </div>
            {/* Offset decorative box */}
            <div className="absolute -bottom-4 -right-4 w-3/4 h-3/4 border border-[oklch(0.78_0.17_78/15%)] -z-10" />
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="pt-2"
          >
            {isLoading ? (
              <div className="space-y-4">
                <Skeleton className="h-9 w-48 bg-[oklch(0.18_0_0)]" />
                <Skeleton className="h-5 w-64 bg-[oklch(0.18_0_0)]" />
                <div className="space-y-2 mt-6">
                  <Skeleton className="h-4 w-full bg-[oklch(0.18_0_0)]" />
                  <Skeleton className="h-4 w-5/6 bg-[oklch(0.18_0_0)]" />
                  <Skeleton className="h-4 w-4/5 bg-[oklch(0.18_0_0)]" />
                </div>
              </div>
            ) : (
              <>
                <h3 className="font-display font-black text-3xl md:text-4xl text-[oklch(0.94_0.012_95)] mb-2">
                  {profile?.name ?? "Kira Sato"}
                </h3>
                <p className="font-body text-[oklch(0.78_0.17_78)] text-sm tracking-wide mb-6">
                  {profile?.tagline ?? "Graphic Designer & Creative Director"}
                </p>
                <p className="font-body text-[oklch(0.62_0.01_95)] text-base leading-relaxed mb-8">
                  {profile?.bio ??
                    "A New York-based graphic designer with over 8 years of experience crafting bold visual identities, digital experiences, and print work that commands attention. I believe design is the most powerful form of communication."}
                </p>

                {/* Skills */}
                {(profile?.skills ?? []).length > 0 && (
                  <div className="mb-8">
                    <p className="font-body text-xs tracking-[0.25em] uppercase text-[oklch(0.45_0.008_95)] mb-4">
                      Expertise
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {(profile?.skills ?? []).map((skill) => (
                        <span
                          key={skill}
                          className="font-body text-xs px-3 py-1.5 border border-[oklch(0.28_0_0)] text-[oklch(0.65_0.01_95)] hover:border-[oklch(0.78_0.17_78)] hover:text-[oklch(0.78_0.17_78)] transition-colors duration-200"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Services */}
                {(profile?.services ?? []).length > 0 && (
                  <div>
                    <p className="font-body text-xs tracking-[0.25em] uppercase text-[oklch(0.45_0.008_95)] mb-4">
                      Services
                    </p>
                    <ul className="space-y-2">
                      {(profile?.services ?? []).map((service) => (
                        <li
                          key={service}
                          className="flex items-center gap-3 font-body text-sm text-[oklch(0.65_0.01_95)]"
                        >
                          <span className="w-4 h-px bg-[oklch(0.78_0.17_78)]" />
                          {service}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
