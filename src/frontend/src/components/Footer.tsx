export function Footer() {
  const year = new Date().getFullYear();
  const hostname = typeof window !== "undefined" ? window.location.hostname : "";
  const caffeineUrl = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`;

  return (
    <footer className="bg-[oklch(0.08_0_0)] border-t border-[oklch(0.16_0_0)] py-8">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="font-display font-black text-sm text-[oklch(0.94_0.012_95)]">
          KIRA<span className="text-[oklch(0.78_0.17_78)]">.</span>
        </p>

        <p className="font-body text-xs text-[oklch(0.35_0_0)] text-center">
          © {year}. Built with{" "}
          <span className="text-[oklch(0.78_0.17_78)]">♥</span> using{" "}
          <a
            href={caffeineUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[oklch(0.45_0.008_95)] hover:text-[oklch(0.78_0.17_78)] transition-colors duration-200 underline underline-offset-2"
          >
            caffeine.ai
          </a>
        </p>

        <div className="flex items-center gap-6">
          <span className="font-body text-xs text-[oklch(0.35_0_0)]">
            New York, USA
          </span>
        </div>
      </div>
    </footer>
  );
}
