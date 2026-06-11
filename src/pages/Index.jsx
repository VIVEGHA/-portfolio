import { useEffect, useRef, useState } from "react";
import { CanvasScene } from "@/components/three/CanvasScene";
import { Navigation } from "@/components/Navigation";
import { UIOverlay } from "@/components/UIOverlay";

const TOTAL_SECTIONS = 5;

const Index = () => {
  const scrollProgress = useRef(0);
  const [enable3D, setEnable3D] = useState(true);

  useEffect(() => {
    document.title = "protfolio";
    const ensureMeta = (name, content) => {
      let el = document.querySelector(`meta[name="${name}"]`);
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute("name", name);
        document.head.appendChild(el);
      }
      el.setAttribute("content", content);
    };
    ensureMeta(
      "description",
      "Vivegh — MERN Stack Developer and AI enthusiast. Cinematic 3D portfolio showcasing full stack and ML projects."
    );

    const mq = window.matchMedia("(max-width: 768px)");
    const update = () => setEnable3D(!mq.matches);
    update();
    mq.addEventListener("change", update);

    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      scrollProgress.current = max > 0 ? window.scrollY / max : 0;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      mq.removeEventListener("change", update);
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-background text-foreground">
      {!enable3D && (
        <div aria-hidden className="fixed inset-0 -z-10"
          style={{ background: "radial-gradient(ellipse at top, hsl(230 60% 12%) 0%, hsl(230 70% 5%) 50%, hsl(230 80% 3%) 100%)" }} />
      )}

      {enable3D && <CanvasScene scrollProgress={scrollProgress} totalSections={TOTAL_SECTIONS} />}

      <div aria-hidden className="pointer-events-none fixed inset-0 z-[5]"
        style={{ background: "radial-gradient(ellipse at center, transparent 40%, hsl(230 80% 3% / 0.55) 100%)" }} />

      <Navigation />
      <UIOverlay />
    </div>
  );
};

export default Index;
