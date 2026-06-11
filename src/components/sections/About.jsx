import { motion } from "framer-motion";
import { Brain, Code2, Rocket, Target } from "lucide-react";

const HIGHLIGHTS = [
  { icon: Code2, title: "Full Stack (MERN)", text: "Production-ready apps with React, Node.js, Express and MongoDB." },
  { icon: Brain, title: "AI / ML Systems", text: "Practical experience with CNNs, Random Forests and intelligent pipelines." },
  { icon: Target, title: "Problem-First", text: "Start from the problem, ship clean solutions backed by real impact." },
  { icon: Rocket, title: "Real Projects", text: "Built IoT, AI and frontend systems that solve real-world challenges." },
];

export const About = () => (
  <section id="about" className="relative flex min-h-screen items-center px-6 py-24">
    <div className="mx-auto w-full max-w-6xl">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7 }}
        className="mb-12 max-w-2xl"
      >
        <div className="mb-3 text-xs font-semibold tracking-[0.25em] text-primary">LEVEL 01 — ABOUT</div>
        <h2 className="font-display text-4xl font-bold leading-tight md:text-5xl lg:text-6xl">
          Crafting software where <span className="text-gradient">code meets intelligence</span>.
        </h2>
        <p className="mt-6 text-base leading-relaxed text-muted-foreground md:text-lg">
          I'm a Full Stack Developer focused on the MERN ecosystem with a deep interest in AI/ML.
          I enjoy designing systems end-to-end — from data pipelines and APIs to polished interfaces.
        </p>
      </motion.div>
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
        {HIGHLIGHTS.map((h, i) => (
          <motion.div
            key={h.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: i * 0.08 }}
            className="glass group rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40"
          >
            <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary transition-all group-hover:bg-primary/20 group-hover:shadow-[0_0_24px_hsl(var(--primary)/0.4)]">
              <h.icon className="h-5 w-5" />
            </div>
            <h3 className="font-display text-lg font-semibold">{h.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{h.text}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);
