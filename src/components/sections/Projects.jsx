import { motion } from "framer-motion";
import { ArrowUpRight, Cpu, Eye, Snowflake } from "lucide-react";
import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

const PROJECTS = [
  {
    title: "Plant Disease Detection",
    tagline: "AI-powered plant disease detection",
    problem:
      "Manual disease detection is slow, expensive and fails to catch small early-stage diseases.",
    stack: ["Python", "CNN", "TensorFlow", "React"],
    impact: "Achieved high accuracy in distinguishing plants with diseases from healthy plants.",
    details:
      "Implemented CNN models to analyze plant images, achieving high accuracy in detecting various diseases while also developing an interactive interface for disease identification.",
    icon: Cpu,
    accent: "cyan",
  },
  {
    title: "Cold Storage Monitoring",
    tagline: "IoT + ML temperature integrity",
    problem:
      "Cold-chain failures cause spoilage and losses; alerts often arrive too late.",
    stack: ["IoT Sensors", "Random Forest", "Node.js", "MongoDB"],
    impact: "Predicts anomalies before threshold breaches, reducing wastage.",
    details:
      "Streamed sensor telemetry into a Random Forest model that predicts temperature anomalies ahead of time. Built a live monitoring dashboard with alerts and per-unit history.",
    icon: Snowflake,
    accent: "purple",
  },
  {
    title: "Smart Spectacles UI",
    tagline: "Frontend interface for assistive wearables",
    problem:
      "Visually impaired users need a clear, glanceable interface for assistive features.",
    stack: ["React", "Tailwind", "Framer Motion"],
    impact: "Delivered an accessible, high-contrast control surface for the device.",
    details:
      "Crafted a focused, accessibility-first UI for the Smart Spectacles device — high-contrast typography, large touch targets, voice-friendly flows and consistent feedback.",
    icon: Eye,
    accent: "cyan",
  },
];

export const Projects = () => {
  const [active, setActive] = useState(null);
  return (
    <section
      id="projects"
      className="relative flex min-h-screen items-center px-6 py-24"
    >
      <div className="mx-auto w-full max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="mb-12 max-w-2xl"
        >
          <div className="mb-3 text-xs font-semibold tracking-[0.25em] text-primary">
            LEVEL 03 — PROJECTS
          </div>
          <h2 className="font-display text-4xl font-bold leading-tight md:text-5xl lg:text-6xl">
            Selected <span className="text-gradient">work</span>.
          </h2>
        </motion.div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((p, i) => (
            <motion.button
              key={p.title}
              type="button"
              onClick={() => setActive(p)}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="glass group relative overflow-hidden rounded-2xl p-6 text-left transition-all duration-300 hover:-translate-y-1 hover:border-primary/40"
            >
              <div
                className={`absolute -right-12 -top-12 h-40 w-40 rounded-full opacity-20 blur-3xl transition-opacity group-hover:opacity-40 ${p.accent === "cyan" ? "bg-neon-cyan" : "bg-neon-purple"
                  }`}
              />
              <div
                className={`relative mb-5 inline-flex h-11 w-11 items-center justify-center rounded-xl ${p.accent === "cyan"
                    ? "bg-neon-cyan/10 text-neon-cyan"
                    : "bg-neon-purple/10 text-neon-purple"
                  }`}
              >
                <p.icon className="h-5 w-5" />
              </div>
              <h3 className="font-display text-xl font-semibold">{p.title}</h3>
              <p className="mt-1.5 text-sm text-muted-foreground">{p.tagline}</p>
              <p className="mt-5 text-sm leading-relaxed text-foreground/80">
                <span className="font-semibold text-foreground">Problem · </span>
                {p.problem}
              </p>
              <div className="mt-5 flex flex-wrap gap-1.5">
                {p.stack.map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-[11px] font-medium text-foreground/80"
                  >
                    {t}
                  </span>
                ))}
              </div>
              <div className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
                View Details
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </motion.button>
          ))}
        </div>
      </div>
      <Dialog open={!!active} onOpenChange={(o) => !o && setActive(null)}>
        <DialogContent className="glass-strong max-w-lg border-white/15">
          {active && (
            <>
              <DialogHeader>
                <DialogTitle className="font-display text-2xl">
                  {active.title}
                </DialogTitle>
                <DialogDescription className="text-muted-foreground">
                  {active.tagline}
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4 pt-2 text-sm">
                <div>
                  <div className="mb-1 text-xs font-semibold tracking-wider text-primary">
                    PROBLEM
                  </div>
                  <p className="text-foreground/85">{active.problem}</p>
                </div>
                <div>
                  <div className="mb-1 text-xs font-semibold tracking-wider text-primary">
                    APPROACH
                  </div>
                  <p className="text-foreground/85">{active.details}</p>
                </div>
                <div>
                  <div className="mb-1 text-xs font-semibold tracking-wider text-primary">
                    IMPACT
                  </div>
                  <p className="text-foreground/85">{active.impact}</p>
                </div>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {active.stack.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-primary/30 bg-primary/10 px-2.5 py-0.5 text-[11px] font-medium text-primary"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
};
