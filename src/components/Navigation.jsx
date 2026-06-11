import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const LINKS = [
  { id: "landing", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

export const Navigation = () => {
  const [active, setActive] = useState("landing");

  useEffect(() => {
    const onScroll = () => {
      const scrollY = window.scrollY + window.innerHeight / 2;
      let current = LINKS[0].id;
      for (const l of LINKS) {
        const el = document.getElementById(l.id);
        if (el && el.offsetTop <= scrollY) current = l.id;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (id) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <>
      <motion.header
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, delay: 0.2 }}
        className="fixed left-1/2 top-5 z-40 -translate-x-1/2"
      >
        <nav className="glass flex items-center gap-1 rounded-full px-2 py-1.5">
          <ul className="flex items-center gap-0.5">
            {LINKS.map((l) => (
              <li key={l.id}>
                <button
                  onClick={() => go(l.id)}
                  className={`relative rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${active === l.id
                    ? "text-primary-foreground font-semibold"
                    : "text-muted-foreground hover:text-foreground"
                    }`}
                >
                  {active === l.id && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 rounded-full bg-primary"
                      transition={{ type: "spring", stiffness: 400, damping: 32 }}
                    />
                  )}
                  <span className="relative">{l.label}</span>
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </motion.header>

      <aside className="fixed right-6 top-1/2 z-30 hidden -translate-y-1/2 lg:block">
        <ul className="space-y-4">
          {LINKS.map((l, i) => (
            <li key={l.id} className="flex items-center justify-end gap-3">
              <span
                className={`text-[10px] font-semibold tracking-widest transition-opacity ${active === l.id
                  ? "text-primary opacity-100"
                  : "text-muted-foreground opacity-0"
                  }`}
              >
                {String(i).padStart(2, "0")} · {l.label.toUpperCase()}
              </span>
              <button
                onClick={() => go(l.id)}
                aria-label={l.label}
                className={`h-2.5 w-2.5 rounded-full border transition-all ${active === l.id
                  ? "scale-125 border-primary bg-primary shadow-[0_0_14px_hsl(var(--primary)/0.6)]"
                  : "border-white/30 bg-white/5 hover:border-primary/60"
                  }`}
              />
            </li>
          ))}
        </ul>
      </aside>
    </>
  );
};
