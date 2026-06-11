import { motion } from "framer-motion";
import { Download, Github, Linkedin, Mail, MessageCircle } from "lucide-react";
import { toast } from "sonner";

// ✅ IMPORT RESUME
import ResumePDF from "../../accest/Resume.pdf";

const LINKS = [
  {
    icon: Mail,
    label: "Email",
    value: "vikashinivega@gmail.com",
    href: "mailto:vikashinivega@gmail.com",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "vivegha",
    href: "https://www.linkedin.com/in/vivegha-v-9053b5291/",
  },
  {
    icon: Github,
    label: "GitHub",
    value: "VIVEGHA",
    href: "https://github.com/VIVEGHA",
  },
];

export const Contact = () => {
  return (
    <section
      id="contact"
      className="relative flex min-h-screen items-center px-6 py-24"
    >
      <div className="mx-auto w-full max-w-6xl">

        {/* ================= HEADING ================= */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="mb-12 max-w-2xl"
        >
          <div className="mb-3 text-xs font-semibold tracking-[0.25em] text-primary">
            FINAL LEVEL — CONTACT
          </div>

          <h2 className="font-display text-4xl font-bold leading-tight md:text-5xl lg:text-6xl">
            Let's build <span className="text-gradient">something</span>.
          </h2>

          <p className="mt-5 text-base text-muted-foreground md:text-lg">
            Open to full-time roles, internships and freelance collaborations.
          </p>
        </motion.div>

        <div className="grid gap-6 lg:grid-cols-5">

          {/* ================= LEFT CARD ================= */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="glass space-y-3 rounded-2xl p-6 lg:col-span-2"
          >
            {LINKS.map((l) => (
              <a
                key={l.label}
                href={l.href}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center gap-4 rounded-xl border border-white/5 bg-white/[0.02] p-4 transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:bg-white/[0.05]"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary transition-all group-hover:shadow-[0_0_20px_hsl(var(--primary)/0.4)]">
                  <l.icon className="h-5 w-5" />
                </div>

                <div className="min-w-0 flex-1">
                  <div className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    {l.label}
                  </div>

                  <div className="truncate text-sm font-medium text-foreground/90">
                    {l.value}
                  </div>
                </div>
              </a>
            ))}

            {/* ================= RESUME BUTTON ================= */}
            <a
              href={ResumePDF}
              download="Vivegh_Resume.pdf"
              onClick={() =>
                toast.success("Resume download starting…")
              }
              className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3.5 text-sm font-semibold text-primary-foreground transition-all hover:scale-[1.02] glow-cyan"
            >
              <Download className="h-4 w-4" />
              Download Resume
            </a>
          </motion.div>

          {/* ================= CONTACT OPTIONS ================= */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="glass space-y-8 rounded-2xl p-8 lg:col-span-3 flex flex-col justify-center"
          >
            <div className="text-center space-y-2">
              <h3 className="font-display text-2xl font-bold">Get In Touch</h3>
              <p className="text-muted-foreground text-sm max-w-md mx-auto">
                I'm currently available for new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <a
                href="mailto:vikashinivega@gmail.com"
                className="group flex flex-col items-center gap-3 rounded-xl border border-white/5 bg-white/[0.02] p-6 transition-all hover:-translate-y-1 hover:border-primary/40 hover:bg-white/[0.05]"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary transition-all group-hover:scale-110 group-hover:shadow-[0_0_20px_hsl(var(--primary)/0.4)]">
                  <Mail className="h-5 w-5" />
                </div>
                <div className="text-center">
                  <div className="text-sm font-bold text-foreground/90">Email Me</div>
                  <div className="text-xs text-muted-foreground mt-1">vikashinivega@gmail.com</div>
                </div>
              </a>

              <a
                href="https://wa.me/"
                target="_blank"
                rel="noreferrer"
                className="group flex flex-col items-center gap-3 rounded-xl border border-white/5 bg-white/[0.02] p-6 transition-all hover:-translate-y-1 hover:border-primary/40 hover:bg-white/[0.05]"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary transition-all group-hover:scale-110 group-hover:shadow-[0_0_20px_hsl(var(--primary)/0.4)]">
                  <MessageCircle className="h-5 w-5" />
                </div>
                <div className="text-center">
                  <div className="text-sm font-bold text-foreground/90">WhatsApp</div>
                  <div className="text-xs text-muted-foreground mt-1">Send me a message</div>
                </div>
              </a>
            </div>
          </motion.div>
        </div>

        {/* ================= FOOTER ================= */}


      </div>
    </section>
  );
};