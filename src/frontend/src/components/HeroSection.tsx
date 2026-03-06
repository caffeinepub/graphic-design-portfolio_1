import { motion } from "motion/react";
import { ArrowDown } from "lucide-react";

export function HeroSection() {
  const handleViewWork = () => {
    document.querySelector("#work")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden bg-[oklch(0.07_0_0)]">
      {/* Background layers */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Subtle warm glow — off-center left */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 55% 70% at -5% 60%, oklch(0.78 0.17 78 / 8%) 0%, transparent 65%), radial-gradient(ellipse 40% 50% at 100% 10%, oklch(0.78 0.17 78 / 4%) 0%, transparent 60%)",
          }}
        />
        {/* Fine grid — more subtle */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(oklch(0.94 0.012 95 / 3%) 1px, transparent 1px), linear-gradient(90deg, oklch(0.94 0.012 95 / 3%) 1px, transparent 1px)",
            backgroundSize: "100px 100px",
          }}
        />
      </div>

      {/* Large editorial index number — pure atmosphere */}
      <div
        className="absolute right-0 top-1/2 -translate-y-1/2 select-none pointer-events-none"
        aria-hidden="true"
      >
        <span
          className="font-display font-black text-[clamp(14rem,28vw,26rem)] leading-none"
          style={{
            color: "transparent",
            WebkitTextStroke: "1px oklch(0.94 0.012 95 / 4%)",
          }}
        >
          01
        </span>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 pt-32 pb-40">
        {/* Overline */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="flex items-center gap-3 mb-10"
        >
          <span className="block w-10 h-px bg-[oklch(0.78_0.17_78)]" />
          <span className="font-body text-[11px] tracking-[0.35em] uppercase text-[oklch(0.78_0.17_78)]">
            Graphic Designer & Creative Director
          </span>
        </motion.div>

        {/* Hero headline — single massive statement */}
        <div className="overflow-hidden mb-2">
          <motion.div
            initial={{ y: "110%" }}
            animate={{ y: 0 }}
            transition={{ duration: 1, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          >
            <h1
              className="font-display font-black uppercase leading-[0.88] tracking-[-0.02em]"
              style={{ fontSize: "clamp(4.5rem,13vw,12.5rem)" }}
            >
              <span className="text-[oklch(0.94_0.012_95)]">Design</span>
            </h1>
          </motion.div>
        </div>

        <div className="overflow-hidden mb-2">
          <motion.div
            initial={{ y: "110%" }}
            animate={{ y: 0 }}
            transition={{ duration: 1, delay: 0.38, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* "THAT" — outlined ghost word for typographic tension */}
            <h1
              className="font-display font-black uppercase leading-[0.88] tracking-[-0.02em]"
              style={{
                fontSize: "clamp(4.5rem,13vw,12.5rem)",
                color: "transparent",
                WebkitTextStroke: "2px oklch(0.78 0.17 78 / 60%)",
              }}
            >
              That
            </h1>
          </motion.div>
        </div>

        <div className="overflow-hidden">
          <motion.div
            initial={{ y: "110%" }}
            animate={{ y: 0 }}
            transition={{ duration: 1, delay: 0.51, ease: [0.16, 1, 0.3, 1] }}
          >
            <h1
              className="font-display font-black uppercase leading-[0.88] tracking-[-0.02em]"
              style={{ fontSize: "clamp(4.5rem,13vw,12.5rem)" }}
            >
              <span className="text-[oklch(0.78_0.17_78)]">Speaks.</span>
            </h1>
          </motion.div>
        </div>

        {/* Sub content row */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.85 }}
          className="mt-14 flex flex-col md:flex-row items-start md:items-end justify-between gap-8"
        >
          <p className="font-body text-base md:text-lg text-[oklch(0.5_0.01_95)] max-w-sm leading-relaxed">
            Crafting bold visual identities, immersive digital experiences, and
            print work that commands attention. Based in New York.
          </p>

          <button
            type="button"
            onClick={handleViewWork}
            className="group relative inline-flex items-center gap-3 font-display font-bold text-xs tracking-[0.2em] uppercase px-8 py-4 bg-[oklch(0.78_0.17_78)] text-[oklch(0.08_0_0)] hover:bg-[oklch(0.88_0.14_78)] transition-colors duration-300 shrink-0"
          >
            View Work
            <ArrowDown
              size={14}
              className="transition-transform duration-300 group-hover:translate-y-1"
            />
          </button>
        </motion.div>
      </div>

      {/* Scroll pulse */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6 }}
        className="absolute bottom-20 left-6 md:left-12 flex flex-col items-center gap-2"
      >
        <span className="font-body text-[9px] tracking-[0.35em] uppercase text-[oklch(0.35_0_0)] [writing-mode:vertical-lr] mb-2">
          Scroll
        </span>
        <motion.div
          animate={{ scaleY: [1, 0, 1] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          className="w-px h-10 bg-gradient-to-b from-[oklch(0.78_0.17_78)] to-transparent origin-top"
        />
      </motion.div>

      {/* Marquee strip */}
      <div className="absolute bottom-0 left-0 right-0 border-t border-[oklch(0.18_0_0)] overflow-hidden py-2.5">
        <div className="flex whitespace-nowrap animate-marquee">
          {["b1", "u1", "p1", "i1", "b2", "u2", "p2", "i2"].map((key) => (
            <span key={key} className="inline-flex items-center gap-8 mr-8">
              <span className="font-display font-black text-[9px] tracking-[0.4em] uppercase text-[oklch(0.28_0_0)]">
                Branding
              </span>
              <span className="w-1 h-1 rounded-full bg-[oklch(0.78_0.17_78/50%)]" />
              <span className="font-display font-black text-[9px] tracking-[0.4em] uppercase text-[oklch(0.28_0_0)]">
                UI/UX Design
              </span>
              <span className="w-1 h-1 rounded-full bg-[oklch(0.78_0.17_78/50%)]" />
              <span className="font-display font-black text-[9px] tracking-[0.4em] uppercase text-[oklch(0.28_0_0)]">
                Print
              </span>
              <span className="w-1 h-1 rounded-full bg-[oklch(0.78_0.17_78/50%)]" />
              <span className="font-display font-black text-[9px] tracking-[0.4em] uppercase text-[oklch(0.28_0_0)]">
                Illustration
              </span>
              <span className="w-1 h-1 rounded-full bg-[oklch(0.78_0.17_78/50%)]" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
