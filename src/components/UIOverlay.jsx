import { Landing } from "./sections/Landing";
import { About } from "./sections/About";
import { Skills } from "./sections/Skills";
import { Projects } from "./sections/Projects";
import { Contact } from "./sections/Contact";

export const UIOverlay = () => (
  <main className="relative z-10">
    <Landing />
    <About />
    <Skills />
    <Projects />
    <Contact />
  </main>
);
