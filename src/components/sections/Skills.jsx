import { motion } from "framer-motion";
import { Database, Layout, Server, Sparkles } from "lucide-react";

const CATEGORIES = [
  {
    title: "Frontend", icon: Layout, accent: "cyan", skills: [
      { name: "React", level: 92 }, { name: "Tailwind CSS", level: 90 },
      { name: "HTML5", level: 95 }, { name: "CSS3", level: 88 },
    ]
  },
  {
    title: "Backend", icon: Server, accent: "purple", skills: [
      { name: "Node.js", level: 85 }, { name: "Express", level: 84 }, { name: "REST APIs", level: 88 },
    ]
  },
  {
    title: "Database", icon: Database, accent: "cyan", skills: [
      { name: "MongoDB", level: 86 }, { name: "SQL", level: 82 },
    ]
  },
  {
    title: "AI / ML", icon: Sparkles, accent: "purple", skills: [
      { name: "Python", level: 85 }, { name: "CNN", level: 50 },
    ]
  },
];

export const Skills = () => (
  <section id="skills" className="relative flex min-h-screen items-center px-6 py-24">
    <div className="mx-auto w-full max-w-6xl">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7 }}
        className="mb-12 max-w-2xl"
      >
        <div className="mb-3 text-xs font-semibold tracking-[0.25em] text-primary">LEVEL 02 — SKILLS</div>
        <h2 className="font-display text-4xl font-bold leading-tight md:text-5xl lg:text-6xl">
          The <span className="text-gradient">stack</span> I build with.
        </h2>
      </motion.div>
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
        {CATEGORIES.map((cat, i) => (
          <motion.div
            key={cat.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: i * 0.1 }}
            className="glass group rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:scale-[1.02]"
          >
            <div className={`mb-5 inline-flex h-11 w-11 items-center justify-center rounded-xl transition-all ${cat.accent === "cyan"
                ? "bg-neon-cyan/10 text-neon-cyan group-hover:shadow-[0_0_24px_hsl(var(--neon-cyan)/0.5)]"
                : "bg-neon-purple/10 text-neon-purple group-hover:shadow-[0_0_24px_hsl(var(--neon-purple)/0.5)]"
              }`}>
              <cat.icon className="h-5 w-5" />
            </div>
            <h3 className="font-display text-lg font-semibold">{cat.title}</h3>
            <ul className="mt-5 space-y-3">
              {cat.skills.map((s) => (
                <li key={s.name}>
                  <div className="mb-1.5 flex items-center justify-between text-xs">
                    <span className="font-medium text-foreground/90">{s.name}</span>
                    <span className="text-muted-foreground">{s.level}%</span>
                  </div>
                  <div className="h-1.5 overflow-hidden rounded-full bg-white/5">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${s.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, ease: "easeOut" }}
                      className={`h-full rounded-full ${cat.accent === "cyan"
                          ? "bg-gradient-to-r from-neon-cyan/80 to-neon-cyan"
                          : "bg-gradient-to-r from-neon-purple/80 to-neon-purple"
                        }`}
                    />
                  </div>
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);
