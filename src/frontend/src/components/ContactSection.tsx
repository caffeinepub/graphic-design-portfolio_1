import { useState } from "react";
import { motion } from "motion/react";
import { toast } from "sonner";
import { Loader2, Send } from "lucide-react";
import { useAddContactMessage } from "../hooks/useQueries";

export function ContactSection() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const { mutate, isPending } = useAddContactMessage();

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast.error("Please fill in all fields.");
      return;
    }

    mutate(
      { name: form.name, email: form.email, message: form.message },
      {
        onSuccess: () => {
          toast.success("Message sent! I'll get back to you soon.");
          setForm({ name: "", email: "", message: "" });
        },
        onError: () => {
          toast.error("Something went wrong. Please try again.");
        },
      }
    );
  };

  return (
    <section
      id="contact"
      className="py-28 md:py-36 bg-[oklch(0.08_0_0)] relative overflow-hidden"
    >
      {/* Background accent */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 70% 50% at 50% 110%, oklch(0.78 0.17 78 / 6%) 0%, transparent 65%)",
        }}
      />

      {/* Background index watermark */}
      <div
        className="absolute left-1/2 -translate-x-1/2 top-8 select-none pointer-events-none"
        aria-hidden="true"
      >
        <span
          className="font-display font-black leading-none"
          style={{
            fontSize: "clamp(10rem,22vw,22rem)",
            color: "transparent",
            WebkitTextStroke: "1px oklch(0.94 0.012 95 / 2.5%)",
          }}
        >
          04
        </span>
      </div>

      <div className="max-w-3xl mx-auto px-6 md:px-12 text-center relative z-10">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <div className="flex items-center justify-center gap-3 mb-5">
            <span className="block w-8 h-px bg-[oklch(0.78_0.17_78/60%)]" />
            <span className="font-body text-[10px] tracking-[0.4em] uppercase text-[oklch(0.78_0.17_78)]">
              Contact
            </span>
            <span className="block w-8 h-px bg-[oklch(0.78_0.17_78/60%)]" />
          </div>
          <h2
            className="font-display font-black uppercase leading-[0.9] tracking-[-0.02em]"
            style={{ fontSize: "clamp(3rem,8vw,7.5rem)" }}
          >
            <span className="text-[oklch(0.94_0.012_95)]">Let&apos;s </span>
            <span
              style={{
                color: "transparent",
                WebkitTextStroke: "2px oklch(0.78 0.17 78)",
              }}
            >
              Work
            </span>
            <span className="block text-[oklch(0.78_0.17_78)]">Together</span>
          </h2>
          <p className="font-body text-[oklch(0.48_0.01_95)] mt-8 text-base max-w-sm mx-auto leading-relaxed">
            Have a project in mind? Let's create something extraordinary
            together.
          </p>
        </motion.div>

        {/* Form */}
        <motion.form
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
          onSubmit={handleSubmit}
          className="text-left space-y-5"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="space-y-2">
              <label
                htmlFor="name"
                className="font-body text-xs tracking-[0.2em] uppercase text-[oklch(0.45_0.008_95)]"
              >
                Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                value={form.name}
                onChange={handleChange}
                placeholder="Your full name"
                className="w-full bg-[oklch(0.14_0_0)] border border-[oklch(0.22_0_0)] text-[oklch(0.94_0.012_95)] placeholder:text-[oklch(0.35_0_0)] font-body text-sm px-4 py-3 focus:outline-none focus:border-[oklch(0.78_0.17_78)] transition-colors duration-200"
              />
            </div>
            <div className="space-y-2">
              <label
                htmlFor="email"
                className="font-body text-xs tracking-[0.2em] uppercase text-[oklch(0.45_0.008_95)]"
              >
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                placeholder="your@email.com"
                className="w-full bg-[oklch(0.14_0_0)] border border-[oklch(0.22_0_0)] text-[oklch(0.94_0.012_95)] placeholder:text-[oklch(0.35_0_0)] font-body text-sm px-4 py-3 focus:outline-none focus:border-[oklch(0.78_0.17_78)] transition-colors duration-200"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label
              htmlFor="message"
              className="font-body text-xs tracking-[0.2em] uppercase text-[oklch(0.45_0.008_95)]"
            >
              Message
            </label>
            <textarea
              id="message"
              name="message"
              value={form.message}
              onChange={handleChange}
              rows={6}
              placeholder="Tell me about your project..."
              className="w-full bg-[oklch(0.14_0_0)] border border-[oklch(0.22_0_0)] text-[oklch(0.94_0.012_95)] placeholder:text-[oklch(0.35_0_0)] font-body text-sm px-4 py-3 focus:outline-none focus:border-[oklch(0.78_0.17_78)] transition-colors duration-200 resize-none"
            />
          </div>

          <div className="flex justify-center pt-2">
            <button
              type="submit"
              disabled={isPending}
              className="inline-flex items-center gap-3 font-display font-bold text-sm tracking-widest uppercase px-10 py-4 bg-[oklch(0.78_0.17_78)] text-[oklch(0.1_0_0)] hover:bg-[oklch(0.85_0.15_78)] disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-300"
            >
              {isPending ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  Sending...
                </>
              ) : (
                <>
                  <Send size={16} />
                  Send Message
                </>
              )}
            </button>
          </div>
        </motion.form>
      </div>
    </section>
  );
}
